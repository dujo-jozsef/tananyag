// Minden hang és zene itt, a böngészőben keletkezik (WebAudio), hangfájl nincs.
const HANGOK=(()=>{
  let ac,fo,zg,hg,zaj,zeneV=.6,hatasV=.8,halk=1,dal=null,lepes=0,kov=0,ora=null;
  const hz=m=>440*2**((m-69)/12);
  const szintek=()=>{if(!ac)return;const n=ac.currentTime;zg.gain.setTargetAtTime(zeneV*halk*.5,n,.08);hg.gain.setTargetAtTime(hatasV,n,.02)};
  const ebred=()=>{ // böngésző csak kattintás vagy billentyű után enged hangot
    try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();const k=ac.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=6;fo=ac.createGain();fo.gain.value=.72;k.connect(fo).connect(ac.destination);zg=ac.createGain();hg=ac.createGain();zg.gain.value=0;hg.gain.value=hatasV;zg.connect(k);hg.connect(k);
      zaj=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=zaj.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;szintek()}
      if(ac.state!=='running'&&!document.hidden)ac.resume()}catch{}};
  const hangjegy=(ki,f,n,d,t='triangle',v=.2,f2)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=t;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ki);o.start(n);o.stop(n+d+.02)};
  const sustor=(ki,n,d,v,f,tip='highpass')=>{const s=ac.createBufferSource(),g=ac.createGain(),b=ac.createBiquadFilter();s.buffer=zaj;b.type=tip;b.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(b).connect(g).connect(ki);s.start(n,Math.random()*.2,d+.02)};
  const h=(f,k=0,d=.12,t='triangle',v=.25,f2)=>hangjegy(hg,f,ac.currentTime+k,d,t,v,f2),z=(k,d,v,f,t)=>sustor(hg,ac.currentTime+k,d,v,f,t);
  const harang=(f,k,v=.22)=>[[1,1],[2.01,.6],[2.76,.45],[5.4,.2]].forEach(([a,b])=>h(f*a,k,1.6*b+.3,'sine',v*b));
  const H={
    gomb:()=>h(620,0,.06,'triangle',.15,760),
    ugrik:()=>h(260,0,.16,'square',.1,620),
    rugo:()=>{h(180,0,.32,'sawtooth',.12,980);h(360,.04,.28,'triangle',.2,1400)},
    foldet:()=>z(0,.08,.5,700,'lowpass'),
    lep:()=>z(0,.04,.24,1100,'lowpass'),
    jegy:()=>{h(988,0,.07,'square',.13);h(1319,.07,.16,'square',.13)},
    firka:()=>{h(420,0,.16,'square',.14,90);z(0,.1,.16,1200)},
    baj:()=>{h(330,0,.3,'sawtooth',.16,90);z(0,.12,.14,700,'lowpass')},
    cetli:()=>[659,880,1175].forEach((f,i)=>h(f,i*.07,.16,'triangle',.24)),
    gep:()=>{h(440,0,.07,'square',.08);h(660,.08,.1,'square',.08)},
    jo:()=>[523,659,784,1047].forEach((f,i)=>{h(f,i*.1,.24,'triangle',.28);h(f/2,i*.1,.2,'square',.06)}),
    rossz:()=>{h(233,0,.18,'triangle',.28);h(175,.17,.3,'triangle',.28)},
    ajto:()=>{z(.05,.55,.5,320,'lowpass');h(70,.05,.55,'sawtooth',.12,140);h(784,.6,.25,'triangle',.2)},
    kerek:()=>[523,659,784,1047,1319].forEach((f,i)=>h(f,i*.09,i===4?.6:.16,'square',.1)),
    csengo:()=>{for(let i=0;i<9;i++)harang(i%2?1175:1397,i*.17,.17)}};
  const SK={dur:[0,2,4,5,7,9,11],moll:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10],lid:[0,2,4,6,7,9,11]};
  // tempó, alaphang, hangsor, akkordmenet, dallamhang, mag
  const DAL={cim:[96,60,'dur',[0,5,3,4],'triangle',3],matek:[118,60,'dur',[0,3,4,0],'square',11],kemia:[108,57,'dor',[0,3,0,4],'triangle',25],magyar:[92,62,'dur',[0,4,5,3],'triangle',42],tori:[100,62,'moll',[0,6,5,6],'square',57],biosz:[104,65,'lid',[0,1,0,4],'triangle',68],foldrajz:[112,67,'dur',[0,4,3,4],'square',73],fizika:[88,64,'lid',[0,4,1,0],'sine',91],info:[126,57,'moll',[0,5,2,6],'square',105]};
  const szerez=n=>{const[bpm,a,s,ak,t,mag]=DAL[n];let r=mag*7919;const v=()=>(r=(r*1103515245+12345)%2147483648)/2147483648;const sk=SK[s],hang=f=>a+12*Math.floor(f/7)+sk[((f%7)+7)%7];
    const mondat=()=>{const o=[];let f=7;ak.forEach(k=>{for(let i=0;i<8;i++){if(i%4===0){const j=[k,k+2,k+4,k+7,k+9].sort((x,y)=>Math.abs(x-f)-Math.abs(y-f));f=j[v()<.7?0:1]}else if(v()<.38){o.push(null);continue}else f+=v()<.5?1:-1;f=Math.max(2,Math.min(12,f));o.push(hang(f))}});return o};
    const A=mondat(),B=mondat();return{n,bpm,t,ak:ak.map(k=>[k,k+2,k+4].map(hang)),d:[...A,...A.slice(0,24),...B.slice(24),...B,...A]}};
  const utem=()=>{if(!ac||!dal||ac.state!=='running')return;if(kov<ac.currentTime-.3)kov=ac.currentTime+.05;const e=30/dal.bpm;while(kov<ac.currentTime+.25){const i=lepes%8,k=dal.ak[(lepes>>3)%4],m=dal.d[lepes%128];
      if(i===0||i===3||i===6)hangjegy(zg,hz(k[i===6?2:0]-24),kov,e*1.7,'triangle',.34);
      hangjegy(zg,hz(k[[0,1,2,1][i%4]]),kov,e*.8,'sine',.09);
      if(m!=null)hangjegy(zg,hz(m),kov,e*1.5,dal.t,dal.t==='square'?.07:.19);
      if(dal.n!=='cim'){if(i%4===0)hangjegy(zg,130,kov,.12,'sine',.3,45);if(i%4===2)sustor(zg,kov,.09,.09,1800);sustor(zg,kov,.03,.035,7000)}
      kov+=e;lepes++}};
  for(const x of['pointerdown','pointerup','keydown','touchend'])addEventListener(x,ebred,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
  ora=setInterval(utem,60);
  return{szol:n=>{if(ac&&hatasV>0&&ac.state==='running')H[n]()},zene:n=>{if(dal?.n===n)return;dal=szerez(n);lepes=0;kov=0},halkit:b=>{halk=b?.35:1;szintek()},
    ero:(a,b)=>{zeneV=a;hatasV=b;szintek()},ebred,nevek:Object.keys(H),dalok:Object.keys(DAL),get ac(){return ac},get fo(){return fo},get dal(){return dal?.n},get lepes(){return lepes}};
})();
