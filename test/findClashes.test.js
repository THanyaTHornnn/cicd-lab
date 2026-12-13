const test = require('node:test');
const assert = require('node:assert');
const { findClashes } = require('../src/findClashes');

const s = (id, start, end, room = 'R1', day = 'Mon') => ({ id, room, day, start, end });

test('1. no sessions -> empty list', () => {
  assert.deepStrictEqual(findClashes([]), []);
});

test('2. two overlapping sessions in the same room -> exactly one pair', () => {
  const a = s('A', 540, 600);
  const b = s('B', 570, 630);
  const result = findClashes([a, b]);
  assert.strictEqual(result.length, 1);
  assert.deepStrictEqual(result[0], [a, b]);
});

test('3. back-to-back sessions (09:00-10:00 and 10:00-11:00) -> no pair', () => {
  assert.deepStrictEqual(findClashes([s('A', 540, 600), s('B', 600, 660)]), []);
});

test('4. each clashing pair appears only once (A-B, not also B-A)', () => {
  const result = findClashes([s('A', 540, 600), s('B', 570, 630)]);
  const keys = result.map(([x, y]) => [x.id, y.id].sort().join('-'));
  assert.strictEqual(new Set(keys).size, keys.length);
  assert.strictEqual(result.length, 1);
});
