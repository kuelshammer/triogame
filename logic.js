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

// Shuffled targets from 1 to max; targets without a solution are left out.
export const newTargets = (grid, max = 50, rng) =>
  shuffle(Array.from({ length: max }, (_, i) => i + 1), rng)
    .filter((t) => solutions(grid, t).length);

export const format = ({ x, y, op, z, value }) => `${x} × ${y} ${op} ${z} = ${value}`;
