// Mi Inglés: pantallas. Sin librerías ni servidor; el avance se guarda solo en este teléfono.
const KEY = 'mi-ingles:v1';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const en = (s) => `<span lang="en">${esc(s)}</span>`;
const now = () => dayKey(new Date());
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// ---------- Guardar ----------
let st = freshState();
let saveFailed = false;
try { const raw = localStorage.getItem(KEY); if (raw) st = Object.assign(freshState(), JSON.parse(raw)); } catch (e) { saveFailed = true; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(st)); saveFailed = false; } catch (e) { saveFailed = true; }
}

// ---------- Voz ----------
let voices = [];
let speaking = null;
const hasSpeech = 'speechSynthesis' in window;
const loadVoices = () => { if (hasSpeech) voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)); };
loadVoices();
if (hasSpeech && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', loadVoices);
function pickVoice() {
  const same = voices.filter((v) => v.lang.replace('_', '-').toLowerCase() === st.accent.toLowerCase());
  const list = same.length ? same : voices;
  return list.find((v) => /premium|enhanced|mejorada/i.test(v.name + v.voiceURI)) || list.find((v) => v.default) || list[0] || null;
}
function speak(text, slow) {
  if (!hasSpeech) return;
  if (!voices.length) loadVoices();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) u.voice = v;
  u.lang = v ? v.lang : st.accent;
  u.rate = slow ? 0.6 : 0.9;
  speaking = u; // iOS corta el audio si nadie conserva la referencia
  speechSynthesis.speak(u);
}
const audioBtns = (text) => hasSpeech
  ? `<span class="audio"><button type="button" class="btn small" data-a="say" data-t="${esc(text)}">Escuchar</button><button type="button" class="btn small" data-a="say" data-slow="1" data-t="${esc(text)}">Más lento</button></span>`
  : '';

// ---------- Grabación ----------
let rec = null;
let recUrl = null;
async function toggleRec() {
  if (rec) { rec.stop(); return; }
  if (!window.MediaRecorder || !navigator.mediaDevices) { V.recMsg = 'Este navegador no puede grabar. Repite la frase en voz alta.'; return draw(); }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const type = ['audio/mp4', 'audio/webm'].find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    const r = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const parts = [];
    r.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    r.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      rec = null;
      dropRec();
      if (parts.length) recUrl = URL.createObjectURL(new Blob(parts, { type: r.mimeType || 'audio/mp4' }));
      draw();
    };
    if (hasSpeech) speechSynthesis.cancel();
    r.start();
    rec = r;
    V.recMsg = '';
  } catch (e) {
    V.recMsg = 'No hay permiso para usar el micrófono. Puedes repetir la frase en voz alta y seguir.';
  }
  draw();
}
const dropRec = () => { if (recUrl) URL.revokeObjectURL(recUrl); recUrl = null; };

// ---------- Estado de pantalla ----------
let tab = 'hoy';
let V = {}; // lo temporal del paso actual
let sheet = null; // aviso que pide confirmar
let toast = '';
const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const wk = (w) => WEEKS[w - 1];
const lesson = (w) => wk(w)[st.route || 'A'];
const dayOf = (d) => DAYS.find((x) => x.id === d);
const inSession = () => !!st.cur && V.open;

// ---------- Sesión ----------
function start(w, d) {
  if (!st.cur || st.cur.w !== w || st.cur.d !== d) st.cur = { w, d, steps: buildSession(st, w, d, now()), i: 0, ok: 0, total: 0 };
  resume();
}
function resume() {
  // Si cerraste después de contestar, sigue en el paso siguiente.
  while (st.cur.i < st.cur.steps.length && st.cur.steps[st.cur.i].done) st.cur.i++;
  enter();
}
function hush() {
  if (hasSpeech) speechSynthesis.cancel();
  dropRec();
  if (rec) { rec.onstop = null; rec.stream.getTracks().forEach((t) => t.stop()); rec = null; }
}
function enter() {
  hush();
  V = { open: true };
  const s = st.cur.steps[st.cur.i];
  save();
  if (s) {
    if (s.k === 'new') speak(cardInfo(s.id).en);
    if (s.k === 'pick' || s.k === 'base') { V.opts = options(s.id); if (s.k === 'pick') speak(cardInfo(s.id).en); }
    if (s.k === 'rev' && s.id[0] === 'b') V.opts = options(s.id);
    if (s.k === 'ex') {
      const e = exOf(s);
      if (e[0] === 'c') V.opts = shuffle(e[3].map((t, i) => ({ t, ok: i === e[4] })));
      if (e[0] === 'o') { V.bank = tokens(e[1]); V.put = []; }
      if (e[0] === 'd') speak(e[1]);
    }
  }
  draw();
  scrollTo(0, 0);
  const box = $('#ans');
  if (box && !ios) box.focus();
}
const exOf = (s) => (s.s === 'g' ? lesson(st.cur.w).gx : lesson(st.cur.w).r.q)[s.n];
function tokens(sentence) {
  const list = sentence.replace(/[.?!]$/, '').split(' ').map((t, i) => ({ t: i === 0 && t !== 'I' && t !== 'Peter' ? t[0].toLowerCase() + t.slice(1) : t, i }));
  let mix = shuffle(list);
  for (let n = 0; n < 5 && mix.every((x, i) => x.i === i); n++) mix = shuffle(list);
  return mix;
}
function options(id) {
  const me = cardInfo(id);
  const pool = id[0] === 'b' ? BASE.map((b) => b[1]) : WORDS[+id.split(':')[1]].map((w) => w[1]);
  const wrong = shuffle(pool.filter((t) => t !== me.es)).slice(0, 3);
  return shuffle([{ t: me.es, ok: true }, ...wrong.map((t) => ({ t, ok: false }))]);
}
/** Registra la respuesta del paso actual. */
function answer(result, given) {
  if (V.res) return;
  const s = st.cur.steps[st.cur.i];
  V.res = result;
  V.given = given;
  s.done = true;
  const good = result === 'si' || result === 'casi' || result === 'pista';
  if (!s.again) {
    st.cur.total++;
    if (good) st.cur.ok++;
    if (s.k === 'rev') grade(st, s.id, result, now());
    if (s.k === 'base' || s.k === 'type') learn(st, s.id, good, now());
    if (!good && s.k !== 'base') st.cur.steps.splice(againAt(), 0, Object.assign({}, s, { again: true, done: false }));
  }
  save();
  draw();
  const c = $('#next');
  if (c) c.focus({ preventScroll: true });
}
/** Lo que falló vuelve unos pasos después, dentro del mismo bloque. */
function againAt() {
  const { steps, i } = st.cur;
  let j = i + 1;
  while (j < steps.length && steps[j].k === steps[i].k && j < i + 4) j++;
  return j;
}
function next() {
  st.cur.steps[st.cur.i].done = true;
  st.cur.i++;
  enter();
}
function finish(how) {
  const c = st.cur;
  st.done[c.w + '-' + c.d] = { at: now(), ok: c.ok, total: c.total, how };
  st.cur = null;
  V = {};
  tab = 'hoy';
  toast = 'Sesión guardada.';
  save();
  draw();
  scrollTo(0, 0);
}

// ---------- Vistas de la sesión ----------
const VERDICT = { si: 'Correcto', casi: 'Casi: cuida la escritura', pista: 'Correcto, con pista', no: 'Todavía no' };
const contBtn = (t) => `<button class="btn main" id="next" data-a="next">${t || 'Continuar'}</button>`;
const panel = (title, body) => `<div class="result ${V.res === 'no' ? 'bad' : V.res === 'si' ? 'ok' : 'mid'}" role="status"><strong>${title}</strong>${body}</div>${contBtn()}`;
const optsHtml = (lang) => `<div class="opts">${V.opts.map((o, i) => `<button class="opt ${V.res ? (o.ok ? 'right' : V.given === i ? 'wrong' : '') : ''}" ${lang ? `lang="${lang}"` : ''} data-a="opt" data-i="${i}" ${V.res ? 'disabled' : ''}>${esc(o.t)}</button>`).join('')}</div>`;
const field = (label, ph) => `<form data-f="ans"><label for="ans">${label}</label><input id="ans" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${ph || ''}" value="${esc(V.draft || '')}" ${V.res ? 'readonly' : ''}>${V.res ? '' : '<button class="btn main">Comprobar</button>'}</form>`;
const wordCard = (c) => `<p class="big">${en(c.en)}</p><p>${esc(c.es)}</p>${c.ex ? `<p class="example">${en(c.ex)}<br><small>${esc(c.exEs)}</small></p>` : ''}`;

const STEP = {
  rev(s) {
    const c = cardInfo(s.id);
    if (c.base) return `<p class="kick">Repaso</p><h1>${en(c.en)}</h1>${audioBtns(c.en)}<p>¿Qué significa?</p>${optsHtml()}${V.res ? panel(VERDICT[V.res], `<p>${en(c.en)}: ${esc(c.es)}</p>`) : ''}`;
    return `<p class="kick">Repaso</p><h1>${esc(c.es)}</h1>${V.hint && !V.res ? `<p class="hint" lang="en">${esc(hint(c.en))}</p>` : ''}${field('Escríbelo en inglés')}${V.res
      ? panel(VERDICT[V.res], wordCard(c) + audioBtns(c.en))
      : `<div class="row">${V.hint ? '' : '<button class="btn" data-a="hint">Dame una pista</button>'}<button class="btn" data-a="giveup">No me acuerdo</button></div>`}`;
  },
  base(s) {
    const c = cardInfo(s.id);
    return `<p class="kick">¿Ya la sabes?</p><h1>${en(c.en)}</h1>${audioBtns(c.en)}${optsHtml()}${V.res ? panel(V.res === 'si' ? 'Ya la sabes' : 'La repasamos mañana', `<p>${en(c.en)}: ${esc(c.es)}</p>`) : ''}`;
  },
  new(s) {
    const c = cardInfo(s.id);
    return `<p class="kick">Palabra nueva</p><h1>${en(c.en)}</h1><p class="mean">${esc(c.es)}</p>${audioBtns(c.en)}<div class="card"><p>${en(c.ex)}</p><p><small>${esc(c.exEs)}</small></p>${audioBtns(c.ex)}</div><p class="tip">Dila en voz alta dos veces.</p>${contBtn()}`;
  },
  pick(s) {
    const c = cardInfo(s.id);
    return `<p class="kick">Escucha y elige</p><h1>${V.res || V.show || !hasSpeech ? en(c.en) : '¿Qué oyes?'}</h1>${audioBtns(c.en)}${optsHtml()}${V.res ? panel(VERDICT[V.res], `<p>${en(c.en)}: ${esc(c.es)}</p>`) : (hasSpeech && !V.show ? '<button class="btn" data-a="show">No se oye, muéstrala escrita</button>' : '')}`;
  },
  type(s) {
    const c = cardInfo(s.id);
    return `<p class="kick">Ahora sin ver</p><h1>${esc(c.es)}</h1>${field('Escríbelo en inglés')}${V.res ? panel(VERDICT[V.res], wordCard(c) + audioBtns(c.en)) : '<button class="btn" data-a="giveup">No me acuerdo</button>'}`;
  },
  rule() {
    const g = lesson(st.cur.w).g;
    return `<p class="kick">La regla de la semana</p><h1>${esc(g.title)}</h1><ul class="points">${g.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>${g.ex.map(([a, b]) => `<div class="card"><p>${en(a)}</p><p><small>${esc(b)}</small></p>${audioBtns(a)}</div>`).join('')}<p><a href="${g.link}" target="_blank" rel="noopener">Ver la lección completa del British Council</a></p>${contBtn('Practicar')}`;
  },
  read() {
    const r = lesson(st.cur.w).r;
    return `<p class="kick">Lectura</p><h1>${esc(r.title)}</h1><p class="tip">Léela una vez sin ayuda. Después abre el vocabulario y léela otra vez.</p><div class="card reading" lang="en">${r.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div>${audioBtns(r.text.join(' '))}<details><summary>Vocabulario</summary><p>${esc(r.gloss)}</p></details><p><a href="${r.link}" target="_blank" rel="noopener">Otra lectura del tema en el British Council</a></p>${contBtn('Responder preguntas')}`;
  },
  ex(s) {
    const e = exOf(s);
    const text = s.s === 'r' ? `<details><summary>Volver a ver la lectura</summary><div class="reading" lang="en">${lesson(st.cur.w).r.text.map((p) => `<p>${esc(p)}</p>`).join('')}</div></details>` : '';
    const right = e[0] === 'c' ? (e[1].includes('___') ? e[1].replace('___', e[3][e[4]]) : e[3][e[4]]) : e[0] === 'w' ? e[1].replace(/___( \([a-z]+\))?/, e[3][0]) : e[1];
    const fixed = right[0].toUpperCase() + right.slice(1);
    const done = () => panel(VERDICT[V.res], `<p>${en(fixed)}</p>${e[2] ? `<p><small>${esc(e[2])}</small></p>` : ''}<p>${esc(e[0] === 'c' ? e[5] : e[0] === 'w' ? e[4] : e[3])}</p>${audioBtns(fixed.replace(/^«.*?» /, ''))}`);
    const kick = `<p class="kick">${s.again ? 'Otra vez' : s.s === 'g' ? 'Ejercicio' : 'Sobre la lectura'}</p>`;
    if (e[0] === 'c') return `${kick}<h2>${en(e[1])}</h2><p><small>${esc(e[2])}</small></p>${optsHtml('en')}${V.res ? done() : ''}${text}`;
    if (e[0] === 'w') return `${kick}<h2>${en(e[1])}</h2><p><small>${esc(e[2])}</small></p>${field('Escribe lo que falta')}${V.res ? done() : '<button class="btn" data-a="giveup">No sé</button>'}${text}`;
    if (e[0] === 'o') return `${kick}<h2>${esc(e[2])}</h2><p>Toca las palabras en orden.</p><div class="line" aria-label="Tu frase" lang="en">${V.put.map((t, i) => `<button class="tok" data-a="unput" data-i="${i}" ${V.res ? 'disabled' : ''}>${esc(t.t)}</button>`).join('') || '&nbsp;'}</div><div class="bank" lang="en">${V.bank.map((t, i) => `<button class="tok" data-a="put" data-i="${i}">${esc(t.t)}</button>`).join('')}</div>${V.res ? done() : `<button class="btn main" data-a="order" ${V.bank.length ? 'disabled' : ''}>Comprobar</button>`}`;
    return `${kick}<h2>Escucha y escribe la frase</h2>${audioBtns(e[1])}${V.show || !hasSpeech ? `<p>${esc(e[2])}</p>` : ''}${field('Escríbela en inglés')}${V.res ? done() : `<div class="row">${V.show || !hasSpeech ? '' : '<button class="btn" data-a="show">Ver qué significa</button>'}<button class="btn" data-a="giveup">No la entiendo</button></div>`}`;
  },
  say(s) { const [a, b] = lesson(st.cur.w).say[s.n]; return sayView(a, b); },
  sayw(s) { const c = cardInfo(s.id); return sayView(c.ex, c.exEs); },
  talk() {
    const { w, d } = st.cur;
    const L = lesson(w);
    const qs = L.talk[d === 'mar' ? 0 : 1];
    const ask = `Inglés, semana ${w}. Hazme cinco preguntas en inglés, despacio, sobre este tema: ${wk(w).topic.toLowerCase()}. Corrígeme máximo dos errores por respuesta y explícame en español.`;
    return `<p class="kick">Hablas con Claude</p><h1>${esc(wk(w).topic)}</h1>
      <div class="card"><p>Abre la llamada antes de arrancar el coche y di:</p><p class="quote">${esc(ask)}</p><button class="btn" data-a="copy" data-t="${esc(ask)}">Copiar la frase</button></div>
      <h2>Lo que puede salir</h2><ol class="qs">${qs.map((q) => { const [a, b] = q.split('|'); return `<li>${en(a)}<br><small>${esc(b)}</small> ${audioBtns(a)}</li>`; }).join('')}</ol>
      <h2>Frases que te ayudan</h2><ul class="points" lang="en">${L.help.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      <h2>¿Cómo te fue?</h2><div class="row three"><button class="btn" data-a="talked" data-h="bien">Bien</button><button class="btn" data-a="talked" data-h="regular">Regular</button><button class="btn" data-a="talked" data-h="costo">Me costó</button></div>`;
  },
  write() {
    const w = st.cur.w;
    const t = lesson(w).write;
    const v = st.texts[w] || '';
    return `<p class="kick">Escribes</p><h1>${esc(wk(w).title)}</h1><p>${esc(t.task)}</p>
      <label for="txt">Tu texto en inglés</label><textarea id="txt" lang="en" rows="9" autocapitalize="sentences">${esc(v)}</textarea><p id="count" class="tip">${countWords(v)}</p>
      <button class="btn main" data-a="copytext">Copiar para que Claude lo corrija</button>
      <details><summary>Ver un ejemplo</summary><p lang="en">${esc(t.model)}</p></details>
      ${t.link ? `<p><a href="${t.link}" target="_blank" rel="noopener">Ver el modelo del British Council</a></p>` : ''}
      <button class="btn" id="next" data-a="next">Terminar</button>`;
  }
};
const countWords = (v) => { const n = (v.trim().match(/\S+/g) || []).length; return n === 1 ? '1 palabra. Se guarda solo.' : `${n} palabras. Se guarda solo.`; };
function sayView(a, b) {
  return `<p class="kick">Repite en voz alta</p><h1>${en(a)}</h1><p><small>${esc(b)}</small></p>${audioBtns(a)}
    <button class="btn ${rec ? 'live' : ''}" data-a="rec">${rec ? 'Detener' : recUrl ? 'Grabar otra vez' : 'Grabarme'}</button>
    ${recUrl ? `<p>Escúchate y compara con el modelo:</p><audio controls src="${recUrl}"></audio>` : ''}${V.recMsg ? `<p class="tip" role="status">${esc(V.recMsg)}</p>` : ''}
    <p class="tip">Tu voz no se guarda ni se califica.</p>${contBtn()}`;
}
function sessionView() {
  const c = st.cur;
  const s = c.steps[c.i];
  const pct = Math.round((100 * c.i) / c.steps.length);
  const top = `<header class="sbar"><button class="btn small" data-a="leave">Salir</button><div class="meter" role="progressbar" aria-label="Avance de la sesión" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></header>`;
  if (s) return `${top}<main class="step">${STEP[s.k](s)}</main>`;
  const words = c.d === 'lun' || c.d === 'mie' ? '<p>Las 5 palabras nuevas vuelven a salir desde mañana.</p>' : '';
  return `${top}<main class="step"><p class="kick">Semana ${c.w}, ${dayOf(c.d).name.toLowerCase()}</p><h1>Terminaste la sesión</h1>${c.total ? `<p class="big">${c.ok} de ${c.total}</p><p>respuestas correctas al primer intento.</p>` : ''}${words}<button class="btn main" data-a="finish">Guardar y salir</button></main>`;
}

// ---------- Primera vez ----------
function testView() {
  if (V.t === undefined) {
    const inst = ios && !installed ? `<div class="card warn"><h2>Primero ponla en tu pantalla de inicio</h2><p>El avance que hagas en Safari no pasa al ícono. Toca el menú de Safari (las rayitas), Compartir y «Agregar a inicio». Luego abre Mi Inglés desde su ícono.</p></div>` : '';
    return `<main class="step"><p class="kick">Mi Inglés</p><h1>Inglés para tu trabajo, en sesiones cortas</h1><p>Contesta ${TEST.length} preguntas y te digo con qué ruta empezar. Si no sabes una, dilo: así sale mejor.</p>${inst}<button class="btn main" data-a="teststart">Empezar la prueba</button>
      <h2>¿Ya hiciste EF SET?</h2><p>Entonces elige tu ruta directo.</p><div class="row"><button class="btn" data-a="route" data-r="A">Salí A1 o A2</button><button class="btn" data-a="route" data-r="B">Salí B1 o más</button></div>
      <p><label class="btn file">Tengo un respaldo<input type="file" accept=".json,application/json" data-c="import"></label></p>${msg()}</main>`;
  }
  if (V.t < TEST.length) {
    const q = TEST[V.t];
    return `<header class="sbar"><div class="meter" role="progressbar" aria-label="Avance de la prueba" aria-valuenow="${V.t}" aria-valuemin="0" aria-valuemax="${TEST.length}"><i style="width:${(100 * V.t) / TEST.length}%"></i></div></header>
      <main class="step"><p class="kick">Pregunta ${V.t + 1} de ${TEST.length}</p><h1>${en(q[1])}</h1><div class="opts">${V.opts.map((o) => `<button class="opt" lang="en" data-a="testans" data-i="${o.i}">${esc(o.t)}</button>`).join('')}<button class="opt quiet" data-a="testans" data-i="-1">No sé</button></div></main>`;
  }
  const r = V.score;
  return `<main class="step"><p class="kick">Tu resultado</p><h1>Empieza con la Ruta ${r.route}</h1><p class="big">${r.total} de ${TEST.length}</p><p>${r.route === 'A' ? 'La Ruta A arma las bases: to be, presente y preguntas.' : 'La Ruta B da por sabidas las bases y trabaja con textos más largos.'}</p><p class="tip">Es una guía rápida, no un nivel oficial. Para eso haz EF SET, que es gratis.</p><button class="btn main" data-a="route" data-r="${r.route}">Usar la Ruta ${r.route}</button><button class="btn" data-a="route" data-r="${r.route === 'A' ? 'B' : 'A'}">Prefiero la Ruta ${r.route === 'A' ? 'B' : 'A'}</button></main>`;
}
function testQuestion() { V.opts = shuffle(TEST[V.t][3].map((t, i) => ({ t, i }))); }

// ---------- Pestañas ----------
const msg = () => (toast ? `<p class="toast" role="status">${esc(toast)}</p>` : '');
const strip = (w, hot) => `<ol class="strip">${DAYS.map((d) => `<li class="${st.done[w + '-' + d.id] ? 'done' : ''} ${hot === d.id ? 'hot' : ''}"><span>${d.name.slice(0, 3)}</span><b aria-label="${st.done[w + '-' + d.id] ? 'hecha' : 'sin hacer'}">${st.done[w + '-' + d.id] ? '✓' : ''}</b></li>`).join('')}</ol>`;
const sessCard = (x, label, main) => { const d = dayOf(x.d); return `<div class="card today"><p class="kick">${label}</p><h2>${d.what}</h2><p>Semana ${x.w}: ${esc(wk(x.w).title.toLowerCase())}. ${d.min} minutos.</p><button class="btn ${main ? 'main' : ''}" data-a="start" data-w="${x.w}" data-d="${x.d}">Empezar</button></div>`; };
const backupDue = () => Object.keys(st.done).length > 0 && (!st.lastBackup || daysBetween(st.lastBackup, now()) >= 7);

function hoyView() {
  const a = agenda(st, now());
  let h = '';
  if (ios && !installed) h += `<div class="card warn"><h2>Estás en Safari</h2><p>Lo que avances aquí no pasa al ícono. Toca el menú de Safari (las rayitas), Compartir y «Agregar a inicio». Luego sigue desde el ícono.</p></div>`;
  if (saveFailed) h += '<div class="card warn"><h2>No se está guardando tu avance</h2><p>El navegador no deja guardar. Cierra la navegación privada y abre la app desde su ícono.</p></div>';
  if (st.cur) h += `<div class="card today"><p class="kick">Te quedaste a la mitad</p><h2>${dayOf(st.cur.d).what}</h2><p>Semana ${st.cur.w}, ${dayOf(st.cur.d).name.toLowerCase()}. Paso ${Math.min(st.cur.i + 1, st.cur.steps.length)} de ${st.cur.steps.length}.</p><button class="btn main" data-a="resume">Seguir donde me quedé</button></div>`;
  const other = (x) => x && !(st.cur && st.cur.w === x.w && st.cur.d === x.d);
  if (a.wk === 0) h += `<div class="card today"><p class="kick">${daysBetween(now(), START) === 1 ? 'Falta 1 día' : `Faltan ${daysBetween(now(), START)} días`}</p><h2>Empiezas el lunes 4 de enero</h2><p>Antes, haz la prueba EF SET de 50 minutos.${st.done['1-lun'] ? '' : ' Si hoy tienes ganas, puedes adelantar la primera sesión.'}</p><p><a href="https://efset.org/ef-set-50" target="_blank" rel="noopener">Abrir EF SET</a></p>${other({ w: 1, d: 'lun' }) && !st.done['1-lun'] ? '<button class="btn" data-a="start" data-w="1" data-d="lun">Adelantar el lunes</button>' : ''}</div>`;
  else if (other(a.now)) h += sessCard(a.now, 'Hoy toca', !st.cur);
  else if (a.doneToday) h += '<div class="card"><h2>Listo por hoy</h2><p>Ya hiciste la sesión que tocaba.</p></div>';
  else if (a.free) h += '<div class="card"><h2>Hoy es día libre</h2><p>Viernes y sábado no hay sesión.</p></div>';
  const p = a.pending.filter(other)[0];
  if (p) h += `<div class="card"><p class="kick">${a.pending.length === 1 ? 'Quedó una pendiente' : `Quedaron ${a.pending.length} pendientes`}</p><p>${dayOf(p.d).name} de la semana ${p.w}: ${dayOf(p.d).what.toLowerCase()}.</p><button class="btn" data-a="start" data-w="${p.w}" data-d="${p.d}">Hacer esta</button><p class="tip">Si la semana está pesada, con martes y jueves basta.</p></div>`;
  if (a.wk === 5 && !a.pending.length) h += '<div class="card"><h2>Terminaste las cuatro semanas</h2><p>Revisa tus metas en Avance.</p></div>';
  if (backupDue()) h += '<div class="card"><h2>Haz tu respaldo</h2><p>Tu avance vive solo en este teléfono. Guárdalo una vez por semana.</p><button class="btn" data-a="export">Guardar respaldo</button></div>';
  const w = Math.min(4, Math.max(1, a.wk));
  return `<header class="head"><p class="kick">Ruta ${st.route}</p><h1>${a.wk === 0 ? 'Mi Inglés' : `Semana ${w}`}</h1><p>${esc(wk(w).topic)}</p>${strip(w, a.now && a.now.d)}</header>${msg()}${h}`;
}
function semanasView() {
  return `<header class="head"><h1>Semanas</h1><p>Puedes abrir cualquier sesión, también para repetirla.</p></header>${WEEKS.map((x, i) => {
    const w = i + 1;
    const L = lesson(w);
    return `<details class="card week" ${w === Math.min(4, Math.max(1, weekOf(now()))) ? 'open' : ''}><summary><b>${w}. ${esc(x.title)}</b><small>${x.dates}. ${DAYS.filter((d) => st.done[w + '-' + d.id]).length} de 5</small></summary>
      ${DAYS.map((d) => `<button class="sess ${st.done[w + '-' + d.id] ? 'done' : ''}" data-a="start" data-w="${w}" data-d="${d.id}"><span><b>${d.name}</b><br><small>${d.what}</small></span><i>${st.done[w + '-' + d.id] ? 'Hecha' : d.min + ' min'}</i></button>`).join('')}
      <p><small>Gramática: ${esc(L.g.title)}<br>Lectura: ${esc(L.r.title)}</small></p>
      <details><summary>Las 10 palabras</summary><ul class="words">${WORDS[i].map((z) => `<li>${en(z[0])}<small>${esc(z[1])}</small></li>`).join('')}</ul></details></details>`;
  }).join('')}`;
}
function avanceView() {
  const n = Object.keys(st.done).length;
  const rem = remembered(st);
  const app = Object.keys(st.done).filter((k) => /lun|mie|dom/.test(k)).length;
  const late = now() > '2027-01-31';
  const goal = (id, t) => `<label class="goal"><input type="checkbox" data-c="goal" data-g="${id}" ${st.goals[id] ? 'checked' : ''}><span>${t}</span></label>`;
  return `<header class="head"><h1>Avance</h1></header>
    <div class="nums"><div class="card"><p class="big">${rem}<small> de 40</small></p><p>palabras recordadas. La meta es 32.</p></div><div class="card"><p class="big">${n}<small> de 20</small></p><p>sesiones hechas.</p></div></div>
    <div class="card"><h2>Metas al 31 de enero</h2><p class="goal"><span>${rem >= 32 ? '✓ ' : ''}Recordar 32 de las 40 palabras: llevas ${rem}.</span></p>${goal('habla', 'Explico mi trabajo un minuto sin leer.')}${goal('correo', 'Escribo un correo de 5 líneas.')}</div>
    ${late ? `<div class="card"><h2>Decisión de febrero</h2><p>${app >= 8 ? `Hiciste ${app} sesiones en la app: vale la pena construir las semanas 5 a 12.` : `Hiciste ${app} sesiones en la app. El plan pedía 8 antes de construir más: primero revisa qué estorbó.`}</p></div>` : ''}
    <div class="card"><h2>Por semana</h2>${WEEKS.map((x, i) => `<p class="wk"><small>${i + 1}. ${esc(x.title)}</small></p>${strip(i + 1)}`).join('')}</div>`;
}
let offline = 'Revisando…';
async function checkOffline() {
  let t = 'Este navegador no permite usarla sin internet.';
  try {
    if ('caches' in window && 'serviceWorker' in navigator) {
      const names = (await caches.keys()).filter((k) => k.startsWith('mi-ingles-'));
      let ok = false;
      for (const k of names) { const c = await caches.open(k); if ((await c.match('./index.html')) && (await c.match('./content.js')) && (await c.match('./app.js'))) ok = true; }
      t = ok ? 'Lista para usarse sin internet.' : 'Todavía no. Ábrela una vez con internet y vuelve a revisar.';
    }
  } catch (e) { /* se queda el aviso */ }
  offline = t;
  const el = $('#offline');
  if (el) el.textContent = t;
}
function ajustesView() {
  loadVoices();
  const v = pickVoice();
  return `<header class="head"><h1>Ajustes</h1></header>${msg()}
    <div class="card"><h2>Tu ruta</h2><p>Ahora usas la Ruta ${st.route}. A es para nivel A1 o A2; B, para B1 o más.</p><button class="btn" data-a="swap">Cambiar a la Ruta ${st.route === 'A' ? 'B' : 'A'}</button>
      <label for="ef">Mi resultado en EF SET</label><select id="ef" data-c="ef"><option value="">Todavía no la hago</option>${['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map((l) => `<option ${st.efset === l ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
    <div class="card"><h2>Respaldo</h2><p>${st.lastBackup ? `Último respaldo: ${toDate(st.lastBackup).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}.` : 'Todavía no guardas ninguno.'} Si borras el ícono, el avance se puede perder.</p><button class="btn main" data-a="export">Guardar respaldo</button><label class="btn file">Recuperar un respaldo<input type="file" accept=".json,application/json" data-c="import"></label></div>
    <div class="card"><h2>Voz</h2><p>${!hasSpeech ? 'Este navegador no tiene voz.' : v ? `Voz en uso: ${esc(v.name)}.` : 'No encontré una voz en inglés. En el iPhone, abre Ajustes, entra a Accesibilidad y busca «Voces».'}</p><label for="ac">Acento</label><select id="ac" data-c="accent"><option value="en-US" ${st.accent === 'en-US' ? 'selected' : ''}>Estados Unidos</option><option value="en-GB" ${st.accent === 'en-GB' ? 'selected' : ''}>Reino Unido</option></select><button class="btn" data-a="say" data-t="Good morning. The report is ready.">Probar la voz</button><p class="tip">Si no se oye, quita el modo silencio del iPhone.</p></div>
    <div class="card"><h2>Sin internet</h2><p id="offline">${esc(offline)}</p><p class="tip">Las lecciones del British Council y EF SET sí necesitan conexión.</p></div>
    <div class="card"><h2>Tus datos</h2><p>Todo se queda en este teléfono. La app no manda nada a ningún lado.</p><button class="btn" data-a="wipe">Empezar de cero</button></div>`;
}
const TABS = [['hoy', 'Hoy', hoyView], ['semanas', 'Semanas', semanasView], ['avance', 'Avance', avanceView], ['ajustes', 'Ajustes', ajustesView]];

function draw() {
  const root = $('#app');
  let h;
  if (!st.route) h = testView();
  else if (inSession()) h = sessionView();
  else h = `<main class="tab">${TABS.find((t) => t[0] === tab)[2]()}</main><nav class="tabs">${TABS.map(([id, t]) => `<button data-a="tab" data-t="${id}" ${tab === id ? 'aria-current="page"' : ''}>${t}</button>`).join('')}</nav>`;
  if (sheet) h += `<div class="veil"><div class="sheet" role="alertdialog" aria-modal="true" aria-labelledby="sh"><h2 id="sh">${esc(sheet.title)}</h2><p>${esc(sheet.text)}</p><button class="btn main" data-a="sheetyes">${esc(sheet.yes)}</button><button class="btn" data-a="sheetno">Cancelar</button></div></div>`;
  root.innerHTML = h;
}

// ---------- Respaldo ----------
async function exportBackup() {
  const name = `mi-ingles-respaldo-${now()}.json`;
  const file = new File([writeBackup(st)], name, { type: 'application/json' });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] });
    else {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(file);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }
    st.lastBackup = now();
    toast = 'Respaldo guardado.';
  } catch (e) { toast = e && e.name === 'AbortError' ? 'No guardaste el respaldo.' : 'No se pudo guardar el respaldo. Intenta otra vez.'; }
  save();
  draw();
}
async function importBackup(file) {
  try {
    const s = readBackup(await file.text());
    const put = () => { st = s; V = {}; toast = 'Respaldo recuperado.'; save(); };
    if (st.route) sheet = { title: '¿Recuperar este respaldo?', text: `Trae ${Object.keys(s.done).length} sesiones y reemplaza lo que hay ahora en la app.`, yes: 'Recuperar', do: put };
    else put();
  } catch (e) { toast = e.message; }
  draw();
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {
    const t = document.createElement('textarea');
    t.value = text;
    document.body.append(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

// ---------- Toques ----------
const ACT = {
  tab(b) { tab = b.dataset.t; toast = ''; draw(); scrollTo(0, 0); if (tab === 'ajustes') checkOffline(); },
  start(b) {
    const w = +b.dataset.w, d = b.dataset.d;
    toast = '';
    if (st.cur && (st.cur.w !== w || st.cur.d !== d) && st.cur.i > 0) { sheet = { title: '¿Dejar la sesión que tienes a la mitad?', text: 'Las palabras que ya contestaste se quedan guardadas, pero esa sesión empezaría de nuevo.', yes: 'Empezar la otra', do: () => start(w, d) }; draw(); } else start(w, d);
  },
  resume() { toast = ''; resume(); },
  leave() { hush(); V = {}; save(); draw(); scrollTo(0, 0); },
  next,
  finish() { finish(); },
  talked(b) { finish(b.dataset.h); },
  say(b) { speak(b.dataset.t, b.dataset.slow); },
  opt(b) { const i = +b.dataset.i; answer(V.opts[i].ok ? 'si' : 'no', i); },
  hint() { keep(); V.hint = true; draw(); },
  show() { keep(); V.show = true; draw(); },
  giveup() { keep(); answer('no'); },
  put(b) { V.put.push(V.bank.splice(+b.dataset.i, 1)[0]); draw(); },
  unput(b) { V.bank.push(V.put.splice(+b.dataset.i, 1)[0]); draw(); },
  order() { const e = exOf(st.cur.steps[st.cur.i]); answer(check(V.put.map((t) => t.t).join(' '), [e[1]])); },
  rec: toggleRec,
  async copy(b) { b.textContent = (await copy(b.dataset.t)) ? 'Copiada' : 'No se pudo copiar'; },
  async copytext(b) {
    const w = st.cur.w;
    const t = (st.texts[w] || '').trim();
    b.textContent = !t ? 'Primero escribe tu texto' : (await copy(`Corrige mi texto de inglés de la semana ${w} y dime mis tres errores más repetidos:\n\n${t}`)) ? 'Copiado. Pégalo en tu chat con Claude' : 'No se pudo copiar';
  },
  teststart() { V = { t: 0, ans: [] }; testQuestion(); draw(); scrollTo(0, 0); },
  testans(b) { V.ans.push(+b.dataset.i); V.t++; if (V.t < TEST.length) testQuestion(); else { V.score = scoreTest(V.ans); st.test = { total: V.score.total }; } draw(); scrollTo(0, 0); },
  route(b) { st.route = b.dataset.r; V = {}; toast = ''; save(); draw(); scrollTo(0, 0); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); },
  swap() { const to = st.route === 'A' ? 'B' : 'A'; sheet = { title: `¿Cambiar a la Ruta ${to}?`, text: 'Tus palabras y sesiones hechas se quedan. Si tienes una sesión a la mitad, empezará de nuevo.', yes: 'Cambiar', do() { st.route = to; st.cur = null; toast = `Ahora usas la Ruta ${to}.`; save(); } }; draw(); },
  wipe() { sheet = { title: '¿Borrar todo tu avance?', text: 'No se puede deshacer. Si dudas, guarda antes un respaldo.', yes: 'Borrar todo', do() { st = freshState(); V = {}; tab = 'hoy'; toast = ''; save(); } }; draw(); },
  export: exportBackup,
  sheetyes() { const f = sheet.do; sheet = null; f(); draw(); },
  sheetno() { sheet = null; draw(); }
};
/** Conserva lo escrito cuando se redibuja la pantalla. */
const keep = () => { const a = $('#ans'); if (a) V.draft = a.value; };

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) ACT[b.dataset.a](b);
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (V.res) return;
  keep();
  if (!V.draft.trim()) return;
  const s = st.cur.steps[st.cur.i];
  let r;
  if (s.k === 'ex') { const x = exOf(s); r = x[0] === 'w' ? check(V.draft, x[3]) : check(V.draft, [x[1]], phraseSlack); }
  else r = check(V.draft, cardInfo(s.id).accept, wordSlack);
  if (V.hint && r !== 'no') r = 'pista';
  answer(r);
});
document.addEventListener('input', (e) => {
  if (e.target.id !== 'txt') return;
  st.texts[st.cur.w] = e.target.value;
  $('#count').textContent = countWords(e.target.value);
  save();
});
document.addEventListener('change', (e) => {
  const t = e.target;
  const c = t.dataset && t.dataset.c;
  if (c === 'import' && t.files[0]) importBackup(t.files[0]);
  if (c === 'goal') { st.goals[t.dataset.g] = t.checked; save(); }
  if (c === 'accent') { st.accent = t.value; save(); draw(); }
  if (c === 'ef') {
    st.efset = t.value;
    const fit = !t.value ? st.route : t.value < 'B' ? 'A' : 'B';
    toast = fit !== st.route ? `Con ${t.value} te conviene la Ruta ${fit}. Cámbiala en «Tu ruta».` : 'Guardado.';
    save();
    draw();
  }
});

draw();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js', { scope: './' }).then(() => navigator.serviceWorker.ready).then(checkOffline).catch(() => {});
}
