import test from 'node:test';
import assert from 'node:assert/strict';
import { newGrid, LINES, findLine, lineBetween, equations, solve, solutions, newTargets, format } from './logic.js';

// Example grid printed in the APMEP brochure, with its four solutions for 25.
const G = [4,4,6,8,7,1,5, 4,1,8,2,7,6,3, 9,6,6,1,3,2,5, 3,1,7,4,9,6,3, 6,5,7,2,5,4,9, 7,1,2,3,8,4,8, 2,5,5,2,3,9,8];

test('grid has 49 cards with the original distribution', () => {
  const g = newGrid();
  assert.equal(g.length, 49);
  assert.deepEqual([1,2,3,4,5,6,7,8,9].map((n) => g.filter((x) => x === n).length), [5,6,6,6,6,6,5,5,4]);
});
test('there are 120 distinct lines and none wraps round an edge', () => {
  assert.equal(new Set(LINES.map(String)).size, 120);
  for (const [a, b, c] of LINES) {
    assert.ok(Math.abs((a % 7) - (b % 7)) <= 1 && Math.abs((b % 7) - (c % 7)) <= 1);
    assert.equal(a + c, 2 * b);
  }
});
test('lines are found in any order; corners and gaps are refused', () => {
  assert.deepEqual(findLine([2, 0, 1]), [0, 1, 2]);
  assert.equal(findLine([0, 1, 8]), undefined);
  assert.equal(findLine([0, 1, 3]), undefined);
  assert.equal(findLine([5, 6, 7]), undefined);
  assert.deepEqual(lineBetween(16, 0), [0, 8, 16]);
  assert.equal(lineBetween(0, 1), undefined);
});
test('rules examples: 5, 7, 3 / 5, 6, 2 / 5, 8, 8 all make 32', () => {
  for (const t of [[5, 7, 3], [5, 6, 2], [8, 5, 8]]) assert.ok(equations(...t).some((e) => e.value === 32));
  assert.ok(!equations(1, 2, 3).some((e) => e.value === 6), 'no sums or products only');
});
test('solver agrees with brute force for every target', () => {
  for (let t = 1; t <= 50; t++) {
    const want = LINES.filter(([i, j, k]) => {
      const [a, b, c] = [G[i], G[j], G[k]];
      return [a*b+c, a*b-c, a*c+b, a*c-b, b*c+a, b*c-a].includes(t);
    });
    assert.deepEqual(solutions(G, t).map((s) => s.line), want);
    for (const { eq } of solutions(G, t)) assert.equal(eq.op === '+' ? eq.x*eq.y+eq.z : eq.x*eq.y-eq.z, t);
  }
  assert.ok(solutions(G, 25).length >= 4);
});
test('targets are unique, in range and solvable', () => {
  for (let i = 0; i < 100; i++) {
    const g = newGrid();
    for (const max of [20, 50]) {
      const t = newTargets(g, max);
      assert.equal(new Set(t).size, t.length);
      assert.ok(t.length >= 10 && t.every((x) => x >= 1 && x <= max && solutions(g, x).length));
    }
  }
});
test('format', () => assert.equal(format(solve([5, 7, 3], [0, 1, 2], 32)), '5 × 7 − 3 = 32'));
