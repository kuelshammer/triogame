import test from 'node:test';
import assert from 'node:assert/strict';
import { newGrid, LINES, findLine, lineBetween, equations, solve, solutions, POSSIBLE, present, rate, deal, placements, placesFor, FIGURES, format } from './logic.js';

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
test('possible combinations: -8 to 90, 1458 in total', () => {
  assert.equal(POSSIBLE.size, 99);
  assert.deepEqual([Math.min(...POSSIBLE.keys()), Math.max(...POSSIBLE.keys())], [-8, 90]);
  assert.equal([...POSSIBLE.values()].reduce((a, b) => a + b), 9 * 9 * 9 * 2);
  assert.deepEqual([-8, 11, 90].map((v) => POSSIBLE.get(v)), [1, 41, 1]);
});
test('present counts match the solver', () => {
  const count = present(G);
  for (let v = -8; v <= 90; v++) assert.equal(count.get(v) ?? 0, solutions(G, v).length);
});
test('levels split all solvable targets and follow the ratio', () => {
  for (let i = 0; i < 100; i++) {
    const g = newGrid(), count = present(g), r = rate(g, -8, 90);
    const ratio = (v) => count.get(v) / POSSIBLE.get(v);
    assert.deepEqual([...r.easy, ...r.medium, ...r.hard].sort(), [...r.any].sort());
    assert.ok(Math.min(...r.easy.map(ratio)) >= Math.max(...r.hard.map(ratio)));
    assert.ok(r.easy.every((v) => count.get(v) >= 3));
  }
});
test('deal: solvable target in range and level, no early repeats, new grid each time', () => {
  for (const [min, max] of [[1, 20], [1, 50], [1, 90], [-8, 90]])
    for (const level of ['any', 'easy', 'medium', 'hard']) {
      const used = [], grids = new Set();
      for (let i = 0; i < 20; i++) {
        const { grid, target } = deal({ min, max, level, used });
        assert.ok(target >= min && target <= max && rate(grid, min, max)[level].includes(target));
        assert.ok(solutions(grid, target).length);
        if (max > 20) assert.ok(!used.includes(target));
        used.push(target); grids.add(String(grid));
      }
      assert.equal(grids.size, 20);
    }
});
test('negative targets use a real minus sign', () => assert.equal(format(solve([1, 9, 1], [0, 1, 2], -8)), '1 × 1 − 9 = −8'));
test('format', () => assert.equal(format(solve([5, 7, 3], [0, 1, 2], 32)), '5 × 7 − 3 = 32'));
test('figures: number of places and no wrap round an edge', () => {
  const count = (f) => placements(f).length;
  assert.deepEqual(FIGURES.line.flatMap(placements).map(String).sort(), LINES.map(String).sort());
  assert.equal(count(FIGURES.corner[0]), 6 * 6 * 4);
  assert.equal(count(FIGURES.knight[0]), 5 * 6 * 8);
  assert.equal(count([[0, 0], [0, 1], [0, 2]]), 70);
  assert.equal(count([[4, 4], [3, 4], [4, 3]]), 144, 'position in the drawing does not matter');
  for (const [a, b, c] of placements(FIGURES.corner[0])) {
    const rows = [a, b, c].map((i) => Math.floor(i / 7)), cols = [a, b, c].map((i) => i % 7);
    assert.equal(Math.max(...rows) - Math.min(...rows), 1);
    assert.equal(Math.max(...cols) - Math.min(...cols), 1);
  }
});
test('every figure turns and flips into the same places', () => {
  const key = (f) => placements(f).map(String).sort().join(';');
  const f = [[0, 0], [1, 0], [2, 1]];
  assert.equal(key(f), key(f.map(([r, c]) => [c, r])));
  assert.equal(key(f), key(f.map(([r, c]) => [-r, c])));
});
test('deal finds a target for every drawable figure', () => {
  const all = [];
  for (let a = 0; a < 25; a++) for (let b = a + 1; b < 25; b++) for (let c = b + 1; c < 25; c++) all.push([a, b, c]);
  for (let i = 0; i < all.length; i += 23) {
    const places = placesFor([all[i].map((n) => [Math.floor(n / 5), n % 5])]);
    for (const level of ['easy', 'hard']) {
      const { grid, target } = deal({ min: 1, max: 20, level }, places);
      assert.ok(target >= 1 && target <= 20 && solutions(grid, target, places).length);
    }
  }
});
test('difficulty uses the places of the chosen figure, not the rows', () => {
  for (const f of [FIGURES.corner, FIGURES.knight, [[[1, 1], [1, 3], [2, 2]]]]) {
    const places = placesFor(f), count = present(G, places), r = rate(G, -8, 90, places);
    const ratio = (v) => solutions(G, v, places).length / POSSIBLE.get(v);
    for (const v of r.any) assert.equal(count.get(v), solutions(G, v, places).length);
    assert.ok(Math.min(...r.easy.map(ratio)) >= Math.max(...r.hard.map(ratio)));
    assert.notDeepEqual([...r.easy].sort(), [...rate(G, -8, 90).easy].sort());
    for (const level of ['easy', 'medium', 'hard', 'any']) {
      const { grid, target } = deal({ min: -8, max: 90, level }, places);
      assert.ok(rate(grid, -8, 90, places)[level].includes(target));
    }
  }
});
