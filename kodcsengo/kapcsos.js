// Kódépítés gombokkal a kapcsos zárójeles nyelvekhez (C#, JavaScript). Felülete megegyezik a blokkok.js-ével.
const BLOKK=(()=>{
  const U='▢',js=NYELV.id==='js',SZO=/[\wÀ-ž]/,EGY=js?'===':'==';
  const MUV=['+','-','*','/','%','**','=',EGY,js?'!==':'!=','<','>','<=','>=','&&','||','++'];
  const TOK=/"[^"]*"|'[^']*'|Math\.(?:max|min)\(\.\.\.|(?:Math|Array|char|int)\.\w+\(|\.\w+\(|\w+\(|\.[A-Za-z]\w*|\d+|\w+|\*\*|\+\+|&&|\|\||[=!]==?|[<>]=?|[-+*/%=,()[\]]/g;
  const blk=f=>f+' {\n    '+U+'\n}';
  // egy sor → [sablon, benne lévő kifejezések]
  const SOROK=[
    [/^(?:\} )?else if \((.*)\) \{$/,()=>blk(`else if (${U})`)],[/^(?:\} )?else \{$/,()=>blk('else')],[/^(if|while) \((.*)\) \{$/,m=>blk(`${m[1]} (${U})`),2],
    [/^for \((let|int) i = 0; i < (.*); i\+\+\) \{$/,m=>blk(`for (${m[1]} i = 0; i < ${U}; i++)`),2],[/^for \(const (\w+) of (\w+)\) \{$/,()=>blk(`for (const ${U} of ${U})`),1,2],
    [/^foreach \((\w+) (\w+) in (\w+)\) \{$/,m=>blk(`foreach (${m[1]} ${U} in ${U})`),2,3],[/^((?:function|static) .*\)) \{$/,m=>blk(m[1])],
    [/^(let|int|double|string|bool|string\[\]) (\w+) = (.*);$/,m=>`${m[1]} ${U} = ${U};`,2,3],[/^return (.*);$/,()=>`return ${U};`],[/^(console\.log|Console\.WriteLine)\((.*)\);$/,m=>`${m[1]}(${U});`,2],[/^\}$/,()=>'']];
  const sablon=sor=>{for(const[re,f,...i]of SOROK){const m=sor.match(re);if(m)return[f(m),(i.length?i:[1]).map(n=>m[n]).filter(Boolean),m]}return null};
  const darabok=f=>{const m=new Map(),be=(k,s,fel)=>m.has(s)||m.set(s,{k,s,f:fel||s});let ad=false,fv=false;
    const kif=x=>{const t=x.match(TOK)||[];t.forEach((v,i)=>{if(v.endsWith('(')&&v!=='('||v.endsWith('...'))be('fv',v+(t[i+1]===')'?')':U+')'),v+')');else if(v==='('||v==='[')be('jel',v==='('?'(▢)':'[▢]',v==='('?'( )':'[ ]');else if(v===',')be('jel',',');else if(v===')'||v===']');else if(MUV.includes(v))be('muv',v);else if(v[0]==='.')be('fv',v);else be(/^["'\d]|^(true|false)$/.test(v)?'ertek':'nev',v)})};
    for(const sor of f.sol.split('\n')){const s=sor.trim(),a=sablon(s);if(!a){kif(s.replace(/;$/,''));be('jel',';');continue}if(!a[0])continue;
      const kod=a[0],decl=/^(let|int|double|string|bool)/.test(kod),ki=/^(c|C)onsole/.test(kod);if(decl)ad=true;
      if(/^(function|static)/.test(kod)){fv=true;be('szerk',kod,kod.split('\n')[0]+' }');s.match(/\((.*)\)/)[1].split(',').forEach(p=>be('nev',p.trim().split(' ').pop()));continue}
      be(ki?'fv':'szerk',kod,kod.includes('\n')?kod.split('\n')[0]+' }':ki?kod.replace(U,''):kod);a[1].forEach(kif)}
    if(!ad&&!fv){be('szerk',js?`let ${U} = ${U};`:`int ${U} = ${U};`);be('nev','eredmeny')}
    ['+','-','*','/'].forEach(x=>be('muv',x));if([EGY,'<','>','<=','>='].some(x=>m.has(x))){be('muv',EGY);be('muv','=');be('muv','<');be('muv','>')}
    const r=['szerk','fv','nev','ertek','muv','jel'];return[...m.values()].sort((a,b)=>r.indexOf(a.k)-r.indexOf(b.k)||(a.k==='muv'?MUV.indexOf(a.s)-MUV.indexOf(b.s):0))};
  const beh=s=>s.match(/^ */)[0].length,ures=s=>!s.trim()||s.trim()===U;
  function koto(k,mentes){
    const mult=[],emlek=()=>{mult.push([k.value,k.selectionStart,k.selectionEnd]);if(mult.length>60)mult.shift()};
    const allit=(v,a,b=a)=>{k.value=v;k.focus({preventScroll:true});k.setSelectionRange(a,b);mentes()};
    const eleje=p=>k.value.lastIndexOf('\n',p-1)+1,vege=p=>{const i=k.value.indexOf('\n',p);return i<0?k.value.length:i};
    const jelol=(a,b)=>{const i=k.value.indexOf(U,a);i>=0&&i<b?allit(k.value,i,i+1):allit(k.value,b)};
    const sorok=()=>k.value.split('\n'),sorszam=()=>k.value.slice(0,k.selectionStart).split('\n').length-1;
    const helye=(s,i)=>s.slice(0,i).reduce((a,x)=>a+x.length+1,0); // i. sor kezdete
    const zaro=(s,i)=>{const n=beh(s[i]);for(let j=i+1;j<s.length;j++)if(s[j].trim()[0]==='}'&&beh(s[j])<n)return j;return-1};
    const beszur=d=>{emlek();let s=d.s;const utasitas=s.includes('\n')||/;$/.test(s)&&s.length>1;
      if(/^else/.test(s)){const l=sorok(),i=sorszam();let e=i;while(e>0&&ures(l[e]))e--;let c=ures(l[i])&&e!==i&&l[e].trim()==='}'?e:l[i].trim()==='}'?i:zaro(l,i);
        if(c>=0&&l[c].trim()==='}'){const n=' '.repeat(beh(l[c])),uj=s.split('\n').map((x,q)=>q?n+x:n+'} '+x);l.splice(c,1,...uj);if(ures(l[i])&&i!==c){l.splice(i,1);if(i<c)c--}k.value=l.join('\n');const h=helye(l,c);return jelol(h,h+uj.join('\n').length)}}
      let a=k.selectionStart,b=k.selectionEnd;if(a===b&&k.value[a]===U)b=a+1;
      const se=eleje(a),el=k.value.slice(se,a),ut=k.value.slice(b,vege(b));
      if(utasitas){const n=' '.repeat(beh(el));if((el+ut).trim()){a=b=vege(b);s='\n'+n+(/\{$/.test((el+ut).trim())?'    ':'')+s.replace(/\n/g,'\n'+n)}else s=s.replace(/\n/g,'\n'+n)}
      else if(s==='++'||s===';');else if(d.k==='muv')s=(el.trim()&&!/[\s(]$/.test(el)?' ':'')+s+(/^\s/.test(ut)?'':' ');else if(s===',')s=', ';
      else if(d.k!=='jel'&&s[0]!=='.'&&SZO.test(el.slice(-1)))s=' '+s;
      k.value=k.value.slice(0,a)+s+k.value.slice(b);jelol(a,a+s.length)};
    const T={
      sor(){const c=eleje(k.selectionStart),d=k.value.slice(c,vege(c));if(d.trim()===U)return allit(k.value,c+d.indexOf(U),c+d.indexOf(U)+1);emlek();const e=vege(k.selectionEnd),kv=e+1,s=k.value.slice(eleje(e),e);if(e<k.value.length&&k.value.slice(kv,vege(kv)).trim()===U){const i=k.value.indexOf(U,kv);return allit(k.value,i,i+1)}
        const h='\n'+' '.repeat(beh(s))+(/\{\s*$/.test(s)?'    ':'');allit(k.value.slice(0,e)+h+k.value.slice(e),e+h.length)},
      ki(){emlek();const l=sorok(),i=sorszam();let c=zaro(l,i);if(c<0){if(l[i].trim())T.sor();return}if(ures(l[i])){l.splice(i,1);c--}if(!(l[c+1]!==undefined&&!l[c+1].trim()))l.splice(c+1,0,'');l[c+1]=' '.repeat(beh(l[c]));allit(l.join('\n'),helye(l,c+1)+l[c+1].length)},
      torol(){emlek();let a=k.selectionStart,b=k.selectionEnd;const v=k.value;if(a===b){const el=v.slice(eleje(a),a);if(!el.trim())a=Math.max(0,eleje(a)-1);else a-=el.match(/([\wÀ-ž]+|"[^"]*"|'[^']*'|&&|\|\||[=!]==?|.) *$/)[0].length}allit(v.slice(0,a)+v.slice(b),a)},
      vissza(){const m=mult.pop();if(m)allit(...m)},
      bal(){const a=k.selectionStart;allit(k.value,Math.max(0,a===k.selectionEnd?a-1:a))},
      jobb(){const b=k.selectionEnd,v=k.value,i=v.slice(0,vege(b)).indexOf(U,b);if(i>=0)return allit(v,i,i+1);allit(v,Math.min(v.length,b+1))}};
    return{beszur,T}}
  return{darabok,koto,U,sablon,tanacs:()=>'',vezer:[['sor','Új sor'],['torol','Törlés'],['vissza','Vissza'],['bal','←'],['jobb','→'],['ki','Blokk után']]};
})();
