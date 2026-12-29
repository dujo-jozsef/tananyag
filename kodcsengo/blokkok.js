// Kódépítés gombokkal: a feladat mintamegoldásából kigyűjti a szükséges darabokat (plusz pár félrevezetőt),
// és koppintásra beszúrja őket. A ▢ üres helyet jelöl, a következő darab oda kerül.
const BLOKK=(()=>{
  const U='▢',SZO=/[\wÀ-ž]/,MUV=['+','-','*','/','//','%','**','=','==','!=','<','>','<=','>=','and','or','in'];
  const TOK=/"[^"]*"|\.\w+\(|\w+\(|-1(?=\])|\d+|\w+|\*\*|\/\/|[<>=!]=|[-+*/%<>=,()[\]:]/g;
  const SZERK={if:'if ▢:',elif:'elif ▢:',else:'else:',while:'while ▢:',for:'for ▢ in ▢:',return:'return ▢'};
  // darab: f = felirat, s = beszúrandó szöveg, k = fajta
  const darabok=f=>{const m=new Map(),be=(k,s,fel)=>m.has(s)||m.set(s,{k,s,f:fel||s});let ad=false;
    for(let sor of f.sol.split('\n')){if(/^\s*def /.test(sor)){be('szerk',sor.trim());for(const n of sor.match(/\((.*)\)/)[1].split(','))be('nev',n.trim());continue}
      const t=sor.match(TOK)||[],foros=t[0]==='for';
      t.forEach((x,i)=>{if(SZERK[x])be('szerk',SZERK[x]);else if(/^\.?\w+\($/.test(x))be('fv',x+(t[i+1]===')'?')':U+')'),x+')');else if(x==='('||x==='[')be('jel',x==='('?'(▢)':'[▢]',x==='('?'( )':'[ ]');else if(x===',')be('jel',',');else if(x===')'||x===']'||x===':'||x==='in'&&foros);else if(MUV.includes(x)){be('muv',x);if(x==='=')ad=true}else be(/^["\d-]|^(True|False)$/.test(x)?'ertek':'nev',x)})}
    const van=s=>m.has(s);if(!f.sol.startsWith('def')&&!ad)be('nev','eredmeny');
    ['+','-','*','/'].forEach(x=>be('muv',x));be('muv','=');if(['==','<','>','<=','>='].some(van)){be('muv','==');be('muv','<');be('muv','>')}if(van('//')||van('%')){be('muv','//');be('muv','%')}
    const r=['szerk','fv','nev','ertek','muv','jel'];return[...m.values()].sort((a,b)=>r.indexOf(a.k)-r.indexOf(b.k)||(a.k==='muv'?MUV.indexOf(a.s)-MUV.indexOf(b.s):0))};
  function koto(k,mentes){ // k: textarea
    const mult=[];const emlek=()=>{mult.push([k.value,k.selectionStart,k.selectionEnd]);if(mult.length>60)mult.shift()};
    const fokusz=()=>k.focus({preventScroll:true}),allit=(v,a,b=a)=>{k.value=v;fokusz();k.setSelectionRange(a,b);mentes()};
    const sorEleje=p=>k.value.lastIndexOf('\n',p-1)+1,sorVege=p=>{const i=k.value.indexOf('\n',p);return i<0?k.value.length:i};
    const beszur=d=>{emlek();const v=k.value;let a=k.selectionStart,b=k.selectionEnd,s=d.s;
      if(a===b&&v[a]===U)b=a+1;const se=sorEleje(a),el=v.slice(se,a),ut=v.slice(b,sorVege(b));
      if(/^(elif|else)/.test(s)&&!el.trim()){const be=el.length;for(const x of v.slice(0,se).split('\n').reverse()){const m=x.match(/^( *)(if|elif)\b/);if(m&&m[1].length<Math.max(be,1)){const uj=v.slice(0,se)+m[1]+s+v.slice(b);const p=se+m[1].length;k.value=uj;return jelol(p,p+s.length)}}}
      if(d.k==='muv')s=(el.trim()&&!/\s$/.test(el)?' ':'')+s+(/^\s/.test(ut)?'':' ');else if(s===',')s=', ';
      else if(d.k!=='jel'&&s[0]!=='.'&&SZO.test(el.slice(-1)))s=' '+s;else if(s==='(▢)'&&/\w\s*$/.test(el)===false)s='(▢)';
      k.value=v.slice(0,a)+s+v.slice(b);jelol(a,a+s.length)};
    const jelol=(a,b)=>{const i=k.value.indexOf(U,a);i>=0&&i<b?allit(k.value,i,i+1):allit(k.value,b)};
    const T={
      sor(){emlek();const e=sorVege(k.selectionEnd),s=k.value.slice(sorEleje(e),e),h='\n'+s.match(/^ */)[0]+(/:\s*$/.test(s)?'    ':'');allit(k.value.slice(0,e)+h+k.value.slice(e),e+h.length)},
      torol(){emlek();let a=k.selectionStart,b=k.selectionEnd;const v=k.value;if(a===b){const el=v.slice(sorEleje(a),a);if(!el)a=Math.max(0,a-1);else if(!el.trim())a-=((el.length-1)%4)+1;else a-=el.match(/([\wÀ-ž]+|"[^"]*"|.) *$/)[0].length}allit(v.slice(0,a)+v.slice(b),a)},
      vissza(){const m=mult.pop();if(m)allit(...m)},
      bal(){const a=k.selectionStart;allit(k.value,Math.max(0,a===k.selectionEnd?a-1:a))},
      jobb(){const b=k.selectionEnd,v=k.value,i=v.slice(0,sorVege(b)).indexOf(U,b);if(i>=0)return allit(v,i,i+1);const p=Math.min(v.length,b+1);allit(v,p)},
      ki(){const e=sorEleje(k.selectionStart),n=Math.min(4,k.value.slice(e).match(/^ */)[0].length),a=k.selectionStart;emlek();allit(k.value.slice(0,e)+k.value.slice(e+n),Math.max(e,a-n))},
      be(){const e=sorEleje(k.selectionStart),a=k.selectionStart;emlek();allit(k.value.slice(0,e)+'    '+k.value.slice(e),a+4)}};
    return{beszur,T}}
  // a két leggyakoribb elírás, érthetően
  const tanacs=kod=>{const s=kod.split('\n');for(let i=0;i<s.length;i++){const x=s[i].replace(/"[^"]*"|#.*/g,'""');let m;
      if(m=x.match(/^\s*([A-Za-z_]\w*)\s*==/))return`${i+1}. sor: a \`==\` összehasonlít. Ha a \`${m[1]}\` változónak értéket adsz, egyetlen \`=\` jel kell.`;
      if(m=x.match(/(^|[^\w.])(\d+)\s*\(/))return`${i+1}. sor: a \`${m[2]}\` és a zárójel közül hiányzik a szorzásjel: \`${m[2]} * (\`. A Pythonban mindig ki kell írni.`;
      if(m=x.match(/^\s*(if|elif|else|for|while|def)\b[^:]*$/))return`${i+1}. sor: a(z) \`${m[1]}\` sorának a végére kettőspont kell.`;
      if(m=x.match(/(^|[^\w<>=!])(if|elif|while)\b[^=<>!]*[^=<>!]=[^=]/))return`${i+1}. sor: feltételben az egyenlőséget \`==\` vizsgálja, nem egyetlen \`=\`.`}return''};
  return{darabok,koto,tanacs,U};
})();
