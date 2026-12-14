'use strict';
/* Pagina de eventos. El nombre de la marca se cambia solo aqui. */
const MARCA = '';                       // vacio hasta que tenga nombre
const API = 'https://script.google.com/macros/s/AKfycbxdINsl_jki9W-S4Poqc4QwKYZePbRM4VitIfh5ojUYjz_Jb1cX12OHZ9Lg0VIiARRqLQ/exec';
const VAN_MIN = Infinity;               // el publico no ve cuanta gente va; un numero (30) lo ensena a partir de ahi

const ES = (new URLSearchParams(location.search).get('lang') || navigator.language || 'es').slice(0, 2) === 'es', L = ES ? 'es-ES' : 'en-GB';
const TX = {
  events: ['Eventos', 'Events'], next: ['Próximos', 'Upcoming'], past: ['Pasados', 'Past'], today: ['Hoy', 'Today'], tomorrow: ['Mañana', 'Tomorrow'],
  none: ['No hay fiestas nuevas todavía', 'No new parties yet'], none2: ['Vuelve pronto: aquí salen las próximas.', 'Check back soon, the next ones show up here.'], nopast: ['Aún no hay fiestas pasadas', 'No past parties yet'],
  full: ['Lista completa', 'List full'], closed: ['Lista cerrada', 'List closed'], open: ['Lista abierta', 'List open'], in: ['Estás en la lista', 'You are on the list'],
  going: ['van', 'going'], list: ['Lista de invitados', 'Guest list'], intro: ['Apúntate y recibe tu código para la puerta.', 'Sign up and get your code for the door.'],
  name: ['Nombre y apellido', 'Full name'], contact: ['Instagram o teléfono', 'Instagram or phone'], people: ['Cuántos sois, contándote a ti', 'How many, including you'],
  send: ['Apuntarme', 'Join the list'], sending: ['Apuntando…', 'Saving…'], show: ['Enseña este código en la puerta', 'Show this code at the door'], cap: ['Haz una captura para tenerlo aunque no haya internet.', 'Take a screenshot so you have it offline.'],
  change: ['Cambiar mis datos', 'Change my details'], person: ['persona', 'person'], persons: ['personas', 'people'],
  tickets: ['Comprar entrada', 'Buy ticket'], about: ['Sobre la fiesta', 'About the party'], djs: ['DJs', 'DJs'], where: ['Ver en el mapa', 'See on map'], cal: ['Añadir al calendario', 'Add to calendar'], share: ['Compartir', 'Share'], copied: ['Enlace copiado', 'Link copied'],
  efull: ['La lista está completa. Todavía puedes comprar entrada.', 'The list is full. You can still buy a ticket.'], efull2: ['No queda sitio para tantas personas.', 'There is no room for that many people.'], eclosed: ['La lista de esta fiesta está cerrada.', 'The list for this party is closed.'], over: ['Esta fiesta ya ha pasado.', 'This party is over.'],
  edata: ['Revisa el nombre y el contacto.', 'Check your name and contact.'], enet: ['No se ha podido guardar. Mira tu internet y prueba otra vez.', 'Could not save. Check your connection and try again.'],
  load: ['No se han podido cargar las fiestas', 'Could not load the parties'], retry: ['Probar otra vez', 'Try again'], nf: ['Esta fiesta no existe', 'This party does not exist'], back: ['Ver todas las fiestas', 'See all parties'],
  use: ['Tu contacto solo se usa para la lista de esta fiesta.', 'Your contact is only used for this guest list.'], less: ['Menos', 'Fewer'], more: ['Más', 'More']
};
const t = k => TX[k][ES ? 0 : 1];
const $ = (s, r = document) => r.querySelector(s), view = $('#view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mem = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = { pin: svg('<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>'), who: svg('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500"/>'), ok: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>') };

/* la llave del dueno llega una vez en el enlace del panel y se quita de la barra */
const hk = /^#k=([0-9a-f]{32})$/i.exec(location.hash);
if (hk) { mem.set('ev_key', hk[1]); history.replaceState(null, '', location.pathname + location.search); }
let KEY = mem.get('ev_key'), EVS = null, MIAS = null, run = 0;

async function api(o) {
  const c = new AbortController(), h = setTimeout(() => c.abort(), 25000);
  try { const r = await fetch(API, { method: 'POST', body: JSON.stringify(o), signal: c.signal }); return await r.json(); } finally { clearTimeout(h); }
}
const mine = o => api(Object.assign({ app: KEY }, o));
function toast(m) { const e = $('#toast'); e.textContent = m; e.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => e.hidden = true, 3200); }

/* horas: siempre las de Amsterdam, este donde este el movil */
const now = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam', dateStyle: 'short', timeStyle: 'short' }).format(new Date()).replace(' ', 'T');
const D = (s, o) => new Intl.DateTimeFormat(L, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(s.slice(0, 10) + 'T12:00Z'));
const plus = (s, n) => new Date(Date.parse(s.slice(0, 10) + 'T12:00Z') + n * 864e5).toISOString().slice(0, 10);
const dayName = s => { const h = now().slice(0, 10), d = s.slice(0, 10); return d === h ? t('today') : d === plus(h, 1) ? t('tomorrow') : D(s, { day: 'numeric', month: 'short' }); };
const hours = e => e.start.slice(11) + ' – ' + e.end.slice(11);
const alive = e => e.end > now();

/* portadas: un archivo de la web o una foto guardada en la hoja */
const pics = {};
function cover(img, e) {
  if (!e.cover) { img.removeAttribute('src'); return; }
  if (e.cover[0] !== 'v') { img.src = e.cover; return; }
  const k = e.slug + e.cover;
  (pics[k] = pics[k] || api({ pub: 'cover', slug: e.slug }).then(r => r.ok && /^data:image\/jpeg;base64,/.test(r.data) ? r.data : Promise.reject())).then(d => img.src = d).catch(() => { delete pics[k]; });
}
function paintCovers(list) { view.querySelectorAll('img[data-c]').forEach(i => { const e = list.find(x => x.slug === i.dataset.c); if (e) cover(i, e); }); }
function tint(e) { document.body.classList.toggle('tinted', !!e); if (e) document.body.style.setProperty('--tint', /^#[0-9a-f]{6}$/i.test(e.color) ? e.color : '#4a3a6a'); }
function title(s) { document.title = [s, MARCA].filter(Boolean).join(' · ') || t('events'); }

/* ---- rutas ---- */
function go(u, rep) { history[rep ? 'replaceState' : 'pushState'](null, '', u); route(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); }
document.addEventListener('click', ev => { const a = ev.target.closest('a[data-go]'); if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); go(a.getAttribute('href')); });
addEventListener('popstate', () => route());
function route() {
  const q = new URLSearchParams(location.search), id = ++run; view.className = ''; tint(null); $('#newBtn').hidden = !KEY;
  document.querySelectorAll('dialog').forEach(d => d.remove());
  if (q.get('m') && KEY) return q.get('m') === 'new' ? edit(null) : manage(q.get('m'), id);
  if (q.get('e')) return party(q.get('e'), id);
  home(id);
}
async function load(force) {
  if (EVS && !force) return EVS;
  const r = await api({ pub: 'events' }); if (!r.ok) throw Error(r.error);
  mem.set('ev_c', EVS = r.events); return EVS;
}
async function loadMine() { const r = await mine({ do: 'events' }); if (!r.ok) { if (r.error === 'llave') { mem.set('ev_key', KEY = null); } throw Error(r.error); } MIAS = r; return r; }
function fail(msg, again) { view.innerHTML = `<div class="empty"><b>${esc(msg)}</b><button class="btn ghost" style="margin-top:14px">${t('retry')}</button></div>`; $('button', view).onclick = again; }

/* ---- lista de fiestas ---- */
let tab = 'next';
async function home(id) {
  title(''); $('.nav nav a').setAttribute('aria-current', 'page');
  const first = KEY ? MIAS && MIAS.events : EVS || mem.get('ev_c');
  first ? drawHome(first) : view.innerHTML = `<div class="head"><h1>${t('events')}</h1></div><div class="skel"></div>`;
  try { const l = KEY ? (await loadMine()).events : await load(true); if (id === run) drawHome(l); }
  catch (e) { if (id !== run) return; if (!KEY && e.message === 'llave') return route(); if (!first) fail(t('load'), route); }
}
function chips(e) {
  const c = []; if (KEY && e.state === 'oculta') c.push('<span class="chip warn">Oculta</span>');
  if ((mem.get('ev_t') || {})[e.slug]) c.push(`<span class="chip on">${t('in')}</span>`);
  else if (alive(e) && e.state !== 'oculta') c.push(e.state === 'cerrada' ? `<span class="chip off">${t('closed')}</span>` : e.full ? `<span class="chip off">${t('full')}</span>` : `<span class="chip">${t('open')}</span>`);
  if (KEY || e.going >= VAN_MIN) c.push(`<span class="chip">${e.going}${KEY && e.cap ? ' de ' + esc(e.cap) : ''} ${t('going')}</span>`);
  return c.join('');
}
function drawHome(list) {
  const l = list.filter(e => alive(e) === (tab === 'next')).sort((a, b) => (a.start < b.start ? -1 : 1) * (tab === 'next' ? 1 : -1)), days = [...new Set(l.map(e => e.start.slice(0, 10)))];
  view.innerHTML = `<div class="head"><h1>${t('events')}</h1><div class="seg">${['next', 'past'].map(k => `<button data-k="${k}" aria-pressed="${k === tab}">${t(k)}</button>`).join('')}</div></div>` + (days.length ? days.map(d => `<section class="day"><div class="when"><b>${esc(dayName(d))}</b><span>${D(d, { weekday: 'long' })}</span></div><div class="rail">${l.filter(e => e.start.slice(0, 10) === d).map(e => `<a class="card" data-go href="?${KEY ? 'm' : 'e'}=${esc(e.slug)}"><div class="tx"><time>${esc(e.start.slice(11))}</time><h2>${esc(e.title)}</h2><div class="meta">${I.pin}<span>${esc(e.place)}</span></div><div class="chips">${chips(e)}</div></div><img class="thumb" data-c="${esc(e.slug)}" alt=""></a>`).join('')}</div></section>`).join('') : `<div class="empty"><b>${tab === 'next' ? t('none') : t('nopast')}</b>${tab !== 'next' ? '' : KEY ? '<a class="btn" data-go href="?m=new" style="margin-top:14px">Crear evento</a>' : t('none2')}</div>`);
  paintCovers(l); view.querySelectorAll('.seg button').forEach(b => b.onclick = () => { tab = b.dataset.k; drawHome(list); });
}

/* ---- pagina de una fiesta ---- */
async function party(slug, id) {
  $('.nav nav a').removeAttribute('aria-current'); view.className = 'wide';
  const c = (EVS || mem.get('ev_c') || []).find(e => e.slug === slug); let shown = !!c;
  c ? drawParty(c) : view.innerHTML = '<div class="skel" style="height:420px"></div>';
  try {
    const l = await load(true); if (id !== run) return; const e = l.find(x => x.slug === slug);
    if (!e) { tint(null); view.innerHTML = `<div class="empty"><b>${t('nf')}</b><a class="btn ghost" data-go href="./" style="margin-top:14px">${t('back')}</a></div>`; }
    else if (!shown || JSON.stringify(e) !== JSON.stringify(c) && !view.contains(document.activeElement.closest?.('form'))) drawParty(e);
  } catch { if (id === run && !shown) fail(t('load'), route); }
}
function rich(s) { return esc(s).replace(/https:\/\/[^\s<]+/g, u => { const m = u.replace(/(?:[.,)]|&#\d+;)+$/, ''); return `<a href="${m}" target="_blank" rel="noopener">${m}</a>${u.slice(m.length)}`; }); }
function drawParty(e) {
  title(e.title); tint(e);
  const next = e.end.slice(0, 10) !== e.start.slice(0, 10), q = encodeURIComponent(e.place + ', ' + e.address);
  view.innerHTML = `${KEY ? `<div class="ownerbar"><span>Esta fiesta es tuya</span><a class="pill" data-go href="?m=${esc(e.slug)}">Gestionar</a></div>` : ''}
  <div class="ev"><div class="side"><img class="cover" data-c="${esc(e.slug)}" alt="">${e.djs ? `<div class="host">${t('djs')}<b>${esc(e.djs)}</b></div>` : ''}</div>
  <div><h1>${esc(e.title)}</h1><div class="facts">
    <div class="fact"><div class="tile"><small>${esc(D(e.start, { month: 'short' }).replace('.', ''))}</small><b>${Number(e.start.slice(8, 10))}</b></div><div><b>${esc(D(e.start, { weekday: 'long', day: 'numeric', month: 'long' }))}</b><span>${esc(hours(e))}</span></div></div>
    <div class="fact"><div class="tile">${I.pin}</div><div><a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener" aria-label="${esc(e.place)}. ${t('where')}"><b>${esc(e.place)}</b></a><span>${esc(e.address)}</span></div></div>
    ${e.going >= VAN_MIN ? `<div class="fact"><div class="tile">${I.who}</div><div><b>${e.going} ${t('going')}</b></div></div>` : ''}
  </div><div class="box"><h3>${t('list')}</h3><div class="b" id="reg"></div></div>
  ${e.text ? `<h2 class="sec">${t('about')}</h2><div class="about">${rich(e.text)}</div>` : ''}
  <div class="links"><button id="cal">${t('cal')}</button><button id="share">${t('share')}</button></div></div></div>`;
  paintCovers([e]); reg(e, false);
  $('#cal').onclick = () => ics(e); $('#share').onclick = () => share(e);
}
const link = e => location.origin + location.pathname + '?e=' + e.slug;
async function share(e) { const u = link(e); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: e.title, url: u }); } catch {} return; } copy(u); }
async function copy(u) { try { await navigator.clipboard.writeText(u); toast(t('copied')); } catch { prompt('', u); } }
function save(name, type, body) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
function ics(e) {
  const f = s => s.replace(/[-:]/g, '') + '00', x = s => String(s).replace(/[\;,]/g, '\\$&').replace(/\n/g, '\\n');
  save(e.slug + '.ics', 'text/calendar', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//eventos//ES', 'BEGIN:VTIMEZONE', 'TZID:Europe/Amsterdam', 'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'END:STANDARD', 'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'END:DAYLIGHT', 'END:VTIMEZONE', 'BEGIN:VEVENT', 'UID:' + e.slug + '@eventos', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART;TZID=Europe/Amsterdam:' + f(e.start), 'DTEND;TZID=Europe/Amsterdam:' + f(e.end), 'SUMMARY:' + x(e.title), 'LOCATION:' + x(e.place + ', ' + e.address), 'URL:' + link(e), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'));
}
const qr = (txt, s = 8) => { const q = qrcode(0, 'M'); q.addData(txt); q.make(); return q.createDataURL(s, s * 4); };
const ppl = n => n + ' ' + (n === 1 ? t('person') : t('persons'));
function reg(e, again) {
  const box = $('#reg'), all = mem.get('ev_t') || {}, mi = all[e.slug], buy = /^https:\/\//.test(e.tickets) ? `<a class="btn ghost full" style="margin-top:10px" href="${esc(e.tickets)}" target="_blank" rel="noopener">${t('tickets')}</a>` : '';
  if (!alive(e)) { box.innerHTML = `<p>${t('over')}</p>`; return; }
  if (mi && !again) {
    box.innerHTML = `<div class="ticket"><img src="${qr('DR-' + mi.code)}" alt="QR"><div><b>${esc(mi.name)}</b><p>${ppl(mi.people)}</p><p class="hint">${t('show')}. ${t('cap')}</p></div></div><div class="links"><button>${t('change')}</button></div>${buy}`;
    $('.links button', box).onclick = () => reg(e, true); return;
  }
  if (e.state !== 'publicada') { box.innerHTML = `<p>${t('eclosed')}</p>${buy}`; return; }
  if (e.full && !mi) { box.innerHTML = `<p>${t('efull')}</p>${buy}`; return; }
  const me = mi || mem.get('ev_me') || {}; let n = mi ? mi.people : 1;
  box.innerHTML = `<form novalidate><p style="margin-bottom:14px">${t('intro')}</p><label class="f">${t('name')}<input class="i" name="name" autocomplete="name" maxlength="60" required value="${esc(me.name)}"></label><label class="f">${t('contact')}<input class="i" name="contact" maxlength="80" required autocapitalize="none" value="${esc(me.contact)}"></label><div class="f" style="font-size:14px;margin-bottom:14px">${t('people')}<div class="step"><button type="button" aria-label="${t('less')}">−</button><output>${n}</output><button type="button" aria-label="${t('more')}">+</button></div></div><input name="web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn full">${t('send')}</button><p class="err" role="alert" hidden></p><p class="hint">${t('use')}</p></form>${buy}`;
  const f = $('form', box), out = $('output', f), err = $('.err', f), [a, b] = f.querySelectorAll('.step button'), set = v => { n = Math.max(1, Math.min(20, v)); out.textContent = n; };
  a.onclick = () => set(n - 1); b.onclick = () => set(n + 1);
  f.onsubmit = async ev => {
    ev.preventDefault(); const go = $('.btn', f), o = { event: e.key, name: f.elements.name.value.trim(), contact: f.elements.contact.value.trim(), people: n, web: f.elements.web.value };
    const bad = m => { err.textContent = m; err.hidden = false; go.disabled = false; go.textContent = t('send'); };
    if (!o.name || o.contact.replace(/\W/g, '').length < 3) return bad(t('edata'));
    go.disabled = true; go.textContent = t('sending'); err.hidden = true;
    try {
      const r = await api(o);
      if (!r.ok) return bad({ completa: t('efull2'), cerrada: t('eclosed'), datos: t('edata') }[r.error] || t('enet'));
      if (!r.code) return bad(t('enet'));
      const s = mem.get('ev_t') || {}; s[e.slug] = { code: r.code, name: o.name, contact: o.contact, people: n }; mem.set('ev_t', s); mem.set('ev_me', { name: o.name, contact: o.contact });
      if ($('#reg') === box) { reg(e, false); box.scrollIntoView({ block: 'nearest' }); }
    } catch { bad(t('enet')); }
  };
}

/* ---- zona del dueno ---- */
async function manage(slug, id) {
  $('.nav nav a').removeAttribute('aria-current'); view.innerHTML = '<div class="skel"></div>';
  let e, door, g, find = '', only = 'all';
  try {
    const ya = MIAS && MIAS.events.find(x => x.slug === slug), pide = ya && mine({ do: 'list', event: ya.key }); if (pide) pide.catch(() => {});
    const r = await loadMine(); if (id !== run) return; door = r.door; e = r.events.find(x => x.slug === slug);
    if (!e) { view.innerHTML = `<div class="empty"><b>${t('nf')}</b><a class="btn ghost" data-go href="./" style="margin-top:14px">${t('back')}</a></div>`; return; }
    g = (await (pide || mine({ do: 'list', event: e.key }))).guests; if (id !== run) return;
  } catch { if (id === run) KEY ? fail('No se ha podido cargar', route) : route(); return; }
  title(e.title);
  view.innerHTML = `<div class="head"><div><h1>${esc(e.title)}</h1><div class="meta" style="margin-top:6px"><span>${esc(D(e.start, { weekday: 'long', day: 'numeric', month: 'long' }))}, ${esc(hours(e))}. ${esc(e.place)}</span></div></div></div>
  ${e.state === 'oculta' ? '<div class="ownerbar"><span>Está oculta: solo la ves tú.</span></div>' : e.state === 'cerrada' ? '<div class="ownerbar"><span>La lista está cerrada: se ve, pero nadie se puede apuntar.</span></div>' : ''}
  <div class="stats" id="st"></div>
  <div class="row" style="margin-bottom:26px"><button class="btn" id="add">Apuntar</button><a class="btn ghost" href="${esc(door + '&f=' + encodeURIComponent(e.key))}" target="_blank" rel="noopener">Escanear</a><button class="btn ghost" id="cp">Copiar link</button><button class="btn ghost" id="ed">Editar fiesta</button>${e.state === 'oculta' ? '' : `<a class="btn ghost" data-go href="?e=${esc(e.slug)}">Ver página</a>`}</div>
  <h2 class="sec">Invitados</h2><div class="tools"><input class="i" type="search" placeholder="Buscar nombre" aria-label="Buscar nombre"><div class="seg" style="align-self:center">${[['all', 'Todos'], ['out', 'Faltan'], ['in', 'Dentro']].map(([k, v]) => `<button data-k="${k}" aria-pressed="${k === only}">${v}</button>`).join('')}</div></div><div id="gl"></div><div class="links"><button id="csv">Descargar lista</button></div>`;
  const flat = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const draw = () => {
    const tot = g.reduce((a, x) => a + x.people, 0), ins = g.reduce((a, x) => a + (x.in ? x.people : 0), 0);
    $('#st').innerHTML = [[tot, e.cap ? 'de ' + esc(e.cap) + ' plazas' : 'personas en la lista'], [ins, 'dentro'], [tot - ins, 'faltan']].map(([n, s]) => `<div class="stat"><b>${n}</b><span>${s}</span></div>`).join('');
    const l = g.filter(x => (only === 'all' || x.in === (only === 'in')) && flat(x.name + ' ' + x.contact).includes(flat(find))).sort((a, b) => a.name.localeCompare(b.name, 'es'));
    $('#gl').innerHTML = l.length ? `<ul class="guests">${l.map(x => `<li data-c="${esc(x.code)}"><button class="chk" aria-pressed="${x.in}" aria-label="${esc(x.name)} dentro">${I.ok}</button><div class="who"><b>${esc(x.name)}</b><span>${esc([x.contact, x.in && x.time ? 'entró a las ' + x.time : ''].filter(Boolean).join(', '))}</span></div><span class="n">${x.people}</span><button class="x" aria-label="Borrar a ${esc(x.name)}">×</button></li>`).join('')}</ul>` : `<div class="empty"><b>${g.length ? 'Nadie con ese filtro' : 'Todavía no hay nadie apuntado'}</b>${g.length ? '' : 'Copia el link y compártelo.'}</div>`;
  };
  draw();
  $('input[type=search]', view).oninput = ev => { find = ev.target.value; draw(); };
  view.querySelectorAll('.seg button').forEach(b => b.onclick = () => { only = b.dataset.k; view.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  $('#gl').onclick = async ev => {
    const b = ev.target.closest('button'), x = b && g.find(v => v.code === b.closest('li').dataset.c); if (!x) return;
    if (b.className === 'x') return ask(`¿Borrar a ${x.name}?`, 'Se quita de la lista y su código deja de valer.', 'Borrar', async () => { const r = await mine({ do: 'remove', code: x.code }); if (!r.ok) throw 0; g = g.filter(v => v !== x); draw(); toast('Borrado'); });
    const was = x.in, tm = x.time; x.in = !was; x.time = x.in ? now().slice(11) : ''; draw();
    try { const r = await mine({ do: 'mark', code: x.code, in: x.in, time: x.time }); if (!r.ok) throw 0; } catch { x.in = was; x.time = tm; if (id === run) draw(); toast('No se ha guardado. Prueba otra vez.'); }
  };
  $('#cp').onclick = () => copy(link(e)); $('#ed').onclick = () => { ++run; edit(e); window.scrollTo(0, 0); };
  $('#csv').onclick = () => save(e.slug + '.csv', 'text/csv', '﻿' + [['Nombre', 'Personas', 'Contacto', 'Dentro']].concat(g.map(x => [x.name, x.people, x.contact, x.in ? x.time || 'Sí' : ''])).map(r => r.map(v => { v = String(v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(';')).join('\r\n'));
  $('#add').onclick = () => {
    const d = dlg(`<h2>Apuntar a alguien</h2><form method="dialog"><label class="f">Nombre<input class="i" name="name" maxlength="60" required></label><div class="two"><label class="f">Personas<input class="i" name="people" type="number" inputmode="numeric" min="1" max="20" value="1"></label><label class="f">Contacto, si quieres<input class="i" name="contact" maxlength="80" autocapitalize="none"></label></div><div class="row"><button type="button" class="btn ghost" data-x>Cancelar</button><button class="btn">Apuntar</button></div><p class="err" role="alert" hidden></p></form>`), f = $('form', d);
    f.onsubmit = async ev => { ev.preventDefault(); const b = f.querySelectorAll('.row .btn')[1]; b.disabled = true;
      try { const r = await mine({ do: 'add', event: e.key, name: f.elements.name.value, people: f.elements.people.value, contact: f.elements.contact.value }); if (!r.ok) throw 0; const n = await mine({ do: 'list', event: e.key }); if (n.ok) g = n.guests; d.remove(); if (id === run) draw(); toast(r.updated ? 'Ya estaba: datos cambiados' : 'Apuntado'); }
      catch { b.disabled = false; const m = $('.err', f); m.textContent = 'No se ha guardado. Prueba otra vez.'; m.hidden = false; } };
  };
}
function dlg(h) { const d = document.createElement('dialog'); d.innerHTML = h; document.body.append(d); d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target.closest('[data-x]')) d.close(); }); d.showModal(); return d; }
function ask(h, p, b, fn) {
  const d = dlg(`<h2>${esc(h)}</h2><p style="color:var(--soft);margin-bottom:18px">${esc(p)}</p><div class="row"><button class="btn ghost" data-x>Cancelar</button><button class="btn red">${esc(b)}</button></div><p class="err" role="alert" hidden></p>`), k = $('.red', d);
  k.onclick = async () => { k.disabled = true; try { await fn(); d.close(); } catch (e) { k.disabled = false; const m = $('.err', d); m.textContent = typeof e === 'string' ? e : 'No se ha podido. Prueba otra vez.'; m.hidden = false; } };
}

/* crear o cambiar una fiesta */
function edit(e) {
  title(e ? 'Editar fiesta' : 'Crear evento'); $('.nav nav a').removeAttribute('aria-current');
  const v = e || { state: 'publicada' }, fr = (k, l, x = '') => `<label class="f">${l}<input class="i" name="${k}" value="${esc(v[k])}" ${x}></label>`;
  let photo = '', color = v.color || '#4a3a6a', cuts = false;
  view.innerHTML = `<div class="head"><h1>${e ? 'Editar fiesta' : 'Crear evento'}</h1></div><form novalidate>
  <div class="coverpick"><img class="ph" alt=""><div><label class="btn ghost" style="cursor:pointer">Elegir cartel<input type="file" accept="image/*" style="position:absolute;opacity:0;width:1px;height:1px"></label><p class="hint">Mejor vertical 4:5. El color de la página sale del cartel.</p></div></div>
  ${fr('title', 'Nombre de la fiesta', 'maxlength="90"')}<div class="two">${fr('start', 'Empieza', 'type="datetime-local"')}${fr('end', 'Acaba', 'type="datetime-local"')}</div><div class="two">${fr('place', 'Sala', 'maxlength="60"')}${fr('address', 'Dirección', 'maxlength="120"')}</div>${fr('djs', 'DJs, separados por comas', 'maxlength="200"')}
  <label class="f">Texto<textarea class="i" name="text" maxlength="3000">${esc(v.text)}</textarea></label>${fr('tickets', 'Enlace para comprar entradas', 'type="url" inputmode="url" placeholder="https://" maxlength="300"')}
  <div class="two">${fr('cap', 'Plazas en la lista (vacío: sin límite)', 'type="number" inputmode="numeric" min="1" max="5000"')}<label class="f">Estado<select class="i" name="state">${[['publicada', 'Publicada'], ['cerrada', 'Se ve, con la lista cerrada'], ['oculta', 'Oculta, solo la veo yo']].map(([a, b]) => `<option value="${a}"${a === v.state ? ' selected' : ''}>${b}</option>`).join('')}</select></label></div>
  <p class="err" role="alert" hidden style="margin:0 0 12px"></p><div class="row"><button type="button" class="btn ghost" id="no">Cancelar</button><button class="btn" id="yes">${e ? 'Guardar cambios' : 'Crear evento'}</button></div></form>${e ? '<div class="links" style="margin-top:26px"><button id="del">Borrar esta fiesta</button></div>' : ''}`;
  const f = $('form', view), img = $('.coverpick img'), err = $('.err', f), el = f.elements, bad = m => { err.textContent = m; err.hidden = false; $('#yes').disabled = false; $('#yes').textContent = e ? 'Guardar cambios' : 'Crear evento'; };
  if (e) cover(img, e);
  el.start.onchange = () => { if (el.start.value && !el.end.value) { const h = el.start.value.slice(11); el.end.value = h >= '20:00' ? plus(el.start.value, 1) + 'T04:00' : el.start.value.slice(0, 10) + 'T23:00'; } };
  $('input[type=file]', f).onchange = async ev => {
    const file = ev.target.files[0]; if (!file) return;
    try {
      const u = URL.createObjectURL(file), im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'), x = c.getContext('2d');
      for (let w = Math.min(900, im.naturalWidth), q = .85; ; q -= .1) {
        if (q < .5) { w = Math.round(w * .8); q = .8; }
        c.width = w; c.height = Math.round(w * im.naturalHeight / im.naturalWidth); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); photo = c.toDataURL('image/jpeg', q);
        if (photo.length <= 170000) break;
      }
      const s = document.createElement('canvas'); s.width = s.height = 1; const y = s.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, 1, 1); color = '#' + [...y.getImageData(0, 0, 1, 1).data].slice(0, 3).map(n => n.toString(16).padStart(2, '0')).join('');
      img.src = photo; URL.revokeObjectURL(u); err.hidden = true;
    } catch { photo = ''; bad('No puedo abrir esa imagen. Prueba con un JPG o PNG.'); }
  };
  $('#no').onclick = () => e ? route() : go('./');
  f.onsubmit = async ev => {
    ev.preventDefault(); if (cuts) return; const o = { slug: e ? e.slug : '', color }; ['title', 'start', 'end', 'place', 'address', 'djs', 'text', 'tickets', 'cap', 'state'].forEach(k => o[k] = el[k].value.trim());
    if (!o.title) return bad('Pon el nombre de la fiesta.'); if (!o.start || !o.end) return bad('Pon cuándo empieza y cuándo acaba.'); if (o.end <= o.start) return bad('La hora de acabar tiene que ser después. Si acaba de madrugada, pon el día siguiente.'); if (!o.place) return bad('Pon la sala.'); if (o.tickets && !/^https:\/\/\S+$/.test(o.tickets)) return bad('El enlace de entradas tiene que empezar por https://');
    cuts = true; err.hidden = true; $('#yes').disabled = true; $('#yes').textContent = 'Guardando…';
    try { const r = await mine({ do: 'saveEvent', e: o, photo }); cuts = false; if (!r.ok) return bad(r.error === 'foto' ? 'El cartel no se ha podido guardar. Prueba con otro.' : 'No se ha guardado. Revisa los datos.'); EVS = null; toast(e ? 'Cambios guardados' : 'Fiesta creada'); go('?m=' + r.slug, true); }
    catch { cuts = false; bad('No se ha guardado. Mira tu internet y prueba otra vez.'); }
  };
  if (e) $('#del').onclick = () => ask(`¿Borrar «${e.title}»?`, 'No se puede deshacer.', 'Borrar', async () => { const r = await mine({ do: 'deleteEvent', slug: e.slug }); if (!r.ok) throw r.error === 'con gente' ? 'Tiene gente apuntada. Ponla como oculta en vez de borrarla.' : 'No se ha podido borrar.'; EVS = null; go('./', true); toast('Fiesta borrada'); });
}

document.documentElement.lang = ES ? 'es' : 'en'; document.querySelectorAll('[data-t]').forEach(n => n.textContent = t(n.dataset.t));
const clock = () => $('#clock').textContent = now().slice(11) + ' Amsterdam'; clock(); setInterval(clock, 20000);
route();
