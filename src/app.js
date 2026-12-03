/* Inviktus — app. Todo el contenido existe sin JS; GSAP solo agrega la narrativa. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.documentElement;

/* ---------------- data ---------------- */
const D = [
  { id: 'zumba', name: 'Zumba', lema: 'Dance. Sweat. Smile.', desc: 'Baile fitness en grupo: cardio de verdad, con música fuerte y sin que se sienta como entrenamiento.',
    pts: [['Divertida', 'Bailá y sacate el estrés'], ['Quema calorías', 'Trabajo de cuerpo completo'], ['Todos los niveles', 'Nadie queda afuera'], ['Mejora el ánimo', 'Salís con otra energía']],
    why: 'Querés moverte, sudar y pasarla bien sin sentir que estás entrenando.', alt: 'Clase grupal de baile fitness en plena coreografía' },
  { id: 'kick', name: 'Kickboxing', lema: 'Power. Speed. Discipline.', desc: 'Golpes y patadas sobre bolsa y paos. Técnica, cardio y fuerza en cada round.',
    pts: [['Fuerza', 'Potencia de cuerpo completo'], ['Estado físico', 'Cardio y resistencia'], ['Técnica', 'Golpes, defensa y juego de pies'], ['Confianza', 'Disciplina dentro y fuera']],
    why: 'Buscás intensidad, descargar en serio y ver cómo cambia tu físico.', alt: 'Kickboxer golpeando una bolsa pesada' },
  { id: 'hapkido', name: 'Hapkido', lema: 'Real skills. Real confidence.', desc: 'Arte marcial coreano de defensa personal: llaves, proyecciones y control del oponente.',
    pts: [['Defensa personal', 'Técnicas para situaciones reales'], ['Proyecciones', 'Controlá a tu oponente'], ['Llaves y control', 'Escapar, controlar, proteger'], ['Respeto', 'Principiantes a avanzados']],
    why: 'Querés aprender a defenderte y ganar control sobre tu cuerpo y tu cabeza.', alt: 'Dos practicantes de hapkido ejecutando una llave controlada' },
  { id: 'bjj', name: 'Jiu Jitsu', lema: 'Técnica. Paciencia. Control.', desc: 'Lucha en el piso donde la técnica le gana a la fuerza. Posiciones, pasajes y sumisiones.',
    pts: [['Lucha en el piso', 'Posiciones y sumisiones'], ['Defensa real', 'Técnica antes que tamaño'], ['Cardio y fuerza', 'Cada rolada entrena'], ['Comunidad', 'Compañeros que te mejoran']],
    why: 'Te atrae el combate cuerpo a cuerpo y resolverlo con técnica, no con fuerza.', alt: 'Dos deportistas con gi entrenando en el tatami' },
  { id: 'karate', name: 'Karate', lema: 'Respeto. Precisión. Espíritu.', desc: 'Disciplina tradicional: kihon, kata y kumite, con una progresión clara cinturón a cinturón.',
    pts: [['Tradición', 'Kihon, kata y kumite'], ['Disciplina', 'Constancia que se nota'], ['Cinturones', 'Metas claras para avanzar'], ['Todas las edades', 'De chicos a adultos']],
    why: 'Buscás disciplina, tradición y una progresión clara cinturón a cinturón.', alt: 'Karateka con karategi ejecutando una técnica' },
  { id: 'musc', name: 'Musculación', lema: 'Hierro. Constancia. Resultados.', desc: 'Sala de pesas libres y máquinas para entrenar a tu ritmo y construir fuerza de base.',
    pts: [['Sala equipada', 'Barras, mancuernas, discos'], ['A tu ritmo', 'En el horario que te sirva'], ['Fuerza real', 'Base para cualquier deporte'], ['Complemento', 'Potencia tu disciplina']],
    why: 'Querés ganar fuerza y físico a tu ritmo, sin depender del horario de una clase.', alt: 'Atleta levantando una barra con discos de hierro' }
];
const byId = Object.fromEntries(D.map(d => [d.id, d]));
const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
/* conf: true = horario de los flyers del gimnasio; false = ejemplo a confirmar */
const F = '18:30–19:30';
const SCHED = {
  zumba: { conf: true, s: [[0, F], [2, F], [4, F]] },
  kick: { conf: true, s: [[0, F], [2, F], [4, F]] },
  hapkido: { conf: true, s: [[0, F], [2, F], [4, F]] },
  bjj: { conf: false, s: [[1, '19:30–21:00'], [3, '19:30–21:00'], [5, '10:00–11:30']] },
  karate: { conf: false, s: [[1, '18:00–19:00'], [3, '18:00–19:00'], [5, '09:00–10:00']] },
  musc: { conf: false, open: true, s: [[0, '07:00–22:00'], [1, '07:00–22:00'], [2, '07:00–22:00'], [3, '07:00–22:00'], [4, '07:00–22:00'], [5, '09:00–13:00']] }
};
const pic = (id, sizes) => `<img src="img/${id}-960.webp" srcset="img/${id}-480.webp 480w, img/${id}-960.webp 960w" sizes="${sizes}" alt="${esc(byId[id].alt)}" width="960" height="1200" loading="lazy" decoding="async">`;

/* ---------------- 03 disciplines ---------------- */
$('#stList').innerHTML = D.map((d, i) => `
<article class="dc" id="d-${d.id}" aria-labelledby="dn-${d.id}">
  <figure class="dc-fig cut" data-cut>${pic(d.id, '(max-width:899px) 92vw, 46vw')}</figure>
  <div class="dc-txt">
    <span class="dc-num" aria-hidden="true">0${i + 1}</span>
    <h3 class="dc-name" id="dn-${d.id}" style="--n:${d.name.length}">${d.name}</h3>
    <p class="dc-lema">${d.lema}</p>
    <p class="dc-desc">${d.desc}</p>
    <ul>${d.pts.map(p => `<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join('')}</ul>
    <a class="btn" href="#reserva" data-pick="${d.id}">Probar ${d.name}</a>
  </div>
</article>`).join('');
$('#stIndex').innerHTML = D.map((d, i) => `<li><button type="button" data-go="${i}" aria-current="${i === 0}"><span>0${i + 1}</span>${d.name}</button></li>`).join('');

/* ---------------- 02 manifesto words ---------------- */
const mb = $('#maniBody');
[...mb.childNodes].forEach(n => {
  if (n.nodeType === 3) {
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(t => {
      if (!t) return;
      if (/^\s+$/.test(t)) f.append(t);
      else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; f.append(s); }
    });
    n.replaceWith(f);
  } else n.classList.add('w');
});

/* ---------------- 04 quiz ---------------- */
const Q = [
  { q: '¿Qué venís a buscar?', o: [['Divertirme y moverme', 'Que entrenar no se sienta como tal', 'zumba'], ['Ponerme fuerte y en forma', 'Músculo, físico, resultados', 'musc kick'], ['Saber defenderme', 'Técnica que sirva en la calle', 'hapkido bjj karate']] },
  { q: '¿Qué te imaginás haciendo?', o: [['Bailando con la música alta', 'Coreografías y energía', 'zumba'], ['Pegándole a la bolsa', 'Golpes, patadas y rounds', 'kick karate'], ['Luchando en el tatami', 'Posiciones y sumisiones', 'bjj'], ['Llaves y proyecciones', 'Controlar al otro de pie', 'hapkido'], ['Levantando hierro', 'Barras y discos, a mi ritmo', 'musc']] },
  { q: '¿Cómo preferís entrenar?', o: [['En grupo y con energía', 'La clase me empuja', 'zumba kick'], ['Con tradición y cinturones', 'Metas claras, respeto, progresión', 'karate hapkido bjj'], ['Por mi cuenta', 'En el horario que me quede bien', 'musc']] }
];
const visor = $('#visor');
visor.innerHTML = D.map(d => `<div class="vs" data-id="${d.id}"><img src="img/${d.id}-480.webp" alt="" loading="lazy" decoding="async"><span>${d.name}</span></div>`).join('');
const card = $('#quiz');
let step = 0, score = {}, hist = [], userAct = false;
const W = i => (i === 1 ? 2 : 1);
function paintVisor(win) {
  const max = Math.max(0, ...Object.values(score));
  $$('.vs', visor).forEach(v => {
    const s = score[v.dataset.id] || 0;
    v.style.flexGrow = win ? (v.dataset.id === win ? 8 : .5) : 1 + s * 1.3;
    v.classList.toggle('lead', !win && max > 0 && s === max);
    v.classList.toggle('win', v.dataset.id === win);
  });
  visor.classList.toggle('done', !!win);
}
function enter() {
  const h = $('h3', card); if (h) { h.tabIndex = -1; if (userAct) h.focus({ preventScroll: true }); }
  if (window.gsap && !RM) gsap.fromTo(card.children, { x: 24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .45, stagger: .05, ease: 'power3.out', overwrite: true });
}
function renderQ() {
  const q = Q[step];
  card.innerHTML = `<div class="qprog">${Q.map((_, i) => `<i style="--p:${i < step ? 1 : 0}"></i>`).join('')}</div>
  <div class="qmeta"><span>Pregunta ${step + 1} de ${Q.length}</span>${step ? '<button class="qlink" type="button" data-q="back" style="margin:0;min-height:0">← Volver</button>' : ''}</div>
  <h3 class="qq">${q.q}</h3>
  <div class="opts">${q.o.map((o, i) => `<button class="opt" type="button" data-v="${o[2]}"><span class="k">${'ABCDE'[i]}</span><span>${o[0]}<small>${o[1]}</small></span></button>`).join('')}</div>`;
  paintVisor(); enter();
}
function renderR() {
  const rank = D.slice().sort((a, b) => (score[b.id] || 0) - (score[a.id] || 0));
  const best = rank[0], second = (score[rank[1].id] || 0) > 0 ? rank[1] : null;
  card.innerHTML = `<div class="qprog">${Q.map(() => '<i style="--p:1"></i>').join('')}</div>
  <div class="res"><p class="eyebrow" style="margin-bottom:0">Tu punto de partida</p>
  <h3 class="res-name">${best.name}</h3><p>${best.why}</p>
  ${second ? `<p>También te puede servir: <b>${second.name}</b>.</p>` : ''}
  <div class="row"><a class="btn" href="#reserva" data-pick="${best.id}">Pedir clase de prueba</a><a class="btn btn-line" href="#horario" data-filter="${best.id}">Ver horarios</a></div>
  <button class="qlink" type="button" data-q="again">Hacer el test de nuevo</button></div>`;
  paintVisor(best.id); enter();
}
card.addEventListener('click', e => {
  const o = e.target.closest('.opt'), a = e.target.closest('[data-q]');
  if (o && !card.dataset.lock) {
    userAct = true; card.dataset.lock = 1;
    o.classList.add('picked');
    o.dataset.v.split(' ').forEach(v => score[v] = (score[v] || 0) + W(step));
    hist.push(o.dataset.v); paintVisor();
    const bar = $$('.qprog i', card)[step]; if (bar) bar.style.setProperty('--p', 1);
    setTimeout(() => { delete card.dataset.lock; step++; step < Q.length ? renderQ() : renderR(); }, RM ? 0 : 260);
  }
  if (a) {
    userAct = true;
    if (a.dataset.q === 'back' && step > 0) { step--; hist.pop().split(' ').forEach(v => score[v] -= W(step)); renderQ(); }
    if (a.dataset.q === 'again') { step = 0; score = {}; hist = []; renderQ(); }
  }
});
renderQ();

/* ---------------- 05 schedule ---------------- */
const filters = $('#filters'), ind = $('#fInd'), week = $('#week'), dayTabs = $('#dayTabs');
filters.insertAdjacentHTML('beforeend', [['all', 'Todas'], ...D.map(d => [d.id, d.name])].map(([id, n], i) => `<button class="chip" type="button" data-f="${id}" aria-pressed="${i === 0}">${n}</button>`).join(''));
week.innerHTML = DAYS.map((dn, di) => {
  const sl = D.flatMap(d => SCHED[d.id].s.filter(s => s[0] === di).map(s => ({ d, t: s[1], c: SCHED[d.id] }))).sort((a, b) => a.t.localeCompare(b.t));
  return `<div class="day" id="day-${di}" role="tabpanel" aria-label="${dn}"><h3>${dn}</h3>${sl.map(x => `<button class="slot${x.c.conf ? '' : ' ex'}${x.c.open ? ' open' : ''}" type="button" data-id="${x.d.id}" data-d="${di}"><b>${x.t}</b><span>${x.c.open ? 'Sala de musculación' : x.d.name}</span>${x.c.open ? '<em>Sala abierta · a confirmar</em>' : x.c.conf ? '' : '<em>A confirmar</em>'}</button>`).join('')}<p class="day-empty" hidden>Sin clases de esta disciplina.</p></div>`;
}).join('');
const today = (() => { const g = new Date().getDay(); return g === 0 ? 0 : g - 1; })();
dayTabs.innerHTML = DAYS.map((d, i) => `<button type="button" role="tab" aria-selected="${i === today}" aria-controls="day-${i}" data-day="${i}">${d.slice(0, 3)}</button>`).join('');
const setDay = i => { $$('button', dayTabs).forEach(b => b.setAttribute('aria-selected', +b.dataset.day === i)); $$('.day', week).forEach((d, j) => d.classList.toggle('on', j === i)); };
setDay(today);
dayTabs.addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) setDay(+b.dataset.day); });
const moveInd = () => { const c = $('.chip[aria-pressed=true]', filters); if (!c) return; ind.style.transform = `translate(${c.offsetLeft}px,${c.offsetTop}px)`; ind.style.width = c.offsetWidth + 'px'; ind.style.height = c.offsetHeight + 'px'; };
const setFilter = f => {
  $$('.chip', filters).forEach(c => c.setAttribute('aria-pressed', c.dataset.f === f));
  $$('.slot', week).forEach(s => s.hidden = f !== 'all' && s.dataset.id !== f);
  $$('.day', week).forEach(d => $('.day-empty', d).hidden = !!$('.slot:not([hidden])', d));
  moveInd();
  if (window.gsap && !RM) gsap.fromTo($$('.slot:not([hidden])', week), { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .3, stagger: .02, ease: 'power3.out', overwrite: true });
};
filters.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) setFilter(c.dataset.f); });
new ResizeObserver(moveInd).observe(filters); moveInd();

/* ---------------- 06 form ---------------- */
const fDisc = $('#fDisc'), fDay = $('#fDay'), form = $('#form'), ok = $('#ok');
fDisc.innerHTML = D.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
const setDays = () => { const c = SCHED[fDisc.value]; fDay.innerHTML = c.s.map(s => `<option value="${s[0]}">${DAYS[s[0]]} · ${s[1]}${c.conf ? '' : ' (a confirmar)'}</option>`).join(''); };
setDays(); fDisc.addEventListener('change', setDays);
const pick = (id, day) => { fDisc.value = id; setDays(); if (day != null && $(`option[value="${day}"]`, fDay)) fDay.value = day; form.hidden = false; ok.classList.remove('show'); };
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pick]'); if (p) pick(p.dataset.pick);
  const s = e.target.closest('.slot'); if (s) { pick(s.dataset.id, s.dataset.d); $('#reserva').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); setTimeout(() => $('#fName').focus({ preventScroll: true }), RM ? 0 : 700); }
  const f = e.target.closest('[data-filter]'); if (f) setFilter(f.dataset.filter);
});
form.addEventListener('submit', e => {
  e.preventDefault();
  const n = $('#fName').value.trim(), t = $('#fTel').value.trim();
  const bad = !n ? $('#fName') : t.replace(/\D/g, '').length < 8 ? $('#fTel') : null;
  ['#fName', '#fTel'].forEach(q => $(q).removeAttribute('aria-invalid'));
  if (bad) { bad.setAttribute('aria-invalid', 'true'); $('#fErr').textContent = bad.id === 'fName' ? 'Contanos tu nombre.' : 'Revisá el número de WhatsApp (mínimo 8 dígitos).'; bad.focus(); return; }
  $('#fErr').textContent = '';
  const d = byId[fDisc.value], when = fDay.selectedOptions[0].textContent.replace(' (a confirmar)', '').replace(' · ', ' de ');
  const msg = `Hola Inviktus, soy ${n}. Me gustaría hacer una clase de prueba de ${d.id === 'musc' ? 'la sala de musculación' : d.name} el ${when.toLowerCase()}. Mi WhatsApp es ${t}.`;
  ok.innerHTML = `<h3>Mensaje listo.</h3><blockquote>${esc(msg)}</blockquote>
  <p>Esto es una demo: no se envió nada ni se reservó un lugar. En la versión final, este botón abre WhatsApp con el mensaje escrito para el gimnasio.</p>
  <div class="row"><button class="btn btn-sm" type="button" id="copyMsg">Copiar mensaje</button><button class="btn btn-sm btn-line" type="button" id="editMsg">Editar</button></div>`;
  form.hidden = true; ok.classList.add('show'); ok.focus({ preventScroll: true });
  $('#copyMsg').onclick = async ev => { try { await navigator.clipboard.writeText(msg); ev.target.textContent = 'Copiado'; } catch { ev.target.textContent = 'No se pudo copiar'; } };
  $('#editMsg').onclick = () => { ok.classList.remove('show'); form.hidden = false; $('#fName').focus(); };
  if (window.gsap && !RM) gsap.fromTo(ok, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, ease: 'power3.out' });
});

/* ---------------- nav ---------------- */
const nav = $('#nav'), menuBtn = $('#menuBtn');
const setMenu = o => { nav.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); root.style.overflow = o ? 'hidden' : ''; };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$('#navLinks').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), { passive: true });
const links = $$('#navLinks a');
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['manifiesto', 'disciplinas', 'test', 'horario'].forEach(id => io.observe(document.getElementById(id)));

/* ---------------- motion ---------------- */
const stage = $('#stage');
const goStage = i => document.getElementById('d-' + D[i].id).scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
let go = goStage;
$('#stIndex').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });

if (!window.gsap || !window.ScrollTrigger || RM) { root.classList.remove('js-anim'); return; }
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out' });
ScrollTrigger.config({ ignoreMobileResize: true });

/* helper de entrada: estado inicial explícito + animación al entrar (una vez) */
const reveal = (targets, trigger, from, to = {}, start = 'top 85%') => {
  const t = gsap.utils.toArray(targets); if (!t.length) return;
  gsap.set(t, from);
  ScrollTrigger.create({ trigger, start, once: true, onEnter: () => gsap.to(t, { y: 0, yPercent: 0, autoAlpha: 1, duration: .8, stagger: .07, ease: 'power3.out', ...to }) });
};

/* 01 entrada: protagonista */
const heroImg = $('#heroMedia img');
gsap.timeline({ defaults: { ease: 'power4.out' } })
  .fromTo(heroImg, { scale: 1.14 }, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
  .to('.hero .ln>span', { y: 0, duration: 1.1, stagger: .12 }, .15)
  .to('.kicker', { opacity: 1, duration: .6 }, .1)
  .fromTo('.hero-brush,.hero-lead,.hero-cta', { y: 18 }, { y: 0, opacity: 1, duration: .8, stagger: .08 }, .55)
  .to('.cue', { opacity: 1, duration: .6 }, 1);
/* 01 → 02: el corte diagonal se come el hero mientras el texto sube */
gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
  .to('#heroMedia', { '--c': 1, ease: 'none' }, 0)
  .to(heroImg, { yPercent: 14, ease: 'none' }, 0)
  .to('.hero-in', { yPercent: -28, autoAlpha: 0, ease: 'none', duration: .7 }, 0)
  .to('.cue', { autoAlpha: 0, duration: .2 }, 0);

/* títulos de sección: revelado por líneas (una vez) */
$$('.sec h2.xl').forEach(h => {
  const sp = $$('.ln>span', h); gsap.set(sp, { yPercent: 105 });
  ScrollTrigger.create({ trigger: h, start: 'top 85%', once: true, onEnter: () => gsap.to(sp, { yPercent: 0, duration: 1.05, stagger: .1, ease: 'power4.out' }) });
});
/* imágenes: entran por el corte diagonal */
const cutIn = (el, start = 'top 78%') => {
  const img = $('img', el);
  gsap.set(el, { '--c': 0 }); gsap.set(img, { scale: 1.18 });
  ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => {
    gsap.to(el, { '--c': 1, duration: 1.25, ease: 'expo.inOut' });
    gsap.to(img, { scale: 1, duration: 1.6, ease: 'expo.out', delay: .15 });
  } });
};
cutIn($('.mani-fig')); cutIn($('.book-fig'), 'top 70%');

/* 02 manifiesto: las palabras se encienden con el scroll */
gsap.fromTo('#maniBody .w', { opacity: .16 }, { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '#maniBody', start: 'top 80%', end: 'bottom 50%', scrub: true } });
gsap.fromTo('.mani-fig img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.mani-fig', start: 'top bottom', end: 'bottom top', scrub: true } });
reveal('.facts>div', '.facts', { y: 30, autoAlpha: 0 }, {}, 'top 88%');

/* 03 disciplinas */
const arts = $$('.dc', stage);
const mm = gsap.matchMedia();
let stageTl = null;
mm.add('(min-width:900px) and (min-height:600px)', () => {
  stage.classList.add('on');
  const figs = arts.map(a => $('.dc-fig', a)), imgs = figs.map(f => $('img', f)), txts = arts.map(a => $('.dc-txt', a)), btns = $$('#stIndex button'), bar = $('#stBar');
  ScrollTrigger.create({ trigger: '#disciplinas', start: 'top 200%', once: true, onEnter: () => imgs.forEach(im => { im.loading = 'eager'; }) });
  arts.forEach((a, i) => { a.style.zIndex = i + 1; gsap.set(figs[i], { '--c': i ? 0 : 1 }); gsap.set(txts[i], { autoAlpha: i ? 0 : 1 }); });
  const n = arts.length;
  const tl = gsap.timeline({ scrollTrigger: { trigger: stage, pin: true, start: 'top top', end: () => '+=' + innerHeight * .8 * (n - 1), scrub: .6, invalidateOnRefresh: true,
    snap: { snapTo: 'labels', inertia: false, duration: { min: .2, max: .6 }, delay: .1, ease: 'power2.inOut' },
    onUpdate: s => { bar.style.transform = `scaleX(${s.progress})`; const i = Math.round(s.progress * (n - 1)); btns.forEach((b, j) => b.setAttribute('aria-current', j === i)); } } });
  tl.addLabel('d0');
  for (let i = 1; i < n; i++) {
    tl.to(txts[i - 1], { autoAlpha: 0, y: -36, duration: .35, ease: 'power2.in' }, `d${i - 1}+=.1`)
      .fromTo(figs[i], { '--c': 0 }, { '--c': 1, duration: .8, ease: 'none' }, '<')
      .fromTo(imgs[i], { scale: 1.2 }, { scale: 1, duration: .8, ease: 'none' }, '<')
      .to(imgs[i - 1], { scale: 1.08, duration: .8, ease: 'none' }, '<')
      .fromTo(txts[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .35, ease: 'power2.out' }, '>-.3')
      .addLabel('d' + i);
  }
  tl.to({}, { duration: .1 });
  stageTl = tl;
  go = i => { const st = tl.scrollTrigger; scrollTo({ top: st.labelToScroll('d' + i), behavior: 'smooth' }); };
  const onFocus = e => { const a = e.target.closest('.dc'); if (a) { const i = arts.indexOf(a); const y = tl.scrollTrigger.labelToScroll('d' + i); if (Math.abs(scrollY - y) > 4) scrollTo({ top: y }); } };
  stage.addEventListener('focusin', onFocus);
  return () => { stageTl = null; stage.classList.remove('on'); stage.removeEventListener('focusin', onFocus); go = goStage; gsap.set([...figs, ...imgs, ...txts, ...arts], { clearProps: 'all' }); arts.forEach(a => a.style.zIndex = ''); };
});
mm.add('(max-width:899px), (max-height:599px)', () => {
  arts.forEach(a => {
    cutIn($('.dc-fig', a), 'top 82%');
    reveal($$('.dc-num,.dc-name,.dc-lema,.dc-desc,ul,.btn', $('.dc-txt', a)), $('.dc-txt', a), { y: 28, autoAlpha: 0 }, { stagger: .06 });
  });
});

/* 04 visor: entra una vez */
reveal('.vs', '#visor', { yPercent: 12, autoAlpha: 0 }, { duration: .9, stagger: .06, ease: 'expo.out', clearProps: 'transform,opacity,visibility' }, 'top 80%');
/* 05 grilla */
reveal('.week .day', '.week', { y: 24, autoAlpha: 0 }, { stagger: .05, clearProps: 'transform,opacity,visibility' });

/* al cargar (o recargar a mitad de página) acomodar el escenario en la disciplina más cercana */
const settle = () => {
  const st = stageTl && stageTl.scrollTrigger;
  if (st && scrollY > st.start && scrollY < st.end) {
    const ys = Object.keys(stageTl.labels).map(l => st.labelToScroll(l));
    const y = ys.reduce((a, b) => Math.abs(b - scrollY) < Math.abs(a - scrollY) ? b : a);
    if (Math.abs(y - scrollY) > 2) scrollTo({ top: y, behavior: 'instant' });
  }
};
addEventListener('load', () => { ScrollTrigger.refresh(); setTimeout(settle, 450); });
})();
