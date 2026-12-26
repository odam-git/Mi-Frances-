// Mi Inglés: reglas de la app sin pantalla (respuestas, repasos, sesiones y respaldo).
const START = '2027-01-04';
const DAYS = [
  { id: 'lun', name: 'Lunes', wd: 1, min: 15, what: 'Gramática y 5 palabras nuevas' },
  { id: 'mar', name: 'Martes', wd: 2, min: 15, what: 'Hablas con Claude' },
  { id: 'mie', name: 'Miércoles', wd: 3, min: 15, what: 'Lectura y otras 5 palabras' },
  { id: 'jue', name: 'Jueves', wd: 4, min: 15, what: 'Hablas con Claude' },
  { id: 'dom', name: 'Domingo', wd: 7, min: 30, what: 'Repasas y escribes' }
];
// Días que pasan antes de volver a preguntar una palabra, según las veces que la has recordado.
const GAPS = [1, 1, 3, 7, 14, 30];

const pad = (n) => String(n).padStart(2, '0');
const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const toDate = (key) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (key, n) => { const d = toDate(key); d.setDate(d.getDate() + n); return dayKey(d); };
const daysBetween = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);

const SHORT = [
  [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'],
  [/\b(you|we|they)'re\b/g, '$1 are'], [/\b(i|you|we|they)'ve\b/g, '$1 have'], [/\b(i|you|he|she|it|we|they)'ll\b/g, '$1 will']
];
/** Deja igual lo que solo cambia por mayúsculas, puntuación o contracciones. */
function norm(s) {
  let t = String(s).toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [re, to] of SHORT) t = t.replace(re, to);
  return t.replace(/[^a-z0-9' ]/g, ' ').replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/** 'si', 'casi' (error de dedo) o 'no'. slack: errores permitidos según el largo. */
function check(input, accepts, slack) {
  const g = norm(input);
  if (!g) return 'no';
  const targets = accepts.map(norm);
  if (targets.includes(g)) return 'si';
  if (slack && targets.some((t) => lev(t, g) <= slack(t.length))) return 'casi';
  return 'no';
}
const wordSlack = (n) => (n >= 9 ? 2 : n >= 5 ? 1 : 0);
const phraseSlack = (n) => Math.max(1, Math.floor(n * 0.08));

/** Pista: primera letra y tamaño de cada palabra. */
const hint = (s) => s.split(' ').map((w) => w[0] + ' _'.repeat(w.length - 1)).join('   ');

function freshState() {
  return { v: 1, route: null, test: null, efset: '', cards: {}, done: {}, cur: null, texts: {}, goals: {}, lastBackup: null, accent: 'en-US' };
}
const cardInfo = (id) => {
  const [k, a, b] = id.split(':');
  if (k === 'b') { const w = BASE[+a]; return w && { base: true, en: w[0], es: w[1], accept: [w[0]] }; }
  const w = WORDS[+a] && WORDS[+a][+b];
  return w && { en: w[0], es: w[1], accept: [w[0], ...w[2]], ex: w[3], exEs: w[4] };
};
const dueCards = (st, today) => Object.keys(st.cards).filter((id) => st.cards[id].d <= today && cardInfo(id))
  .sort((a, b) => (st.cards[a].d < st.cards[b].d ? -1 : st.cards[a].d > st.cards[b].d ? 1 : st.cards[a].b - st.cards[b].b));
/** Palabras del programa recordadas al menos una vez en un día posterior al que se aprendieron. */
const remembered = (st) => Object.keys(st.cards).filter((id) => id[0] === 'w' && st.cards[id].b >= 2).length;

function learn(st, id, ok, today) {
  if (st.cards[id]) return;
  const known = id[0] === 'b' && ok;
  st.cards[id] = { b: known ? 3 : 1, d: addDays(today, known ? GAPS[3] : 1) };
}
function grade(st, id, result, today) {
  const c = st.cards[id];
  if (!c) return;
  if (result === 'no') c.b = 1;
  else if (result !== 'pista') c.b = Math.min(c.b + 1, GAPS.length - 1);
  c.d = addDays(today, result === 'pista' ? 1 : GAPS[c.b]);
}

/** Pasos de una sesión. w: semana 1 a 4. */
function buildSession(st, w, day, today) {
  const steps = [];
  const put = (k, x) => steps.push(Object.assign({ k }, x));
  const wi = w - 1;
  if (day === 'mar' || day === 'jue') { put('talk'); return steps; }
  dueCards(st, today).slice(0, day === 'dom' ? 20 : 12).forEach((id) => put('rev', { id }));
  if (day === 'dom') { put('write'); return steps; }
  const half = day === 'lun' ? 0 : 1;
  if (st.route === 'A') {
    const from = (wi * 2 + half) * 6;
    for (let i = from; i < from + 6; i++) if (!st.cards['b:' + i]) put('base', { id: 'b:' + i });
  }
  const ids = [0, 1, 2, 3, 4].map((i) => `w:${wi}:${half * 5 + i}`);
  ids.forEach((id) => put('new', { id }));
  ids.forEach((id) => put('pick', { id }));
  if (day === 'lun') {
    put('rule');
    for (let i = 0; i < 8; i++) put('ex', { s: 'g', n: i });
    put('say', { n: 0 }); put('say', { n: 1 });
  } else {
    put('read');
    for (let i = 0; i < 6; i++) put('ex', { s: 'r', n: i });
    put('sayw', { id: ids[0] }); put('sayw', { id: ids[4] });
  }
  ids.forEach((id) => put('type', { id }));
  return steps;
}

/** Semana del calendario: 0 antes de empezar, 5 cuando ya pasaron las cuatro. */
function weekOf(today) {
  const n = daysBetween(START, today);
  return n < 0 ? 0 : Math.min(5, Math.floor(n / 7) + 1);
}
/** Qué toca hoy y qué quedó pendiente. */
function agenda(st, today) {
  const wk = weekOf(today);
  const wd = toDate(today).getDay() || 7;
  const isDone = (w, d) => !!st.done[w + '-' + d];
  const day = wk >= 1 && wk <= 4 ? DAYS.find((d) => d.wd === wd) : null;
  const now = day && !isDone(wk, day.id) ? { w: wk, d: day.id } : null;
  const pending = [];
  for (let w = 1; w <= Math.min(4, wk); w++) for (const d of DAYS) if ((w < wk || d.wd < wd) && !isDone(w, d.id)) pending.push({ w, d: d.id });
  return { wk, wd, now, pending, doneToday: !!day && !now, free: wk >= 1 && wk <= 4 && !day };
}

function scoreTest(answers) {
  const by = { A1: 0, A2: 0, B1: 0 };
  TEST.forEach((q, i) => { if (answers[i] === q[4]) by[q[0]]++; });
  return { by, total: by.A1 + by.A2 + by.B1, route: by.A1 >= 3 && by.A2 >= 4 && by.B1 >= 3 ? 'B' : 'A' };
}

const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
/** Revisa un respaldo antes de tocar los datos. Devuelve el estado limpio o lanza un error con el motivo. */
function readBackup(text) {
  let j;
  try { j = JSON.parse(text); } catch (e) { throw new Error('Ese archivo no es un respaldo de Mi Inglés.'); }
  if (!isObj(j) || j.app !== 'mi-ingles' || !isObj(j.state)) throw new Error('Ese archivo no es un respaldo de Mi Inglés.');
  const s = j.state;
  if (s.v !== 1) throw new Error('Ese respaldo es de una versión más nueva de la app.');
  const out = freshState();
  const key = /^\d{4}-\d{2}-\d{2}$/;
  if (s.route === 'A' || s.route === 'B') out.route = s.route;
  if (isObj(s.test) && Number.isFinite(s.test.total)) out.test = { total: s.test.total };
  if (['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(s.efset)) out.efset = s.efset;
  if (isObj(s.cards)) for (const id of Object.keys(s.cards)) {
    const c = s.cards[id];
    if (/^(b:\d+|w:\d:\d)$/.test(id) && cardInfo(id) && isObj(c) && Number.isInteger(c.b) && c.b >= 0 && c.b < GAPS.length && key.test(c.d)) out.cards[id] = { b: c.b, d: c.d };
  }
  if (isObj(s.done)) for (const id of Object.keys(s.done)) {
    const d = s.done[id];
    if (/^[1-4]-(lun|mar|mie|jue|dom)$/.test(id) && isObj(d) && key.test(d.at)) out.done[id] = { at: d.at, ok: +d.ok || 0, total: +d.total || 0, how: ['bien', 'regular', 'costo'].includes(d.how) ? d.how : undefined };
  }
  if (isObj(s.texts)) for (const w of ['1', '2', '3', '4']) if (typeof s.texts[w] === 'string') out.texts[w] = s.texts[w].slice(0, 5000);
  if (isObj(s.goals)) for (const g of ['habla', 'correo']) if (s.goals[g] === true) out.goals[g] = true;
  if (key.test(s.lastBackup || '')) out.lastBackup = s.lastBackup;
  if (s.accent === 'en-GB') out.accent = 'en-GB';
  return out;
}
const writeBackup = (st) => JSON.stringify({ app: 'mi-ingles', at: new Date().toISOString(), state: Object.assign({}, st, { cur: null }) });
