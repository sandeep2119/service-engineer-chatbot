import test from 'node:test';
import assert from 'node:assert/strict';
import { chunkDocument, groupReferences, searchDocumentation } from './rag.js';
import { buildVocabulary, correctTypos, includeAdjacentContext, rankSemantic } from './semantic.js';

test('preserves distinct complete pages for an ambiguous error code', () => {
  const content = [
    '--- Page 7 ---\nError 4999: missing position. Steps: restart the driver.',
    '--- Page 9 ---\nError 4999: unable to replace job. Steps: inspect the queue.',
    '--- Page 10 ---\nError 49991: another issue.'
  ].join('\n');
  const results = searchDocumentation([{ filename: 'guide.pdf', chunks: chunkDocument(content) }], '4999?');
  assert.deepEqual(results.map(result => result.page), [7, 9]);
  assert.match(results[0].content, /restart the driver/);
  assert.match(results[1].content, /inspect the queue/);
});

test('preserves page numbers for Windows OCR output', () => {
  const chunks = chunkDocument('--- Page 21 ---\r\nAdding a shop group\r\n--- Page 22 ---\r\nChoose the group button.');
  assert.deepEqual(chunks.map(chunk => chunk.page), [21, 22]);
});

test('does not return generic matches for an unknown question', () => {
  const docs = [{ filename: 'guide.txt', chunks: chunkDocument('Replacement procedure for a pump.') }];
  assert.deepEqual(searchDocumentation(docs, 'replacement procedure for flux capacitor'), []);
  assert.deepEqual(searchDocumentation(docs, 'what is error (9999)?'), []);
});

test('ranks relevant semantic passages and excludes unrelated passages', () => {
  const entries = [
    { source: 'guide.pdf', page: 5, vector: [0.9, 0.1] },
    { source: 'guide.pdf', page: 5, vector: [0.8, 0.2] },
    { source: 'weak.pdf', page: 2, vector: [0.58, 0.42] },
    { source: 'other.pdf', page: 3, vector: [0.1, 0.9] }
  ];
  assert.deepEqual(rankSemantic([1, 0], entries).map(entry => entry.source), ['guide.pdf']);
});

test('corrects unambiguous typos while preserving codes and ambiguous words', () => {
  const vocabulary = buildVocabulary([{ content: 'shop shop shop shop shop shop shop shop shop shop shop shop ship ship ship ship zip zip zip' }]);
  assert.equal(correctTypos('create a shp', vocabulary), 'create a shop');
  assert.equal(correctTypos('check SHP 4999', vocabulary), 'check SHP 4999');
  assert.equal(correctTypos('check sip', vocabulary), 'check sip');
});

test('includes the following OCR page for procedures split across pages', () => {
  const entries = [
    { source: 'manual.pdf', page: 21, ocr: true },
    { source: 'manual.pdf', page: 22, ocr: true },
    { source: 'manual.pdf', page: 23, ocr: true }
  ];
  assert.deepEqual(includeAdjacentContext([entries[0], entries[1]], entries).map(entry => entry.page), [21, 22, 23]);
});

test('includes neighboring unpaged chunks so retrieved procedures keep their context', () => {
  const entries = [
    { source: 'manual.docx', page: null, index: 0 },
    { source: 'manual.docx', page: null, index: 1 },
    { source: 'manual.docx', page: null, index: 2 },
    { source: 'manual.docx', page: null, index: 3 },
    { source: 'other.docx', page: null, index: 1 }
  ];
  const results = includeAdjacentContext([entries[2]], entries);
  assert.deepEqual(
    results.map(entry => `${entry.source}:${entry.index}`),
    ['manual.docx:2', 'manual.docx:1', 'manual.docx:3']
  );
});

test('groups retrieved pages once per document, including multiple documents', () => {
  const results = [
    { source: 'manual.pdf', page: 22, ocr: true },
    { source: 'other.pdf', page: 4 },
    { source: 'manual.pdf', page: 20, ocr: true },
    { source: 'manual.pdf', page: 22, ocr: true },
    { source: 'unpaged.docx', page: null }
  ];
  assert.deepEqual(groupReferences(results), [
    { source: 'manual.pdf', pages: [20, 22], ocr: true },
    { source: 'other.pdf', pages: [4], ocr: false },
    { source: 'unpaged.docx', pages: [], ocr: false }
  ]);
  assert.deepEqual(groupReferences([]), []);
});
