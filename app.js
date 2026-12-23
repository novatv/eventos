'use strict';
/* Pagina de eventos. El nombre de la marca se cambia solo aqui. */
const MARCA = 'Fiesta y Perreo';
const API = 'https://script.google.com/macros/s/AKfycbxdINsl_jki9W-S4Poqc4QwKYZePbRM4VitIfh5ojUYjz_Jb1cX12OHZ9Lg0VIiARRqLQ/exec';
const VAN_MIN = Infinity;               // el publico no ve cuanta gente va; un numero (30) lo ensena a partir de ahi

const LG = (() => { const q = (new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || navigator.language || 'es').slice(0, 2).toLowerCase(); return q === 'es' ? 0 : q === 'nl' ? 2 : 1; })(), ES = LG === 0, LANG = ['es', 'en', 'nl'][LG], L = ['es-ES', 'en-GB', 'nl-NL'][LG];
const TX = {
  top: ['Top DJ', 'Top DJ', 'Top DJ'], toph: ['Top Reggaeton DJ Ámsterdam', 'Top Reggaeton DJ Amsterdam', 'Top Reggaeton DJ Amsterdam'], topi: ['Vota por tu DJ de reggaeton favorito de Ámsterdam. Un voto al día.', 'Vote for your favourite reggaeton DJ in Amsterdam. One vote a day.', 'Stem op je favoriete reggaeton DJ in Amsterdam. Eén stem per dag.'],
  vote: ['Votar', 'Vote', 'Stem'], votes: ['votos', 'votes', 'stemmen'], voted: ['Hoy has votado por {d}. Vuelve mañana.', 'Today you voted for {d}. Come back tomorrow.', 'Vandaag heb je op {d} gestemd. Kom morgen terug.'], thx: ['¡Voto contado!', 'Vote counted!', 'Stem geteld!'],
  sugh: ['¿Falta algún DJ?', 'Missing a DJ?', 'Mis je een DJ?'], sugn: ['Nombre del DJ', 'DJ name', 'Naam van de DJ'], sugi: ['Instagram (opcional)', 'Instagram (optional)', 'Instagram (optioneel)'], sugb: ['Proponer', 'Suggest', 'Voorstellen'], sugc: ['País', 'Country', 'Land'], sugp: ['Foto (opcional)', 'Photo (optional)', 'Foto (optioneel)'], sugpx: ['Foto lista', 'Photo ready', 'Foto klaar'], sugok: ['Gracias. Lo revisamos y lo añadimos.', 'Thanks. We will check and add them.', 'Bedankt. We bekijken het en voegen hem toe.'], nodj: ['Pronto, los primeros DJs.', 'DJs coming soon.', 'Binnenkort de eerste DJs.'],
  events: ['Eventos', 'Events', 'Evenementen'], nextp: ['Próxima fiesta', 'Next party', 'Volgend feest'], join: ['Apúntate gratis', 'Join the list', 'Gratis op de lijst'], soon: ['Fiestas de reggaeton y perreo en Ámsterdam. Apúntate gratis y entra con tu QR.', 'Reggaeton and perreo parties in Amsterdam. Join the list for free and get in with your QR.', 'Reggaeton- en perreofeesten in Amsterdam. Zet je gratis op de lijst en kom binnen met je QR.'], next: ['Próximos', 'Upcoming', 'Komend'], past: ['Pasados', 'Past', 'Geweest'], today: ['Hoy', 'Today', 'Vandaag'], tomorrow: ['Mañana', 'Tomorrow', 'Morgen'],
  none: ['No hay fiestas nuevas todavía', 'No new parties yet', 'Nog geen nieuwe feesten'], none2: ['Vuelve pronto: aquí salen las próximas.', 'Check back soon, the next ones show up here.', 'Kom snel terug, de volgende verschijnen hier.'], nopast: ['Aún no hay fiestas pasadas', 'No past parties yet', 'Nog geen eerdere feesten'],
  full: ['Lista completa', 'List full', 'Lijst vol'], closed: ['Lista cerrada', 'List closed', 'Lijst gesloten'], open: ['Lista abierta', 'List open', 'Lijst open'], in: ['Estás en la lista', 'You are on the list', 'Je staat op de lijst'],
  going: ['van', 'going', 'gaan'], list: ['Lista de invitados', 'Guest list', 'Gastenlijst'], intro: ['Apúntate y recibe tu código para la puerta.', 'Sign up and get your code for the door.', 'Zet je op de lijst en krijg je code voor de deur.'],
  name: ['Nombre y apellido', 'Full name', 'Voor- en achternaam'], contact: ['WhatsApp, ahí te mandamos el QR', 'WhatsApp, we send your QR there', 'WhatsApp, daar sturen we je QR naartoe'], people: ['Cuántos sois, contándote a ti', 'How many, including you', 'Met hoeveel, jij meegeteld'],
  send: ['Apuntarme', 'Join the list', 'Zet me op de lijst'], sending: ['Apuntando…', 'Saving…', 'Bezig…'], show: ['Enseña este código en la puerta', 'Show this code at the door', 'Laat deze code zien bij de deur'], cap: ['Haz una captura para tenerlo aunque no haya internet.', 'Take a screenshot so you have it offline.', 'Maak een screenshot, dan heb je hem ook zonder internet.'],
  change: ['Cambiar mis datos', 'Change my details', 'Mijn gegevens wijzigen'], dl: ['Descargar QR', 'Download QR', 'QR downloaden'], other: ['Apuntar a otra persona', 'Add someone else', 'Iemand anders toevoegen'], person: ['persona', 'person', 'persoon'], persons: ['personas', 'people', 'personen'],
  tickets: ['Comprar entrada', 'Buy ticket', 'Ticket kopen'], pals: ['Trae {n} amigos y entras gratis', 'Bring {n} friends and get in free', 'Neem {n} vrienden mee en je komt gratis binnen'], palsok: ['¡Entras gratis! Tus amigos ya están en la lista', 'You get in free! Your friends are on the list', 'Jij komt gratis binnen! Je vrienden staan op de lijst'], palsn: ['Llevas {a} de {n}. Cuentan cuando se apuntan con tu enlace.', '{a} of {n} so far. They count when they sign up with your link.', '{a} van {n}. Ze tellen als ze zich aanmelden met jouw link.'], palsb: ['Invitar amigos', 'Invite friends', 'Vrienden uitnodigen'], palsm: ['Vente conmigo a {t}, apúntate gratis aquí:', 'Come with me to {t}, join the list for free here:', 'Ga mee naar {t}, zet je hier gratis op de lijst:'], tnew: ['¿No carga? Ábrelo aquí', 'Not loading? Open it here', 'Laadt het niet? Open het hier'], tclose: ['Cerrar', 'Close', 'Sluiten'], about: ['Sobre la fiesta', 'About the party', 'Over het feest'], djs: ['DJs', 'DJs', 'DJs'], where: ['Ver en el mapa', 'See on map', 'Bekijk op de kaart'], cal: ['Añadir al calendario', 'Add to calendar', 'Toevoegen aan agenda'], share: ['Compartir', 'Share', 'Delen'], copied: ['Enlace copiado', 'Link copied', 'Link gekopieerd'],
  efull: ['La lista está completa. Todavía puedes comprar entrada.', 'The list is full. You can still buy a ticket.', 'De lijst is vol. Je kunt nog wel een ticket kopen.'], efull2: ['No queda sitio para tantas personas.', 'There is no room for that many people.', 'Er is geen plek voor zoveel mensen.'], eclosed: ['La lista gratis ya está cerrada: cierra a las 19:00 el día de la fiesta. Todavía puedes comprar entrada.', 'The free list is closed: it closes at 19:00 on the day of the party. You can still buy a ticket.', 'De gratis lijst is gesloten: hij sluit om 19:00 op de dag van het feest. Je kunt nog wel een ticket kopen.'], over: ['Esta fiesta ya ha pasado.', 'This party is over.', 'Dit feest is al geweest.'],
  edata: ['Revisa el nombre y el número de WhatsApp.', 'Check your name and WhatsApp number.', 'Controleer je naam en WhatsApp-nummer.'], enet: ['No se ha podido guardar. Mira tu internet y prueba otra vez.', 'Could not save. Check your connection and try again.', 'Opslaan is niet gelukt. Check je internet en probeer het opnieuw.'],
  ask: ['Pide tu sitio. Cuando te lo aprobemos, tu código para la puerta sale aquí.', 'Request your spot. Once we approve it, your door code shows up here.', 'Vraag je plek aan. Zodra we je goedkeuren, verschijnt je code voor de deur hier.'], asend: ['Pedir sitio', 'Request a spot', 'Plek aanvragen'],
  wait: ['Solicitud enviada', 'Request sent', 'Aanvraag verstuurd'], wait2: ['Estamos revisando la lista. Tu código sale en esta página en cuanto te aprobemos.', 'We are going through the list. Your code shows up on this page as soon as you are approved.', 'We lopen de lijst door. Je code verschijnt op deze pagina zodra je bent goedgekeurd.'],
  no: ['Esta vez no hay sitio en la lista', 'No room on the list this time', 'Deze keer is er geen plek op de lijst'], no2: ['Todavía puedes comprar entrada.', 'You can still buy a ticket.', 'Je kunt nog wel een ticket kopen.'],
  erep: ['Ese contacto ya está apuntado. Si has perdido tu código, escríbenos y te lo mandamos.', 'That contact is already signed up. If you lost your code, message us and we will send it.', 'Dit nummer staat al op de lijst. Code kwijt? Stuur ons een bericht.'], badlink: ['Ese enlace ya no vale', 'That link no longer works', 'Deze link werkt niet meer'],
  get: ['Descargar la app', 'Get the app', 'App downloaden'], org: ['Panel privado', 'Private panel', 'Privépaneel'], off: ['Sin internet. Ves lo último que se guardó.', 'You are offline. Showing the last saved version.', 'Geen internet. Je ziet de laatst opgeslagen versie.'],
  app1: ['Tus fiestas y tu código, siempre en el móvil', 'Your parties and your code, always on your phone', 'Je feesten en je code, altijd op je telefoon'], app2: ['Se abre aunque no haya internet, para enseñar tu código en la puerta.', 'It opens without internet, so you can always show your code at the door.', 'Werkt ook zonder internet, zodat je je code altijd bij de deur kunt laten zien.'],
  apk: ['Descargar para Android', 'Download for Android', 'Downloaden voor Android'], apk2: ['Abre el archivo descargado y acepta instalarlo. Android lo pregunta porque no viene de Google Play.', 'Open the downloaded file and accept the install. Android asks because it does not come from Google Play.', 'Open het gedownloade bestand en sta de installatie toe. Android vraagt dit omdat het niet uit Google Play komt.'],
  ios: ['En iPhone', 'On iPhone', 'Op iPhone'], ios2: ['Abre esta página en Safari, pulsa Compartir y luego «Añadir a pantalla de inicio». Después pide sitio desde la app, para que tu código se quede ahí.', 'Open this page in Safari, tap Share, then “Add to Home Screen”. Then request your spot from the app, so your code stays there.', 'Open deze pagina in Safari, tik op Delen en dan op “Zet op beginscherm”. Vraag daarna je plek aan vanuit de app, zodat je code daar blijft.'],
  load: ['No se han podido cargar las fiestas', 'Could not load the parties', 'De feesten konden niet worden geladen'], retry: ['Probar otra vez', 'Try again', 'Opnieuw proberen'], nf: ['Esta fiesta no existe', 'This party does not exist', 'Dit feest bestaat niet'], back: ['Ver todas las fiestas', 'See all parties', 'Alle feesten bekijken'],
  use: ['Tu contacto solo se usa para la lista de esta fiesta.', 'Your contact is only used for this guest list.', 'Je contactgegevens worden alleen voor deze gastenlijst gebruikt.'], less: ['Menos', 'Fewer', 'Minder'], more: ['Más', 'More', 'Meer']
};
const t = k => TX[k][LG] || TX[k][1];
const APP = window.Android || null, INST = !!APP || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const $ = (s, r = document) => r.querySelector(s), view = $('#view');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const mem = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = { pin: svg('<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>'), who: svg('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2 .8 3.200 2.600 3.500 5.500"/>'), ok: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>') };

/* la llave del dueno llega una vez en el enlace del panel y se quita de la barra */
const hk = /^#k=([0-9a-f]{32})$/i.exec(location.hash);
const tk = /^#t=([0-9A-F]{16})$/.exec(location.hash);      // enlace personal de un invitado
if (hk) { mem.set('ev_key', hk[1]); history.replaceState(null, '', location.pathname + location.search); }
let KEY = mem.get('ev_key'), EVS = null, MIAS = null, run = 0;

async function api(o) {
  const c = new AbortController(), h = setTimeout(() => c.abort(), 25000);
  try { const r = await fetch(API, { method: 'POST', body: JSON.stringify(o), signal: c.signal }); return await r.json(); } finally { clearTimeout(h); }
}
const mine = o => api(Object.assign({ app: KEY }, o));
function toast(m, b, fn) { const e = $('#toast'); e.textContent = m; if (b) { const k = document.createElement('button'); k.textContent = b; k.onclick = () => { e.hidden = true; fn(); }; e.append(k); } e.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => e.hidden = true, b ? 7000 : 3200); }

/* horas: siempre las de Amsterdam, este donde este el movil */
const now = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam', dateStyle: 'short', timeStyle: 'short' }).format(new Date()).replace(' ', 'T');
const D = (s, o) => new Intl.DateTimeFormat(L, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(s.slice(0, 10) + 'T12:00Z'));
const plus = (s, n) => new Date(Date.parse(s.slice(0, 10) + 'T12:00Z') + n * 864e5).toISOString().slice(0, 10);
const dayName = s => { const h = now().slice(0, 10), d = s.slice(0, 10); return d === h ? t('today') : d === plus(h, 1) ? t('tomorrow') : D(s, { day: 'numeric', month: 'short' }); };
/* hora de Amsterdam a milisegundos */
const stamp = s => { const g = Date.parse(s + ':00Z'), z = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Amsterdam', dateStyle: 'short', timeStyle: 'short' }).format(g).replace(' ', 'T'); return g - (Date.parse(z + ':00Z') - g); };
window.DD = s => D(s, { day: 'numeric', month: 'short' });
const hours = e => e.start.slice(11) + ' – ' + e.end.slice(11);
const alive = e => e.end > now();

/* portadas: un archivo de la web o una foto guardada en la hoja */
const pics = {};
/* los carteles subidos se guardan en el movil: salen al momento y sin internet */
async function saved(k, get) {
  const c = window.caches && await caches.open('carteles').catch(() => null), u = 'cartel/' + encodeURIComponent(k), old = c && await c.match(u); if (old) return old.text();
  const d = await get(); if (c) c.put(u, new Response(d)).catch(() => {}); return d;
}
function cover(img, e) {
  if (!e.cover) { img.removeAttribute('src'); return; }
  if (e.cover[0] !== 'v') { img.src = e.cover; return; }
  const k = e.slug + e.cover;
  /* primero el archivo que ya esta en la web (rapido); si aun no existe, se pide a la hoja */
  img.onerror = () => { img.onerror = null; (pics[k] = pics[k] || saved(k, () => api({ pub: 'cover', slug: e.slug }).then(r => r.ok && /^data:image\/jpeg;base64,/.test(r.data) ? r.data : Promise.reject()))).then(d => img.src = d).catch(() => { delete pics[k]; }); };
  img.src = `covers/${e.slug}-${e.cover}.jpg`;
}
function paintCovers(list) { view.querySelectorAll('img[data-c]').forEach(i => { const e = list.find(x => x.slug === i.dataset.c); if (e) cover(i, e); }); }
/* la lista gratis cierra el mismo día de la fiesta a las 19:00 (hora de Ámsterdam) */
const CIERRE = '19:00';
const amsNow = () => new Date().toLocaleString('sv', { timeZone: 'Europe/Amsterdam' }).replace(' ', 'T').slice(0, 16);
/* excepciones por día de fiesta: 18-12-2026 hasta las 22:00 */
const CIERRES = { '2026-12-18': '22:00' };
const shut = e => e.state === 'cerrada' || amsNow() >= String(e.start).slice(0, 10) + 'T' + (CIERRES[String(e.start).slice(0, 10)] || CIERRE);
function tint(e) { document.body.classList.toggle('tinted', !!e); if (e) document.body.style.setProperty('--tint', /^#[0-9a-f]{6}$/i.test(e.color) ? e.color : '#4a3a6a'); }
function title(s) { document.title = [s, MARCA].filter(Boolean).join(' · ') ; }

/* ---- rutas ---- */
function go(u, rep) { history[rep ? 'replaceState' : 'pushState'](rep ? history.state : 'in', '', u); route(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); }
document.addEventListener('click', ev => { const a = ev.target.closest('a[data-go]'); if (!a || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return; ev.preventDefault(); go(a.getAttribute('href')); });
addEventListener('popstate', () => route());
/* píxel de Meta (dale reggaetonb): solo visitantes, nunca el organizador */
const px = (ev, d) => { try { if (window.fbq && !KEY) fbq('track', ev, d); } catch {} };
/* compra dentro de la web: Fourvenues y RA tienen version para incrustar; el resto abre pestaña */
function embed(u) {
  let m = u.match(/^https:\/\/(?:www\.)?fourvenues\.com\/(?:[a-z]{2}\/)?(?!iframe\/)([\w-]+)\/([\w-]+)\/?(?:[?#].*)?$/i); if (m) return `https://www.fourvenues.com/iframe/${m[1]}/${m[2]}`;
  m = u.match(/^https:\/\/(?:[a-z]{2,3}\.)?ra\.co\/events\/(\d+)/i); if (m) return `https://ra.co/widget/event/${m[1]}`;
  return '';
}
document.addEventListener('click', ev => {
  const a = ev.target.closest && ev.target.closest('a[target="_blank"]'); if (!a || !/^https:/.test(a.href) || a.textContent !== t('tickets')) return;
  px('InitiateCheckout', { content_name: new URLSearchParams(location.search).get('e') || '' });
  const src = a.hasAttribute('data-buy') && embed(a.href); if (!src) return;
  ev.preventDefault();
  const d = dlg(`<div class="buyhd"><h2>${t('tickets')}</h2><button type="button" class="buyx" data-x aria-label="${t('tclose')}">✕</button></div><iframe class="buyf" src="${esc(src)}" title="${t('tickets')}" allow="payment *; clipboard-write" referrerpolicy="strict-origin-when-cross-origin"></iframe><a class="buyout" href="${esc(a.href)}" target="_blank" rel="noopener">${t('tnew')}</a>`);
  d.classList.add('buy');
});
function route() {
  const q = new URLSearchParams(location.search), id = ++run; px('PageView'); if (q.get('e')) px('ViewContent', { content_name: q.get('e') }); view.className = ''; tint(null); $('#newBtn').hidden = $('#okBtn').hidden = !KEY; $('#okBtn').removeAttribute('aria-current');
  document.querySelectorAll('dialog').forEach(d => d.remove());
  foot(); if (q.get('p') === 'app' && !INST) return getApp();
  if (q.get('p') === 'entrar') return enter(id);
  if (q.get('p') === 'top') return topdj(id);
  if (q.get('p') === 'lista' && KEY) return approvals(id);
  if (q.get('m') && KEY) return q.get('m') === 'new' ? edit(null) : manage(q.get('m'), id);
  if (q.get('e') && /^[A-Za-z0-9]{10}$/.test(q.get('r') || '')) { const m = mem.get('ev_ref') || {}; m[q.get('e')] = q.get('r'); mem.set('ev_ref', m); }
  if (q.get('e')) return party(q.get('e'), id);
  home(id);
}
/* pie: bajar la app y entrar o salir de la zona del organizador */
function foot() {
  $('#foot').innerHTML = `<a class="btn full wa" href="https://chat.whatsapp.com/CeBXGHOu4F15SiiAKyHtzg" target="_blank" rel="noopener">${['Únete a la comunidad de Ámsterdam en WhatsApp', 'Join the Amsterdam community on WhatsApp', 'Sluit je aan bij de Amsterdam-community op WhatsApp'][LG]}</a>` + (INST ? '' : `<a data-go href="?p=app">${t('get')}</a>`) + (KEY ? '<button>Salir de mi zona</button>' : `<a data-go href="?p=entrar">${t('org')}</a>`);
  $('#foot').insertAdjacentHTML('afterbegin', `<span class="langs">${['ES', 'EN', 'NL'].map((x, i) => `<button data-lg="${x.toLowerCase()}"${i === LG ? ' aria-current="true"' : ''}>${x}</button>`).join('')}</span>`);
  $('#foot .langs').onclick = ev => { const l = ev.target.dataset && ev.target.dataset.lg; if (!l) return; localStorage.setItem('lang', l); const q = new URLSearchParams(location.search); q.delete('lang'); location.search = q.toString() || ''; if (!q.toString()) location.reload(); };
  const b = $('#foot button:not([data-lg])'); if (b) b.onclick = () => ask('¿Salir de tu zona?', 'En este móvil dejas de ver la lista y de aprobar. Para volver a entrar necesitas el código del panel.', 'Salir', async () => { mem.set('ev_key', KEY = null); MIAS = null; setTimeout(() => go('./', true)); }, 'btn');
}
function getApp() {
  title(t('get')); view.innerHTML = `<div class="getapp"><img src="icon-192.png" alt="" width="96" height="96"><h1>${t('app1')}</h1><p>${t('app2')}</p><a class="btn" href="app/eventos.apk" download>${t('apk')}</a><p class="hint">${t('apk2')}</p><h2 class="sec">${t('ios')}</h2><p>${t('ios2')}</p></div>`;
}
/* el organizador entra leyendo el codigo «Conectar la app» de su panel */
async function enter(id) {
  title('Organizador'); if (KEY) return go('?p=lista', true);
  view.innerHTML = `<div class="getapp"><h1>Panel privado</h1><p>Solo para el organizador. Entra con tu contraseña.</p><form id="lg" autocomplete="on"><input type="text" name="username" value="organizador" autocomplete="username" hidden><label class="f">Contraseña<input class="i" type="password" name="pw" autocomplete="current-password" required minlength="8"></label><p class="err" role="alert" hidden></p><button class="btn full">Entrar</button></form><p class="hint" style="margin-top:26px">O con el código «Conectar la app» de tu panel de Google:</p><div class="cam"><video muted playsinline></video></div><p class="err" role="alert" hidden></p><button class="btn ghost" id="camb">Abrir la cámara</button></div>`;
  const lg = $('#lg'), le = $('.err', lg);
  lg.onsubmit = async ev => {
    ev.preventDefault(); const bt = $('button', lg); bt.disabled = true; le.hidden = true;
    try {
      const r = await api({ login: lg.pw.value });
      if (id !== run) return;
      if (r.ok && /^[0-9a-f]{32}$/i.test(r.key)) { mem.set('ev_key', KEY = r.key); go('?p=lista', true); toast('Dentro'); return; }
      le.textContent = r.error === 'espera' ? 'Demasiados intentos. Espera 15 minutos.' : r.error === 'sin clave' ? 'El panel aún no tiene contraseña.' : 'Contraseña incorrecta.';
    } catch { le.textContent = 'Sin conexión. Prueba otra vez.'; }
    le.hidden = false; bt.disabled = false;
  };
  const v = $('video', view), b = $('#camb'), err = $('.cam + .err', view), bad = m => { err.textContent = m; err.hidden = false; b.hidden = false; b.disabled = false; };
  b.onclick = async () => {
    b.disabled = true; err.hidden = true; let st;
    const stop = () => st && st.getTracks().forEach(x => x.stop());
    try {
      if (!window.jsQR) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'jsQR.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
      st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'environment', width: { ideal: 1280 } } });
    } catch (e) { return bad(e && e.name === 'NotAllowedError' ? 'No hay permiso para la cámara. Actívalo en los ajustes del móvil y prueba otra vez.' : 'No se ha podido abrir la cámara. Prueba otra vez.'); }
    if (id !== run) return stop(); v.srcObject = st; v.play().catch(() => {}); b.hidden = true; $('.cam').classList.add('on');
    const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true });
    (function look() {
      if (id !== run) return stop(); if (document.hidden || !v.videoWidth) return setTimeout(look, 300);
      const k = Math.min(1, 800 / v.videoWidth); c.width = v.videoWidth * k; c.height = v.videoHeight * k; x.drawImage(v, 0, 0, c.width, c.height);
      const q = jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height, { inversionAttempts: 'dontInvert' }), m = q && /^DRAPP-([0-9a-f]{32})$/i.exec(q.data);
      if (q && q.data && !m) { err.textContent = 'Ese código no es el del panel. Pulsa «Conectar la app» en tu panel.'; err.hidden = false; }
      if (!m) return setTimeout(look, 140);
      stop(); $('.cam').classList.remove('on'); err.hidden = true;
      api({ app: m[1], do: 'events' }).then(r => { if (id !== run) return; if (!r.ok) return bad('Ese código ya no vale. Recarga el panel y prueba otra vez.'); mem.set('ev_key', KEY = m[1]); go('?p=lista', true); toast('Conectado'); }).catch(() => id === run && bad('Sin conexión. Prueba otra vez.'));
    })();
  };
}
/* boton atras de Android: cierra lo abierto, vuelve, o sale de la app */
window.goBack = () => { const d = $('dialog'); if (d) { d.close(); return true; } if (!location.search) return false; history.state === 'in' ? history.back() : go('./', true); return true; };

/* primera visita: una copia de la lista guardada en la propia web sale al instante, mientras responde la hoja */
let SNAP = null;
const snap = () => SNAP = SNAP || fetch('eventos.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(l => Array.isArray(l) ? l : Promise.reject());
async function load(force) {
  if (EVS && !force) return EVS;
  const r = await api({ pub: 'events' }); if (!r.ok) throw Error(r.error);
  mem.set('ev_c', EVS = r.events); return EVS;
}
async function loadMine() { const r = await mine({ do: 'events' }); if (!r.ok) { if (r.error === 'llave') { mem.set('ev_key', KEY = null); } throw Error(r.error); } MIAS = r; badge(r.events.reduce((a, e) => a + (e.wait || 0), 0)); return r; }
function badge(n) { const b = $('#okBtn i'); b.textContent = n; b.hidden = !n; }
function fail(msg, again) { view.innerHTML = `<div class="empty"><b>${esc(msg)}</b><button class="btn ghost" style="margin-top:14px">${t('retry')}</button></div>`; $('button', view).onclick = again; }

/* ---- lista de fiestas ---- */
let tab = 'next';
async function home(id) {
  title(''); $('.nav nav a').setAttribute('aria-current', 'page');
  const first = KEY ? MIAS && MIAS.events : EVS || mem.get('ev_c');
  first ? drawHome(first) : view.innerHTML = `<div class="head"><h1>${t('events')}</h1></div><div class="skel"></div>`;
  let got = false; if (!first && !KEY) snap().then(l => { if (id === run && !got) drawHome(l); }).catch(() => {});
  try { const l = KEY ? (await loadMine()).events : await load(true); got = true; if (id === run) drawHome(l); }
  catch (e) { if (id !== run) return; if (!KEY && e.message === 'llave') return route(); if (!first) fail(t('load'), route); }
}
function chips(e) {
  const c = []; if (KEY && e.state === 'oculta') c.push('<span class="chip warn">Oculta</span>');
  const mi = (mem.get('ev_t') || {})[e.slug];
  if (KEY && e.wait) c.push(`<span class="chip warn">${e.wait} por aprobar</span>`);
  if (mi && !mi.state) c.push(`<span class="chip on">${t('in')}</span>`); else if (mi && mi.state === 'espera') c.push(`<span class="chip warn">${t('wait')}</span>`);
  else if (alive(e) && e.state !== 'oculta') c.push(shut(e) ? `<span class="chip off">${t('closed')}</span>` : e.full ? `<span class="chip off">${t('full')}</span>` : `<span class="chip live">${t('open')}</span>`);
  if (KEY || e.going >= VAN_MIN) c.push(`<span class="chip">${e.going}${KEY && e.cap ? ' de ' + esc(e.cap) : ''} ${t('going')}</span>`);
  return c.join('');
}
function drawHome(list) {
  const l = list.filter(e => alive(e) === (tab === 'next')).sort((a, b) => (a.start < b.start ? -1 : 1) * (tab === 'next' ? 1 : -1)), days = [...new Set(l.map(e => e.start.slice(0, 10)))];
  const f = tab === 'next' && l[0], col = e => /^#[0-9a-f]{6}$/i.test(e.color) ? e.color : '#ff2d87';
  const hero = f ? `<a class="hero" data-go href="?${KEY ? 'm' : 'e'}=${esc(f.slug)}" style="--c:${col(f)}"><img class="hbg" data-c="${esc(f.slug)}" alt=""><div class="htx"><span class="kick">${t('nextp')}</span><h2>${esc(f.title)}</h2><p class="hwhen">${esc(dayName(f.start.slice(0, 10)))} · ${esc(f.start.slice(11))} · ${esc(f.place)}</p><div class="chips">${chips(f)}</div><span class="btn hcta">${t('join')} →</span></div><img class="hpost" data-c="${esc(f.slug)}" alt="${esc(f.title)}"></a>` : '';
  view.innerHTML = `<p class="tag">${t('soon')}</p>` + hero + `<div class="head"><h1>${t('events')}</h1><div class="seg">${['next', 'past'].map(k => `<button data-k="${k}" aria-pressed="${k === tab}">${t(k)}</button>`).join('')}</div></div>` + (days.length ? days.map(d => `<section class="day"><div class="when"><b>${esc(dayName(d))}</b><span>${D(d, { weekday: 'long' })}</span></div><div class="rail">${l.filter(e => e.start.slice(0, 10) === d).map(e => `<a class="card" data-go href="?${KEY ? 'm' : 'e'}=${esc(e.slug)}" style="--c:${col(e)}"><div class="tx"><time>${esc(e.start.slice(11))}</time><h2>${esc(e.title)}</h2><div class="meta">${I.pin}<span>${esc(e.place)}</span></div><div class="chips">${chips(e)}</div></div><img class="thumb" data-c="${esc(e.slug)}" alt=""></a>`).join('')}</div></section>`).join('') : `<div class="empty"><b>${tab === 'next' ? t('none') : t('nopast')}</b>${tab !== 'next' ? '' : KEY ? '<a class="btn" data-go href="?m=new" style="margin-top:14px">Crear evento</a>' : t('none2')}</div>`);
  paintCovers(l); view.querySelectorAll('.seg button').forEach(b => b.onclick = () => { tab = b.dataset.k; drawHome(list); });
}

/* ---- pagina de una fiesta ---- */
async function party(slug, id) {
  $('.nav nav a').removeAttribute('aria-current'); view.className = 'wide';
  let c = (EVS || mem.get('ev_c') || []).find(e => e.slug === slug), shown = !!c, got = false;
  c ? drawParty(c) : view.innerHTML = '<div class="skel" style="height:420px"></div>';
  if (!c) snap().then(l => { const e = l.find(x => x.slug === slug); if (e && id === run && !got && !shown) { c = e; shown = true; drawParty(e); } }).catch(() => {});
  try {
    const l = await load(true); got = true; if (id !== run) return; const e = l.find(x => x.slug === slug);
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
  paintCovers([e]); reg(e, false); follow(e);
  $('#cal').onclick = () => ics(e); $('#share').onclick = () => share(e);
}
const link = e => location.origin + '/fiesta/' + e.slug + '/';
async function share(e) { const u = link(e); if (APP) return APP.share(e.title + '\n' + u); if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title: e.title, url: u }); } catch {} return; } copy(u); }
async function copy(u) { if (APP) { APP.copy(u); return toast(t('copied')); } try { await navigator.clipboard.writeText(u); toast(t('copied')); } catch { prompt('', u); } }
function save(name, type, body) {
  if (APP) return APP.save(name, type, body); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }
function ics(e) {
  if (APP) return APP.calendar(e.title, stamp(e.start), stamp(e.end), e.place + ', ' + e.address);
  const f = s => s.replace(/[-:]/g, '') + '00', x = s => String(s).replace(/[\;,]/g, '\\$&').replace(/\n/g, '\\n');
  save(e.slug + '.ics', 'text/calendar', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//eventos//ES', 'BEGIN:VTIMEZONE', 'TZID:Europe/Amsterdam', 'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'END:STANDARD', 'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'END:DAYLIGHT', 'END:VTIMEZONE', 'BEGIN:VEVENT', 'UID:' + e.slug + '@eventos', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''), 'DTSTART;TZID=Europe/Amsterdam:' + f(e.start), 'DTEND;TZID=Europe/Amsterdam:' + f(e.end), 'SUMMARY:' + x(e.title), 'LOCATION:' + x(e.place + ', ' + e.address), 'URL:' + link(e), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'));
}
const qr = (txt, s = 8) => { const q = qrcode(0, 'M'); q.addData(txt); q.make(); return q.createDataURL(s, s * 4); };
/* tarjeta blanca con el QR, la fiesta y el nombre: lo que se descarga */
function card(e, mi) {
  const q = qrcode(0, 'M'); q.addData('DR-' + mi.code); q.make();
  const n = q.getModuleCount(), m = Math.floor(720 / (n + 8)), w = m * (n + 8), c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = w; c.height = w + 150; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#111';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) x.fillRect((j + 4) * m, (i + 4) * m, m, m);
  x.textAlign = 'center'; x.font = '700 40px system-ui, sans-serif'; x.fillText(mi.name, w / 2, w + 16, w - 60);
  x.font = '400 30px system-ui, sans-serif'; x.fillText(ppl(mi.people), w / 2, w + 62, w - 60); x.fillText(e.title, w / 2, w + 106, w - 60);
  return c.toDataURL('image/png');
}
const ppl = n => n + ' ' + (n === 1 ? t('person') : t('persons'));
/* trae amigos: con su enlace, si se apuntan los que hacen falta, entra gratis */
function pals(mi) {
  if (!mi.inv) return ''; const need = mi.need || 3, fr = Math.min(mi.fr || 0, need), ok = fr >= need;
  return `<div class="pals${ok ? ' won' : ''}"><b>${ok ? t('palsok') : t('pals').replace('{n}', need)}</b><div class="pbar">${Array.from({ length: need }, (_, i) => `<i${i < fr ? ' class="on"' : ''}></i>`).join('')}</div><p>${t('palsn').replace('{a}', fr).replace('{n}', need)}</p>${ok ? '' : `<button class="btn full" data-inv>${t('palsb')}</button>`}</div>`;
}
async function invite(e, mi) { const u = link(e) + '?r=' + mi.inv, m = t('palsm').replace('{t}', e.title); if (APP) return APP.share(m + '\n' + u); if (navigator.share) { try { await navigator.share({ title: e.title, text: m, url: u }); } catch {} return; } copy(u); }
function reg(e, again, fresh) {
  const box = $('#reg'), all = mem.get('ev_t') || {}, mi = all[e.slug], buy = /^https:\/\//.test(e.tickets) ? `<a class="btn ghost full" style="margin-top:10px" href="${esc(e.tickets)}" target="_blank" rel="noopener" data-buy>${t('tickets')}</a>` : '';
  if (!alive(e)) { box.innerHTML = `<p>${t('over')}</p>`; return; }
  if (mi && mi.state && !again) {
    const no = mi.state === 'no';
    box.innerHTML = `<b style="font-size:18px">${no ? t('no') : t('wait')}</b><p style="margin-top:4px">${no ? (buy ? t('no2') : '') : esc(mi.name) + ', ' + ppl(mi.people) + '. ' + t('wait2')}</p>${!no && mi.contact ? `<div class="links"><button>${t('change')}</button></div>` : ''}${buy}`;
    const b = $('.links button', box); if (b) b.onclick = () => reg(e, true); return;
  }
  if (mi && !again) {
    box.innerHTML = `<div class="ticket"><img src="${qr('DR-' + mi.code)}" alt="QR"><div><b>${esc(mi.name)}</b><p>${ppl(mi.people)}</p><p class="hint">${t('show')}. ${t('cap')}</p></div></div><a class="btn full" style="margin-top:14px" download="QR ${esc(e.title)} - ${esc(mi.name)}.png" href="${card(e, mi)}">${t('dl')}</a><div class="links">${mi.contact ? `<button data-a="ed">${t('change')}</button>` : ''}<button data-a="new">${t('other')}</button></div>${pals(mi)}${buy}`;
    box.querySelectorAll('.links button').forEach(b => b.onclick = () => reg(e, true, b.dataset.a === 'new')); const iv = $('[data-inv]', box); if (iv) iv.onclick = () => invite(e, mi); return;
  }
  if (e.state !== 'publicada' || shut(e)) { box.innerHTML = `<p>${t('eclosed')}</p>${buy}`; return; }
  if (e.full && !mi) { box.innerHTML = `<p>${t('efull')}</p>${buy}`; return; }
  const ed = !fresh && mi, me = fresh ? { contact: (mem.get('ev_me') || {}).contact } : mi || mem.get('ev_me') || {}; let n = ed ? mi.people : 1; const label = e.auto === 'si' ? t('send') : t('asend');
  box.innerHTML = `<form novalidate><p style="margin-bottom:14px">${e.auto === 'si' ? t('intro') : t('ask')}</p><label class="f">${t('name')}<input class="i" name="name" autocomplete="name" maxlength="60" required value="${esc(me.name)}"></label><label class="f">${t('contact')}${ed ? `<input class="i" name="contact" readonly value="${esc(me.contact)}">` : telBox(me.contact)}</label><div class="f" style="font-size:14px;margin-bottom:14px">${t('people')}<div class="step"><button type="button" aria-label="${t('less')}">−</button><output>${n}</output><button type="button" aria-label="${t('more')}">+</button></div></div><input name="web" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn full">${label}</button><p class="err" role="alert" hidden></p><p class="hint">${t('use')}</p></form>${buy}`;
  const f = $('form', box), out = $('output', f), err = $('.err', f), [a, b] = f.querySelectorAll('.step button'), set = v => { n = Math.max(1, Math.min(20, v)); out.textContent = n; };
  a.onclick = () => set(n - 1); b.onclick = () => set(n + 1);
  f.onsubmit = async ev => {
    ev.preventDefault(); const go = $('.btn', f), o = { event: e.key, name: f.elements.name.value.trim(), contact: ed ? f.elements.contact.value.trim() : telVal(f), people: n, web: f.elements.web.value, code: ed ? mi.code : '', ref: ed ? '' : (mem.get('ev_ref') || {})[e.slug] || '' };
    const bad = m => { err.textContent = m; err.hidden = false; go.disabled = false; go.textContent = label; };
    if (!o.name || (ed ? o.contact.replace(/\W/g, '').length < 3 : o.contact.replace(/\D/g, '').length < 8)) return bad(t('edata'));
    go.disabled = true; go.textContent = t('sending'); err.hidden = true;
    try {
      const r = await api(o);
      if (!r.ok) return bad({ completa: t('efull2'), cerrada: t('eclosed'), datos: t('edata'), repetido: t('erep') }[r.error] || t('enet'));
      if (!r.code && !r.ref) return bad(t('enet'));
      const s = mem.get('ev_t') || {}; s[e.slug] = { code: r.code || r.ref, name: o.name, contact: o.contact, people: n, state: r.pending ? 'espera' : '', inv: r.invite || '', fr: 0, need: r.need || 3 }; mem.set('ev_t', s); mem.set('ev_me', { name: o.name, contact: o.contact }); if (!ed) px('Lead', { content_name: e.slug, num_items: n });
      if ($('#reg') === box) { reg(e, false); box.scrollIntoView({ block: 'nearest' }); follow(e); }
    } catch { bad(t('enet')); }
  };
}

/* mira si ya lo han aprobado: al abrir, y cada medio minuto mientras espera */
async function follow(e) {
  const mi = (mem.get('ev_t') || {})[e.slug], id = run; if (!mi || !alive(e)) return;
  clearTimeout(follow.h);
  try {
    const r = await api({ pub: 'ticket', code: mi.code }), s = mem.get('ev_t') || {}, x = s[e.slug]; if (!x || x.code !== mi.code) return;
    const was = JSON.stringify(x);
    if (r.ok) Object.assign(x, { name: r.name, people: r.people, state: r.state === 'si' ? '' : r.state }, r.ref ? { inv: r.ref, fr: r.friends || 0, need: r.need || 3 } : {}); else if (r.error === 'no esta') delete s[e.slug]; else return;
    if (JSON.stringify(s[e.slug]) !== was) { mem.set('ev_t', s); if (id === run && !$('#reg form')) reg(e, false); }
  } catch {}
  if (id === run && ((mem.get('ev_t') || {})[e.slug] || {}).state === 'espera') follow.h = setTimeout(function again() { document.hidden ? follow.h = setTimeout(again, 5000) : id === run && follow(e); }, 30000);
}
async function personal(code) {
  view.innerHTML = '<div class="skel" style="height:420px"></div>';
  try {
    const r = await api({ pub: 'ticket', code });
    if (!r.ok) { view.innerHTML = `<div class="empty"><b>${t('badlink')}</b><a class="btn ghost" data-go href="./" style="margin-top:14px">${t('back')}</a></div>`; return; }
    const s = mem.get('ev_t') || {}, old = s[r.slug] || {}; s[r.slug] = { code, name: r.name, people: r.people, contact: old.code === code ? old.contact : '', state: r.state === 'si' ? '' : r.state }; mem.set('ev_t', s);
    go('?e=' + r.slug, true);
  } catch { fail(t('load'), () => personal(code)); }
}

/* ---- zona del dueno ---- */
/* teléfono con prefijo: siempre llega como +31612345678, listo para WhatsApp */
const CC = [['NL', '+31'], ['ES', '+34'], ['BE', '+32'], ['DE', '+49'], ['FR', '+33'], ['UK', '+44'], ['PT', '+351'], ['IT', '+39'], ['SR', '+597'], ['CW', '+599'], ['AW', '+297'], ['CO', '+57'], ['VE', '+58'], ['EC', '+593'], ['PE', '+51'], ['MX', '+52'], ['CU', '+53'], ['US/DO/PR', '+1'], ['AR', '+54'], ['CL', '+56'], ['BR', '+55'], ['MA', '+212'], ['TR', '+90']];
function telBox(v) { v = v || ''; const m = CC.map(c => c[1]).sort((x, y) => y.length - x.length).find(c => v.startsWith(c)), num = m ? v.slice(m.length) : /^\+/.test(v) ? v : v.replace(/[^\d\s]/g, ''); return `<span class="tel"><select class="i" name="cc" aria-label="Prefijo">${CC.map(([n, c]) => `<option value="${c}"${c === (m || '+31') ? ' selected' : ''}>${n} ${c}</option>`).join('')}</select><input class="i" name="contact" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="20" required placeholder="612345678" value="${esc(num)}"></span>`; }
function telVal(f) { const v = f.elements.contact.value.trim(), d = v.replace(/\D/g, ''); return /^(\+|00)/.test(v) ? '+' + d.replace(/^00/, '') : f.elements.cc.value + d.replace(/^0+/, ''); }
/* aprobar la lista */
/* teléfono para WhatsApp: +34…/0034… tal cual, 06… holandés, 6…/7… de 9 cifras español, 10+ cifras ya con prefijo */
function phone(c) { if (!/^[+\d][\d\s().-]{7,}$/.test(c)) return ''; let d = c.replace(/\D/g, ''); if (/^\+/.test(c)) return d; if (/^00/.test(d)) return d.slice(2); if (/^0/.test(d)) return '31' + d.slice(1); if (/^[67]\d{8}$/.test(d)) return '34' + d; return d.length >= 10 ? d : ''; }
let AP = { tab: 'espera', ev: '', find: '' };
async function approvals(id) {
  title('Aprobar lista'); $('.nav nav a').removeAttribute('aria-current'); $('#okBtn').setAttribute('aria-current', 'page');
  view.innerHTML = '<div class="head"><h1>Aprobar lista</h1></div><div class="skel"></div>'; let D, busy = 0, timer;
  const flat = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), name = k => (D.events.find(e => e.key === k) || {}).title || k;
  const get = async () => { const r = await mine({ do: 'requests' }); if (!r.ok) { if (r.error === 'llave') mem.set('ev_key', KEY = null); throw Error(r.error); } return r; };
  const pick = st => D.guests.filter(g => g.state === st && (!AP.ev || g.event === AP.ev) && flat(g.name + ' ' + g.contact).includes(flat(AP.find)));
  const when = s => !s ? '' : (s.slice(0, 10) === now().slice(0, 10) ? t('today').toLowerCase() : D_(s)) + ' a las ' + s.slice(11), D_ = s => 'el ' + window.DD(s);
  const draw = () => {
    badge(D.guests.filter(g => g.state === 'espera').length);
    view.querySelectorAll('.seg button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.k === AP.tab); $('span', b).textContent = pick(b.dataset.k).length; });
    const l = pick(AP.tab).sort((a, b) => AP.tab === 'espera' ? (a.at < b.at ? -1 : 1) : a.name.localeCompare(b.name, 'es')), many = l.reduce((a, g) => a + g.people, 0);
    $('#sum').innerHTML = l.length ? `<span>${l.length === 1 ? '1 nombre' : l.length + ' nombres'}, ${ppl(many)}</span>${AP.tab === 'espera' && l.length > 1 ? `<button class="pill" id="allok" style="border:0">Aprobar los ${l.length}</button>` : ''}` : '';
    $('#al').innerHTML = l.length ? `<ul class="reqs">${l.map(g => `<li data-c="${esc(g.code)}"><div class="who"><b>${esc(g.name)}</b><span>${esc(g.contact || 'Sin contacto')}</span><span>${AP.ev ? '' : esc(name(g.event)) + '. '}${AP.tab === 'espera' ? esc('Pidió ' + when(g.at)) : g.in ? 'Ya ha entrado' : ''}</span></div><span class="n">${g.people}<small>${g.people === 1 ? t('person') : t('persons')}</small></span><div class="acts">${AP.tab === 'espera' ? '<button class="btn" data-a="Aprobado">Aprobar</button><button class="btn ghost" data-a="Rechazado">Rechazar</button>' : AP.tab === 'si' ? '<button class="btn ghost" data-a="qr">QR</button><button class="btn ghost" data-a="Rechazado">Quitar</button>' : '<button class="btn ghost" data-a="Aprobado">Aprobar</button>'}</div></li>`).join('')}</ul>` : `<div class="empty"><b>${AP.find ? 'Nadie con ese nombre' : { espera: 'No queda nadie por aprobar', si: 'Todavía no hay nadie aprobado', no: 'No has rechazado a nadie' }[AP.tab]}</b>${AP.tab === 'espera' && !AP.find ? 'Cuando alguien pida sitio, sale aquí.' : ''}</div>`;
    const a = $('#allok'); if (a) a.onclick = () => { const c = pick('espera'); ask(`¿Aprobar a los ${c.length}?`, `Son ${ppl(c.reduce((x, g) => x + g.people, 0))}${AP.ev ? ' para ' + name(AP.ev) : ''}. Su QR empieza a valer en la puerta.`, 'Aprobar', async () => { const r = await mine({ do: 'approve', codes: c.map(g => g.code), state: 'Aprobado' }); if (!r.ok) throw 0; c.forEach(g => g.state = 'si'); MIAS = null; draw(); toast('Aprobados'); }, 'btn'); };
  };
  const set = async (g, state) => {
    const was = g.state, st = { Aprobado: 'si', Rechazado: 'no' }[state]; g.state = st; draw(); busy++;
    try { const r = await mine({ do: 'approve', codes: [g.code], state }); if (!r.ok) throw 0; MIAS = null; if (id === run && st === 'si') { toast(g.name + ': aprobado'); qrBox(g); } else if (id === run) toast(g.name + (was === 'si' ? ': quitado' : ': rechazado')); }
    catch { g.state = was; if (id === run) { draw(); toast('No se ha guardado. Prueba otra vez.'); } } finally { busy--; }
  };
  const qrBox = g => {
    const u = location.origin + location.pathname + '#t=' + g.code, msg = `¡Hola ${g.name.split(' ')[0]}! Estás en la lista de ${name(g.event)}, ${ppl(g.people)}. Este es tu QR para la puerta / Here is your QR for the door: ${u}`, c = g.contact.trim(), num = phone(c), ig = /^@?[a-z0-9._]{2,30}$/i.test(c) && /[a-z]/i.test(c) ? c.replace('@', '') : '';
    const d = dlg(`<h2>${esc(g.name)}, ${ppl(g.people)}</h2><img src="${qr('DR-' + g.code)}" alt="QR de ${esc(g.name)}" style="width:210px;margin:0 auto 14px;border-radius:12px"><p style="color:var(--soft);margin-bottom:16px">${num ? 'Se abre WhatsApp con el mensaje escrito. Solo tienes que enviarlo.' : ig ? 'Se copia el mensaje y se abre su chat de Instagram. Pégalo y envíalo.' : 'Copia el mensaje y mándaselo.'}</p><div class="row"><button class="btn ghost" data-x>Cerrar</button>${num || ig ? `<a class="btn" target="_blank" rel="noopener" href="${num ? 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg) : 'https://ig.me/m/' + encodeURIComponent(ig)}">${num ? 'WhatsApp' : 'Instagram'}</a>` : ''}</div><div class="links"><button id="cm">Copiar mensaje</button></div>`);
    const cp = async () => { if (APP) { APP.copy(msg); return toast('Mensaje copiado'); } try { await navigator.clipboard.writeText(msg); toast('Mensaje copiado'); } catch { prompt('', msg); } };
    $('#cm', d).onclick = cp; if (ig && !num) $('a.btn', d).addEventListener('click', cp);
  };
  try { D = await get(); } catch { if (id === run) KEY ? fail('No se ha podido cargar', route) : route(); return; }
  if (id !== run) return; if (AP.ev && !D.events.some(e => e.key === AP.ev)) AP.ev = '';
  view.innerHTML = `<div class="head"><h1>Aprobar lista</h1><select class="i" id="evs" aria-label="Fiesta" style="width:auto;max-width:100%;margin:0"><option value="">Todas las fiestas</option>${D.events.sort((a, b) => a.start < b.start ? -1 : 1).map(e => `<option value="${esc(e.key)}"${e.key === AP.ev ? ' selected' : ''}>${esc(window.DD(e.start) + ', ' + e.title)}</option>`).join('')}</select></div>
  <div class="tools"><div class="seg">${[['espera', 'Por aprobar'], ['si', 'Aprobados'], ['no', 'Rechazados']].map(([k, v]) => `<button data-k="${k}">${v} <span></span></button>`).join('')}</div><input class="i" type="search" placeholder="Buscar nombre" aria-label="Buscar nombre" value="${esc(AP.find)}"></div><div id="sum"></div><div id="al"></div>`;
  draw();
  $('#evs').onchange = ev => { AP.ev = ev.target.value; draw(); }; $('input[type=search]', view).oninput = ev => { AP.find = ev.target.value; draw(); };
  view.querySelectorAll('.seg button').forEach(b => b.onclick = () => { AP.tab = b.dataset.k; draw(); });
  $('#al').onclick = ev => { const b = ev.target.closest('button'), g = b && D.guests.find(x => x.code === b.closest('li').dataset.c); if (!g) return; b.dataset.a === 'qr' ? qrBox(g) : set(g, b.dataset.a); };
  const loop = async () => { if (id !== run) return clearInterval(timer); if (document.hidden || busy || $('dialog')) return; try { const n = await get(); if (id === run && !busy && !$('dialog')) { D.guests = n.guests; draw(); } } catch {} };
  timer = setInterval(loop, 25000);
}

async function manage(slug, id) {
  $('.nav nav a').removeAttribute('aria-current'); view.innerHTML = '<div class="skel"></div>';
  let e, g, find = '', only = 'all';
  try {
    const ya = MIAS && MIAS.events.find(x => x.slug === slug), pide = ya && mine({ do: 'list', event: ya.key }); if (pide) pide.catch(() => {});
    const r = await loadMine(); if (id !== run) return; e = r.events.find(x => x.slug === slug);
    if (!e) { view.innerHTML = `<div class="empty"><b>${t('nf')}</b><a class="btn ghost" data-go href="./" style="margin-top:14px">${t('back')}</a></div>`; return; }
    g = (await (pide || mine({ do: 'list', event: e.key }))).guests; if (id !== run) return;
  } catch { if (id === run) KEY ? fail('No se ha podido cargar', route) : route(); return; }
  title(e.title);
  view.innerHTML = `<div class="head"><div><h1>${esc(e.title)}</h1><div class="meta" style="margin-top:6px"><span>${esc(D(e.start, { weekday: 'long', day: 'numeric', month: 'long' }))}, ${esc(hours(e))}. ${esc(e.place)}</span></div></div></div>
  ${e.state === 'oculta' ? '<div class="ownerbar"><span>Está oculta: solo la ves tú.</span></div>' : e.state === 'cerrada' ? '<div class="ownerbar"><span>La lista está cerrada: se ve, pero nadie se puede apuntar.</span></div>' : ''}
  ${e.wait ? `<div class="ownerbar"><span>${e.wait === 1 ? '1 persona espera' : e.wait + ' personas esperan'} tu aprobación</span><a class="pill" data-go href="?p=lista">Aprobar</a></div>` : ''}<div class="stats" id="st"></div>
  <div class="row" style="margin-bottom:26px"><button class="btn" id="add">Apuntar</button><button class="btn ghost" id="cp">Copiar enlace</button><button class="btn ghost" id="ed">Editar fiesta</button>${e.state === 'oculta' ? '' : `<a class="btn ghost" data-go href="?e=${esc(e.slug)}">Ver página</a>`}</div>
  <h2 class="sec">Invitados</h2><div class="tools"><input class="i" type="search" placeholder="Buscar nombre" aria-label="Buscar nombre"><div class="seg" style="align-self:center">${[['all', 'Todos'], ['out', 'Faltan'], ['in', 'Dentro']].map(([k, v]) => `<button data-k="${k}" aria-pressed="${k === only}">${v}</button>`).join('')}</div></div><div id="gl"></div><div class="links"><button id="csv">Descargar lista</button></div>`;
  const flat = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const draw = () => {
    const tot = g.reduce((a, x) => a + x.people, 0), ins = g.reduce((a, x) => a + (x.in ? x.people : 0), 0);
    $('#st').innerHTML = [[tot, e.cap ? 'de ' + esc(e.cap) + ' plazas' : 'personas en la lista'], [ins, 'dentro'], [tot - ins, 'faltan']].map(([n, s]) => `<div class="stat"><b>${n}</b><span>${s}</span></div>`).join('');
    const l = g.filter(x => (only === 'all' || x.in === (only === 'in')) && flat(x.name + ' ' + x.contact).includes(flat(find))).sort((a, b) => a.name.localeCompare(b.name, 'es'));
    $('#gl').innerHTML = l.length ? `<ul class="guests">${l.map(x => `<li data-c="${esc(x.code)}"><button class="chk" aria-pressed="${x.in}" aria-label="${esc(x.name)} dentro">${I.ok}</button><div class="who"><b>${esc(x.name)}</b><span>${esc([x.contact, x.in && x.time ? 'entró a las ' + x.time : ''].filter(Boolean).join(', '))}</span></div><span class="n">${x.people}</span><button class="x" aria-label="Borrar a ${esc(x.name)}">×</button></li>`).join('')}</ul>` : `<div class="empty"><b>${g.length ? 'Nadie con ese filtro' : 'Todavía no hay nadie apuntado'}</b>${g.length ? '' : 'Copia el enlace y compártelo.'}</div>`;
  };
  draw();
  const w = $('.ownerbar a[href="?p=lista"]'); if (w) w.addEventListener('click', () => AP = { tab: 'espera', ev: e.key, find: '' });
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
function ask(h, p, b, fn, cls = 'btn red') {
  const d = dlg(`<h2>${esc(h)}</h2><p style="color:var(--soft);margin-bottom:18px">${esc(p)}</p><div class="row"><button class="btn ghost" data-x>Cancelar</button><button class="${cls}" data-ok>${esc(b)}</button></div><p class="err" role="alert" hidden></p>`), k = $('[data-ok]', d);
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
  <div class="two">${fr('cap', 'Plazas en la lista (vacío: sin límite)', 'type="number" inputmode="numeric" min="1" max="5000"')}<label class="f">Quién entra en la lista<select class="i" name="auto"><option value="">Los apruebo yo uno a uno</option><option value="si"${v.auto === 'si' ? ' selected' : ''}>Todos, sin aprobar</option></select></label></div><label class="f">Estado<select class="i" name="state">${[['publicada', 'Publicada'], ['cerrada', 'Se ve, con la lista cerrada'], ['oculta', 'Oculta, solo la veo yo']].map(([a, b]) => `<option value="${a}"${a === v.state ? ' selected' : ''}>${b}</option>`).join('')}</select></label>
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
    ev.preventDefault(); if (cuts) return; const o = { slug: e ? e.slug : '', color }; ['title', 'start', 'end', 'place', 'address', 'djs', 'text', 'tickets', 'cap', 'state', 'auto'].forEach(k => o[k] = el[k].value.trim());
    if (!o.title) return bad('Pon el nombre de la fiesta.'); if (!o.start || !o.end) return bad('Pon cuándo empieza y cuándo acaba.'); if (o.end <= o.start) return bad('La hora de acabar tiene que ser después. Si acaba de madrugada, pon el día siguiente.'); if (!o.place) return bad('Pon la sala.'); if (o.tickets && !/^https:\/\/\S+$/.test(o.tickets)) return bad('El enlace de entradas tiene que empezar por https://');
    cuts = true; err.hidden = true; $('#yes').disabled = true; $('#yes').textContent = 'Guardando…';
    try { const r = await mine({ do: 'saveEvent', e: o, photo }); cuts = false; if (!r.ok) return bad(r.error === 'foto' ? 'El cartel no se ha podido guardar. Prueba con otro.' : 'No se ha guardado. Revisa los datos.'); EVS = null; toast(e ? 'Cambios guardados' : 'Fiesta creada'); go('?m=' + r.slug, true); }
    catch { cuts = false; bad('No se ha guardado. Mira tu internet y prueba otra vez.'); }
  };
  if (e) $('#del').onclick = () => ask(`¿Borrar «${e.title}»?`, 'No se puede deshacer.', 'Borrar', async () => { const r = await mine({ do: 'deleteEvent', slug: e.slug }); if (!r.ok) throw r.error === 'con gente' ? 'Tiene gente apuntada. Ponla como oculta en vez de borrarla.' : 'No se ha podido borrar.'; EVS = null; go('./', true); toast('Fiesta borrada'); });
}

document.documentElement.lang = LANG; document.querySelectorAll('[data-t]').forEach(n => n.textContent = t(n.dataset.t));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('offline', () => toast(t('off')));
const clock = () => $('#clock').textContent = now().slice(11) + ' Amsterdam'; clock(); setInterval(clock, 20000);
if (tk) { history.replaceState(null, '', location.pathname); $('#newBtn').hidden = $('#okBtn').hidden = !KEY; personal(tk[1]); } else route();

/* ---- Top Reggaeton DJ: ranking con votos (uno al día por móvil) y propuestas del público ---- */
const DEV = mem.get('ev_dev') || (() => { const v = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join(''); mem.set('ev_dev', v); return v; })();
const FLAGS = { 'casanova': '🇻🇪', 'caribbean jay': '🇻🇪', 'diego alviarez': '🇻🇪', 'guiz': '🇧🇷' };
const PAISES = ['VE', 'CO', 'DO', 'PR', 'CU', 'MX', 'PA', 'PE', 'EC', 'AR', 'CL', 'BR', 'ES', 'NL', 'SR', 'CW', 'US', 'GB', 'MA', 'TR'];
const emoji = c => /^[A-Z]{2}$/.test(c) ? String.fromCodePoint(...[...c].map(x => 127397 + x.charCodeAt(0))) : '';
const paisN = c => { try { return new Intl.DisplayNames([LANG], { type: 'region' }).of(c); } catch { return c; } };
const flag = (n, c) => { const f = emoji(c) || FLAGS[String(n).trim().toLowerCase()]; return f ? ` <span class="flag" aria-hidden="true">${f}</span>` : ''; };
/* foto del DJ: recorte cuadrado de 160 px en JPEG, cabe en una celda de la hoja */
const mini = file => new Promise((ok, ko) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { const z = Math.min(im.width, im.height), c = document.createElement('canvas'); c.width = c.height = 160; c.getContext('2d').drawImage(im, (im.width - z) / 2, (im.height - z) / 2, z, z, 0, 0, 160, 160); URL.revokeObjectURL(u); let q = .8, d = c.toDataURL('image/jpeg', q); while (d.length > 38000 && q > .3) d = c.toDataURL('image/jpeg', q -= .15); ok(d); }; im.onerror = ko; im.src = u; });
async function topdj(id) {
  title(t('toph')); document.querySelectorAll('.nav nav a').forEach(a => a.toggleAttribute('aria-current', a.id === 'topNav'));
  view.className = 'wide'; view.innerHTML = '<div class="skel"></div>';
  let r; try { r = await api({ pub: 'djs' }); } catch { r = null; } if (id !== run) return;
  const hoy = new Date().toLocaleDateString('sv', { timeZone: 'Europe/Amsterdam' }), ya = mem.get('ev_vote'), mio = ya && ya.d === hoy ? ya.dj : '';
  const pinta = (djs, mio) => {
    const max = Math.max(1, ...djs.map(x => x.votes));
    view.innerHTML = `<section class="top"><p class="kick">${esc(t('top'))}</p><h1>${esc(t('toph'))}</h1><p class="sub">${esc(t('topi'))}</p>
    ${mio ? `<p class="topya">${esc(t('voted').replace('{d}', mio))}</p>` : ''}
    <ol class="rank">${djs.map((x, i) => `<li class="${i < 3 ? 'p' + (i + 1) : ''}${x.name === mio ? ' mine' : ''}"><span class="pos">${i + 1}</span>
      ${x.photo ? `<img src="${esc(x.photo)}" alt="" loading="lazy">` : `<span class="ini">${esc(x.name.trim()[0] || '?')}</span>`}
      <div class="who"><b>${esc(x.name)}${flag(x.name, x.country)}</b>${x.ig ? `<a href="https://instagram.com/${encodeURIComponent(x.ig)}" target="_blank" rel="noopener">@${esc(x.ig)}</a>` : ''}<i style="width:${Math.round(x.votes / max * 100)}%"></i></div>
      <span class="n">${x.votes}<small>${t('votes')}</small></span>
      ${mio ? '' : `<button class="btn vbtn" data-v="${esc(x.name)}">${t('vote')}</button>`}</li>`).join('') || `<li class="none">${t('nodj')}</li>`}</ol>
    <form class="sug"><h2>${t('sugh')}</h2><div class="row"><input name="n" maxlength="40" required placeholder="${esc(t('sugn'))}" aria-label="${esc(t('sugn'))}"><input name="i" maxlength="40" placeholder="${esc(t('sugi'))}" aria-label="${esc(t('sugi'))}"><select name="c" required aria-label="${esc(t('sugc'))}"><option value="">${esc(t('sugc'))}</option>${PAISES.map(c => [c, paisN(c)]).sort((a, b) => a[1].localeCompare(b[1])).map(([c, n]) => `<option value="${c}">${emoji(c)} ${esc(n)}</option>`).join('')}</select><label class="foto"><input type="file" name="p" accept="image/*" hidden><span>📷 ${t('sugp')}</span></label><button class="btn ghost">${t('sugb')}</button></div></form></section>`;
    view.querySelectorAll('[data-v]').forEach(b => b.onclick = async () => {
      view.querySelectorAll('[data-v]').forEach(k => k.disabled = true);
      let o; try { o = await api({ vote: b.dataset.v, dev: DEV }); } catch { o = null; }
      if (o && (o.ok || o.error === 'ya')) { const dj = o.voted || b.dataset.v; mem.set('ev_vote', { d: hoy, dj }); if (o.ok) toast(t('thx')); px('Lead', { content_name: 'topdj' }); return pinta(o.djs || djs, dj); }
      toast('Error'); view.querySelectorAll('[data-v]').forEach(k => k.disabled = false);
    });
    let foto = '';
    $('.sug [name=p]', view).onchange = async ev => { const fl = ev.target.files[0], sp = $('.sug .foto span', view); foto = ''; if (!fl) return; try { foto = await mini(fl); sp.textContent = '✓ ' + t('sugpx'); } catch { sp.textContent = '📷 ' + t('sugp'); toast('Error'); } };
    $('.sug', view).onsubmit = async ev => { ev.preventDefault(); const f = ev.target, b = $('button', f); b.disabled = true;
      try { await api({ djsug: { name: f.n.value, ig: f.i.value, country: f.c.value, photo: foto } }); f.reset(); foto = ''; $('.sug .foto span', view).textContent = '📷 ' + t('sugp'); toast(t('sugok')); } catch { toast('Error'); } b.disabled = false; };
  };
  pinta(r && r.ok ? r.djs : [], mio);
}
