const stopWords = new Set([
  'the', 'a', 'an', 'and', 'or', 'for', 'of', 'to', 'in', 'on', 'is',
  'are', 'what', 'how', 'do', 'does', 'i', 'my', 'me', 'can', 'you',
  'should', 'please', 'with', 'when', 'where', 'which', 'this', 'that',
  'about', 'tell', 'show', 'steps', 'step', 'error', 'issue', 'code'
]);

function tokens(text) {
  return text.toLowerCase().replace(/\blog[\s-]+in\b/g, 'login').match(/[\p{L}\p{N}]+/gu) || [];
}

export function chunkDocument(content, maxLength = 4000, overlap = 400) {
  const sections = content.split(/(?=^--- Page \d+ ---\r?\n)/m).filter(Boolean);
  const chunks = [];
  for (const section of sections) {
    const page = section.match(/^--- Page (\d+) ---\r?\n/);
    const body = page ? section.slice(page[0].length).trim() : section.trim();
    for (let start = 0; start < body.length;) {
      const end = Math.min(start + maxLength, body.length);
      chunks.push({ content: body.slice(start, end), page: page ? Number(page[1]) : null });
      if (end === body.length) break;
      start = end - overlap;
    }
  }
  return chunks;
}

export function searchDocumentation(documents, query) {
  const terms = [...new Set(tokens(query).filter(word => word.length > 1 && !stopWords.has(word)))];
  if (!terms.length) return [];
  const numericTerms = terms.filter(word => /^\d{3,}$/.test(word));
  const entries = documents.flatMap(doc => doc.chunks.map(chunk => ({
    source: doc.filename,
    ocr: doc.ocr,
    ...chunk,
    words: new Set(tokens(chunk.content))
  })));
  const counts = new Map(terms.map(term => [term, entries.filter(entry => entry.words.has(term)).length]));
  return entries
    .map(entry => {
      const matched = terms.filter(term => entry.words.has(term));
      const requiredMatches = Math.ceil(terms.length * 0.6);
      if (numericTerms.some(term => !entry.words.has(term)) ||
          (!numericTerms.length && matched.length < requiredMatches)) return null;
      const score = matched.reduce((sum, term) => sum + Math.log(1 + entries.length / (1 + counts.get(term))), 0);
      return { source: entry.source, page: entry.page, ocr: entry.ocr, content: entry.content, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function groupReferences(results) {
  const sources = new Map();
  for (const result of results) {
    if (!sources.has(result.source)) {
      sources.set(result.source, { source: result.source, pages: new Set(), ocr: false });
    }
    const source = sources.get(result.source);
    if (result.page) source.pages.add(result.page);
    source.ocr ||= !!result.ocr;
  }
  return [...sources.values()].map(source => ({
    source: source.source,
    pages: [...source.pages].sort((a, b) => a - b),
    ocr: source.ocr
  }));
}

