// Mini C#-értelmező: utasításonként fut, így a program hatása élőben követhető.
// const p = Cs.parse(forrás); const st = {}; const gen = Cs.run(p, gazdaFüggvények, kezdőVáltozók, st);
const Cs = (() => {
  const TYPES = new Set(['int', 'bool', 'string', 'double', 'var', 'void']);
  const fail = (m, line) => { const e = new Error(m); e.line = line; e.cs = true; throw e; };
  function lex(src) {
    const out = []; const re = /\s+|\/\/.*|(\d+\.\d+|\d+)|([A-Za-z_\u00C0-\u024F][\w\u00C0-\u024F]*)|("[^"\n]*")|(\+\+|--|\+=|-=|\*=|\/=|==|!=|<=|>=|&&|\|\||[-+*\/%<>=!(){}\[\];,.])/y;
    src.split('\n').forEach((s, n) => { let i = 0; while (i < s.length) { re.lastIndex = i; const m = re.exec(s); if (!m) fail(`Ezt a jelet nem értem: ${s[i]}`, n + 1); i = re.lastIndex; const line = n + 1; if (m[1]) out.push({ t: 'num', v: +m[1], line }); else if (m[2]) out.push({ t: 'id', v: m[2], line }); else if (m[3]) out.push({ t: 'str', v: m[3].slice(1, -1), line }); else if (m[4]) out.push({ t: 'op', v: m[4], line }); } });
    return out;
  }
  function parse(src) {
    const k = lex(src); let i = 0; const last = () => k[Math.min(i, k.length) - 1]?.line || 1, ln = () => k[i]?.line || last();
    const at = (v, o = 0) => k[i + o] && k[i + o].t !== 'str' && k[i + o].v === v, eat = v => at(v) && (i++, true);
    const need = (v, m) => { if (!eat(v)) fail(m || `Ide ez kellene: ${v}`, v === ';' || v === ')' ? last() : ln()); };
    const id = () => k[i] && k[i].t === 'id' ? k[i++].v : fail('Ide egy név kellene.', ln());
    const isType = (o = 0) => k[i + o] && TYPES.has(k[i + o].v) && k[i + o].t === 'id';
    const type = () => { const t = id(); if (at('[') && at(']', 1)) { i += 2; return t + '[]'; } return t; };
    const bin = (next, ops) => () => { let a = next(); while (k[i]?.t === 'op' && ops.includes(k[i].v)) { const line = k[i].line, o = k[i++].v; a = { e: 'bin', o, a, b: next(), line }; } return a; };
    function atom() {
      const t = k[i]; if (!t) fail('A program vége előtt hiányzik valami.', last());
      if (t.t === 'num' || t.t === 'str') { i++; return { e: 'val', v: t.v }; }
      if (eat('true')) return { e: 'val', v: true }; if (eat('false')) return { e: 'val', v: false };
      if (eat('(')) { const a = expr(); need(')', 'Hiányzik a záró zárójel: )'); return a; }
      if (eat('{')) { const a = []; while (!at('}')) { a.push(expr()); if (!eat(',')) break; } need('}'); return { e: 'arr', a }; }
      if (t.t === 'id') { i++; return { e: 'name', v: t.v, line: t.line }; }
      fail(`Itt nem erre számítottam: ${t.v}`, t.line);
    }
    function post() {
      let a = atom();
      for (;;) {
        const line = ln();
        if (eat('(')) { const r = []; while (!at(')')) { r.push(expr()); if (!eat(',')) break; } need(')', 'Hiányzik a záró zárójel: )'); a = { e: 'call', f: a, a: r, line }; }
        else if (eat('[')) { const b = expr(); need(']', 'Hiányzik a záró jel: ]'); a = { e: 'idx', a, b, line }; }
        else if (eat('.')) a = { e: 'mem', a, v: id(), line };
        else return a;
      }
    }
    const un = () => eat('-') ? { e: 'neg', a: un() } : eat('!') ? { e: 'not', a: un() } : post();
    const expr = bin(bin(bin(bin(bin(bin(un, ['*', '/', '%']), ['+', '-']), ['<', '>', '<=', '>=']), ['==', '!=']), ['&&']), ['||']);
    function simple() { // értékadás, léptetés, hívás vagy deklaráció, pontosvessző nélkül
      const line = ln();
      if (isType()) { const ty = type(), v = id(), b = eat('=') ? expr() : null; return { s: 'decl', ty, v, b, line }; }
      const a = expr();
      for (const o of ['++', '--']) if (eat(o)) return { s: 'set', a, o: o[0] + '=', b: { e: 'val', v: 1 }, line };
      for (const o of ['=', '+=', '-=', '*=', '/=']) if (eat(o)) return { s: 'set', a, o, b: expr(), line };
      if (a.e !== 'call') fail('Ez így még nem teljes utasítás.', line);
      return { s: 'expr', a, line };
    }
    const semi = () => need(';', 'A sor végéről hiányzik a pontosvessző ( ; ).');
    function block() { need('{', 'Ide egy nyitó kapcsos zárójel kell: {'); const open = last(), r = []; while (!at('}')) { if (i >= k.length) fail('Ennek a kapcsos zárójelnek nincs párja. Hiányzik egy }', open); r.push(stmt()); } i++; return r; }
    const body = () => at('{') ? block() : [stmt()];
    function stmt() {
      const line = ln();
      if (at('}')) fail('Ez a } itt nem zár le semmit.', line);
      if (at('else')) fail('Az else elé egy if ága kell.', line);
      if (eat('if')) { need('('); const c = expr(); need(')', 'A feltétel végéről hiányzik a )'); const a = body(); let b = null; if (eat('else')) b = at('if') ? [stmt()] : body(); return { s: 'if', c, a, b, line }; }
      if (eat('while')) { need('('); const c = expr(); need(')', 'A feltétel végéről hiányzik a )'); return { s: 'while', c, b: body(), line }; }
      if (eat('for')) { need('('); const a = at(';') ? null : simple(); semi(); const c = expr(); semi(); const n = at(')') ? null : simple(); need(')', 'A for fejlécének végéről hiányzik a )'); return { s: 'for', a, c, n, b: body(), line }; }
      if (eat('foreach')) { need('('); type(); const v = id(); need('in'); const a = expr(); need(')'); return { s: 'foreach', v, a, b: body(), line }; }
      if (eat('return')) { const a = at(';') ? null : expr(); semi(); return { s: 'return', a, line }; }
      if (eat('break')) { semi(); return { s: 'break', line }; }
      if (eat('static') || isType() && k[i + 1]?.t === 'id' && at('(', 2)) { type(); const v = id(), ps = []; need('('); while (!at(')')) { type(); ps.push(id()); if (!eat(',')) break; } need(')'); return { s: 'def', v, ps, b: block(), line }; }
      const r = simple(); semi(); return r;
    }
    const r = []; while (i < k.length) r.push(stmt()); return r;
  }
  const isInt = Number.isInteger, str = v => v === true ? 'True' : v === false ? 'False' : Array.isArray(v) ? '{ ' + v.join(', ') + ' }' : String(v);
  function* run(ast, host, init, st) {
    const G = new Map(Object.entries(init || {})), fns = {}; let line = 1, depth = 0; st.scopes = [G];
    const find = (v, l) => { for (let i = st.scopes.length; i--;) { if (st.scopes[i].has(v)) return st.scopes[i]; if (st.scopes[i].fn) { return G.has(v) ? G : null; } } return null; };
    const isHost = v => Object.keys(host).some(h => h.startsWith(v + '.'));
    function op(o, a, b, l) {
      if (o === '==') return a === b; if (o === '!=') return a !== b;
      if (o === '+' && (typeof a === 'string' || typeof b === 'string')) return str(a) + str(b);
      if (typeof a !== 'number' || typeof b !== 'number') fail('Ezt a műveletet csak számokkal lehet elvégezni.', l);
      switch (o) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': if (!b) fail('Nullával nem lehet osztani.', l); return isInt(a) && isInt(b) ? Math.trunc(a / b) : a / b; case '%': if (!b) fail('Nullával nem lehet osztani.', l); return a % b; case '<': return a < b; case '>': return a > b; case '<=': return a <= b; case '>=': return a >= b; }
    }
    const bool = (v, l) => typeof v === 'boolean' ? v : fail('Ide egy feltétel kell, ami igaz vagy hamis.', l);
    function* idx(n) { const a = yield* ev(n.a), b = yield* ev(n.b); if (!Array.isArray(a)) fail('Csak tömböt lehet így indexelni.', n.line); if (!isInt(b) || b < 0 || b >= a.length) fail(`A tömb indexe kilóg: ${str(b)}. Az utolsó index ${a.length - 1}.`, n.line); if (n.a.v && a === init?.[n.a.v]) yield { act: '#idx', args: [b], line: n.line }; return [a, b]; }
    function* ev(n) {
      switch (n.e) {
        case 'val': return n.v;
        case 'arr': { const r = []; for (const x of n.a) r.push(yield* ev(x)); return r; }
        case 'name': { const s = find(n.v); if (!s) fail(fns[n.v] || host[n.v] !== undefined ? `Hiányzik a zárójel: ${n.v}()` : `Itt még nem létezik ez a változó: ${n.v}. Előbb létre kell hozni.`, n.line); return s.get(n.v); }
        case 'neg': return -(yield* ev(n.a));
        case 'not': return !bool(yield* ev(n.a), n.a.line);
        case 'bin': { const a = yield* ev(n.a); if (n.o === '&&') return bool(a, n.line) && bool(yield* ev(n.b), n.line); if (n.o === '||') return bool(a, n.line) || bool(yield* ev(n.b), n.line); return op(n.o, a, yield* ev(n.b), n.line); }
        case 'idx': { const [a, b] = yield* idx(n); return a[b]; }
        case 'mem': { if (n.a.e === 'name' && isHost(n.a.v)) fail(`Hiányzik a zárójel: ${n.a.v}.${n.v}()`, n.line); const a = yield* ev(n.a); if (n.v === 'Length' && a.length !== undefined) return a.length; fail(`Ezt nem ismerem: .${n.v}`, n.line); }
        case 'call': {
          const nm = n.f.e === 'name' ? n.f.v : n.f.e === 'mem' && n.f.a.e === 'name' ? n.f.a.v + '.' + n.f.v : '?', a = []; for (const x of n.a) a.push(yield* ev(x)); line = n.line;
          if (host[nm] !== undefined) { if (a.length !== host[nm]) fail(`A ${nm}() zárójelébe ${host[nm] || 'nem kell'} érték${host[nm] ? ' kell' : ''}.`, n.line); return yield { act: nm, args: a, line }; }
          const f = fns[nm]; if (!f) fail(`Nincs ilyen metódus: ${nm}()`, n.line);
          if (a.length !== f.ps.length) fail(`A ${nm}() metódus ${f.ps.length} értéket vár.`, n.line);
          if (++depth > 50) fail('A metódus vég nélkül hívja önmagát.', n.line);
          const s = new Map(f.ps.map((p, i) => [p, a[i]])); s.fn = true; st.scopes.push(s); const at = st.scopes.length; const r = yield* ex(f.b, true); st.scopes.length = at - 1; depth--; return r?.ret;
        }
      }
    }
    function* one(s) {
      switch (s.s) {
        case 'expr': yield* ev(s.a); return;
        case 'decl': { const v = s.b ? yield* ev(s.b) : s.ty === 'int' ? 0 : null; if (s.ty === 'int' && (typeof v !== 'number' || !isInt(v))) fail('Az int típusú változóba egész szám kell.', s.line); if (s.ty === 'bool') bool(v, s.line); st.scopes[st.scopes.length - 1].set(s.v, v); return; }
        case 'set': {
          if (s.a.e === 'idx') { const [a, b] = yield* idx(s.a), v = yield* ev(s.b); a[b] = s.o === '=' ? v : op(s.o[0], a[b], v, s.line); return; }
          if (s.a.e !== 'name') fail('Az egyenlőségjel bal oldalára egy változó kerül.', s.line);
          const m = find(s.a.v); if (!m) fail(`Itt még nem létezik ez a változó: ${s.a.v}. Előbb létre kell hozni.`, s.line);
          const v = yield* ev(s.b); m.set(s.a.v, s.o === '=' ? v : op(s.o[0], m.get(s.a.v), v, s.line));
        }
      }
    }
    function* ex(b, own) {
      for (const s of b) if (s.s === 'def') fns[s.v] = s;
      const n = st.scopes.length; if (!own) st.scopes.push(new Map());
      const out = r => { st.scopes.length = n; return r; };
      for (const s of b) {
        line = s.line; if (s.s === 'def') continue; yield { line };
        if (s.s === 'if') { const r = bool(yield* ev(s.c), s.line) ? yield* ex(s.a) : s.b ? yield* ex(s.b) : null; if (r) return out(r); }
        else if (s.s === 'while') { while (bool(yield* ev(s.c), s.line)) { const r = yield* ex(s.b); if (r) { if (r.brk) break; return out(r); } yield { line: s.line }; } }
        else if (s.s === 'for') { st.scopes.push(new Map()); if (s.a) yield* one(s.a); while (bool(yield* ev(s.c), s.line)) { const r = yield* ex(s.b); if (r) { if (r.brk) break; return out(r); } yield { line: s.line }; if (s.n) yield* one(s.n); } st.scopes.pop(); }
        else if (s.s === 'foreach') { const a = yield* ev(s.a); if (!Array.isArray(a)) fail('A foreach egy tömb elemein megy végig.', s.line); st.scopes.push(new Map()); for (let i = 0; i < a.length; i++) { if (a === init?.[s.a.v]) yield { act: '#idx', args: [i], line: s.line }; st.scopes[st.scopes.length - 1].set(s.v, a[i]); const r = yield* ex(s.b); if (r) { if (r.brk) break; return out(r); } yield { line: s.line }; } st.scopes.pop(); }
        else if (s.s === 'return') return out({ ret: s.a ? yield* ev(s.a) : undefined });
        else if (s.s === 'break') return out({ brk: 1 });
        else yield* one(s);
      }
      out();
    }
    yield* ex(ast, true);
  }
  return { parse, run, str };
})();
if (typeof module !== 'undefined') module.exports = Cs;
