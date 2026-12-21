// Una sola agenda para todos los diseños. Las fechas pasadas desaparecen solas.
window.FECHAS=[
 {d:'25',m:'dic',dia:'viernes',n:'América Latina',s:'Chicago Social Club',c:'Ámsterdam',u:'https://chicagosocialclub.nl/tickets/',b:'Entradas',h:'2026-12-26T08:00',v:'azul'},
 {d:'26',m:'dic',dia:'sábado',n:'Dale Reggaeton Germany',s:'Gleis 9',c:'Bochum',u:'https://www.instagram.com/perrea_con_dale_reggaeton/',b:'Info y entradas',h:'2026-12-27T08:00',v:'pista'}
].filter(f=>new Date(f.h)>new Date());
window.WA='https://wa.me/31630456580?text='+encodeURIComponent('Hola Casanova, quiero contratarte para:');
window.IG='https://www.instagram.com/iamdjcasanova/';
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=WA;a.target='_blank';a.rel='noopener'});
document.querySelectorAll('[data-ig]').forEach(a=>{a.href=IG;a.target='_blank';a.rel='noopener'});
