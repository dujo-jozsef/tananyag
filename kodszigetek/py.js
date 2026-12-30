// Mini Python-értelmező: a program soronként fut, így a robot élőben követhető.
// Használat: const gen = Py.run(Py.parse(forrás), beépítettek); gen.next(visszatérésiÉrték)
const Py = (() => {
  const KW = new Set('if elif else while for in def return break continue pass and or not True False None global'.split(' '));
  const fail = (msg, line) => { const e = new Error(msg); e.line = line; e.py = true; throw e; };

  function lex(text, line) {
    const out = []; let i = 0;
    const re = /\s+|(\d+\.\d+|\d+)|([A-Za-z_\u00C0-\u024F][\w\u00C0-\u024F]*)|("[^"]*"|'[^']*')|(\*\*|\/\/|==|!=|<=|>=|\+=|-=|\*=|[-+*\/%<>=()\[\],:.])/y;
    while (i < text.length) {
      re.lastIndex = i; const m = re.exec(text);
      if (!m) fail(/["']/.test(text[i]) ? 'Nincs lezárva az idézőjel.' : `Ezt a jelet nem értem: ${text[i]}`, line);
      i = re.lastIndex;
      if (m[1]) out.push({ t: 'num', v: +m[1] });
      else if (m[2]) out.push({ t: KW.has(m[2]) ? 'kw' : 'id', v: m[2] });
      else if (m[3]) out.push({ t: 'str', v: m[3].slice(1, -1) });
      else if (m[4]) out.push({ t: 'op', v: m[4] });
    }
    return out;
  }
  function strip(s) {
    let q = null;
    for (let i = 0; i < s.length; i++) {
      if (q) { if (s[i] === q) q = null; }
      else if (s[i] === '"' || s[i] === "'") q = s[i];
      else if (s[i] === '#') return s.slice(0, i);
    }
    return s;
  }
  function lines(src) {
    return src.replace(/\t/g, '    ').split('\n').map((raw, n) => ({ raw: strip(raw), n: n + 1 }))
      .filter(l => l.raw.trim()).map(l => ({ n: l.n, ind: l.raw.match(/^ */)[0].length, k: lex(l.raw.trim(), l.n) }));
  }

  function parse(src) {
    const L = lines(src); let p = 0, k, i, ln;
    const use = l => { k = l.k; i = 0; ln = l.n; };
    const at = v => k[i] && k[i].t !== 'str' && k[i].v === v;
    const eat = v => at(v) ? (i++, true) : false;
    const need = (v, msg) => { if (!eat(v)) fail(msg || `Ide ez kellene: ${v}`, ln); };
    const name = () => k[i] && k[i].t === 'id' ? k[i++].v : fail('Ide egy név kellene.', ln);

    const bin = (next, ops) => () => { let a = next(); while (k[i] && k[i].t === 'op' && ops.includes(k[i].v)) { const o = k[i++].v; a = { e: 'bin', o, a, b: next(), ln }; } return a; };
    function list(end) { const r = []; while (!at(end)) { r.push(expr()); if (!eat(',')) break; } need(end, `Hiányzik a záró jel: ${end}`); return r; }
    function atom() {
      const t = k[i];
      if (!t) fail('A sor vége előtt hiányzik valami.', ln);
      if (t.t === 'num' || t.t === 'str') { i++; return { e: 'val', v: t.v }; }
      if (eat('True')) return { e: 'val', v: true };
      if (eat('False')) return { e: 'val', v: false };
      if (eat('None')) return { e: 'val', v: null };
      if (eat('(')) { const a = expr(); need(')', 'Hiányzik a záró zárójel: )'); return a; }
      if (eat('[')) return { e: 'list', a: list(']') };
      if (t.t === 'id') { i++; return { e: 'name', v: t.v, ln }; }
      fail(`Itt nem erre számítottam: ${t.v}`, ln);
    }
    function post() {
      let a = atom();
      for (;;) {
        if (eat('(')) a = { e: 'call', f: a, a: list(')'), ln };
        else if (eat('[')) { const b = expr(); need(']', 'Hiányzik a záró jel: ]'); a = { e: 'idx', a, b, ln }; }
        else if (eat('.')) a = { e: 'attr', a, v: name(), ln };
        else return a;
      }
    }
    function pow() { const a = post(); return eat('**') ? { e: 'bin', o: '**', a, b: un(), ln } : a; }
    function un() { return eat('-') ? { e: 'neg', a: un() } : eat('+') ? un() : pow(); }
    const mul = bin(un, ['*', '/', '//', '%']), add = bin(mul, ['+', '-']);
    function cmp() {
      const a = add(), r = [];
      for (;;) {
        let o = null;
        if (k[i] && k[i].t === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(k[i].v)) o = k[i++].v;
        else if (eat('in')) o = 'in';
        else if (at('not') && k[i + 1] && k[i + 1].v === 'in') { i += 2; o = 'not in'; }
        if (!o) break; r.push([o, add()]);
      }
      return r.length ? { e: 'cmp', a, r, ln } : a;
    }
    function not() { return eat('not') ? { e: 'not', a: not() } : cmp(); }
    function and() { let a = not(); while (eat('and')) a = { e: 'and', a, b: not() }; return a; }
    function expr() { let a = and(); while (eat('or')) a = { e: 'or', a, b: and() }; return a; }
    const cond = () => { const c = expr(); if (at('=')) fail('Összehasonlításhoz két egyenlőségjel kell: ==', ln); return c; };
    const done = () => { if (i < k.length) fail(`Ez itt felesleges vagy rossz helyen van: ${k[i].v}`, ln); };

    function simple() {
      const l = ln;
      if (eat('pass')) { done(); return { s: 'pass', l }; }
      if (eat('break')) { done(); return { s: 'break', l }; }
      if (eat('continue')) { done(); return { s: 'continue', l }; }
      if (eat('return')) { const a = i < k.length ? expr() : null; done(); return { s: 'return', a, l }; }
      if (eat('global')) { const v = [name()]; while (eat(',')) v.push(name()); done(); return { s: 'global', v, l }; }
      const a = expr();
      for (const o of ['=', '+=', '-=', '*=']) if (eat(o)) {
        if (a.e !== 'name' && a.e !== 'idx') fail('Az egyenlőségjel bal oldalára egy változó neve kerül.', l);
        const b = expr(); done(); return { s: 'set', a, o, b, l };
      }
      done(); return { s: 'expr', a, l };
    }
    function body(ind) {
      need(':', 'A sor végéről hiányzik a kettőspont ( : ).');
      if (i < k.length) { const r = [simple()]; p++; return r; }
      p++;
      if (!L[p] || L[p].ind <= ind) fail('A kettőspontos sor alá egy beljebb kezdődő blokk kell.', L[p] ? L[p].n : ln);
      return block(L[p].ind);
    }
    function block(ind) {
      const r = [];
      while (p < L.length && L[p].ind >= ind) {
        if (L[p].ind > ind) fail('Ez a blokk beljebb kezdődik, de nincs fölötte kettőspontos sor, amihez tartozna.', L[p].n);
        use(L[p]); const l = ln;
        if (eat('if')) {
          const c = [[cond(), body(ind)]]; let el = null;
          while (p < L.length && L[p].ind === ind) {
            use(L[p]);
            if (eat('elif')) c.push([cond(), body(ind)]);
            else if (eat('else')) { el = body(ind); break; }
            else break;
          }
          r.push({ s: 'if', c, el, l });
        } else if (eat('while')) { const c = cond(); r.push({ s: 'while', c, b: body(ind), l }); }
        else if (eat('for')) { const v = name(); need('in', 'A for után így folytasd: for i in range(…):'); const a = expr(); r.push({ s: 'for', v, a, b: body(ind), l }); }
        else if (eat('def')) {
          const v = name(), ps = []; need('(', 'A függvény neve után zárójel kell: ()');
          while (!at(')')) { ps.push(name()); if (!eat(',')) break; } need(')', 'Hiányzik a záró zárójel: )');
          r.push({ s: 'def', v, ps, b: body(ind), l });
        } else if (at('else') || at('elif')) fail('Az else fölé egy vele egy vonalban kezdődő if kell.', l);
        else { r.push(simple()); p++; }
      }
      if (p < L.length && ind > 0 && L[p].ind < ind && !L.some((x, q) => q < p && x.ind === L[p].ind)) fail('Ez a blokk nem illik a fölötte lévőkhöz. Nézd meg, melyikhez tartozik!', L[p].n);
      return r;
    }
    if (L[0] && L[0].ind) fail('Beljebb kezdődő blokkal nem indulhat a program.', L[0].n);
    return block(0);
  }

  const str = v => v === true ? 'True' : v === false ? 'False' : v === null || v === undefined ? 'None' : Array.isArray(v) ? '[' + v.map(x => typeof x === 'string' ? `'${x}'` : str(x)).join(', ') + ']' : typeof v === 'function' || v.def ? '<függvény>' : String(v);
  const truth = v => Array.isArray(v) ? v.length > 0 : !!v;
  const eq = (a, b) => Array.isArray(a) && Array.isArray(b) ? a.length === b.length && a.every((x, i) => eq(x, b[i])) : typeof a === 'string' || typeof b === 'string' ? a === b : a == null || b == null ? a == b : +a === +b;
  function near(w, all) {
    const d = (a, b) => { const m = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let q = m[0]; m[0] = i; for (let j = 1; j <= b.length; j++) { const t = m[j]; m[j] = Math.min(m[j] + 1, m[j - 1] + 1, q + (a[i - 1] === b[j - 1] ? 0 : 1)); q = t; } } return m[b.length]; };
    return all.map(x => [d(w.toLowerCase(), x), x]).sort((a, b) => a[0] - b[0]).filter(x => x[0] <= 2)[0]?.[1];
  }

  // robot: { név: argumentumszám } – ezek a hívások kiadott lépésként jelennek meg
  function* run(ast, robot) {
    const G = new Map(); let depth = 0, line = 1;
    const core = {
      range: (...a) => { if (!a.length || a.some(x => !Number.isInteger(x))) fail('A range() egész számot vár, például range(5).', line); let [s, e, st] = a.length > 1 ? a : [0, a[0]]; st = st || 1; const r = []; for (let x = s; st > 0 ? x < e : x > e; x += st) { r.push(x); if (r.length > 5000) fail('Túl nagy a range().', line); } return r; },
      len: a => a.length ?? fail('Ennek nincs hossza.', line), abs: Math.abs, str, int: a => { const n = Math.trunc(+a); return isNaN(n) ? fail('Ebből nem lehet egész számot csinálni.', line) : n; },
      min: (...a) => Math.min(...(Array.isArray(a[0]) ? a[0] : a)), max: (...a) => Math.max(...(Array.isArray(a[0]) ? a[0] : a)), sum: a => a.reduce((x, y) => x + y, 0)
    };
    function look(v, env, l) {
      if (env && env.has(v)) return env.get(v);
      if (G.has(v)) return G.get(v);
      if (v in robot) return { robot: v };
      if (v === 'print') return { robot: 'print' };
      if (Object.hasOwn(core, v)) return core[v];
      const s = near(v, [...Object.keys(robot), ...Object.keys(core), ...G.keys(), 'print']);
      fail(`Nem ismerem ezt a nevet: ${v}.` + (s ? ` Erre gondoltál: ${s}?` : ''), l);
    }
    const num = (a, b, l) => { if (typeof a === 'string' || typeof b === 'string' || a == null || b == null || Array.isArray(a) || Array.isArray(b) || typeof a === 'object' || typeof b === 'object') fail('Ezzel a két értékkel nem lehet számolni.', l); };
    function op(o, a, b, l) {
      if (o === '+' && (typeof a === 'string' && typeof b === 'string')) return a + b;
      if (o === '+' && Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
      num(a, b, l); a = +a; b = +b;
      if ('/ // %'.split(' ').includes(o) && b === 0) fail('Nullával nem lehet osztani.', l);
      return o === '+' ? a + b : o === '-' ? a - b : o === '*' ? a * b : o === '/' ? a / b : o === '//' ? Math.floor(a / b) : o === '%' ? ((a % b) + b) % b : a ** b;
    }
    function* ev(n, env) {
      switch (n.e) {
        case 'val': return n.v;
        case 'name': return look(n.v, env, n.ln);
        case 'neg': return -(yield* ev(n.a, env));
        case 'not': return !truth(yield* ev(n.a, env));
        case 'and': { const a = yield* ev(n.a, env); return truth(a) ? yield* ev(n.b, env) : a; }
        case 'or': { const a = yield* ev(n.a, env); return truth(a) ? a : yield* ev(n.b, env); }
        case 'list': { const r = []; for (const x of n.a) r.push(yield* ev(x, env)); return r; }
        case 'bin': { const a = yield* ev(n.a, env), b = yield* ev(n.b, env); return op(n.o, a, b, n.ln); }
        case 'cmp': {
          let a = yield* ev(n.a, env);
          for (const [o, e] of n.r) {
            const b = yield* ev(e, env); let r;
            if (a && a.robot || b && b.robot) fail(`A hívás végéről hiányzik a zárójel: ${(a.robot || b.robot)}()`, n.ln);
            if (o === '==') r = eq(a, b); else if (o === '!=') r = !eq(a, b);
            else if (o === 'in' || o === 'not in') { r = Array.isArray(b) ? b.some(x => eq(x, a)) : String(b).includes(a); if (o === 'not in') r = !r; }
            else { if (typeof a !== typeof b && (typeof a === 'string' || typeof b === 'string')) fail('Szöveget és számot nem lehet nagyság szerint összehasonlítani.', n.ln); r = o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : a >= b; }
            if (!r) return false; a = b;
          }
          return true;
        }
        case 'idx': { const a = yield* ev(n.a, env); let b = yield* ev(n.b, env); if (b < 0) b += a.length; const v = a[b]; if (v === undefined) fail('Nincs ilyen sorszámú elem.', n.ln); return v; }
        case 'attr': {
          const a = yield* ev(n.a, env);
          if (Array.isArray(a) && n.v === 'append') return x => { a.push(x); return null; };
          fail(`Ezt itt nem ismerem: .${n.v}`, n.ln);
        }
        case 'call': {
          const f = yield* ev(n.f, env), a = [];
          for (const x of n.a) a.push(yield* ev(x, env));
          line = n.ln;
          if (f && f.robot) {
            if (f.robot === 'print') return yield { act: 'print', args: [a.map(str).join(' ')], line };
            if (a.length !== robot[f.robot]) fail(robot[f.robot] ? `A ${f.robot}() zárójelébe egy szám kell.` : `A ${f.robot}() zárójele üres marad.`, n.ln);
            return yield { act: f.robot, args: a, line };
          }
          if (typeof f === 'function') return f(...a);
          if (f && f.def) {
            if (a.length !== f.ps.length) fail(`A ${f.def}() függvény ${f.ps.length} értéket vár, de ${a.length} jött.`, n.ln);
            if (++depth > 60) fail('A függvény vég nélkül hívja önmagát.', n.ln);
            const e = new Map(f.ps.map((p, i) => [p, a[i]])); const r = yield* ex(f.b, e); depth--;
            return r && r.ret !== undefined ? r.ret : null;
          }
          fail('Ez nem függvény, nem lehet meghívni.', n.ln);
        }
      }
    }
    function* ex(b, env) {
      for (const s of b) {
        line = s.l; if (s.s !== 'def' && s.s !== 'global') yield { line: s.l };
        switch (s.s) {
          case 'expr': { const v = yield* ev(s.a, env); if (s.a.e === 'name' && v && (v.robot || v.def || typeof v === 'function')) fail(`Hiányzik a zárójel: ${s.a.v}()`, s.l); break; }
          case 'set': {
            let v = yield* ev(s.b, env);
            if (s.o !== '=') v = op(s.o[0], yield* ev(s.a, env), v, s.l);
            if (s.a.e === 'name') (env && !(env.glob && env.glob.has(s.a.v)) ? env : G).set(s.a.v, v);
            else { const a = yield* ev(s.a.a, env), i = yield* ev(s.a.b, env); a[i < 0 ? i + a.length : i] = v; }
            break;
          }
          case 'global': if (env) env.glob = new Set([...(env.glob || []), ...s.v]); break;
          case 'if': { let hit = s.el; for (const [c, bb] of s.c) if (truth(call(yield* ev(c, env), s.l))) { hit = bb; break; } if (hit) { const r = yield* ex(hit, env); if (r) return r; } break; }
          case 'while': while (truth(call(yield* ev(s.c, env), s.l))) { const r = yield* ex(s.b, env); if (r) { if (r.brk) break; if (!r.cont) return r; } yield { line: s.l }; } break;
          case 'for': {
            const it = yield* ev(s.a, env); if (!Array.isArray(it) && typeof it !== 'string') fail('Ezen nem lehet végigmenni. Próbáld így: range(5)', s.l);
            let first = true;
            for (const x of it) { if (!first) yield { line: s.l }; first = false; (env || G).set(s.v, x); const r = yield* ex(s.b, env); if (r) { if (r.brk) break; if (!r.cont) return r; } } break;
          }
          case 'def': (env || G).set(s.v, { def: s.v, ps: s.ps, b: s.b }); break;
          case 'return': return { ret: s.a ? yield* ev(s.a, env) : null };
          case 'break': return { brk: 1 };
          case 'continue': return { cont: 1 };
        }
      }
    }
    const call = (v, l) => v && v.robot ? fail(`Hiányzik a zárójel: ${v.robot}()`, l) : v;
    yield* ex(ast, null);
  }
  const count = src => src.split('\n').filter(l => strip(l).trim()).length;
  return { parse, run, count, str };
})();
if (typeof module !== 'undefined') module.exports = Py;
