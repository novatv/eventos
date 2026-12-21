// Para añadir una fecha: copia un bloque con «hasta». Al pasar el día, desaparece solo de la web.
const MUNDOS=[
 {id:'inicio',palabra:'CASANOVA',c:'#ff9a3d',g:'#0d4a63',bg:'radial-gradient(circle at 50% 45%,#0f5a78,#062a3a 55%,#03131b)',foto:'cabina',label:'cabina',pos:'50% 34%',zoom:1.9,lluvia:'chispa',
  cuando:'De Venezuela a Ámsterdam',h:'Reggaeton del viejo',t:['Los clásicos de 2000 a 2012, para quien se sabe la letra.','Fundador de DALE REGGAETON.'],b:['Ver próximas fechas','#','fecha']},
 {id:'25dic',fecha:1,hasta:'2026-12-26T08:00',palabra:'LATINA',c:'#5fe08a',g:'#a30f1c',bg:'radial-gradient(circle at 50% 45%,#c4141f,#7a0a13 52%,#2c0306)',e:'#0d5a2b',txt:'América Latina',s:'25 DIC',lluvia:'petalo',
  cuando:'Viernes 25 de diciembre',h:'América Latina',t:['Chicago Social Club, Ámsterdam.','Con Edu, Guiz, Karyo, Kelito, Lee The Deejay, Pablito, Penchi, Pequeno y Tommy Tequila. Presenta MC Palito.'],b:['Comprar entradas','https://chicagosocialclub.nl/tickets/']},
 {id:'26dic',fecha:1,hasta:'2026-12-27T08:00',palabra:'BOCHUM',c:'#ffd23d',g:'#c21a78',bg:'radial-gradient(circle at 50% 45%,#dd2b8d,#8a0f5c 52%,#33051f)',e:'#ffb800',ink:'#4a0730',txt:'Dale Reggaeton',s:'26 DIC',lluvia:'confeti',
  cuando:'Sábado 26 de diciembre',h:'Dale Reggaeton Germany',t:['Gleis 9, Bochum.','Una entrada, tres fiestas, una noche. Reggaeton, dembow y latin house.'],b:['Info y entradas','https://www.instagram.com/perrea_con_dale_reggaeton/']},
 {id:'gira',palabra:'EUROPA',c:'#9fd0ff',g:'#33308c',bg:'radial-gradient(circle at 50% 45%,#4a45b8,#242066 52%,#0c0a28)',foto:'publico',label:'publico',pos:'50% 60%',zoom:1.5,lluvia:'luz',
  cuando:'Pal Mundo, Latin Village, EXIT',h:'19 países en cabina',t:['También Sea Dance, Sea Star, Latino Festival y Antillanze Fest.','De Noruega a Túnez y de Portugal a Turquía.'],b:['Míralo en Instagram','https://www.instagram.com/iamdjcasanova/reels/']},
 {id:'booking',palabra:'BOOKING',c:'#ff5a4d',g:'#5a0c12',bg:'radial-gradient(circle at 50% 45%,#7d1119,#3a070c 52%,#120204)',foto:'cascos',label:'cara',pos:'50% 50%',zoom:1,lluvia:'chispa',
  cuando:'Clubes, festivales y privados',h:'Llévalo a tu sala',t:['Dime fecha, ciudad y aforo, y te contesto por WhatsApp.'],b:['Escribir por WhatsApp','https://wa.me/31630456580?text='+encodeURIComponent('Hola Casanova, quiero contratarte para:')]}
].filter(m=>!m.hasta||new Date(m.hasta)>new Date());
const $=s=>document.querySelector(s),N=MUNDOS.length,calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
const disco=$('#disco'),vin=$('.vinilo'),eti=$('.etiqueta'),texto=$('#texto'),pal=$('#palabra'),esc=$('#escena'),fondos=$('#fondos');
let i=0,giro=0,x=0,ocupado=false,arr=null;
const fondoDe=m=>{const d=document.createElement('div');d.style.background=m.bg;if(m.foto)d.innerHTML=`<img src="img/${m.foto}.webp" alt="">`;return d};
function pinta(m){
 const r=document.documentElement.style;r.setProperty('--a',m.c);r.setProperty('--g',m.g);r.setProperty('--e',m.e||'#111');
 eti.innerHTML=m.label?`<img src="img/${m.label}.webp" alt="" style="object-position:${m.pos};transform:scale(${m.zoom});transform-origin:${m.pos}">`:`<b style="color:${m.ink||'#fff'}">${m.txt}</b><small style="color:${m.ink||'#fff'}">${m.s}</small>`;
 pal.textContent=m.palabra;pal.style.fontSize=`min(${(142/m.palabra.length).toFixed(1)}vw,64vh)`;
 const ext=/^http/.test(m.b[1]);
 texto.innerHTML=`<div class="izq"><p class="cuando">${m.cuando}</p><h1>${m.h}</h1></div><div class="der">${m.t.map(p=>`<p>${p}</p>`).join('')}<a class="btn" href="${m.b[1]}" ${ext?'target="_blank" rel="noopener"':''} ${m.b[2]?`data-ir="${m.b[2]}"`:''}>${m.b[0]}</a></div>`;
 document.querySelectorAll('#puntos button').forEach((b,k)=>b.setAttribute('aria-current',k===i));
 $('meta[name=theme-color]').content=m.bg.match(/#\w+/g)[1];siembra(m.lluvia,m.c);history.replaceState(null,'','#'+m.id)}
const salida='cubic-bezier(.55,0,.8,.3)',entrada='cubic-bezier(.16,1,.3,1)';
async function ir(n,dir){
 n=(n+N)%N;if(ocupado||n===i)return;ocupado=true;dir=dir||(n>i?1:-1);const m=MUNDOS[n],W=innerWidth*.5+disco.offsetWidth*.6;$('#pista').style.opacity=0;
 const nuevo=fondoDe(m);fondos.append(nuevo);const cy=disco.getBoundingClientRect().top+disco.offsetHeight/2;
 if(calma){i=n;pinta(m);nuevo.animate([{opacity:0},{opacity:1}],250)}
 else{
  // el disco sale rodando: el giro corresponde a la distancia recorrida
  const vuelta=W/(disco.offsetWidth/2)*57.3,g0=giro;
  const s=disco.animate([{transform:`translateX(${x}px)`},{transform:`translateX(${-dir*W}px)`}],{duration:300,easing:salida,fill:'forwards'});
  empuja(-dir*vuelta,300);texto.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-dir*40}px)`}],{duration:220,easing:'ease-out',fill:'forwards'});pal.style.opacity=0;
  await s.finished;i=n;pinta(m);
  nuevo.animate([{clipPath:`circle(0 at 50% ${cy}px)`},{clipPath:`circle(130vmax at 50% ${cy}px)`}],{duration:850,easing:'cubic-bezier(.3,0,.2,1)'});
  empuja(Math.round((giro-dir*vuelta)/360-dir*.5)*360-giro,900);pal.style.opacity=1;
  pal.animate([{transform:`translate(calc(-50% + ${dir*16}vw),-50%)`},{transform:'translate(-50%,-50%)'}],{duration:900,easing:entrada});
  texto.getAnimations().forEach(a=>a.cancel());
  [...texto.querySelectorAll('.cuando,h1,.der p,.btn')].forEach((e,k)=>e.animate([{opacity:0,transform:`translateX(${dir*60}px)`},{opacity:1,transform:'none'}],{duration:620,delay:70+k*55,easing:entrada,fill:'backwards'}));
  s.cancel();const e=disco.animate([{transform:`translateX(${dir*W}px)`},{transform:'none'}],{duration:760,easing:entrada});await e.finished}
 while(fondos.children.length>1)fondos.firstChild.remove();x=0;disco.style.transform='';ocupado=false}
let emp=null;function empuja(g,ms){emp={g,ms,t:0,p:0}}
let t0=performance.now();
function bucle(t){const dt=Math.min(50,t-t0);t0=t;
 if(emp){emp.t+=dt;const k=1-Math.pow(1-Math.min(1,emp.t/emp.ms),3);giro+=(k-emp.p)*emp.g;emp.p=k;if(k>=1)emp=null}else if(!arr){const meta=Math.round(giro/360)*360+(calma?0:7*Math.sin(t/1400));giro+=(meta-giro)*Math.min(1,dt/420)}
 vin.style.transform=`rotate(${giro}deg)`;llueve(dt/1000);requestAnimationFrame(bucle)}
// arrastrar = pinchar el disco
esc.addEventListener('pointerdown',e=>{if(e.target.closest('a')||ocupado||e.button)return;arr={x:e.clientX,y:e.clientY,l:e.clientX,t:performance.now()}});
addEventListener('pointermove',e=>{if(!arr)return;const d=e.clientX-arr.x;if(!arr.on&&Math.abs(d)<6)return;arr.on=1;esc.classList.add('agarra');x=d*.55;disco.style.transform=`translateX(${x}px)`;giro+=(e.clientX-arr.l)/(disco.offsetWidth/2)*57.3;arr.l=e.clientX});
function suelta(e){if(!arr)return;const d=e.clientX-arr.x,v=Math.abs(d)/(performance.now()-arr.t);const on=arr.on;arr=null;esc.classList.remove('agarra');if(!on)return;
 if(e.type!=='pointercancel'&&(Math.abs(d)>90||(v>.35&&Math.abs(d)>25)))return ir(i+(d<0?1:-1),d<0?1:-1);
 disco.animate([{transform:`translateX(${x}px)`},{transform:'none'}],{duration:450,easing:entrada});disco.style.transform='';x=0}
addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
let rueda=0;addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY,n=performance.now();if(Math.abs(d)<18||n-rueda<1250)return;rueda=n;ir(i+(d>0?1:-1),d>0?1:-1)},{passive:true});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')ir(i+1,1);if(e.key==='ArrowLeft')ir(i-1,-1)});
$('#sig').onclick=()=>ir(i+1,1);$('#ant').onclick=()=>ir(i-1,-1);
document.addEventListener('click',e=>{const a=e.target.closest('[data-ir],#logo');if(!a)return;e.preventDefault();const q=a.dataset.ir;let n=q==='fecha'?MUNDOS.findIndex(m=>m.fecha):q?MUNDOS.findIndex(m=>m.id===q):0;ir(n<0?N-1:n)});
MUNDOS.forEach((m,k)=>{const b=document.createElement('button');b.innerHTML=`<i style="--c:${m.c}"></i>`;b.setAttribute('aria-label',m.h);b.onclick=()=>ir(k);$('#puntos').append(b)});
// lluvia de cada mundo
const cv=$('#lluvia'),cx=cv.getContext('2d');let P=[],tipo='',col='#fff',w,h;
function talla(){const r=Math.min(2,devicePixelRatio);w=innerWidth;h=innerHeight;cv.width=w*r;cv.height=h*r;cx.setTransform(r,0,0,r,0,0)}talla();addEventListener('resize',talla);
const az=(a,b)=>a+Math.random()*(b-a);
function siembra(t,c){tipo=t;col=c;const n=calma?0:Math.round({chispa:46,petalo:30,confeti:64,luz:22}[t]*Math.min(1,.45+w/1800));
 P=Array.from({length:n},()=>{const z=Math.random();return{x:az(0,w),y:az(-h*.4,h),z,s:{chispa:az(1,2.8),petalo:8+z*z*30,confeti:5+z*9,luz:az(18,70)}[t],r:az(0,6.3),vr:az(-1.6,1.6),f:az(0,6.3),c:t==='confeti'?['#ffd23d','#38e0c8','#fff','#ff7a1a'][Math.random()*4|0]:t==='petalo'?['#ff3344','#d10f24','#ff6b6b'][Math.random()*3|0]:c}})}
function llueve(dt){cx.clearRect(0,0,w,h);for(const p of P){p.f+=dt;p.r+=p.vr*dt;
 if(tipo==='chispa'){p.y-=(14+p.z*36)*dt;p.x+=Math.sin(p.f)*10*dt;if(p.y<-9){p.y=h+9;p.x=az(0,w)}cx.globalAlpha=.25+.6*Math.abs(Math.sin(p.f*1.4));cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill();continue}
 if(tipo==='luz'){p.x+=Math.cos(p.f*.4)*16*dt;p.y+=Math.sin(p.f*.5)*12*dt;cx.globalAlpha=.05+.11*Math.abs(Math.sin(p.f*.7));cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s,0,7);cx.fill();continue}
 p.y+=(28+p.z*95)*dt*(tipo==='confeti'?1.35:1);p.x+=Math.sin(p.f*1.3)*34*dt;if(p.y>h+50){p.y=-50;p.x=az(0,w)}
 cx.save();cx.globalAlpha=.55+p.z*.4;cx.translate(p.x,p.y);cx.rotate(p.r);cx.scale(1,.3+.7*Math.abs(Math.cos(p.f*1.7)));cx.fillStyle=p.c;const s=p.s;
 if(tipo==='confeti')cx.fillRect(-s/2,-s,s,s*1.8);else{cx.beginPath();cx.moveTo(0,s);cx.bezierCurveTo(-s*1.2,s*.2,-s*.8,-s,0,-s*.62);cx.bezierCurveTo(s*.8,-s,s*1.2,s*.2,0,s);cx.fill();cx.fillStyle='#0002';cx.beginPath();cx.ellipse(s*.2,0,s*.18,s*.6,.2,0,7);cx.fill()}
 cx.restore()}cx.globalAlpha=1}
i=Math.max(0,MUNDOS.findIndex(m=>'#'+m.id===location.hash));fondos.append(fondoDe(MUNDOS[i]));pinta(MUNDOS[i]);requestAnimationFrame(bucle);
['cabina','publico','cascos','cara'].forEach(f=>{new Image().src=`img/${f}.webp`});
