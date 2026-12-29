// Minden rajz kódból készül: hősök, firkaszörnyek, tantermek, az iskola épülete.
const kor=(c,x,y,r,s)=>{c.fillStyle=s;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const ell=(c,x,y,a,b,s,f=0)=>{c.fillStyle=s;c.beginPath();c.ellipse(x,y,a,b,f,0,7);c.fill()};
const tegla=(c,x,y,w,h,r,s)=>{c.fillStyle=s;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const sokszog=(c,p,s)=>{c.fillStyle=s;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const vonal=(c,p,s,w=3)=>{c.strokeStyle=s;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()};
const iras=(c,t,x,y,m,s,al='center')=>{c.fillStyle=s;c.font=`800 ${m}px "Baloo 2",sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y)};
const vegyit=(a,b,t)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const p=f(a),q=f(b);return'#'+p.map((v,i)=>Math.round(v+(q[i]-v)*t).toString(16).padStart(2,'0')).join('')};

// Hős: talppont a (0,0), magasság kb. 58. st: all | fut | ugrik
function hosRajz(c,ki,t,st,dir){
  const L=ki==='luca', bor=L?'#f6c7a0':'#c98d62', haj=L?'#b5482a':'#2b1d1a', hajv=L?'#d9683f':'#4a322b',
    felso=L?'#ffc638':'#17a398', felsoA=L?'#e09a14':'#0f7a73', also=L?'#3b4a8c':'#40485c', taska=L?'#e0486b':'#f2783a';
  const fut=st==='fut', s=fut?Math.sin(t*15):0, ug=st==='ugrik', bob=fut?Math.abs(Math.cos(t*15))*2:Math.sin(t*2.4)*.7;
  c.save();c.scale(dir<0?-1:1,1);
  const lab=(o,x,sz)=>{const a=ug?(o>0?9:-7):s*o*10,e=ug?-5:Math.max(0,-s*o)*7*(fut?1:0);vonal(c,[[x,-18],[x+a*.5+1,-10-e*.5],[x+a,-4-e]],sz,8);tegla(c,x+a-4,-6-e,13,6,3,'#f4f4ee');tegla(c,x+a-4,-2-e,13,2.5,1,'#c4402c')};
  lab(-1,-3,vegyit(also,'#000000',.25));
  c.translate(0,-bob);
  tegla(c,-17,-36,13,20,5,vegyit(taska,'#000000',.2));tegla(c,-16,-36,11,18,5,taska);
  vonal(c,[[-4,-31],[-9-s*8,ug?-38:-24]],felsoA,6);
  if(L){const h=Math.sin(t*(fut?15:2.4))*3;c.fillStyle=haj;c.beginPath();c.moveTo(-11,-52);c.quadraticCurveTo(-27,-54+h,-25,-34+h);c.quadraticCurveTo(-19,-40+h,-11,-43);c.fill();kor(c,-12,-49,3.4,taska)}
  tegla(c,-9,-37,18,21,7,felso);c.save();c.beginPath();c.roundRect(-9,-37,18,21,7);c.clip();c.fillStyle=felsoA;c.fillRect(-9,-37,6,21);c.fillRect(-9,-19,18,4);c.restore();
  if(L)sokszog(c,[[-9,-19],[9,-19],[11,-12],[-11,-12]],also);
  kor(c,1,-48,13,bor);ell(c,-5,-46,3,3.4,vegyit(bor,'#8a3b1e',.25));
  if(L){c.fillStyle=haj;c.beginPath();c.arc(0,-50,14,2.75,6.1);c.quadraticCurveTo(8,-57,1,-54);c.quadraticCurveTo(-7,-53,-9,-43);c.quadraticCurveTo(-15,-44,-13,-46);c.fill();vonal(c,[[-7,-60],[2,-62]],hajv,2.5)}
  else{[[-11,-51,5],[-9,-58,6],[-2,-62,6.5],[6,-61,6],[11,-56,4.5],[-3,-57,6]].forEach(p=>kor(c,...p,haj));kor(c,0,-63,2.5,hajv);kor(c,-8,-60,2,hajv)}
  const pis=(t%3.7)<.12;ell(c,5,-47,1.9,pis?.5:2.8,'#1d1a20');ell(c,11,-47,1.7,pis?.5:2.6,'#1d1a20');
  if(!L){c.strokeStyle='#e9eef0';c.lineWidth=1.5;c.beginPath();c.arc(5,-47,4.3,0,7);c.stroke();c.beginPath();c.arc(12,-47,3.8,0,7);c.stroke()}
  ell(c,3,-41.5,2.6,1.5,'#ee8f7a88');c.strokeStyle='#7c2f22';c.lineWidth=1.6;c.beginPath();c.arc(8,-42.5,3,.3,2.5);c.stroke();
  c.translate(0,bob);lab(1,3,also);c.translate(0,-bob);
  vonal(c,[[2,-31],[7+s*9,ug?-41:-23]],felso,6);kor(c,7+s*9,ug?-42:-22,3.4,bor);
  c.restore();
}
// Firka: élő tollvonás-gubanc
function firkaRajz(c,t,szin,dir){
  c.save();c.scale(dir,1);const u=Math.abs(Math.sin(t*6))*3;c.strokeStyle='#23222e';c.lineWidth=3.2;c.lineCap='round';
  vonal(c,[[-8,-8],[-10+Math.sin(t*12)*4,0]],'#23222e',4);vonal(c,[[8,-8],[10-Math.sin(t*12)*4,0]],'#23222e',4);
  c.translate(0,-u);ell(c,0,-20,18,16,'#23222e');ell(c,0,-20,16.5,14.5,vegyit(szin,'#ffffff',.3));c.strokeStyle='#23222e';c.lineWidth=2.4;c.beginPath();
  c.lineWidth=2;for(let i=0;i<=30;i++){const a=i*.62,r=13+4*Math.sin(i*1.9);const x=Math.cos(a)*r*1.12,y=-20+Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  kor(c,-1,-23,6,'#fff');kor(c,11,-23,5.4,'#fff');kor(c,1,-22,2.6,'#17161d');kor(c,12.5,-22,2.4,'#17161d');vonal(c,[[-6,-31],[3,-28]],'#17161d',2.6);vonal(c,[[16,-31],[9,-28]],'#17161d',2.6);c.restore();
}
function kerekRajz(c,x,y,r,f){c.save();c.translate(x,y);c.rotate(f);for(let i=0;i<8;i++){c.rotate(Math.PI/4);tegla(c,-r*.2,-r*1.22,r*.4,r*.5,2,'#d08a12')}kor(c,0,0,r,'#ffbf2e');kor(c,0,0,r*.72,'#e39c17');kor(c,0,0,r*.6,'#ffcf5c');kor(c,0,0,r*.26,'#7a4b0a');c.restore()}
function otosRajz(c,x,y,t){const w=Math.abs(Math.cos(t*2.5))*.75+.25;c.save();c.translate(x,y);c.scale(w,1);kor(c,0,0,13,'#c98509');kor(c,0,-1,12,'#ffc52e');kor(c,0,-1,9,'#ffdc72');iras(c,'5',0,1,17,'#8a5200');c.restore()}

const lombik=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#e8f4f3';c.beginPath();c.moveTo(-6,-58);c.lineTo(6,-58);c.lineTo(6,-38);c.lineTo(24,-3);c.quadraticCurveTo(24,0,20,0);c.lineTo(-20,0);c.quadraticCurveTo(-24,0,-24,-3);c.lineTo(-6,-38);c.fill();sokszog(c,[[-13,-22],[13,-22],[21,-3],[-21,-3]],f);kor(c,-4,-14,3,'#ffffff99');kor(c,6,-9,2,'#ffffff99');tegla(c,-9,-61,18,5,2,'#a9c4c6');c.restore()};
const konyvek=(c,x,y,n,sz)=>{const h=[62,50,70,56,66,48,60];for(let i=0;i<n;i++){const k=(i*3+sz)%7,s=['#c2414b','#2f6f9f','#e0a030','#4d8b57','#7b4fa0','#d87040','#336b70'][k];tegla(c,x+i*17,y-h[k],15,h[k],2,s);c.fillStyle='#ffffff66';c.fillRect(x+i*17+3,y-h[k]+9,9,3);c.fillRect(x+i*17+3,y-14,9,3)}};
const tabla=(c,x,y,w,h,s)=>{tegla(c,x-8,y-8,w+16,h+16,6,'#9a6a3c');tegla(c,x,y,w,h,2,s);tegla(c,x+10,y+h+4,w-20,7,2,'#7c522b');tegla(c,x+30,y+h,22,5,2,'#fff')};
// Háttérkellékek tantárgyanként; alapvonal y=0 a padlónál, x a kellék közepe
const KELLEK={
 matek:[(c)=>{tabla(c,-150,-300,300,170,'#234f46');iras(c,'a² + b² = c²',-60,-255,30,'#f3f6e6');sokszog(c,[[30,-160],[120,-160],[30,-235]],'#ffffff30');vonal(c,[[30,-160],[120,-160],[30,-235],[30,-160]],'#f3f6e6',3);iras(c,'π ≈ 3,14',-70,-180,28,'#ffd980')},
  (c)=>{vonal(c,[[0,-330],[-60,-90]],'#d9a441',16);vonal(c,[[0,-330],[60,-90]],'#c08a2c',16);kor(c,0,-330,20,'#7a5520');sokszog(c,[[-68,-96],[-52,-92],[-66,-62]],'#444');sokszog(c,[[52,-92],[68,-96],[66,-62]],'#c2414b');c.strokeStyle='#ffffffaa';c.lineWidth=5;c.setLineDash([12,10]);c.beginPath();c.arc(0,-60,66,Math.PI,0);c.stroke();c.setLineDash([])},
  (c)=>{tegla(c,-90,-160,180,14,4,'#9a6a3c');['#e05a4a','#3d8fd6','#f0b630'].forEach((s,i)=>{c.save();c.translate(-55+i*56,-184);c.rotate(i*.3-.3);tegla(c,-20,-20,40,40,5,s);iras(c,'7+×'[i],0,2,28,'#fff');c.restore()})}],
 kemia:[(c)=>{for(let j=0;j<2;j++){tegla(c,-130,-150-j*110,260,12,3,'#8c6a4d');['#5fd068','#ff7a59','#58b7ff','#ffd24a'].forEach((s,i)=>lombik(c,-95+i*63,-150-j*110,.95+(i%2)*.25,j?['#c77dff','#ffd24a','#5fd068','#ff7a59'][i]:s))}},
  (c)=>{tegla(c,-150,-320,300,180,6,'#fffbef');for(let i=0;i<9;i++)for(let j=0;j<5;j++){if((j===0&&i>0&&i<8)||(j===1&&i>1&&i<5))continue;tegla(c,-140+i*31.5,-310+j*32,28,28,3,['#ff9f80','#ffd36e','#9bd6a3','#8ec5ee','#cbb0ea'][(i<2?0:i<5?1:i<7?2:i<8?3:4)])}iras(c,'H',-126,-295,16,'#333');iras(c,'He',126,-295,15,'#333')},
  (c)=>{const p=[[0,-200],[-60,-160],[60,-160],[0,-262]];p.slice(1).forEach(q=>vonal(c,[p[0],q],'#e9e4f4',9));kor(c,0,-200,30,'#3c3f55');kor(c,-60,-160,20,'#fff');kor(c,60,-160,20,'#fff');kor(c,0,-262,20,'#e0486b')}],
 magyar:[(c)=>{tegla(c,-150,-340,300,340,6,'#8a5a34');tegla(c,-138,-328,276,328,3,'#64401f');[0,1,2].forEach(j=>{konyvek(c,-130,-20-j*104,15,j*2);tegla(c,-138,-20-j*104,276,11,1,'#a87446')})},
  (c)=>{c.save();c.translate(0,-200);c.rotate(.5);c.fillStyle='#fff7e8';c.beginPath();c.moveTo(0,110);c.quadraticCurveTo(-50,0,0,-120);c.quadraticCurveTo(50,-10,0,110);c.fill();vonal(c,[[0,135],[0,-100]],'#c9ab84',4);c.restore();tegla(c,-90,-92,56,46,8,'#26344f');tegla(c,-78,-104,32,14,4,'#3b4d70')},
  (c)=>{tabla(c,-140,-300,280,150,'#234f46');iras(c,'Aa Áá Bb',0,-258,38,'#f3f6e6');iras(c,'ly vagy j?',0,-200,32,'#ffd980')}],
 tori:[(c)=>{[-80,80].forEach(x=>{tegla(c,x-34,-350,68,18,3,'#efe3cb');tegla(c,x-26,-332,52,320,2,'#e2d2b2');for(let i=0;i<4;i++)tegla(c,x-20+i*12,-326,4,308,2,'#cdb98f');tegla(c,x-36,-16,72,16,3,'#efe3cb')});tegla(c,-125,-372,250,24,3,'#f5ecd8')},
  (c)=>{tegla(c,-150,-320,300,190,4,'#f0dcae');c.fillStyle='#c98d4b';c.beginPath();c.moveTo(-120,-170);c.lineTo(-120,-240);for(let i=0;i<7;i++){c.lineTo(-120+i*16,-240-(i%2?0:12));c.lineTo(-104+i*16,-240-(i%2?0:12))}c.lineTo(-8,-170);c.fill();sokszog(c,[[0,-170],[0,-275],[35,-300],[70,-275],[70,-170]],'#a96d35');tegla(c,24,-210,22,40,[11,11,0,0],'#5a3617');iras(c,'1222',108,-190,24,'#8a4f22')},
  (c)=>{c.fillStyle='#b43b3b';c.beginPath();c.moveTo(-50,-300);c.lineTo(50,-300);c.lineTo(50,-200);c.quadraticCurveTo(45,-140,0,-120);c.quadraticCurveTo(-45,-140,-50,-200);c.fill();c.fillStyle='#f0ead8';for(let i=0;i<3;i++)c.fillRect(-50,-285+i*34,100,15);vonal(c,[[-85,-110],[85,-320]],'#8f98a0',9);vonal(c,[[-85,-140],[-60,-112]],'#7a5520',9)}],
 biosz:[(c)=>{tegla(c,-140,-190,280,120,8,'#7cc9d8');tegla(c,-140,-100,280,30,[0,0,8,8],'#e3c98b');[[-70,-150,'#ff8a3d'],[40,-130,'#ffd23f'],[80,-165,'#e0486b']].forEach(([x,y,s])=>{ell(c,x,y,17,10,s);sokszog(c,[[x-14,y],[x-28,y-9],[x-28,y+9]],s);kor(c,x+8,y-2,2.4,'#222')});[-110,-20,110].forEach(x=>vonal(c,[[x,-90],[x+8,-115],[x-4,-140],[x+5,-165]],'#2f8f4e',6));tegla(c,-150,-70,300,70,4,'#7a5232')},
  (c)=>{tegla(c,-34,-60,68,60,6,'#c4673a');tegla(c,-40,-66,80,14,4,'#d97e4d');for(let i=0;i<7;i++){const a=-2.75+i*.4;c.save();c.translate(0,-66);c.rotate(a+1.57);ell(c,0,-100,24,86,i%2?'#3f9b4a':'#2c7d3c');vonal(c,[[0,-20],[0,-170]],'#7cc46d',3);c.restore()}},
  (c)=>{for(let i=0;i<13;i++){const y=-340+i*22,a=Math.sin(i*.6)*52,b=-a;vonal(c,[[a,y],[b,y]],i%2?'#ffd46b':'#8fd3ff',6);kor(c,a,y,10,'#e0567a');kor(c,b,y,10,'#4e8fe0')}}],
 foldrajz:[(c)=>{tegla(c,-12,-90,24,80,3,'#7a5232');tegla(c,-60,-16,120,16,6,'#7a5232');c.strokeStyle='#d9a441';c.lineWidth=9;c.beginPath();c.arc(0,-190,106,-1.2,1.9);c.stroke();kor(c,0,-190,92,'#3f9fd0');c.save();c.beginPath();c.arc(0,-190,92,0,7);c.clip();ell(c,-40,-220,46,32,'#7dbb5c',.4);ell(c,30,-160,34,48,'#7dbb5c',-.3);ell(c,62,-240,30,20,'#7dbb5c');c.fillStyle='#0b2b3930';c.beginPath();c.arc(-30,-210,130,0,7);c.rect(200,-400,-400,400);c.fill('evenodd');c.restore()},
  (c)=>{tegla(c,-155,-320,310,190,4,'#bfe3ea');c.save();c.beginPath();c.rect(-155,-320,310,190);c.clip();sokszog(c,[[-155,-130],[-70,-270],[10,-130]],'#6f8c78');sokszog(c,[[-70,-270],[-92,-234],[-72,-242],[-50,-234]],'#fff');sokszog(c,[[-50,-130],[60,-300],[155,-130]],'#4f7362');sokszog(c,[[60,-300],[34,-260],[58,-270],[84,-257]],'#fff');c.restore();vonal(c,[[-155,-320],[155,-320]],'#7a5232',10);vonal(c,[[-155,-130],[155,-130]],'#7a5232',10)},
  (c)=>{kor(c,0,-220,72,'#f6ecd0');kor(c,0,-220,60,'#fffaf0');for(let i=0;i<4;i++){c.save();c.translate(0,-220);c.rotate(i*Math.PI/2);sokszog(c,[[0,-54],[11,0],[-11,0]],i?'#2b5c70':'#d8432f');c.restore()}iras(c,'É',0,-302,26,'#d8432f')}],
 fizika:[(c,t)=>{tegla(c,-130,-320,260,12,4,'#8b95a8');const a=Math.sin(t*2.2)*.6;for(let i=0;i<5;i++){c.save();c.translate(-60+i*30,-310);c.rotate(i===0?Math.max(0,a):i===4?Math.min(0,a):0);vonal(c,[[0,0],[0,130]],'#dfe5f2',2);kor(c,0,140,15,'#aab6cf');kor(c,-4,135,4,'#fff');c.restore()}},
  (c,t)=>{kor(c,0,-220,34,'#ffc93d');[[70,13,'#6fb7ff',1],[108,18,'#ff8a5c',.55],[146,11,'#9be08a',.35]].forEach(([r,m,s,v])=>{c.strokeStyle='#ffffff50';c.lineWidth=2;c.beginPath();c.ellipse(0,-220,r,r*.42,0,0,7);c.stroke();kor(c,Math.cos(t*v)*r,-220+Math.sin(t*v)*r*.42,m,s)})},
  (c)=>{tabla(c,-140,-300,280,150,'#2a3560');iras(c,'F = m · a',0,-255,38,'#f3f6e6');iras(c,'v = s / t',0,-195,34,'#ffd980')}],
 info:[(c,t)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=-140+i*145,y=-330+j*120;tegla(c,x,y,134,100,8,'#2b2f3d');tegla(c,x+8,y+8,118,76,3,['#123f52','#3b2154','#0f4a3a','#4a2a14'][i+2*j]);for(let k=0;k<5;k++)tegla(c,x+16+(k%3)*8,y+18+k*12,30+((k*29+i*17+j*31+Math.floor(t))%50),5,2,['#7ce0a0','#ffcb52','#8fc7ff'][k%3])}},
  (c,t)=>{[-60,60].forEach((x,q)=>{tegla(c,x-50,-300,100,300,6,'#333849');for(let i=0;i<8;i++){tegla(c,x-42,-288+i*35,84,26,3,'#1f2330');for(let k=0;k<4;k++)kor(c,x-30+k*13,-275+i*35,3.5,(Math.floor(t*3)+i*k+q)%3?'#4fe08a':'#ff7a59')}})},
  (c)=>{tegla(c,-150,-290,300,130,6,'#fff8e6');iras(c,'13 = 1101₂',0,-250,38,'#b8432b');iras(c,'8 + 4 + 1',0,-200,28,'#23424e')}]
};
const STILUS={ // fal, faldísz, padló felső, padló alsó, doboz
 matek:['#a9d3ee','#7fb6dc','#e0a868','#a96f3b','#e9c23c'],kemia:['#d3bfe8','#b498d3','#8a93a6','#5d6578','#9b6bd0'],magyar:['#f0cda4','#dba877','#a65f3a','#6f3a20','#b44a4a'],tori:['#eed9a8','#d6b878','#c9a878','#8f7149','#b98b52'],
 biosz:['#bfe3b8','#91c78c','#8d6b45','#5e442a','#5fae57'],foldrajz:['#a8e0df','#78c3c6','#d9b777','#9b7b44','#4f9ea3'],fizika:['#2c3470','#3d478f','#8b93cf','#4b538f','#6f78e0'],info:['#f3bfa4','#de9478','#59606f','#373d4b','#e0734f']};

function hatter(c,id,cam,W,t,y0,y1){ // világ-koordinátában, cam a bal szél, padló y=480
  const [fal,disz]=STILUS[id];
  c.fillStyle=fal;c.fillRect(0,y0,W,y1-y0);
  const ab=cam*.35,i0=Math.floor(ab/520)-1;
  for(let i=i0;i*520-ab<W+260;i++){const x=i*520-ab+60;const est=id==='fizika'; // ablakok
    tegla(c,x-6,24,192,222,8,'#fffaf0');const g=c.createLinearGradient(0,30,0,240);g.addColorStop(0,est?'#0d1238':'#2c6d92');g.addColorStop(1,est?'#3a2f7a':'#ffb27a');c.fillStyle=g;c.fillRect(x,30,180,210);
    if(est)for(let k=0;k<9;k++)kor(c,x+12+(k*53)%160,42+(k*71)%180,k%3?1.6:2.6,'#fff');else{ell(c,x+45,232,60,38,'#1d5a5f');ell(c,x+140,238,64,52,'#174a52')}
    c.fillStyle='#fffaf0';c.fillRect(x+86,30,8,210);c.fillRect(x,128,180,8);tegla(c,x-14,242,208,12,4,'#e6d9bf')}
  c.fillStyle=disz;c.fillRect(0,372,W,y1-372);c.fillStyle=vegyit(disz,'#ffffff',.35);c.fillRect(0,366,W,8);
  c.fillStyle=vegyit(disz,'#000000',.08);const lb=cam*.6;for(let x=-(lb%90);x<W;x+=90)c.fillRect(x,384,5,96);
  const k=KELLEK[id],cb=cam*.6,j0=Math.floor(cb/430)-1;
  for(let i=j0;i*430-cb<W+200;i++){c.save();c.translate(i*430-cb+330,470);k[((i%3)+3)%3](c,t);c.restore()}
  c.fillStyle=fal+'59';c.fillRect(0,y0,W,y1-y0); // levegőperspektíva: a háttér visszahúzódik
}
function csempe(c,id,ch,x,y,tx,ty,fent,t){ // 48x48
  const [,,p1,p2,db]=STILUS[id];
  if(ch==='#'){if(fent){c.fillStyle=p2;c.fillRect(x,y,49,49);c.fillStyle=p1;c.fillRect(x,y,49,20);c.fillStyle=vegyit(p1,'#ffffff',.4);c.fillRect(x,y,49,5);c.fillStyle=vegyit(p1,'#000000',.2);c.fillRect(x,y+18,49,4);if(tx%2)c.fillRect(x,y+5,3,14)}else{c.fillStyle=p2;c.fillRect(x,y,49,49)}c.fillStyle=vegyit(p2,'#000000',.14);if((tx+ty)%2)c.fillRect(x+8,y+30,30,5);else c.fillRect(x+20,y+40,22,4)}
  else if(ch==='B'){tegla(c,x,y,48,48,5,vegyit(db,'#000000',.35));tegla(c,x+2,y+2,44,42,4,db);c.fillStyle=vegyit(db,'#ffffff',.4);c.fillRect(x+5,y+4,38,4);
    if(id==='magyar'||id==='tori'&&ty%2){c.fillStyle=vegyit(db,'#000000',.2);c.fillRect(x+2,y+22,44,4)}else{c.strokeStyle=vegyit(db,'#000000',.2);c.lineWidth=3;c.strokeRect(x+9,y+13,30,23)}}
  else if(ch==='='){ if(id==='matek'){tegla(c,x,y,48,17,0,'#ffd75e');c.fillStyle='#b98512';c.fillRect(x,y+14,48,4);c.fillStyle='#6b4a06';for(let i=0;i<6;i++)c.fillRect(x+3+i*8,y,2,i%3?6:10)}
    else{tegla(c,x,y,48,17,0,vegyit(p1,'#ffffff',.25));c.fillStyle=vegyit(p1,'#ffffff',.6);c.fillRect(x,y,48,4);c.fillStyle=p2;c.fillRect(x,y+14,48,4)}}
  else if(ch==='~'){const s=id==='kemia'?['#7be04e','#4fae2c']:id==='biosz'||id==='foldrajz'?['#4fb6e0','#2a86b5']:['#3c4aa8','#262f78'];c.fillStyle=s[1];c.fillRect(x,y+10,49,39);c.fillStyle=s[0];c.beginPath();c.moveTo(x,y+22);for(let i=0;i<=48;i+=8)c.lineTo(x+i,y+11+Math.sin((x+i)*.0+tx*48*.09+i*.09+t*3)*3);c.lineTo(x+49,y+22);c.fill();const b=(t*.7+tx*.37)%1;kor(c,x+12+(tx*17)%24,y+44-b*32,3.5*(1-b)+1,s[0])}
}
function iskolaRajz(cv,hos,t){
  const d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;if(!W)return;cv.width=W*d;cv.height=H*d;const c=cv.getContext('2d');c.scale(d,d);
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#123f52');g.addColorStop(.6,'#2f7f8c');g.addColorStop(1,'#ffb87a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<40;i++)kor(c,(i*137.5)%W,(i*61)%(H*.42),i%4?1:1.8,'#ffffffaa');
  const s=Math.min(W/760,H/400);c.translate(W/2,H);c.scale(s,s);const L=W/2/s;
  kor(c,-250,-335,30,'#fff1c7');kor(c,-238,-342,26,'#1d5264');
  for(let x=-L;x<L+80;x+=90)ell(c,x,-60,80,60+((x*7|0)%30+30)%30,'#1c5a5c');
  c.fillStyle='#3d6b45';c.fillRect(-L,-52,2*L,60);c.fillStyle='#4f8455';c.fillRect(-L,-52,2*L,7);
  // épület
  tegla(c,-270,-220,540,172,0,'#c9543c');c.fillStyle='#a8402c';c.fillRect(90,-220,180,172);sokszog(c,[[-290,-218],[-250,-262],[250,-262],[290,-218]],'#5b3040');
  for(let j=0;j<2;j++)for(let i=0;i<8;i++){if(i===3||i===4)continue;const x=-252+i*66,y=-206+j*76;tegla(c,x-3,y-3,48,60,4,'#f2dfc0');tegla(c,x,y,42,54,2,(i*5+j*3)%7?'#ffd267':'#2b5566');c.fillStyle='#f2dfc0';c.fillRect(x+19,y,4,54);c.fillRect(x,y+24,42,4)}
  tegla(c,-62,-310,124,262,0,'#dd6a4c');c.fillStyle='#bd4f35';c.fillRect(30,-310,32,262);sokszog(c,[[-78,-308],[0,-376],[78,-308]],'#5b3040');
  tegla(c,-30,-298,60,58,[30,30,2,2],'#3a2233');const a=Math.sin(t*1.2)*.12;c.save();c.translate(0,-292);c.rotate(a);c.fillStyle='#f2b32c';c.beginPath();c.moveTo(-6,4);c.quadraticCurveTo(-14,28,-22,38);c.lineTo(22,38);c.quadraticCurveTo(14,28,6,4);c.fill();kor(c,0,42,5,'#b87a10');c.restore();
  kor(c,0,-206,25,'#f2dfc0');kor(c,0,-206,21,'#fffaf0');vonal(c,[[0,-206],[0,-220]],'#333',3);vonal(c,[[0,-206],[10,-200]],'#333',3);
  tegla(c,-54,-172,108,24,4,'#5b3040');iras(c,'Tölgyfa Iskola',0,-159,15,'#ffe6b0');
  tegla(c,-32,-130,64,82,[32,32,0,0],'#ffd267');tegla(c,-26,-124,25,76,[24,0,0,0],'#6e4226');tegla(c,1,-124,25,76,[0,24,0,0],'#6e4226');
  sokszog(c,[[-40,-48],[40,-48],[95,6],[-95,6]],'#e3cba0');
  c.fillStyle='#6b4526';c.fillRect(-352,-150,22,100);[[-342,-190,58],[-385,-160,38],[-300,-165,40]].forEach(([x,y,r])=>kor(c,x,y,r,'#2f6b45'));[[-355,-205,34],[-392,-170,20]].forEach(([x,y,r])=>kor(c,x,y,r,'#4b8a58'));
  [['luca',-105,1],['bence',105,-1]].forEach(([k,x,r])=>{const v=hos===k;ell(c,x,-6,34,7,'#1b3a2a77');c.save();c.translate(x,-6);const m=v?2.1:1.75;c.scale(m,m);hosRajz(c,k,t,'all',r);c.restore()});
  for(let i=0;i<4;i++)kerekRajz(c,[-190,195,250,-40][i],[-20,-16,-34,-12][i],[11,13,9,8][i],t*.3+i);
}
