import { SIZE, LINES, deal, findLine, lineBetween, solve, solutions, equations, format, num, placesFor, FIGURES } from './logic.js';

// Classroom mode: pupils call "Trio!" in the room. The person at the screen
// taps the group's name and the three cards, in either order.
const MAX_GROUPS = 12;
// Target range by setting; 90 = 9 × 9 + 9 and −8 = 1 × 1 − 9 are the extremes.
const RANGES = { 20: [1, 20], 50: [1, 50], all: [-8, 90] };
const COLORS = ['#b3261e', '#1f5fa8', '#0b7a6b', '#7b3fa0', '#8a5200', '#40485a'];
const T = {
  de: {
    other: 'English',
    find: 'Findet drei Zahlen in dieser Figur. Drehen und Spiegeln ist erlaubt.', findLine: 'Findet drei Zahlen nebeneinander: waagrecht, senkrecht oder diagonal.',
    intro: (e) => `Nehmt zwei davon mal, die dritte plus oder minus. So trefft ihr die Zielzahl, zum Beispiel ${e}.`,
    settings: 'Einstellungen', close: 'Fertig', normal: 'Normales Spiel', changed: 'Eingestellt:', nCards: (n) => n ? `${n} Karten` : 'offenes Ende',
    figure: 'Figur', line: 'Reihe', corner: 'Ecke', knight: 'Springer', custom: 'Selbst zeichnen',
    draw: 'Tippe drei Felder an. Lücken sind erlaubt.', cell: (r, c) => `Reihe ${r}, Spalte ${c}`,
    how: 'Wer eine Lösung sieht, ruft „Trio!“. Am Bildschirm tippt ihr dann den Namen und die drei Karten an.',
    count: 'Zielkarten', open: 'Offen', range: 'Zielzahlen', upTo: (n) => `1 bis ${n}`, allRange: 'Alle', natural: 'Nur natürliche Zahlen (1 bis 90)', full: 'Alle möglichen Ergebnisse, von 1 × 1 − 9 = −8 bis 9 × 9 + 9 = 90.',
    level: 'Schwierigkeit', any: 'Zufällig', easy: 'Leicht', medium: 'Mittel', hard: 'Schwer',
    levelInfo: { any: 'Jede lösbare Zielzahl kann kommen.', easy: 'Wenige mögliche Rechnungen, aber viele davon liegen auf dem Feld.', medium: 'Zwischen leicht und schwer.', hard: 'Viele mögliche Rechnungen, aber nur wenige davon liegen auf dem Feld.' },
    players: 'Gruppen oder Personen', player: (n) => `Gruppe ${n}`, remove: (p) => `${p} entfernen`, more: 'Hinzufügen',
    start: 'Neues Spiel', resume: 'Spiel fortsetzen', next: 'Nächste Karte', finish: 'Zum Ergebnis', nobody: 'Niemand findet etwas', quit: 'Spiel beenden', again: 'Noch einmal', back: 'Zum Menü',
    card: (i, n) => n ? `Karte ${i} von ${n}` : `Karte ${i}`,
    search: 'Wer ruft zuerst „Trio!“?', cards: (p) => `${p}: Welche drei Karten?`, who: 'Wer hat „Trio!“ gerufen? Namen antippen.',
    wrong: (nums, vals, t) => `${nums} ergibt ${vals}, aber nicht ${t}.`, point: (p, e) => `${e}. Punkt für ${p}!`,
    move: 'Falscher Name? Tippe den richtigen an.', reveal: (e) => `So geht es zum Beispiel: ${e}`, all: 'Alle Lösungen:',
    wins: (p) => `${p} gewinnt!`, tie: (p) => `Gleichstand: ${p}`, pts: (n) => n === 1 ? '1 Karte' : `${n} Karten`, noWin: 'Diesmal gewinnt niemand.',
    board: 'Zahlenfeld', tile: (n, r, c) => `${n}, Reihe ${r}, Spalte ${c}`,
    credit: 'Freie, inoffizielle Umsetzung nach der Spielidee „Trio“ von Heinz Wittenberg (Ravensburger, 1974). Keine Verbindung zum Verlag.',
    privacy: 'Keine Werbung, kein Tracking. Namen und Punkte bleiben auf diesem Gerät.', allGames: 'Alle Spiele', source: 'Quellcode',
  },
  en: {
    other: 'Deutsch',
    find: 'Find three numbers in this figure. You may turn and flip it.', findLine: 'Find three numbers side by side: across, down or diagonal.',
    intro: (e) => `Multiply two of them, then add or subtract the third to hit the target, for example ${e}.`,
    settings: 'Settings', close: 'Done', normal: 'Normal game', changed: 'Settings:', nCards: (n) => n ? `${n} cards` : 'open end',
    figure: 'Figure', line: 'Row', corner: 'Corner', knight: 'Knight', custom: 'Draw your own',
    draw: 'Tap three squares. Gaps are allowed.', cell: (r, c) => `Row ${r}, column ${c}`,
    how: 'If you see a solution, call “Trio!”. Then tap the name and the three cards on the screen.',
    count: 'Target cards', open: 'Open end', range: 'Target numbers', upTo: (n) => `1 to ${n}`, allRange: 'All', natural: 'Natural numbers only (1 to 90)', full: 'All possible results, from 1 × 1 − 9 = −8 to 9 × 9 + 9 = 90.',
    level: 'Difficulty', any: 'Random', easy: 'Easy', medium: 'Medium', hard: 'Hard',
    levelInfo: { any: 'Any target with a solution can come up.', easy: 'Few possible calculations, but many of them are on the grid.', medium: 'Between easy and hard.', hard: 'Many possible calculations, but only a few of them are on the grid.' },
    players: 'Groups or players', player: (n) => `Group ${n}`, remove: (p) => `Remove ${p}`, more: 'Add',
    start: 'New game', resume: 'Continue game', next: 'Next card', finish: 'See the result', nobody: 'Nobody finds one', quit: 'End game', again: 'Play again', back: 'Back to menu',
    card: (i, n) => n ? `Card ${i} of ${n}` : `Card ${i}`,
    search: 'Who calls “Trio!” first?', cards: (p) => `${p}: which three cards?`, who: 'Who called “Trio!”? Tap the name.',
    wrong: (nums, vals, t) => `${nums} makes ${vals}, but not ${t}.`, point: (p, e) => `${e}. Point for ${p}!`,
    move: 'Wrong name? Tap the right one.', reveal: (e) => `One way to do it: ${e}`, all: 'All solutions:',
    wins: (p) => `${p} wins!`, tie: (p) => `A tie: ${p}`, pts: (n) => n === 1 ? '1 card' : `${n} cards`, noWin: 'Nobody wins this time.',
    board: 'Number grid', tile: (n, r, c) => `${n}, row ${r}, column ${c}`,
    credit: 'Free, unofficial version of the game idea “Trio” by Heinz Wittenberg (Ravensburger, 1974). Not connected with the publisher.',
    privacy: 'No ads, no tracking. Names and scores stay on this device.', allGames: 'All games', source: 'Source code',
  },
};

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const KEY = 'trio-rechnen';
// game: the running game, kept so that a reload in class does not lose the score
// The normal game. Every page load starts with it; other settings are behind the gear.
const NORMAL = { count: 10, range: 50, natural: true, level: 'any', figure: 'line' };
const cfg = { lang: navigator.language?.startsWith('de') ? 'de' : 'en', ...NORMAL, drawn: [6, 8, 12], names: ['', ''], game: null };
try { Object.assign(cfg, JSON.parse(localStorage.getItem(KEY))); } catch { /* storage blocked or damaged: use defaults */ }
Object.assign(cfg, NORMAL);
if (cfg.game && !cfg.game.level) cfg.game = null; // saved by an older version
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch { /* play on without saving */ } };

const DEMO = [4,4,6,8,7,1,5, 4,1,8,2,7,6,3, 9,6,6,1,3,2,5, 3,1,5,7,3,6,3, 6,5,7,2,5,4,9, 7,1,2,4,8,4,8, 2,5,5,2,3,9,8];
// phase: menu | search | reveal | end. g.who: index of the declared group, or -1.
let phase = 'menu', settingsOpen = false, grid = DEMO, sel = [23, 24, 25], mark = 'ok', g = null, msg = () => '', wrongTimer = 0;
const t = () => T[cfg.lang];
// Figure setting (of the menu or the running game) as lists of [row, column] cells.
const DRAW = 5; // the drawing grid is 5 × 5; cfg.drawn holds its cell numbers
const figuresOf = ({ figure, drawn }) => FIGURES[figure] ?? [drawn.map((n) => [Math.floor(n / DRAW), n % DRAW])];
let places = [];
const label = (names, i) => names[i].trim() || t().player(i + 1);
const name = (i) => label(g.names, i);
const canPick = () => phase === 'search';

/* ---------- board ---------- */
const tiles = Array.from({ length: SIZE * SIZE }, (_, i) => {
  const b = el('button', { type: 'button', className: 'tile', tabIndex: i ? -1 : 0 });
  b.dataset.i = i;
  $('board').append(b);
  return b;
});
function drawBoard() {
  $('board').className = canPick() ? '' : 'idle';
  $('board').setAttribute('aria-label', t().board);
  tiles.forEach((b, i) => {
    b.textContent = grid[i];
    b.className = 'tile' + (sel.includes(i) ? ' ' + mark : '');
    b.setAttribute('aria-label', t().tile(grid[i], Math.floor(i / SIZE) + 1, (i % SIZE) + 1));
    b.setAttribute('aria-pressed', sel.includes(i));
  });
}
function clearWrong() {
  clearTimeout(wrongTimer);
  if (mark === 'bad') { sel = []; mark = 'sel'; }
}
function pick(i) {
  if (!canPick()) return;
  clearWrong();
  if (sel.includes(i)) sel = sel.filter((x) => x !== i);
  else sel = sel.length < 3 && findLine([...sel, i], places) ? [...sel, i] : [i];
  judge();
}
let from = -1, path = [], last = null;
// The three cards of a drag: from end to end for a row, the cards passed for other figures.
function dragged(e) {
  if (places === LINES) return lineBetween(from, tileAt(e));
  for (let k = 1; k <= 8; k++) { // fast moves skip cards, so look between the two points
    const p = { clientX: last.clientX + (e.clientX - last.clientX) * k / 8, clientY: last.clientY + (e.clientY - last.clientY) * k / 8 };
    const i = tileAt(p);
    if (i < 0 || path.includes(i)) continue;
    const r = tiles[i].getBoundingClientRect(), edge = r.width * 0.2; // a touched edge does not count
    if (p.clientX > r.left + edge && p.clientX < r.right - edge && p.clientY > r.top + edge && p.clientY < r.bottom - edge) path.push(i);
  }
  last = { clientX: e.clientX, clientY: e.clientY };
  return path.length === 3 ? findLine(path, places) : undefined;
}
const tileAt = (e) => { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('.tile'); return b ? +b.dataset.i : -1; };
$('board').addEventListener('pointerdown', (e) => { from = canPick() && e.isPrimary ? tileAt(e) : -1; path = [from]; last = { clientX: e.clientX, clientY: e.clientY }; });
addEventListener('pointermove', (e) => {
  if (from < 0 || !e.isPrimary) return;
  const line = dragged(e) ?? (path.length > 1 ? path : undefined);
  tiles.forEach((b, i) => { if (mark !== 'bad') b.classList.toggle('sel', line ? line.includes(i) : sel.includes(i)); });
});
addEventListener('pointerup', (e) => {
  const line = from >= 0 && canPick() && e.isPrimary && dragged(e);
  if (line) { clearWrong(); sel = [...line]; judge(); } else if (from >= 0) drawBoard();
  from = -1;
});
addEventListener('pointercancel', () => { from = -1; drawBoard(); });
$('board').addEventListener('click', (e) => { const b = e.target.closest('.tile'); if (b) pick(+b.dataset.i); });
$('board').addEventListener('keydown', (e) => {
  const i = tiles.indexOf(e.target), c = i % SIZE;
  const to = { ArrowLeft: c ? i - 1 : i, ArrowRight: c < SIZE - 1 ? i + 1 : i, ArrowUp: i - SIZE, ArrowDown: i + SIZE }[e.key];
  if (to === undefined || i < 0) return;
  e.preventDefault();
  if (tiles[to]) { tiles[i].tabIndex = -1; tiles[to].tabIndex = 0; tiles[to].focus(); }
});

/* ---------- game flow ---------- */
function start() {
  let [min, max] = RANGES[cfg.range];
  if (cfg.natural) min = 1;
  const { count, range, natural, level, figure } = cfg;
  g = { setup: { count, range, natural, level, figure }, names: [...cfg.names], points: cfg.names.map(() => 0), min, max, level: cfg.level, figure: cfg.figure, drawn: [...cfg.drawn], total: cfg.count, n: 0, used: [] };
  places = placesFor(figuresOf(g));
  nextCard();
}
function nextCard() {
  if (g.total && g.n >= g.total) return finish();
  // New grid for every card, so nobody can wait for a combination they remember.
  Object.assign(g, deal(g, places));
  grid = g.grid;
  // Remember only recent targets: each level needs fresh ones to choose from.
  g.used = [...g.used, g.target].slice(-20);
  g.n++;
  search();
}
function search() {
  g.who = -1; g.done = false; sel = []; mark = 'sel'; phase = 'search';
  prompt(); keep(); draw();
  scrollTo(0, 0);
}
const keep = () => { cfg.game = g; save(); };
const prompt = () => { msg = () => sel.length === 3 ? t().who : g.who >= 0 ? t().cards(name(g.who)) : t().search; };
function declare(i) {
  if (i >= g.names.length) return;
  if (phase === 'reveal' && g.who >= 0 && g.who !== i) { // correct a wrong name: move the point
    g.points[g.who]--; g.points[i]++; g.who = i;
    keep(); draw();
  } else if (phase === 'search') {
    clearWrong();
    g.who = g.who === i ? -1 : i;
    judge();
  }
}
// Runs after every tap; decides as soon as a name and three cards are there.
function judge() {
  prompt();
  if (sel.length < 3 || g.who < 0) return draw();
  const line = findLine(sel, places), eq = solve(grid, line, g.target), target = g.target;
  if (eq) {
    g.points[g.who]++;
    return reveal(line, () => t().point(name(g.who), format(eq)));
  }
  const nums = line.map((i) => grid[i]);
  const vals = [...new Set(equations(...nums).map((e) => e.value).filter((v) => v >= Math.min(g.min, 0)))].sort((a, b) => a - b);
  mark = 'bad'; g.who = -1;
  msg = () => t().wrong(nums.join(', '), vals.map(num).join(', '), num(target));
  wrongTimer = setTimeout(() => { clearWrong(); drawBoard(); }, 2500);
  draw();
}
function nobody() {
  g.who = -1;
  const all = solutions(grid, g.target, places), s = all[Math.floor(Math.random() * all.length)];
  reveal(s.line, () => t().reveal(format(s.eq)));
}
function reveal(line, text) {
  clearTimeout(wrongTimer);
  phase = 'reveal'; g.done = true; sel = [...line]; mark = 'ok'; msg = text;
  keep(); draw();
  $('next').focus({ preventScroll: true });
}
function finish() {
  clearTimeout(wrongTimer);
  phase = 'end'; sel = [];
  cfg.game = null; save(); draw();
  $('again').focus({ preventScroll: true });
}
function menu() {
  phase = 'menu'; settingsOpen = false; g = null; grid = DEMO; mark = 'ok';
  draw();
}
function resume() {
  g = cfg.game; grid = g.grid;
  g.figure ??= 'line'; // saved by an older version
  Object.assign(cfg, g.setup); // so that "play again" repeats the same kind of game
  places = placesFor(figuresOf(g));
  if (g.done) nextCard(); else search();
}

/* ---------- drawing ---------- */
// Small picture of a figure
function icon(cells) {
  const top = Math.min(...cells.map(([r]) => r)), left = Math.min(...cells.map(([, c]) => c));
  const n = Math.max(...cells.map(([r, c]) => Math.max(r - top, c - left))) + 1;
  const e = el('span', { className: 'fig' });
  e.style.setProperty('--n', n);
  e.setAttribute('aria-hidden', true);
  for (let i = 0; i < n * n; i++)
    e.append(el('i', { className: cells.some(([r, c]) => (r - top) * n + c - left === i) ? 'on' : '' }));
  return e;
}
const icons = (setting) => { const f = figuresOf(setting); return f[0].length === 3 ? f.map(icon) : []; };
function drawFigure() {
  places = cfg.figure !== 'custom' || cfg.drawn.length === 3 ? placesFor(figuresOf(cfg)) : [];
  // Example on the board: 32 if the figure allows it, else the first place that fits.
  const found = solutions(DEMO, 32, places);
  const ex = found.find((s) => String(s.line) === '23,24,25') ?? found[0]
    ?? (places.length ? { line: places[0], eq: equations(...places[0].map((i) => DEMO[i]))[0] } : null);
  sel = ex ? ex.line : [];
  $('intro').textContent = `${cfg.figure === 'line' ? t().findLine : t().find} ${t().intro(format(ex ? ex.eq : equations(5, 7, 3)[1]))}`;
  seg('figures', 'figure', ['line', 'corner', 'knight', 'custom'].map((f) => [f, t()[f], f === 'custom' ? [] : icons({ figure: f })]));
  $('drawBox').hidden = cfg.figure !== 'custom';
  $('drawGrid').replaceChildren(...Array.from({ length: DRAW * DRAW }, (_, i) => {
    const b = el('button', { type: 'button', onclick: () => {
      // a fourth square replaces the oldest one
      cfg.drawn = cfg.drawn.includes(i) ? cfg.drawn.filter((x) => x !== i) : [...cfg.drawn, i].slice(-3);
      save(); draw(); $('drawGrid').children[i].focus();
    } });
    b.setAttribute('aria-label', t().cell(Math.floor(i / DRAW) + 1, (i % DRAW) + 1));
    b.setAttribute('aria-pressed', cfg.drawn.includes(i));
    return b;
  }));
  $('start').disabled = $('done').disabled = !places.length;
}
function seg(id, key, options) {
  $(id).replaceChildren(...options.map(([value, text, pictures = []]) => {
    const b = el('button', { type: 'button', textContent: text, onclick: () => { cfg[key] = value; save(); draw(); $(id).querySelector('[aria-pressed=true]').focus(); } });
    b.append(...pictures);
    b.setAttribute('aria-pressed', cfg[key] === value);
    return b;
  }));
}
function drawMenu() {
  drawFigure();
  $('how').textContent = t().how;
  seg('counts', 'count', [[5, 5], [10, 10], [20, 20], [0, t().open]]);
  seg('ranges', 'range', [[20, t().upTo(20)], [50, t().upTo(50)], ['all', t().allRange]]);
  $('naturalBox').hidden = $('full').hidden = cfg.range !== 'all';
  $('natural').checked = cfg.natural;
  seg('levels', 'level', ['any', 'easy', 'medium', 'hard'].map((l) => [l, t()[l]]));
  $('levelInfo').textContent = t().levelInfo[cfg.level];
  $('names').replaceChildren(...cfg.names.map((v, i) => {
    const f = el('input', { id: 'name' + i, value: v, placeholder: t().player(i + 1), maxLength: 20, autocomplete: 'off', oninput: () => { cfg.names[i] = f.value; save(); } });
    f.setAttribute('aria-label', t().player(i + 1));
    f.onkeydown = (e) => { // Enter goes to the next name instead of starting the game
      if (e.key === 'Enter') { e.preventDefault(); ($('name' + (i + 1)) || $('more')).focus(); }
    };
    const x = el('button', { type: 'button', className: 'quiet', textContent: '×', disabled: cfg.names.length <= 1, onclick: () => { cfg.names.splice(i, 1); save(); draw(); $('more').focus(); } });
    x.setAttribute('aria-label', t().remove(label(cfg.names, i)));
    return el('div', {}, f, x);
  }));
  $('more').disabled = cfg.names.length >= MAX_GROUPS;
  $('resume').hidden = !cfg.game;
  const c = cfg, info = [
    c.figure !== NORMAL.figure && t()[c.figure], c.count !== NORMAL.count && t().nCards(c.count),
    c.range !== NORMAL.range && (c.range !== 'all' ? t().upTo(c.range) : c.natural ? t().upTo(90) : '−8 – 90'),
    c.level !== NORMAL.level && t()[c.level],
  ].filter(Boolean);
  $('changed').hidden = !info.length;
  $('changed').textContent = `${t().changed} ${info.join(', ')}`;
}
function drawPlay() {
  const shown = phase === 'reveal';
  $('progress').textContent = t().card(g.n, g.total);
  $('figure').hidden = g.figure === 'line';
  $('figure').replaceChildren(...icons(g));
  $('figure').setAttribute('aria-label', `${t().figure}: ${t()[g.figure]}`);
  $('target').textContent = num(g.target);
  $('msg').textContent = msg();
  const all = shown ? solutions(grid, g.target, places) : [];
  $('found').replaceChildren(...(all.length > 1 ? [t().all, ...all.map(({ line, eq }) => {
    const b = el('button', { type: 'button', textContent: format(eq).split(' =')[0], onclick: () => {
      sel = [...line]; drawBoard();
      for (const x of $('found').querySelectorAll('button')) x.setAttribute('aria-pressed', x === b);
    } });
    b.setAttribute('aria-pressed', String(line) === String(findLine(sel, places)));
    return b;
  })] : []));
  $('scores').className = g.names.length > 6 ? 'many' : '';
  $('scores').replaceChildren(...g.points.map((p, i) => {
    const b = el('button', { type: 'button', disabled: shown && g.who < 0, onclick: () => declare(i) }, el('span', { textContent: name(i) }), el('b', { textContent: p }));
    b.setAttribute('aria-pressed', g.who === i);
    b.style.setProperty('--c', COLORS[i % COLORS.length]);
    return b;
  }));
  $('move').hidden = !shown || g.who < 0 || g.names.length < 2;
  $('next').hidden = !shown;
  $('next').textContent = g.total && g.n >= g.total ? t().finish : t().next;
  $('give').hidden = shown;
}
function drawEnd() {
  const top = Math.max(...g.points);
  const winners = g.points.flatMap((p, i) => p === top ? [name(i)] : []);
  $('endTitle').textContent = !top ? t().noWin : winners.length > 1 ? t().tie(winners.join(', ')) : t().wins(winners[0]);
  $('ranking').replaceChildren(...g.points.map((p, i) => [p, i]).sort((a, b) => b[0] - a[0]).map(([p, i]) =>
    el('li', {}, el('span', { textContent: name(i) }), el('b', { textContent: t().pts(p) }))));
}
function draw() {
  document.documentElement.lang = cfg.lang;
  $('lang').textContent = t().other; $('lang').lang = cfg.lang === 'de' ? 'en' : 'de';
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t()[e.dataset.t];
  $('credit').textContent = t().credit;
  $('menu').hidden = phase !== 'menu' || settingsOpen;
  $('settings').hidden = phase !== 'menu' || !settingsOpen;
  $('gear').hidden = phase !== 'menu';
  $('gear').setAttribute('aria-label', t().settings);
  $('gear').setAttribute('aria-expanded', settingsOpen);
  $('end').hidden = phase !== 'end';
  $('play').hidden = phase === 'menu' || phase === 'end';
  document.body.classList.toggle('playing', !$('play').hidden);
  if (phase === 'menu') drawMenu(); else if (phase === 'end') drawEnd(); else drawPlay();
  drawBoard();
}

$('menu').onsubmit = (e) => { e.preventDefault(); start(); };
$('resume').onclick = resume;
$('gear').onclick = $('done').onclick = () => {
  if (settingsOpen && !places.length) return; // the drawing is not finished
  settingsOpen = !settingsOpen; draw(); scrollTo(0, 0);
  $('gear').focus();
};
$('normal').onclick = () => { Object.assign(cfg, NORMAL); save(); draw(); };
$('natural').onchange = () => { cfg.natural = $('natural').checked; save(); };
$('more').onclick = () => { cfg.names.push(''); save(); draw(); $('name' + (cfg.names.length - 1)).focus(); };
$('lang').onclick = () => { cfg.lang = cfg.lang === 'de' ? 'en' : 'de'; save(); draw(); };
$('next').onclick = nextCard;
$('give').onclick = nobody;
$('quit').onclick = finish; $('back').onclick = menu; $('again').onclick = start;
addEventListener('keydown', (e) => {
  if (/^[1-9]$/.test(e.key) && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && (phase === 'search' || phase === 'reveal')) declare(+e.key - 1);
});
menu();
