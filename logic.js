// Pure game rules: no DOM, so `node --test` can check them.
export const SIZE = 7;
// How many cards carry each number (49 in total), as in the original game.
export const DECK = { 1: 5, 2: 6, 3: 6, 4: 6, 5: 6, 6: 6, 7: 5, 8: 5, 9: 4 };

export function shuffle(list, rng = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const newGrid = (rng) =>
  shuffle(Object.entries(DECK).flatMap(([n, count]) => Array(count).fill(+n)), rng);

// Every straight run of three neighbouring cells, as [first, middle, last].
export const LINES = [];
for (let r = 0; r < SIZE; r++)
  for (let c = 0; c < SIZE; c++)
    for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
      const r2 = r + 2 * dr, c2 = c + 2 * dc;
      if (r2 < SIZE && c2 >= 0 && c2 < SIZE)
        LINES.push([0, 1, 2].map((k) => (r + k * dr) * SIZE + c + k * dc));
    }

// The line that contains all the given cells, in any order.
export const findLine = (cells) => LINES.find((l) => cells.every((c) => l.includes(c)));
export const lineBetween = (a, b) =>
  LINES.find((l) => (l[0] === a && l[2] === b) || (l[0] === b && l[2] === a));

// All values x × y ± z that three numbers can make.
export function equations(a, b, c) {
  return [[a, b, c], [a, c, b], [b, c, a]].flatMap(([x, y, z]) => [
    { x, y, op: '+', z, value: x * y + z },
    { x, y, op: '−', z, value: x * y - z },
  ]);
}

export const solve = (grid, line, target) =>
  equations(...line.map((i) => grid[i])).find((e) => e.value === target);

export const solutions = (grid, target) =>
  LINES.flatMap((line) => {
    const eq = solve(grid, line, target);
    return eq ? [{ line, eq }] : [];
  });

// How many of all x × y ± z (x, y, z from 1 to 9) give each target, from −8 to 90.
export const POSSIBLE = new Map();
for (let x = 1; x <= 9; x++)
  for (let y = 1; y <= 9; y++)
    for (let z = 1; z <= 9; z++)
      for (const v of [x * y + z, x * y - z]) POSSIBLE.set(v, (POSSIBLE.get(v) ?? 0) + 1);

// How many lines on this grid give each target.
export function present(grid) {
  const count = new Map();
  for (const line of LINES)
    for (const v of new Set(equations(...line.map((i) => grid[i])).map((e) => e.value)))
      count.set(v, (count.get(v) ?? 0) + 1);
  return count;
}

// Sorts the solvable targets of a grid into three equal parts by present / possible.
// Easy: few combinations to think of, many on the grid. Hard: the other way round.
export const EASY_MIN = 3; // a target with fewer solutions on the grid is never "easy"
export function rate(grid, min, max) {
  const count = present(grid);
  const ratio = (v) => count.get(v) / POSSIBLE.get(v);
  const all = [...count.keys()].filter((v) => v >= min && v <= max).sort((a, b) => ratio(b) - ratio(a));
  const a = Math.ceil(all.length / 3), b = all.length - Math.floor(all.length / 3);
  const first = all.slice(0, a), rare = (v) => count.get(v) < EASY_MIN;
  return {
    any: all,
    easy: first.filter((v) => !rare(v)),
    medium: [...first.filter(rare), ...all.slice(a, b)],
    hard: all.slice(b),
  };
}

// Shuffles the cards and draws a target of the wanted level. Targets in `used` come
// again only when many shuffles give nothing new.
export function deal({ min, max, level, used = [] }, rng = Math.random) {
  for (let tries = 0; ; tries++) {
    const grid = newGrid(rng);
    const pool = rate(grid, min, max)[level].filter((v) => tries >= 40 || !used.includes(v));
    if (pool.length) return { grid, target: pool[Math.floor(rng() * pool.length)] };
  }
}

export const num = (n) => String(n).replace('-', '−');
export const format = ({ x, y, op, z, value }) => `${x} × ${y} ${op} ${z} = ${num(value)}`;
