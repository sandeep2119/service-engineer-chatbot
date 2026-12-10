import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';
import { fileURLToPath } from 'url';
import axios from 'axios';
import { chunkDocument } from './rag.js';

const model = 'nomic-embed-text:latest';
const url = 'http://127.0.0.1:11434/api/embed';
const cachePath = path.join(path.dirname(fileURLToPath(import.meta.url)), '.semantic-index.json');

async function embed(input) {
  const response = await axios.post(url, { model, input, keep_alive: '30m' }, { timeout: 180000 });
  const vectors = response.data.embeddings;
  if (!Array.isArray(vectors) || vectors.length !== input.length ||
      vectors.some(vector => !Array.isArray(vector) || vector.length !== 768 || vector.some(value => !Number.isFinite(value)))) {
    throw new Error('Embedding model returned invalid vectors');
  }
  return vectors;
}

export async function buildSemanticIndex(documents) {
  let cached = {};
  if (fs.existsSync(cachePath)) {
    const saved = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
    if (saved.model === model) cached = saved.vectors;
  }
  const entries = documents.flatMap(doc => chunkDocument(doc.content, 1200, 200)
    .filter(chunk => chunk.content.trim().length >= 40)
    .map((chunk, index) => {
      const key = createHash('sha256').update(chunk.content).digest('hex');
      return { source: doc.filename, ocr: doc.ocr, ...chunk, index, key };
    }));
  const missing = [...new Map(entries.filter(entry => !cached[entry.key]).map(entry => [entry.key, entry])).values()];
  for (let i = 0; i < missing.length; i += 8) {
    const batch = missing.slice(i, i + 8);
    const vectors = await embed(batch.map(entry => `search_document: ${entry.content}`));
    batch.forEach((entry, index) => { cached[entry.key] = vectors[index]; });
    const tempPath = `${cachePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify({ model, vectors: cached }));
    fs.renameSync(tempPath, cachePath);
    console.log(`Semantic index: ${Math.min(i + batch.length, missing.length)}/${missing.length} new passages`);
  }
  return entries.map(entry => ({ ...entry, vector: cached[entry.key] }));
}

export function rankSemantic(queryVector, entries, minimum = 0.62) {
  const ranked = entries.map(entry => {
    const score = entry.vector.reduce((sum, value, index) => sum + value * queryVector[index], 0);
    return { ...entry, score };
  }).filter(entry => entry.score >= minimum).sort((a, b) => b.score - a.score);
  const selected = [];
  const seen = new Set();
  for (const entry of ranked) {
    const key = `${entry.source}:${entry.page ?? entry.index}`;
    if (!seen.has(key)) {
      selected.push(entry);
      seen.add(key);
      if (selected.length === 3) break;
    }
  }
  return selected;
}

export function buildVocabulary(entries) {
  const counts = new Map();
  for (const entry of entries) {
    for (const word of entry.content.toLowerCase().match(/\b[a-z]{3,}\b/g) || []) {
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }
  return counts;
}

function oneEditAway(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false;
  if (a.length === b.length) {
    const differences = [];
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) differences.push(i);
    return differences.length === 1 ||
      (differences.length === 2 && differences[1] === differences[0] + 1 &&
       a[differences[0]] === b[differences[1]] && a[differences[1]] === b[differences[0]]);
  }
  const shorter = a.length < b.length ? a : b;
  const longer = a.length < b.length ? b : a;
  let i = 0;
  while (i < shorter.length && shorter[i] === longer[i]) i++;
  return shorter.slice(i) === longer.slice(i + 1);
}

export function correctTypos(query, vocabulary) {
  return query.replace(/\b[a-zA-Z]{3,}\b/g, word => {
    const lower = word.toLowerCase();
    if (word === word.toUpperCase() || vocabulary.has(lower)) return word;
    const candidates = [...vocabulary.entries()]
      .filter(([candidate, count]) => count >= 3 && oneEditAway(lower, candidate))
      .sort((a, b) => b[1] - a[1]);
    if (!candidates.length || (candidates[1] && candidates[0][1] < candidates[1][1] * 3)) return word;
    return candidates[0][0];
  });
}

export function includeAdjacentContext(results, entries) {
  const combined = [...results];
  const keyFor = entry => `${entry.source}:${entry.page == null ? `chunk:${entry.index}` : `page:${entry.page}`}`;
  const seen = new Set(results.map(keyFor));
  for (const result of results) {
    let adjacent = [];
    if (result.ocr && result.page) {
      adjacent = [1, 2].map(offset =>
        entries.find(entry => entry.source === result.source && entry.page === result.page + offset)
      );
    } else if (result.page == null && Number.isInteger(result.index)) {
      adjacent = [-1, 1].map(offset =>
        entries.find(entry => entry.source === result.source && entry.page == null && entry.index === result.index + offset)
      );
    }
    for (const entry of adjacent) {
      if (entry && !seen.has(keyFor(entry))) {
        combined.push(entry);
        seen.add(keyFor(entry));
        if (combined.length === 8) return combined;
      }
    }
  }
  return combined;
}

export async function searchSemantic(query, entries) {
  const [vector] = await embed([`search_query: ${query}`]);
  return includeAdjacentContext(rankSemantic(vector, entries), entries);
}
