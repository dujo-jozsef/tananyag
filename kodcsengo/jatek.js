{
const $=i=>document.getElementById(i),T=48,SOR=12,NY=window.NYELV||{nev:'Python',kulcs:'kodcsengo1',nyit:/:\s*$/},KULCS=NY.kulcs;
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
const md=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const csill=n=>[1,2,3].map(i=>`<svg class="csillag${i<=n?' van':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1 3.3 7.2 7.7.8-5.8 5.2 1.7 7.8L12 18l-6.9 4 1.7-7.8L1 9l7.7-.8z"/></svg>`).join('');
const nyugi=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---- Mentés (ebben a böngészőben) ----
let S={hos:'luca',mind:false,zene:60,hatas:80,nema:false,l:{},d:{}};
const betolt=o=>{if(o&&o.l)S={...S,...o}};
try{betolt(JSON.parse(localStorage.getItem(KULCS)))}catch{}
const ment=()=>{try{localStorage.setItem(KULCS,JSON.stringify(S))}catch{}};
const al=i=>S.l[TERMEK[i].id]??={f:[0,0,0,0],k:[0,0,0],jegy:0,kesz:false};
window.claude?.hot?.snapshot?.(()=>S);

// ---- Hang ----
const HANG=new Proxy({},{get:(o,n)=>()=>HANGOK.szol(n)});
const hangero=()=>HANGOK.ero(S.nema?0:S.zene/100,S.nema?0:S.hatas/100);
const nemaGomb=()=>{const b=$('hang-g');b.setAttribute('aria-pressed',!!S.nema);b.setAttribute('aria-label',S.nema?'Hang bekapcsolása':'Némítás');$('hang-ki').style.display=S.nema?'':'none';$('hang-be').style.display=S.nema?'none':''};
const nemit=()=>{S.nema=!S.nema;ment();hangero();nemaGomb()};
addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!b.closest('#erint')&&!/^(f-fut|hos-)/.test(b.id)&&!b.classList.contains('valasz'))HANG.gomb()},true);

// ---- Pályaépítés: elemekből ----
const UT=[
 [['lepcso','godor'],['polc','firkak'],['rugo','godor'],['polc','tocsa']],
 [['tocsa','polc'],['mozgo','firkak'],['rugo','tocsa'],['fal','polc']],
 [['fal','godor'],['polc','szigetek'],['rugo','firkak'],['lepcso','polc']],
 [['firkak','fal'],['szigetek','polc'],['lift','tocsa'],['rugo','polc']],
 [['szigetek','firkak'],['rugo','mozgo'],['polc','tocsa'],['lift','polc']],
 [['lepcso','szigetek'],['fal','rugo'],['mozgo','polc'],['lift','rugo']],
 [['godor','rugo'],['szigetek','mozgo'],['polc','lift'],['rugo','tocsa']],
 [['mozgo','tocsa','polc'],['lift','firkak'],['szigetek','rugo','fal'],['mozgo','lift','polc']]];
function epit(li){
  const m=Array.from({length:SOR},()=>[]),o={m,en:[],mv:[],te:[],jegy:[],cetli:[],rugo:[],ki:null};let x=0;
  const be=(a,b,c)=>{m[b][a]=c},fold=n=>{for(let i=0;i<n;i++,x++){be(x,10,'#');be(x,11,'#')}},j=(a,b)=>o.jegy.push({x:(a+.5)*T,y:(b+.5)*T}),
    polc=(a,b,n)=>{for(let i=0;i<n;i++)be(a+i,b,'=')},fal=(a,n,b)=>{for(let i=0;i<n;i++)for(let y=b;y<10;y++)be(a+i,y,'B')},
    cetli=(a,b)=>o.cetli.push({x:(a+.5)*T,y:(b+.5)*T,i:o.cetli.length}),firka=(a,l)=>o.en.push({x:a*T,y:10*T,bal:(a-l)*T,jobb:(a+l)*T,d:-1});
  const E={
   lepcso(){const s=x;fold(13);fal(s+3,2,9);fal(s+5,2,8);fal(s+7,2,7);j(s+3,8);j(s+5,7);j(s+7,6);j(s+8,6)},
   godor(){const s=x;fold(4);x+=3;fold(4);j(s+4,7);j(s+5,6);j(s+6,7)},
   szigetek(){const s=x;fold(3);x+=14;fold(3);polc(s+5,9,3);polc(s+9,8,3);polc(s+13,9,2);j(s+6,8);j(s+10,7);j(s+13,8)},
   mozgo(){const s=x;fold(4);x+=9;fold(4);o.mv.push({x0:(s+4)*T,y0:9.6*T,dx:6*T,dy:0,w:3*T,f:0,v:.9});j(s+7,8);j(s+8,8);j(s+9,8)},
   lift(){const s=x;fold(14);fal(s+7,4,5);o.mv.push({x0:(s+4.4)*T,y0:9.6*T,dx:0,dy:-5*T,w:2.2*T,f:-Math.PI/2,v:1.1});j(s+7,4);j(s+8,4);j(s+9,4);j(s+10,4)},
   rugo(){const s=x;fold(12);o.rugo.push({x:(s+3)*T,y:10*T,t:0});polc(s+5,5,5);j(s+5,4);j(s+6,4);cetli(s+8,4);if(li>1)firka(s+8,1.5)},
   firkak(){const s=x;fold(15);firka(s+5,2);firka(s+10,2);if(li>4)firka(s+12,1.5);j(s+5,6);j(s+7,8);j(s+10,6)},
   tocsa(){const s=x;fold(13);[4,5,8,9,...(li>2?[10]:[])].forEach(i=>be(s+i,10,'~'));j(s+4,7);j(s+5,7);j(s+8,7);j(s+9,7)},
   fal(){const s=x;fold(13);polc(s+2,8,3);fal(s+5,3,6);j(s+3,7);j(s+5,5);j(s+7,5);if(li>3)firka(s+10,1)},
   polc(){const s=x;fold(12);polc(s+2,8,3);polc(s+6,6,4);j(s+3,7);j(s+6,5);cetli(s+8,5);if(li!==0)firka(s+7,2)}};
  fold(5);
  UT[li].forEach((sz,i)=>{sz.forEach(e=>E[e]());const s=x;fold(8);o.te.push({x:(s+2.5)*T,y:10*T,ajto:s+5,i});for(let y=0;y<10;y++)be(s+5,y,'D')});
  const s=x;fold(12);o.ki={x:(s+5)*T,y:9*T-12};for(let y=0;y<10;y++)be(s+11,y,'B');
  o.w=x;return o;
}

// ---- Játékállapot ----
let G=null,megy=false;const K={b:0,j:0,u:0,le:0};
const allapotUj=li=>{const p=epit(li),h=al(li);
  G={li,id:TERMEK[li].id,...p,g:2050*(TERMEK[li].g||1),hp:3,t:0,cam:0,db:0,kesz:h.f.map(v=>v>0),nyil:h.f.map(v=>v>0?1:0),rez:[],vege:0,kozel:-1,
    p:{x:70,y:9*T,vx:0,vy:0,w:28,h:46,d:1,fold:false,coy:0,buf:0,ved:0,le:0,min:null},biz:null};
  G.en.forEach(e=>e.el=true);G.jegy.forEach(e=>e.el=true);G.cetli.forEach(e=>e.el=true);
  let k=-1;if(!h.kesz)G.kesz.forEach((v,i)=>{if(v&&i===k+1)k=i});
  G.pont=k>=0?G.te[k].x+4*T:70;G.p.x=G.pont;G.p.y=10*T-46;G.biz={x:G.p.x,y:G.p.y};G.cam=Math.max(0,G.p.x-300)};
const cella=(x,y)=>y<0?undefined:G.m[y]?.[x];
const szil=(x,y)=>{if(x<0)return true;const c=cella(x,Math.max(0,y));return c==='#'||c==='B'||c==='D'&&!G.kesz[G.te.findIndex(t=>t.ajto===x)]};
const por=(x,y,n,s)=>{if(!nyugi)for(let i=0;i<n;i++)G.rez.push({x,y,vx:(Math.random()-.5)*320,vy:-Math.random()*320,t:.6,s})};
function serul(vissza){const p=G.p;if(p.ved>0&&!vissza)return;G.hp--;HANG.baj();por(p.x+14,p.y+20,10,'#ff6a4d');
  if(G.hp<=0){G.hp=3;p.x=G.pont;p.y=10*T-46;p.vx=p.vy=0;p.ved=1.5;uzen(G.pont>70?'Semmi baj! Az utolsó ajtótól folytatod, három élettel.':'Semmi baj! Az elejéről folytatod, három élettel.');G.biz={x:p.x,y:p.y}}
  else if(vissza){p.x=G.biz.x;p.y=G.biz.y;p.vx=p.vy=0;p.ved=1.3}else{p.ved=1.3;p.vy=-420;p.vx=-p.d*260}hud()}
function lepes(dt){
  const p=G.p;G.t+=dt;p.ved=Math.max(0,p.ved-dt);p.le=Math.max(0,p.le-dt);
  for(const v of G.mv){const f=(1-Math.cos(G.t*v.v+(v.dy?0:v.f)))/2,ox=v.x??v.x0,oy=v.y??v.y0;v.x=v.x0+v.dx*f;v.y=v.y0+v.dy*f;v.mx=v.x-ox;v.my=v.y-oy}
  if(p.min!=null){const v=G.mv[p.min];p.x+=v.mx;p.y=v.y-p.h}
  const ir=K.j-K.b,cel=ir*265;p.vx+=Math.max(-2600*dt,Math.min(2600*dt,cel-p.vx));if(ir)p.d=ir;
  p.coy=p.fold?.1:p.coy-dt;p.buf-=dt;
  if(p.buf>0&&p.coy>0){p.vy=-805;p.buf=p.coy=0;p.fold=false;p.min=null;HANG.ugrik()}
  if(p.vy<-260&&!K.u&&!p.rug)p.vy+=3600*dt;if(p.vy>=0)p.rug=false;
  if(K.le&&p.fold)p.le=.2;
  p.vy=Math.min(900,p.vy+G.g*dt);
  // vízszintes
  p.x+=p.vx*dt;const y1=Math.floor(p.y/T),y2=Math.floor((p.y+p.h-1)/T);
  for(let y=y1;y<=y2;y++){if(p.vx>0||ir>0){const c=Math.floor((p.x+p.w)/T);if(szil(c,y)){p.x=c*T-p.w-.01;p.vx=Math.min(0,p.vx)}}const b=Math.floor(p.x/T);if(szil(b,y)){p.x=(b+1)*T+.01;p.vx=Math.max(0,p.vx)}}
  // függőleges
  const regi=p.y+p.h,volt=p.fold,seb=p.vy;p.y+=p.vy*dt;p.fold=false;p.min=null;const x1=Math.floor(p.x/T),x2=Math.floor((p.x+p.w)/T);
  if(p.vy>=0){const l=Math.floor((p.y+p.h)/T);for(let x=x1;x<=x2;x++)if(szil(x,l)||cella(x,l)==='='&&regi<=l*T+1&&p.le<=0){p.y=l*T-p.h;p.vy=0;p.fold=true}
    G.mv.forEach((v,i)=>{if(p.x+p.w>v.x&&p.x<v.x+v.w&&regi<=v.y+9&&p.y+p.h>=v.y-1){p.y=v.y-p.h;p.vy=0;p.fold=true;p.min=i}})}
  else{const f=Math.floor(p.y/T);for(let x=x1;x<=x2;x++)if(szil(x,f)){p.y=(f+1)*T;p.vy=0}}
  if(p.fold&&p.min==null){const a=Math.floor(p.x/T),b=Math.floor((p.x+p.w)/T),l=Math.floor((p.y+p.h)/T);if([a-1,a,b,b+1].every(x=>szil(x,l)))G.biz={x:p.x,y:p.y}}
  if(p.fold&&!volt&&seb>250)HANG.foldet();if(p.fold&&Math.abs(p.vx)>120){p.ut=(p.ut||0)+Math.abs(p.vx)*dt;if(p.ut>62){p.ut=0;HANG.lep()}}
  const cx=p.x+p.w/2,cy=p.y+p.h/2;
  if(p.y>SOR*T+60||cella(Math.floor(cx/T),Math.floor((p.y+p.h-14)/T))==='~')return serul(true);
  for(const r of G.rugo){r.t=Math.max(0,r.t-dt);if(p.vy>=0&&Math.abs(cx-r.x-24)<34&&p.y+p.h>r.y-16){p.y=r.y-16-p.h;p.vy=-1080*Math.sqrt(G.g/2050);p.rug=true;p.fold=false;p.coy=0;r.t=.3;HANG.rugo()}}
  for(const e of G.en){if(!e.el)continue;e.x+=e.d*70*dt;if(e.x<e.bal){e.x=e.bal;e.d=1}if(e.x>e.jobb){e.x=e.jobb;e.d=-1}
    if(Math.abs(cx-e.x)<28&&p.y+p.h>e.y-36&&p.y<e.y){if(p.vy>60&&p.y+p.h<e.y-8){e.el=false;p.vy=K.u?-700:-480;por(e.x,e.y-18,12,TERMEK[G.li].szin);G.db++;HANG.firka();hud()}else serul(false)}}
  for(const j of G.jegy)if(j.el&&Math.abs(cx-j.x)<30&&Math.abs(cy-j.y)<38){j.el=false;G.db++;por(j.x,j.y,5,'#ffc52e');HANG.jegy();hud()}
  for(const j of G.cetli)if(j.el&&Math.abs(cx-j.x)<32&&Math.abs(cy-j.y)<40){j.el=false;KV.cetli?.(j.i);return}
  G.kozel=G.te.findIndex(t=>Math.abs(cx-t.x)<58&&p.y>7*T);
  G.nyil.forEach((v,i)=>{if(G.kesz[i])G.nyil[i]=Math.min(1,v+dt*2)});
  for(const r of G.rez){r.t-=dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.vy+=900*dt}G.rez=G.rez.filter(r=>r.t>0);
  if(!G.vege&&Math.abs(cx-G.ki.x)<34&&p.y>6*T){G.vege=1;KV.vege?.()}
}
const KV={}; // külső visszahívások: cetli, vege

// ---- Kirajzolás ----
const cv=$('v'),c=cv.getContext('2d');let W=0,H=0,M=1,TY=0,D=1;
const meret=()=>{D=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;if(!W)return;cv.width=W*D;cv.height=H*D;M=Math.min(H/(SOR*T),W/500);TY=(H-SOR*T*M);TY=document.body.classList.contains('touch')&&TY>120?Math.max(TY-130,TY/2):TY*.6};
const ro=new ResizeObserver(()=>{meret();if(!$('cim').hidden)cimRajz()});ro.observe(cv);ro.observe($('cimkep'));
function kep(){
  if(!G||!W)return;const p=G.p,w=W/M,max=G.w*T-w,cel=Math.max(0,Math.min(max,p.x-w*.4+p.d*30));G.cam+=(cel-G.cam)*(nyugi?1:.1);const cam=G.cam,id=G.id,szin=TERMEK[G.li].szin,y0=-TY/M,y1=(H-TY)/M;
  c.setTransform(M*D,0,0,M*D,0,TY*D);hatter(c,id,cam,w,G.t,y0,y1);c.translate(-cam,0);
  const a=Math.floor(cam/T)-1,b=a+Math.ceil(w/T)+3;
  for(const v of G.mv){const x=v.x??v.x0,y=v.y??v.y0;tegla(c,x,y,v.w,18,8,'#33424d');tegla(c,x,y,v.w,11,6,'#ffcb52');for(let i=12;i<v.w-8;i+=24)sokszog(c,[[x+i,y+2],[x+i+9,y+2],[x+i+4,y+9],[x+i-5,y+9]],'#33424d')}
  for(let x=Math.max(0,a);x<=b&&x<G.w;x++)if(cella(x,11)!=='#'){c.fillStyle='#0b1f2a';c.fillRect(x*T-.5,10*T+14,T+1,y1-10*T);c.fillStyle='#0b1f2a66';c.fillRect(x*T-.5,10*T,T+1,14)}
  for(let x=a;x<=b;x++){if(cella(x,11)==='#'){c.fillStyle=vegyit(STILUS[id][3],'#000000',.14);c.fillRect(x*T,12*T-1,49,Math.max(0,y1-12*T+2))}
    for(let y=0;y<SOR;y++){const ch=cella(x,y);if(ch&&ch!=='D')csempe(c,id,ch,x*T,y*T,x,y,y===10,G.t)}}
  for(const t of G.te){const n=G.nyil[t.i],x=t.ajto*T,h=480*(1-n);
    tegla(c,x-8,y0,64,480-y0,0,'#00000022');if(h>4){c.save();c.beginPath();c.rect(x-4,y0,56,h-y0);c.clip();c.fillStyle=szin;c.fillRect(x+2,y0,44,h-y0);c.fillStyle='#ffffff38';c.fillRect(x+6,y0,8,h-y0);for(let y=h-60;y>y0-60;y-=80){c.fillStyle='#00000030';c.fillRect(x+2,y,44,6)}c.restore();if(!n){kor(c,x+24,400,17,'#ffcb52');tegla(c,x+15,398,18,14,3,'#5b3a00');c.strokeStyle='#5b3a00';c.lineWidth=3.5;c.beginPath();c.arc(x+24,398,6,Math.PI,0);c.stroke()}}
    // feladatgép
    const kz=G.kesz[t.i],q=t.x;tegla(c,q-7,t.y-34,14,34,2,'#3a4652');tegla(c,q-22,t.y-6,44,6,3,'#3a4652');tegla(c,q-34,t.y-86,68,54,8,'#26323c');tegla(c,q-28,t.y-80,56,42,4,kz?'#1f8a54':'#0f4658');if(kz)vonal(c,[[q-13,t.y-59],[q-3,t.y-49],[q+14,t.y-70]],'#eaffef',6);else iras(c,'>_',q,t.y-58,26,(G.t*2|0)%2?'#ffcb52':'#ffe7ab');
    if(!kz){const l=Math.sin(G.t*4)*4;sokszog(c,[[q-11,t.y-112+l],[q+11,t.y-112+l],[q,t.y-97+l]],'#ff6a4d')}}
  for(const r of G.rugo){const h=r.t>0?30:16;c.strokeStyle='#cfd6dd';c.lineWidth=4;c.beginPath();for(let i=0;i<=6;i++)c.lineTo(r.x+(i%2?38:10),r.y-i*h/6);c.stroke();tegla(c,r.x+2,r.y-h-5,44,8,4,'#ff6a4d')}
  for(const j of G.jegy)if(j.el&&j.x>cam-30&&j.x<cam+w+30)otosRajz(c,j.x,j.y+Math.sin(G.t*3+j.x)*3,G.t+j.x);
  for(const j of G.cetli)if(j.el){c.save();c.translate(j.x,j.y+Math.sin(G.t*2.5)*5);c.rotate(Math.sin(G.t*2)*.1-.08);tegla(c,-15,-19,32,40,3,'#00000030');tegla(c,-17,-21,32,40,3,'#fffdf4');c.fillStyle='#7db4e0';for(let i=0;i<4;i++)c.fillRect(-13,-13+i*9,24,1.5);iras(c,'?',-1,1,32,'#d8432f');c.restore()}
  for(const e of G.en)if(e.el){c.save();c.translate(e.x,e.y);firkaRajz(c,G.t+e.bal,szin,e.d);c.restore()}
  if(!G.vege){kor(c,G.ki.x,G.ki.y,44,'#ffe08a55');kerekRajz(c,G.ki.x,G.ki.y+Math.sin(G.t*2)*5,24,G.t)}
  if(!(p.ved>0&&(G.t*14|0)%2)){ell(c,p.x+14,p.y+p.h,p.fold?17:0,p.fold?4:0,'#00000033');c.save();c.translate(p.x+14,p.y+p.h);hosRajz(c,S.hos,G.t,!p.fold?'ugrik':Math.abs(p.vx)>40?'fut':'all',p.d);c.restore()}
  for(const r of G.rez){c.globalAlpha=Math.max(0,r.t/.6);kor(c,r.x,r.y,4,r.s)}c.globalAlpha=1;
}
let elozo=0,marad=0;
function kor60(t){requestAnimationFrame(kor60);const dt=Math.min(.05,(t-elozo)/1000||0);elozo=t;if($('palya').hidden)return;if(megy){marad+=dt;while(marad>=1/120&&megy){lepes(1/120);marad-=1/120}
  const e=G.kozel>=0;$('t-e').hidden=!e;const ujra=e&&G.kesz[G.kozel];if(e!==G.jelez){G.jelez=e;if(e)uzen(ujra?'Megoldva. E: gyakorold újra!':document.body.classList.contains('touch')?'Koppints a Feladat gombra!':'E: feladat megnyitása',true);else $('uzenet').hidden=true}}
  kep()}
requestAnimationFrame(kor60);

// ---- HUD és üzenet ----
let uz;const uzen=(s,all)=>{$('uzenet').textContent=s;$('uzenet').hidden=false;clearTimeout(uz);if(!all)uz=setTimeout(()=>$('uzenet').hidden=true,3600)};
const hud=()=>{$('sziv').innerHTML=[1,2,3].map(i=>`<svg class="${i<=G.hp?'van':''}" viewBox="0 0 24 24"><path d="M12 21C-6 9 5-2 12 6c7-8 18 3 0 15z"/></svg>`).join('');$('teremnev').textContent=TERMEK[G.li].nev;$('otosok').textContent=G.db+' ötös'.replace(' ','\u00a0');$('ajtoszam').textContent=G.kesz.filter(Boolean).length+'/4\u00a0ajtó'};

// ---- Képernyők ----
const mutat=n=>{for(const i of['cim','folyoso','palya'])$(i).hidden=i!==n;window.scrollTo(0,0)};
const cimRajz=()=>iskolaRajz($('cimkep'),S.hos,performance.now()/1000);
const hosok=()=>{document.querySelectorAll('.hos').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.h===S.hos);const k=b.firstChild,q=k.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,220,208);q.translate(108,200);q.scale(2.9,2.9);hosRajz(q,b.dataset.h,1,'all',1)});cimRajz()};
document.querySelectorAll('.hos').forEach(b=>b.onclick=()=>{S.hos=b.dataset.h;ment();HANG.jegy();hosok()});
const cimre=()=>{megy=false;HANGOK.halkit(false);HANGOK.zene('cim');mutat('cim');const van=Object.values(S.l).some(l=>l.f.some(Boolean));$('indul').textContent=van?'Folytatás':'Indulás a folyosóra';$('torol').hidden=!van;hosok()};
if(!nyugi)setInterval(()=>{if(!$('cim').hidden&&!document.hidden)cimRajz()},60);
function folyosora(){megy=false;fedoZar();HANGOK.halkit(false);HANGOK.zene('cim');mutat('folyoso');let cs=0;
  $('ajtok').innerHTML=TERMEK.map((t,i)=>{const h=al(i),nyit=i===0||al(i-1).kesz,s=h.f.reduce((a,b)=>a+b,0);cs+=s;return`<button class="ajto" id="terem-${t.id}" data-i="${i}" style="--c:${vegyit(t.szin,'#000000',.28)}" ${nyit?'':'disabled'}><canvas width="480" height="184"></canvas><span><b>${t.nev}</b><small>${t.tema}</small></span><span class="also"><i style="font-style:normal">${nyit?h.kesz?'Kész':h.f.some(Boolean)?'Folytasd!':'Nyitva':'Zárva'}</i><i style="font-style:normal">${s}/12 <svg class="csillag van" viewBox="0 0 24 24" role="img" aria-label="csillag"><path d="m12 1 3.3 7.2 7.7.8-5.8 5.2 1.7 7.8L12 18l-6.9 4 1.7-7.8L1 9l7.7-.8z"/></svg></i></span></button>`}).join('');
  const kk=TERMEK.filter((t,i)=>al(i).kesz).length;$('osszes').textContent=`${kk}/8 fogaskerék, ${cs}/96 csillag`;
  document.querySelectorAll('.ajto').forEach(b=>{const i=+b.dataset.i,q=b.firstChild.getContext('2d'),id=TERMEK[i].id;q.scale(.68,.68);hatter(q,id,0,706,1,-10,480);q.fillStyle=STILUS[id][0]+'aa';q.fillRect(0,0,706,280);q.save();q.translate(200,320);KELLEK[id][0](q,1);q.restore();q.save();q.translate(520,310);KELLEK[id][1](q,1);q.restore();b.onclick=()=>terembe(i)})}
function terembe(i){mutat('palya');HANGOK.zene(TERMEK[i].id);allapotUj(i);meret();hud();const t=TERMEK[i],e=document.body.classList.contains('touch');
  lap(`<div class="fejlec"><h2>${t.nev}</h2></div><p>${t.story}</p><h3>Amit most használni fogsz: ${t.tema.charAt(0).toLowerCase()+t.tema.slice(1)}</h3>${leckeHtml(t)}<p>${e?'Mozgás a nyilakkal, ugrás a piros gombbal.':'Mozgás: <code>A</code> <code>D</code> vagy nyilak. Ugrás: <code>Szóköz</code>. Feladat: <code>E</code>. Leugrás polcról: <code>S</code>.'} A firkákra ugorj rá, a cetlikért gyorskérdés jár.</p><div class="sor"><button class="fo" id="mehet">Mehet!</button></div>`);$('mehet').onclick=jatszik;$('mehet').focus({preventScroll:true})}
const leckeHtml=t=>t.lecke.map(([a,b,k])=>`<div style="display:grid;gap:6px"><p><strong>${a}.</strong> ${md(b)}</p><pre>${esc(k)}</pre></div>`).join('');
const jatszik=()=>{fedoZar();document.activeElement?.blur?.();HANGOK.halkit(false);if(G.nyit){G.nyit=false;HANG.ajto()}K.b=K.j=K.u=K.le=0;megy=true;G.jelez=null};
const lap=(h,nagy)=>{megy=false;HANGOK.halkit(true);$('fedo').hidden=false;$('lap').className='lap'+(nagy?' nagy':'');$('lap').innerHTML=h;$('lap').scrollTop=0;$('lap').focus({preventScroll:true})};
const fedoZar=()=>{$('fedo').hidden=true;$('lap').innerHTML=''};
const fuzet=()=>{const t=TERMEK[G.li];lap(`<h2>${t.nev}füzet</h2>${leckeHtml(t)}<div class="sor"><button class="fo" id="mehet">Vissza a játékba</button></div>`);$('mehet').onclick=jatszik};
const szunet=()=>{lap(`<h2>Szünet</h2><div class="sor"><button class="fo" id="mehet">Folytatás</button><button id="sz-uj">Pálya elölről</button><button id="sz-ki">Folyosó</button></div><div class="csuszka"><label for="cs-zene">Zene</label><input type="range" id="cs-zene" min="0" max="100" value="${S.zene}"><label for="cs-hatas">Hangok</label><input type="range" id="cs-hatas" min="0" max="100" value="${S.hatas}"></div><p>Némítás bármikor: <code>M</code>. A megoldott feladatok megmaradnak.</p>`);$('mehet').onclick=jatszik;$('sz-ki').onclick=folyosora;$('sz-uj').onclick=()=>{const i=G.li;allapotUj(i);G.p.x=70;G.cam=0;G.pont=70;G.biz={x:70,y:G.p.y};hud();jatszik()};for(const[i,k]of[['cs-zene','zene'],['cs-hatas','hatas']]){$(i).oninput=e=>{S[k]=+e.target.value;S.nema=false;nemaGomb();hangero();ment()};$(i).onchange=()=>{if(k==='hatas')HANG.jegy()}}};

// ---- Gyorskérdés ----
KV.cetli=i=>{HANG.cetli();const k=TERMEK[G.li].k[i],o=k.o.map((s,n)=>({s,n}));for(let a=o.length-1;a>0;a--){const b=Math.random()*(a+1)|0;[o[a],o[b]]=[o[b],o[a]]}
  lap(`<h2>Gyorskérdés</h2><p style="font-size:20px">${esc(k.q)}</p><div id="valaszok">${o.map(v=>`<button class="valasz" data-n="${v.n}">${esc(v.s)}</button>`).join('')}</div><div id="magy" aria-live="polite"></div>`);
  document.querySelectorAll('.valasz').forEach(b=>b.onclick=()=>{const jo=b.dataset.n==='0';document.querySelectorAll('.valasz').forEach(q=>{q.disabled=true;if(q.dataset.n==='0')q.classList.add('jo')});if(jo){al(G.li).k[i]=1;G.db+=5;HANG.jo()}else{b.classList.add('rossz');HANG.rossz()}ment();hud();
    $('magy').innerHTML=`<p><strong>${jo?'Helyes, öt ötöst kapsz!':'Most nem talált.'}</strong> ${esc(k.why)}</p><p style="margin-top:12px"><button class="fo" id="mehet">Tovább</button></p>`;$('mehet').onclick=jatszik;$('mehet').focus()})};

// ---- Python futtatása (Skulpt) ----
async function futtat(kod){if(NY.futtat)return NY.futtat(kod);let ki='';if(!window.Sk?.builtinFiles)return{ki,hiba:'A Python még töltődik, próbáld újra pár másodperc múlva.'};
  Sk.configure({output:s=>{ki+=s;if(ki.length>8000)throw new Error('SOK')},read:f=>{if(Sk.builtinFiles.files[f]===undefined)throw new Error('Nincs ilyen modul: '+f);return Sk.builtinFiles.files[f]},__future__:Sk.python3,execLimit:2000,inputfun:()=>{throw new Error('INPUT')},inputfunTakesPrompt:true});Sk.execStart=Date.now();
  try{await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<stdin>',false,kod,true));return{ki}}catch(e){return{ki,e}}}
const HIBAK=[[/TimeLimit|SOK|exceeded/i,'A program nem áll meg. Nézd meg, hogy a ciklus feltétele egyszer hamis lesz-e!'],[/INPUT/,'Itt nem kell `input()`, az adatok már megvannak a változókban.'],[/Indentation|indent/i,'A behúzással van gond. A kettőspont utáni sorok négy szóközzel beljebb kezdődjenek, és az egymás alattiak egy vonalban.'],[/NameError/,'Ezt a nevet nem ismeri a Python. Elírtad, vagy lemaradt az idézőjel?'],[/ZeroDivision/,'Nullával nem lehet osztani.'],[/IndexError/,'Ilyen sorszámú elem nincs. A számozás 0-tól indul!'],[/Syntax|ParseError|bad input/i,'Ezt a sort nem érti a Python. Hiányzik egy kettőspont, zárójel, idézőjel vagy a behúzás?'],[/TypeError/,'Ezek a típusok nem férnek össze. Szöveget és számot `+` helyett vesszővel írj ki, a szövegből `int()` csinál számot.'],[/ValueError/,'Rossz érték került egy függvénybe.'],[/AttributeError/,'Ilyen művelete nincs ennek az értéknek. Nézd meg az írásmódját!']];
const hibaSzoveg=(e,elt,kod)=>{if(NY.hiba)return NY.hiba(e,elt,kod);const s=String(e),h=HIBAK.find(r=>r[0].test(s));let l=e.traceback?.[0]?.lineno??0;l-=elt;const n=kod.split('\n').length;return(l>0&&l<=n?`${l}. sor: `:'')+(h?h[1]:'Hiba történt.')+'\u0000'+s.replace(/ on line \d+/,'')};
const norm=s=>s.replace(/\s+$/,'').split('\n').map(l=>l.trim().split(/\s+/));
const egyezik=(a,b)=>{a=norm(a);b=norm(b);return a.length===b.length&&a.every((l,i)=>l.length===b[i].length&&l.every((w,j)=>w===b[i][j]||w!==''&&isFinite(w)&&isFinite(b[i][j])&&b[i][j]!==''&&!/^0\d/.test(w)&&Math.abs(w-b[i][j])<1e-6))};
async function ellenoriz(f,kod){const n=(f.pre||f.post).length;let elso='';
  for(let i=0;i<n;i++){const pre=f.pre?f.pre[i]+'\n':'',post=f.post?'\n'+f.post[i]:'',elt=pre?pre.split('\n').length-1:0;
    const r=await futtat(pre+kod+post);if(i===0)elso=r.ki;if(r.hiba)return{jo:false,ki:elso,uz:r.hiba};if(r.e)return{jo:false,ki:r.ki,uz:(i?'Ezekkel az adatokkal elakadt. ':'')+hibaSzoveg(r.e,elt,kod),adat:i?(f.pre||f.post)[i]:null};
    const v=await futtat(pre+f.sol+post);if(!egyezik(r.ki,v.ki))return{jo:false,ki:elso,uz:!r.ki.trim()?i?'Az első adatokra jó, de ezeknél nem írt ki semmit:':'A program lefutott, de nem írt ki semmit.':i?'Az első adatokra jó, de másokkal is működnie kell. Ezzel nem jött ki:':'Még nem ez a várt eredmény.',adat:i?(f.pre||f.post)[i]:null,kapott:i?r.ki:null,vart:v.ki}}
  return{jo:true,ki:elso}}

// ---- Feladatablak ----
function feladat(i){const t=TERMEK[G.li],f=t.f[i],kk=t.id+i,h=al(G.li),dk=BLOKK.darabok(f);HANG.gep();let seg=0,megold=false,bukta=0;
  lap(`<div class="fejlec"><h2>${esc(f.t)}</h2><button id="f-zar">Bezárás</button></div><div id="ketto"><div><p>${md(f.q)}</p><p><strong>${f.pre?'Ezek a változók már megvannak:':'A játék így próbálja ki a függvényed:'}</strong></p><pre>${esc((f.pre||f.post)[0])}</pre><div id="tippek" style="display:grid;gap:10px"></div><div class="sor"><button id="f-tipp">Segítség</button><button id="f-meg" hidden>Mintamegoldás</button><button id="f-lecke">Lecke</button></div><div id="f-l" hidden style="gap:12px"></div></div>
  <div><label for="kod"><strong>A te kódod</strong></label><textarea id="kod" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea><div id="vezer">${(BLOKK.vezer||[['sor','Új sor'],['torol','Törlés'],['vissza','Vissza'],['bal','←'],['jobb','→'],['ki','Kijjebb'],['be','Beljebb']]).map(([a,b])=>`<button data-t="${a}" ${{bal:'aria-label="Kurzor balra"',jobb:'aria-label="Kurzor jobbra, a következő üres helyre"',}[a]||''}>${b}</button>`).join('')}</div><div id="blokkok">${dk.map((d,n)=>`<button class="b-${d.k}" data-n="${n}">${esc(d.f)}</button>`).join('')}</div><p id="b-sugo">Koppints a darabokra! A <code>▢</code> üres hely, a <code>→</code> gomb visz a következőre. Nem mindegyik darab kell.</p><div class="sor"><button class="fo" id="f-fut">Futtatás</button><button id="f-bill" hidden>Billentyűzet</button><button id="f-ujra">Elölről</button></div><p><strong>Kimenet</strong></p><pre id="ki"></pre><div id="ertek" aria-live="polite" hidden></div></div></div>`,true);
  const k=$('kod');k.value=S.d[kk]??f.start;const nyul=()=>{k.style.height='auto';k.style.height=Math.max(138,Math.min(330,k.scrollHeight+4))+'px'};const tarol=()=>{S.d[kk]=k.value;ment();nyul()};nyul();k.setSelectionRange(k.value.length,k.value.length);k.oninput=tarol;
  const szur=(s,v=0)=>{k.setRangeText(s,k.selectionStart,k.selectionEnd,'end');k.selectionStart=k.selectionEnd=k.selectionEnd-v;k.focus();tarol()};
  k.onkeydown=e=>{e.stopPropagation();if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();szur('    ')}else if(e.key==='Enter'){e.preventDefault();if(e.ctrlKey||e.metaKey)return $('f-fut').click();const s=k.value.slice(0,k.selectionStart).split('\n').pop();szur('\n'+s.match(/^ */)[0]+(NY.nyit.test(s)?'    ':'')+(NY.zar?.(k,s)||''),NY.zar?.(k,s)?.length||0)}else if(e.key==='}'&&NY.zar&&/(^|\n) {4,}$/.test(k.value.slice(0,k.selectionStart))){e.preventDefault();k.selectionStart-=4;szur('}')}else if(e.key==='Backspace'&&k.selectionStart===k.selectionEnd&&/(^|\n) +$/.test(k.value.slice(0,k.selectionStart))){const s=k.value.slice(0,k.selectionStart).split('\n').pop().length;e.preventDefault();k.selectionStart-=((s-1)%4)+1;szur('')}else if(e.key==='Escape')$('f-zar').click()};
  const bk=BLOKK.koto(k,tarol);for(const i of['vezer','blokkok'])$(i).onpointerdown=e=>e.preventDefault();
  $('vezer').onclick=e=>{const t=e.target.dataset.t;if(t)bk.T[t]()};$('blokkok').onclick=e=>{const n=e.target.dataset.n;if(n)bk.beszur(dk[n])};
  const er=document.body.classList.contains('touch');$('f-bill').hidden=!er;const bill=b=>{k.inputMode=b?'text':'none';$('f-bill').textContent=b?'Billentyűzet elrejtése':'Billentyűzet'};if(er)bill(false);
  $('f-bill').onclick=()=>{bill(k.inputMode==='none');k.blur();k.focus()};
  $('f-zar').onclick=jatszik;$('f-ujra').onclick=()=>{k.value=f.start;tarol();k.focus()};
  const tipp=s=>$('tippek').insertAdjacentHTML('beforeend',`<div class="tipp">${s}</div>`);
  $('f-tipp').onclick=()=>{tipp(md(f.h[seg++]));if(seg>=f.h.length){$('f-tipp').hidden=true;$('f-meg').hidden=false}};
  $('f-meg').onclick=()=>{megold=true;$('f-meg').hidden=true;tipp(`<p><strong>Mintamegoldás.</strong> Olvasd végig, aztán írd be a saját kezeddel!</p><pre style="margin-top:8px">${esc(f.sol)}</pre><p style="margin-top:8px">${md(f.why)}</p>`)};
  $('f-lecke').onclick=()=>{const l=$('f-l');if(!l.innerHTML)l.innerHTML=leckeHtml(t);l.hidden=!l.hidden;l.style.display=l.hidden?'':'grid'};
  $('f-fut').onclick=async()=>{const b=$('f-fut');const tiszta=k.value.replace(/[“”„]/g,'"').replace(/[‘’]/g,"'").replace(/[–—]/g,'-').replace(/\t/g,'    ');if(tiszta!==k.value){k.value=tiszta;tarol()}b.disabled=true;b.textContent='Fut...';await new Promise(r=>setTimeout(r,30));const r=tiszta.includes(BLOKK.U)?{jo:false,ki:'',uz:'Maradt még üres hely: `▢`. Tegyél bele valamit, vagy töröld ki!'}:await ellenoriz(f,tiszta);if(!$('f-fut'))return;b.disabled=false;b.textContent='Futtatás';
    $('ki').textContent=r.ki;const e=$('ertek');e.hidden=false;e.className=r.jo?'jo':'rossz';
    if(r.jo){const cs=megold?1:Math.max(1,3-seg);h.f[i]=Math.max(h.f[i],cs);ment();HANG.jo();const uj=!G.kesz[i];G.kesz[i]=true;if(uj){G.pont=G.te[i].x+4*T;G.nyit=true}hud();
      e.innerHTML=`<p><strong>Működik!</strong> ${csill(cs)}</p><p>${md(f.why)}</p><p style="margin-top:10px"><button class="fo" id="mehet">${uj?'Nyílik az ajtó, tovább!':'Vissza a pályára'}</button></p>`;$('mehet').onclick=jatszik;$('mehet').focus()}
    else{bukta++;HANG.rossz();const[a0,z]=r.uz.split('\u0000'),a=z&&BLOKK.tanacs(tiszta)||a0;e.innerHTML=`<p>${md(a)}</p>${z?`<p style="font-size:14px">A ${NY.nev} üzenete: ${esc(z)}</p>`:''}${r.adat?`<pre>${esc(r.adat)}</pre>`:''}${NY.kimenet?`<p>${md(NY.kimenet(r.kapott||r.ki,z?'':tiszta))}</p>`:''}${r.kapott?`<p>Te ezt írtad ki:</p><pre>${esc(r.kapott)}</pre>`:''}${r.vart!=null?`<p>Ezt várjuk:</p><pre>${esc(r.vart)}</pre>`:''}`;if(bukta===3&&!$('f-tipp').hidden)e.insertAdjacentHTML('beforeend','<p>Elakadtál? Kérj segítséget, csak egy csillagba kerül.</p>')}
    e.scrollIntoView({block:'center'})};
  if(!document.body.classList.contains('touch')){k.focus();k.selectionStart=k.selectionEnd=k.value.length}}

// ---- Pálya vége ----
KV.vege=()=>{const h=al(G.li),elso=!h.kesz;h.kesz=true;h.jegy=Math.max(h.jegy,G.db);ment();HANG.kerek();const t=TERMEK[G.li],cs=h.f.reduce((a,b)=>a+b,0),minden=TERMEK.every((t,i)=>al(i).kesz);
  setTimeout(()=>{if($('palya').hidden)return;if(minden&&(elso||G.li===7)){const o=TERMEK.reduce((a,t,i)=>a+al(i).f.reduce((x,y)=>x+y,0),0);
      lap(`<canvas id="vk" style="width:100%;height:230px;border-radius:12px"></canvas><h2>Megszólalt a csengő!</h2><p>Mind a nyolc fogaskerék a helyén. A Tölgyfa Iskolában újra van kicsengetés, és ezt ${S.hos==='luca'?'Lucának':'Bencének'} meg neked köszönhetik.</p><p><strong>${o} csillag a 96-ból.</strong> Ahol hiányzik, ott próbáld meg segítség nélkül is!</p><div class="sor"><button class="fo" id="mehet">Vissza a folyosóra</button></div>`);iskolaRajz($('vk'),S.hos,1);HANG.csengo()}
    else lap(`<h2>Megvan a fogaskerék!</h2><p>${t.nev}: ${cs}/12 csillag, ${G.db} ötös, ${h.k.reduce((a,b)=>a+b,0)}/3 gyorskérdés.</p><div>${t.f.map((f,i)=>`<p>${csill(h.f[i])} ${esc(f.t)}</p>`).join('')}</div><div class="sor">${G.li<7?`<button class="fo" id="kov">Következő: ${TERMEK[G.li+1].nev}</button>`:''}<button id="mehet">Folyosó</button></div>`);
    if($('kov'))$('kov').onclick=()=>terembe(G.li+1);$('mehet').onclick=folyosora},900)};

// ---- Irányítás ----
const interakt=()=>{if(megy&&G.kozel>=0)feladat(G.kozel)};
const GOMB={ArrowLeft:'b',KeyA:'b',ArrowRight:'j',KeyD:'j',ArrowUp:'u',KeyW:'u',Space:'u',ArrowDown:'le',KeyS:'le'};
addEventListener('keydown',e=>{if($('palya').hidden)return;if(e.code==='Escape'){if(megy)szunet();else if($('mehet')&&!G.vege)$('mehet').click();return}if(e.code==='KeyM'&&!e.repeat&&e.target.tagName!=='TEXTAREA')nemit();if(!megy)return;const g=GOMB[e.code];if(g){e.preventDefault();if(g==='u'&&!e.repeat)G.p.buf=.12;K[g]=1}else if((e.code==='KeyE'||e.code==='Enter')&&!e.repeat){e.preventDefault();interakt()}});
addEventListener('keyup',e=>{const g=GOMB[e.code];if(g)K[g]=0});
addEventListener('blur',()=>{K.b=K.j=K.u=K.le=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&megy)szunet()});
const erint=()=>{if(!document.body.classList.contains('touch')){document.body.classList.add('touch');meret()}};
if(matchMedia('(pointer:coarse)').matches)erint();addEventListener('touchstart',erint,{passive:true});
for(const[i,g]of[['t-b','b'],['t-j','j'],['t-ugr','u']]){const b=$(i);b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}K[g]=1;if(g==='u'&&G)G.p.buf=.12};b.onpointerup=b.onpointercancel=()=>{K[g]=0};b.oncontextmenu=e=>e.preventDefault()}
$('t-e').onclick=interakt;$('szunet-g').onclick=szunet;$('lecke-g').onclick=fuzet;$('hang-g').onclick=nemit;
$('indul').onclick=folyosora;$('vissza').onclick=cimre;
$('torol').onclick=()=>{if($('torol').dataset.b){delete $('torol').dataset.b;$('torol').textContent='Új játék';S={...S,l:{},d:{}};ment();cimre()}else{$('torol').dataset.b=1;$('torol').textContent='Biztos? Minden mentés törlődik'}};
if(S.hang===false)S.nema=true;delete S.hang;hangero();nemaGomb();cimre();document.fonts?.ready.then(()=>{if(!$('cim').hidden)hosok()});
window.claude?.hot?.ready?.(d=>{if(d&&d.l){betolt(d);cimre()}});
window.KODCSENGO={get G(){return G},set G(v){G=v},K,lepes,allapotUj,ellenoriz,terembe,feladat,KV,futtat,S:()=>S,stop:()=>{megy=false}};
}
