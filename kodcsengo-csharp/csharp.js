/* Mini C# -> JavaScript fordító és futtató környezet oktatási célra.
   Az érettségin használt C# részhalmazt támogatja. */
var CSharp = (function () {
  'use strict';

  // ---------------- Hibák ----------------
  class CompileError extends Error {
    constructor(msg, line) { super(msg); this.line = line; this.kind = 'compile'; }
  }

  // ---------------- Lexer ----------------
  const KW = new Set(('using namespace class struct static public private protected internal void return if else while do for foreach in ' +
    'switch case default break continue new true false null var const readonly try catch finally throw out ref this params override ' +
    'virtual abstract sealed is as typeof enum interface base goto partial').split(' '));
  const PRIM = new Set(['int', 'double', 'string', 'bool', 'char', 'long', 'float', 'decimal', 'object', 'byte', 'short', 'uint', 'ulong', 'sbyte', 'ushort', 'String', 'Int32', 'Int64', 'Double', 'Boolean', 'Char', 'Object']);
  const OPS = ['<<=', '??=', '=>', '==', '!=', '<=', '>=', '&&', '||', '++', '--', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '??', '?.', '<<',
    '+', '-', '*', '/', '%', '=', '<', '>', '!', '~', '&', '|', '^', '?', ':', ';', ',', '.', '(', ')', '[', ']', '{', '}'];
  const isIdStart = c => /[\p{L}_]/u.test(c);
  const isIdChar = c => /[\p{L}\p{N}_]/u.test(c);

  function lex(src) {
    const toks = [];
    let i = 0, line = 1;
    const n = src.length;
    function err(m) { throw new CompileError(m, line); }
    function readEscape() {
      const c = src[i++];
      switch (c) {
        case 'n': return '\n'; case 't': return '\t'; case 'r': return '\r'; case '0': return '\0';
        case '\\': return '\\'; case '"': return '"'; case '\'': return '\''; case 'a': return '\x07'; case 'b': return '\b';
        case 'u': { const h = src.substr(i, 4); i += 4; return String.fromCharCode(parseInt(h, 16)); }
        default: err('Ismeretlen escape-szekvencia: \\' + c);
      }
    }
    while (i < n) {
      const c = src[i];
      if (c === '\n') { line++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '/' && src[i + 1] === '*') {
        i += 2; while (i < n && !(src[i] === '*' && src[i + 1] === '/')) { if (src[i] === '\n') line++; i++; }
        i += 2; continue;
      }
      if (c === '#') { while (i < n && src[i] !== '\n') i++; continue; } // #region stb.
      const startLine = line;
      // interpolált / verbatim string
      if ((c === '$' || c === '@') && (src[i + 1] === '"' || ((src[i + 1] === '$' || src[i + 1] === '@') && src[i + 2] === '"'))) {
        let interp = false, verb = false;
        while (src[i] === '$' || src[i] === '@') { if (src[i] === '$') interp = true; else verb = true; i++; }
        i++; // "
        if (!interp) {
          let s = '';
          while (true) {
            if (i >= n) err('Lezáratlan szöveg (string).');
            if (src[i] === '"') { if (src[i + 1] === '"') { s += '"'; i += 2; continue; } i++; break; }
            if (src[i] === '\n') line++;
            s += src[i++];
          }
          toks.push({ t: 'str', v: s, line: startLine }); continue;
        }
        // interpolált
        const parts = []; let lit = '';
        while (true) {
          if (i >= n) err('Lezáratlan interpolált szöveg ($"...").');
          const ch = src[i];
          if (ch === '"') { if (verb && src[i + 1] === '"') { lit += '"'; i += 2; continue; } i++; break; }
          if (ch === '\n') { if (!verb) err('A szöveg nem törhet új sorba.'); line++; }
          if (ch === '{') {
            if (src[i + 1] === '{') { lit += '{'; i += 2; continue; }
            if (lit) { parts.push({ lit }); lit = ''; }
            i++;
            let depth = 0, expr = '', fmt = null, align = null, inStr = null;
            while (true) {
              if (i >= n) err('Lezáratlan { a $"..." szövegben.');
              const d = src[i];
              if (inStr) { expr += d; if (d === '\\') { expr += src[i + 1]; i += 2; continue; } if (d === inStr) inStr = null; i++; continue; }
              if (d === '"' || d === '\'') { inStr = d; expr += d; i++; continue; }
              if (d === '(' || d === '[' || d === '{') depth++;
              if (d === ')' || d === ']') depth--;
              if (d === '}') { if (depth === 0) { i++; break; } depth--; }
              if (depth === 0 && d === ':' ) { // formátum
                let f = ''; i++;
                while (i < n && src[i] !== '}') f += src[i++];
                i++; fmt = f; break;
              }
              if (depth === 0 && d === ',') {
                let a = ''; i++;
                while (i < n && src[i] !== '}' && src[i] !== ':') a += src[i++];
                align = parseInt(a.trim(), 10);
                if (src[i] === ':') { let f = ''; i++; while (i < n && src[i] !== '}') f += src[i++]; fmt = f; }
                i++; break;
              }
              expr += d; i++;
            }
            parts.push({ expr, fmt, align, line });
            continue;
          }
          if (ch === '}') { if (src[i + 1] === '}') { lit += '}'; i += 2; continue; } err('Egyedülálló } a $"..." szövegben (írd így: }}).'); }
          if (ch === '\\' && !verb) { i++; lit += readEscape(); continue; }
          lit += ch; i++;
        }
        if (lit) parts.push({ lit });
        toks.push({ t: 'istr', v: parts, line: startLine }); continue;
      }
      if (c === '"') {
        i++; let s = '';
        while (true) {
          if (i >= n || src[i] === '\n') err('Lezáratlan szöveg: hiányzik a záró idézőjel (").');
          const ch = src[i];
          if (ch === '"') { i++; break; }
          if (ch === '\\') { i++; s += readEscape(); continue; }
          s += ch; i++;
        }
        toks.push({ t: 'str', v: s, line: startLine }); continue;
      }
      if (c === '\'') {
        i++; let s;
        if (src[i] === '\\') { i++; s = readEscape(); } else s = src[i++];
        if (src[i] !== '\'') err('Hibás karakter-literál. Egy karaktert írj aposztrófok közé (pl. \'a\'), szöveghez idézőjel kell ("...").');
        i++;
        toks.push({ t: 'chr', v: s, line: startLine }); continue;
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1]))) {
        let s = '', isD = false, isL = false;
        if (c === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) {
          i += 2; while (/[0-9a-fA-F_]/.test(src[i])) s += src[i++];
          toks.push({ t: 'num', v: parseInt(s.replace(/_/g, ''), 16), d: false, line }); continue;
        }
        while (/[0-9_]/.test(src[i])) s += src[i++];
        if (src[i] === '.' && /[0-9]/.test(src[i + 1])) { isD = true; s += src[i++]; while (/[0-9_]/.test(src[i])) s += src[i++]; }
        if (src[i] === 'e' || src[i] === 'E') { isD = true; s += src[i++]; if (src[i] === '+' || src[i] === '-') s += src[i++]; while (/[0-9]/.test(src[i])) s += src[i++]; }
        const suf = src[i];
        if (suf && /[dDfFmM]/.test(suf)) { isD = true; i++; }
        else if (suf && /[lL]/.test(suf)) { isL = true; i++; if (/[uU]/.test(src[i])) i++; }
        else if (suf && /[uU]/.test(suf)) { i++; if (/[lL]/.test(src[i])) { i++; isL = true; } }
        toks.push({ t: 'num', v: parseFloat(s.replace(/_/g, '')), d: isD, l: isL, line }); continue;
      }
      if (isIdStart(c) || (c === '@' && isIdStart(src[i + 1] || ''))) {
        let s = ''; if (c === '@') i++;
        while (i < n && isIdChar(src[i])) s += src[i++];
        toks.push({ t: KW.has(s) ? 'kw' : 'id', v: s, line }); continue;
      }
      let op = null;
      for (const o of OPS) if (src.startsWith(o, i)) { op = o; break; }
      if (!op) err('Váratlan karakter: ' + c);
      i += op.length;
      toks.push({ t: 'op', v: op, line });
    }
    toks.push({ t: 'eof', v: '<fájl vége>', line });
    return toks;
  }

  // ---------------- Parser ----------------
  function parse(src) {
    const toks = lex(src);
    let p = 0;
    const peek = (k = 0) => toks[Math.min(p + k, toks.length - 1)];
    const next = () => toks[p++];
    const is = (v, k = 0) => { const t = peek(k); return (t.t === 'op' || t.t === 'kw') && t.v === v; };
    const isId = (k = 0) => peek(k).t === 'id';
    function err(m, tok) { throw new CompileError(m, (tok || peek()).line); }
    function desc(t) { return t.t === 'eof' ? 'a fájl vége' : '„' + (t.t === 'str' ? '"' + t.v + '"' : t.t === 'istr' ? '$"..."' : t.v) + '”'; }
    function expect(v) {
      if (is(v)) return next();
      const t = peek();
      if (v === ';') { const prev = toks[p - 1] || t; throw new CompileError('Hiányzó pontosvessző (;) – a ' + prev.line + '. sor végéről hiányzik, vagy a sor nem teljes utasítás. (Ehelyett ezt találtam: ' + desc(t) + ')', prev.line); }
      if (v === ')' ) err('Hiányzó záró zárójel „)”. Ehelyett ezt találtam: ' + desc(t));
      if (v === '}') err('Hiányzó záró kapcsos zárójel „}”. Ehelyett ezt találtam: ' + desc(t));
      err('Itt „' + v + '” kellene, de ezt találtam: ' + desc(t));
    }
    function ident() {
      const t = peek();
      if (t.t === 'id') { p++; return t.v; }
      if (t.t === 'kw') err('A(z) „' + t.v + '” foglalt kulcsszó, nem lehet változó- vagy metódusnév.');
      err('Itt egy névnek (azonosítónak) kellene állnia, de ezt találtam: ' + desc(t));
    }
    const MODS = new Set(['public', 'private', 'protected', 'internal', 'static', 'readonly', 'const', 'override', 'virtual', 'abstract', 'sealed', 'partial']);

    // típus: {name, args:[], rank:[...]} ; rank = tömbdimenziók listája (1 = [], 2 = [,])
    function tryType() {
      const save = p;
      const t = peek();
      if (!(t.t === 'id' || (t.t === 'kw' && (t.v === 'var' || t.v === 'void')))) return null;
      p++;
      let name = t.v;
      while (is('.') && isId(1)) { p++; name += '.' + next().v; }
      let args = [];
      if (is('<')) {
        const s2 = p; p++;
        const a = [];
        let ok = true;
        while (true) {
          const ty = tryType();
          if (!ty) { ok = false; break; }
          a.push(ty);
          if (is(',')) { p++; continue; }
          if (is('>')) { p++; break; }
          ok = false; break;
        }
        if (!ok) { p = s2; p = save; return null; }
        args = a;
      }
      if (is('?') && !(peek(1).t === 'id' && (peek(2).v === '=' || peek(2).v === ';' ))) { /* nullable? */ }
      if (is('?') && (peek(1).t === 'id' || is('[', 1) || is('>', 1) || is(',', 1))) {
        // int? x  -> nullable, figyelmen kívül
        if (peek(1).t === 'id' && (is('=', 2) || is(';', 2) || is(',', 2) || is(')', 2))) p++;
      }
      const rank = [];
      while (is('[') && (is(']', 1) || is(',', 1))) {
        p++; let r = 1; while (is(',')) { p++; r++; }
        if (!is(']')) { p = save; return null; }
        p++; rank.push(r);
      }
      return { name, args, rank };
    }
    function parseType() {
      const t = tryType();
      if (!t) err('Itt egy típusnak kellene állnia (pl. int, string, List<int>), de ezt találtam: ' + desc(peek()));
      return t;
    }

    function parseProgram() {
      const items = [];
      while (peek().t !== 'eof') items.push(...parseTopItem());
      return { k: 'Program', items };
    }
    function skipAttributes() { while (is('[') ) { let d = 0; do { if (is('[')) d++; if (is(']')) d--; p++; } while (d > 0 && peek().t !== 'eof'); } }
    function parseTopItem() {
      skipAttributes();
      if (is('using') && !is('(', 1) && !(is('var', 1))) {
        // using direktíva (vagy using var deklaráció)
        const save = p; p++;
        if (is('static')) p++;
        const t = tryType();
        if (t && is(';')) { p++; return []; }
        if (t && is('=')) { while (!is(';')) p++; p++; return []; }
        p = save;
      }
      if (is('namespace')) {
        p++; ident(); while (is('.')) { p++; ident(); }
        if (is(';')) { p++; return []; }
        expect('{');
        const items = [];
        while (!is('}')) { if (peek().t === 'eof') err('Hiányzó } a namespace végén.'); items.push(...parseTopItem()); }
        p++;
        return items;
      }
      // osztály?
      let k = 0; while (peek(k).t === 'kw' && MODS.has(peek(k).v)) k++;
      if (is('class', k) || is('struct', k) || is('record', k)) { p += k; return [parseClass()]; }
      if (is('enum', k)) { p += k; return [parseEnum()]; }
      if (is('interface', k)) err('Az interface-eket a gyakorló futtató nem támogatja.');
      // top-level utasítás vagy lokális függvény
      return [parseStatement(true)];
    }
    function parseEnum() {
      const line = next().line; const name = ident(); expect('{');
      const members = []; let val = 0;
      while (!is('}')) { const m = ident(); if (is('=')) { p++; const t = next(); val = t.v; } members.push({ name: m, val: val++ }); if (is(',')) p++; }
      p++;
      return { k: 'Enum', name, members, line };
    }
    function parseClass() {
      const line = next().line; // class
      const name = ident();
      if (is('<')) err('Generikus osztályokat a gyakorló futtató nem támogat.');
      let base = null;
      if (is(':')) {
        p++; const b = parseType();
        while (is(',')) { p++; parseType(); }
        if (!/^I[A-Z]/.test(b.name)) base = b.name;
      }
      expect('{');
      const members = [];
      while (!is('}')) {
        if (peek().t === 'eof') err('Hiányzik az osztály záró } jele (' + name + ').');
        members.push(parseMember(name));
      }
      p++;
      if (is(';')) p++;
      return { k: 'Class', name, base, members, line };
    }
    function parseParams() {
      expect('(');
      const ps = [];
      while (!is(')')) {
        skipAttributes();
        let mod = null;
        if (is('ref') || is('out') || is('params') || is('this')) mod = next().v;
        const type = parseType();
        const name = ident();
        let def = null;
        if (is('=')) { p++; def = parseExpr(); }
        ps.push({ type, name, mod, def });
        if (!is(')')) expect(',');
      }
      p++;
      return ps;
    }
    function parseMember(cls) {
      skipAttributes();
      const line = peek().line;
      const mods = new Set();
      while (peek().t === 'kw' && MODS.has(peek().v)) mods.add(next().v);
      if (is('class') || is('struct')) { const c = parseClass(); c.nested = true; return c; }
      if (is('enum')) return parseEnum();
      // konstruktor
      if (isId() && peek().v === cls && is('(', 1)) {
        p++;
        const params = parseParams();
        let chain = null;
        if (is(':')) { p++; const kind = next().v; const args = parseArgs(); chain = { kind, args }; }
        const body = parseBlock();
        return { k: 'Ctor', params, body, chain, line, mods };
      }
      const type = parseType();
      if (type.name === 'operator' || (isId() && peek().v === 'operator')) err('Operátor-túlterhelést a futtató nem támogat.');
      const name = ident();
      if (is('(')) {
        const params = parseParams();
        let body;
        if (is('=>')) { p++; const e = parseExpr(); expect(';'); body = { k: 'Block', body: [type.name === 'void' ? { k: 'ExprStmt', e, line: e.line } : { k: 'Return', e, line: e.line }] }; }
        else if (is(';')) { p++; body = null; }
        else body = parseBlock();
        return { k: 'Method', type, name, params, body, mods, line };
      }
      if (is('{')) { // property
        p++;
        let getter = null, setter = null, auto = true;
        while (!is('}')) {
          while (peek().t === 'kw' && MODS.has(peek().v)) p++;
          const acc = ident();
          if (acc === 'get' || acc === 'set' || acc === 'init') {
            if (is(';')) { p++; continue; }
            auto = false;
            let b;
            if (is('=>')) { p++; const e = parseExpr(); expect(';'); b = { k: 'Block', body: [acc === 'get' ? { k: 'Return', e, line: e.line } : { k: 'ExprStmt', e, line: e.line }] }; }
            else b = parseBlock();
            if (acc === 'get') getter = b; else setter = b;
          } else err('Itt get vagy set kellene.');
        }
        p++;
        let init = null;
        if (is('=')) { p++; init = parseExpr(); expect(';'); }
        if (auto) return { k: 'Field', type, decls: [{ name, init }], mods, line };
        return { k: 'Prop', type, name, getter, setter, mods, line };
      }
      if (is('=>')) { p++; const e = parseExpr(); expect(';'); return { k: 'Prop', type, name, getter: { k: 'Block', body: [{ k: 'Return', e, line: e.line }] }, setter: null, mods, line }; }
      // mező(k)
      const decls = [];
      let nm = name;
      while (true) {
        let init = null;
        if (is('=')) { p++; init = is('{') ? parseArrayInit() : parseExpr(); }
        decls.push({ name: nm, init });
        if (is(',')) { p++; nm = ident(); continue; }
        break;
      }
      expect(';');
      return { k: 'Field', type, decls, mods, line };
    }

    function parseBlock() {
      const t = peek();
      if (!is('{')) err('Itt egy { ... } blokknak kellene kezdődnie, de ezt találtam: ' + desc(t));
      p++;
      const body = [];
      while (!is('}')) {
        if (peek().t === 'eof') throw new CompileError('Hiányzó záró kapcsos zárójel „}” – a ' + t.line + '. sorban nyitott blokk nincs lezárva.', t.line);
        body.push(parseStatement(false));
      }
      p++;
      return { k: 'Block', body, line: t.line };
    }
    function parseEmbedded() { // if/ciklus törzse
      return parseStatement(false);
    }
    function looksLikeDecl() {
      const save = p;
      const t = tryType();
      if (!t) { p = save; return null; }
      if (isId() && (is('=', 1) || is(';', 1) || is(',', 1) || is('in', 1))) { const r = { type: t }; p = save; return r; }
      if (isId() && is('(', 1) ) { p = save; return { type: t, func: true }; }
      p = save; return null;
    }
    function parseVarDecl(isConst) {
      const type = parseType();
      const decls = [];
      while (true) {
        const tok = peek();
        const name = ident();
        let init = null;
        if (is('=')) { p++; init = is('{') ? parseArrayInit() : parseExpr(); }
        decls.push({ name, init, line: tok.line });
        if (is(',')) { p++; continue; }
        break;
      }
      return { k: 'VarDecl', type, decls, isConst };
    }
    function parseStatement(top) {
      const t = peek();
      const line = t.line;
      if (is('{')) return parseBlock();
      if (is(';')) { p++; return { k: 'Empty', line }; }
      if (t.t === 'kw') {
        switch (t.v) {
          case 'if': {
            p++; expect('('); const c = parseExpr(); expect(')');
            const th = parseEmbedded();
            let el = null;
            if (is('else')) { p++; el = parseEmbedded(); }
            return { k: 'If', c, th, el, line };
          }
          case 'while': { p++; expect('('); const c = parseExpr(); expect(')'); const body = parseEmbedded(); return { k: 'While', c, body, line }; }
          case 'do': {
            p++; const body = parseEmbedded();
            if (!is('while')) err('A do { ... } ciklus végéről hiányzik a while (feltétel);');
            p++; expect('('); const c = parseExpr(); expect(')'); expect(';');
            return { k: 'DoWhile', c, body, line };
          }
          case 'for': {
            p++; expect('(');
            let init = null;
            if (!is(';')) {
              const d = looksLikeDecl();
              if (d && !d.func) init = parseVarDecl(false);
              else { const es = [parseExpr()]; while (is(',')) { p++; es.push(parseExpr()); } init = { k: 'ExprList', es }; }
            }
            expect(';');
            const c = is(';') ? null : parseExpr();
            expect(';');
            const it = [];
            while (!is(')')) { it.push(parseExpr()); if (is(',')) p++; else break; }
            expect(')');
            const body = parseEmbedded();
            return { k: 'For', init, c, it, body, line };
          }
          case 'foreach': {
            p++; expect('(');
            const type = parseType(); const name = ident();
            if (!is('in')) err('A foreach fejlécében „in” kulcsszó kell: foreach (típus elem in gyűjtemény)');
            p++;
            const coll = parseExpr(); expect(')');
            const body = parseEmbedded();
            return { k: 'Foreach', type, name, coll, body, line };
          }
          case 'switch': {
            p++; expect('('); const e = parseExpr(); expect(')'); expect('{');
            const cases = [];
            while (!is('}')) {
              const labels = [];
              while (is('case') || is('default')) {
                if (is('default')) { p++; expect(':'); labels.push(null); }
                else { p++; labels.push(parseExpr()); expect(':'); }
              }
              if (!labels.length) err('A switch blokkjában case vagy default címkének kellene állnia.');
              const body = [];
              while (!is('case') && !is('default') && !is('}')) body.push(parseStatement(false));
              cases.push({ labels, body });
            }
            p++;
            return { k: 'Switch', e, cases, line };
          }
          case 'break': p++; expect(';'); return { k: 'Break', line };
          case 'continue': p++; expect(';'); return { k: 'Continue', line };
          case 'return': { p++; const e = is(';') ? null : parseExpr(); expect(';'); return { k: 'Return', e, line }; }
          case 'throw': { p++; const e = is(';') ? null : parseExpr(); expect(';'); return { k: 'Throw', e, line }; }
          case 'try': {
            p++; const body = parseBlock(); const catches = []; let fin = null;
            while (is('catch')) {
              p++; let type = null, name = null;
              if (is('(')) { p++; type = parseType(); if (isId()) name = ident(); expect(')'); }
              catches.push({ type, name, body: parseBlock() });
            }
            if (is('finally')) { p++; fin = parseBlock(); }
            return { k: 'Try', body, catches, fin, line };
          }
          case 'using': {
            p++;
            if (is('(')) {
              p++;
              const d = looksLikeDecl();
              let decl;
              if (d) decl = parseVarDecl(false); else decl = { k: 'ExprStmt', e: parseExpr() };
              expect(')');
              const body = parseEmbedded();
              return { k: 'Using', decl, body, line };
            }
            const decl = parseVarDecl(false); expect(';'); decl.line = line; return decl;
          }
          case 'const': { p++; const d = parseVarDecl(true); expect(';'); d.line = line; return d; }
          case 'static': {
            // lokális statikus függvény (top-level)
            p++; return parseStatement(top);
          }
          case 'goto': err('A goto utasítást a futtató nem támogatja (és ne is használd!).');
          case 'public': case 'private': if (top) err('A „' + t.v + '” módosító csak osztályon belül használható.');
        }
      }
      const d = looksLikeDecl();
      if (d && d.func) {
        const type = parseType(); const name = ident(); const params = parseParams();
        let body;
        if (is('=>')) { p++; const e = parseExpr(); expect(';'); body = { k: 'Block', body: [type.name === 'void' ? { k: 'ExprStmt', e } : { k: 'Return', e }] }; }
        else body = parseBlock();
        return { k: 'LocalFunc', type, name, params, body, line };
      }
      if (d) { const v = parseVarDecl(false); expect(';'); v.line = line; return v; }
      const e = parseExpr();
      if (is(';')) p++;
      else {
        const nt = peek();
        throw new CompileError('Hiányzó pontosvessző (;) a ' + toks[p - 1].line + '. sor végén – vagy hibás utasítás. (Ehelyett ezt találtam: ' + desc(nt) + ')', toks[p - 1].line);
      }
      if (!['Assign', 'Call', 'New', 'Inc', 'Await'].includes(e.k)) {
        throw new CompileError('Ez nem önálló utasítás: csak értékadás, metódushívás, ++/-- vagy new állhat egymagában. (Lehet, hogy = helyett == -t írtál, vagy kimaradt valami?)', line);
      }
      return { k: 'ExprStmt', e, line };
    }
    function parseArrayInit() {
      const line = expect('{').line;
      const items = [];
      while (!is('}')) { items.push(is('{') ? parseArrayInit() : parseExpr()); if (!is('}')) expect(','); }
      p++;
      return { k: 'ArrayInit', items, line };
    }
    // ----- kifejezések -----
    function parseExpr() { return parseAssign(); }
    function isLambdaAhead() {
      if (isId() && is('=>', 1)) return true;
      if (!is('(')) return false;
      let d = 0, k = 0;
      while (true) {
        const t = peek(k);
        if (t.t === 'eof') return false;
        if (t.v === '(' && t.t === 'op') d++;
        if (t.v === ')' && t.t === 'op') { d--; if (d === 0) return is('=>', k + 1); }
        k++;
      }
    }
    function parseLambda() {
      const line = peek().line;
      const params = [];
      if (isId()) params.push(next().v);
      else {
        expect('(');
        while (!is(')')) {
          if (isId() && (is(',', 1) || is(')', 1))) params.push(next().v);
          else { parseType(); params.push(ident()); }
          if (is(',')) p++;
        }
        p++;
      }
      expect('=>');
      const body = is('{') ? parseBlock() : parseExpr();
      return { k: 'Lambda', params, body, line };
    }
    const ASSIGN = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '??=']);
    function parseAssign() {
      if (isLambdaAhead()) return parseLambda();
      const left = parseCond();
      if (peek().t === 'op' && ASSIGN.has(peek().v)) {
        const op = next().v;
        const right = is('{') ? parseArrayInit() : parseAssign();
        if (!['Id', 'Member', 'Index'].includes(left.k)) err('Az értékadás bal oldalán változónak kell állnia.');
        return { k: 'Assign', op, left, right, line: left.line };
      }
      return left;
    }
    function parseCond() {
      const c = parseBin(0);
      if (is('?')) {
        p++; const a = parseAssign(); expect(':'); const b = parseAssign();
        return { k: 'Cond', c, a, b, line: c.line };
      }
      return c;
    }
    const PREC = [['??'], ['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>=', 'is', 'as'], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
    function parseBin(level) {
      if (level >= PREC.length) return parseUnary();
      let left = parseBin(level + 1);
      while (true) {
        const t = peek();
        let op = null;
        if ((t.t === 'op' || t.t === 'kw') && PREC[level].includes(t.v)) op = t.v;
        if (level === 8 && t.v === '>' && peek(1).v === '>' && t.t === 'op') { op = '>>'; }
        if (!op) break;
        p++;
        if (op === '>>') p++;
        if (op === 'is' || op === 'as') {
          if (is('null')) { p++; left = { k: 'Bin', op: '==', a: left, b: { k: 'Lit', v: null, t: 'null', line: t.line }, line: t.line }; continue; }
          if (is('not') ) err('Az „is not” mintát a futtató nem támogatja.');
          err('Az is/as típusvizsgálatot a futtató nem támogatja.');
        }
        const right = parseBin(level + 1);
        left = { k: 'Bin', op, a: left, b: right, line: t.line };
      }
      return left;
    }
    function isCastAhead() {
      // ( típus ) kifejezés
      if (!is('(')) return null;
      const save = p; p++;
      const ty = tryType();
      if (!ty || !is(')')) { p = save; return null; }
      const after = peek(1);
      const prim = PRIM.has(ty.name) && ty.args.length === 0;
      let ok = false;
      if (prim) ok = !(after.t === 'op' && [')', ';', ',', ']', '}', '.', '=', '==', '+', '*', '/', '%', '<', '>', '&&', '||', '?', ':'].includes(after.v)) || (after.t === 'op' && (after.v === '(' || after.v === '-' || after.v === '+' || after.v === '!'));
      else ok = after.t === 'id' || after.t === 'num' || after.t === 'str' || after.t === 'chr' || (after.t === 'op' && after.v === '(') || (after.t === 'kw' && ['this', 'new', 'true', 'false'].includes(after.v));
      if (!ok) { p = save; return null; }
      p++; // )
      return ty;
    }
    function parseUnary() {
      const t = peek();
      if (t.t === 'op') {
        if (t.v === '-' || t.v === '+' || t.v === '!' || t.v === '~') { p++; const e = parseUnary(); return { k: 'Un', op: t.v, e, line: t.line }; }
        if (t.v === '++' || t.v === '--') { p++; const e = parseUnary(); return { k: 'Inc', op: t.v, pre: true, e, line: t.line }; }
        if (t.v === '(') {
          const ty = isCastAhead();
          if (ty) { const e = parseUnary(); return { k: 'Cast', type: ty, e, line: t.line }; }
        }
      }
      return parsePostfix(parsePrimary());
    }
    function parseArgs() {
      expect('(');
      const args = [];
      while (!is(')')) {
        const line = peek().line;
        if (isId() && is(':', 1)) { p += 2; } // nevesített argumentum: figyelmen kívül
        if (is('out') || is('ref')) {
          const mod = next().v;
          if (isIdAfterType()) { const type = parseType(); const name = ident(); args.push({ k: 'OutDecl', mod, type, name, line }); }
          else { const e = parseUnary(); args.push({ k: 'OutRef', mod, e, line }); }
        } else args.push(parseExpr());
        if (!is(')')) expect(',');
      }
      p++;
      return args;
    }
    function isIdAfterType() { const save = p; const t = tryType(); const r = !!t && isId(); p = save; return r; }
    function parsePostfix(e) {
      while (true) {
        const t = peek();
        if (t.t !== 'op') break;
        if (t.v === '.' || t.v === '?.') {
          p++;
          const name = ident();
          let targs = null;
          if (is('<')) { // generikus metódushívás pl. Cast<int>()
            const save = p; p++; const a = []; let ok = true;
            while (true) { const ty = tryType(); if (!ty) { ok = false; break; } a.push(ty); if (is(',')) { p++; continue; } if (is('>')) { p++; break; } ok = false; break; }
            if (ok && is('(')) targs = a; else p = save;
          }
          e = { k: 'Member', o: e, name, line: t.line, nullc: t.v === '?.' };
          continue;
        }
        if (t.v === '(') { const args = parseArgs(); e = { k: 'Call', f: e, args, line: t.line }; continue; }
        if (t.v === '[') {
          p++; const idx = [parseExpr()]; while (is(',')) { p++; idx.push(parseExpr()); } expect(']');
          e = { k: 'Index', o: e, idx, line: t.line }; continue;
        }
        if (t.v === '++' || t.v === '--') { p++; e = { k: 'Inc', op: t.v, pre: false, e, line: t.line }; continue; }
        if (t.v === '!' && (is('.', 1) || is(';', 1) || is(')', 1))) { p++; continue; } // null-forgiving
        break;
      }
      return e;
    }
    function parseInitializer() {
      // { a, b } vagy { Nev = x, ... } vagy { {k,v}, ... } vagy { [k] = v }
      const line = expect('{').line;
      const items = [];
      let kind = 'coll';
      while (!is('}')) {
        if (isId() && is('=', 1)) { kind = 'obj'; const name = next().v; p++; items.push({ name, e: parseExpr() }); }
        else if (is('[')) { kind = 'dict'; p++; const key = parseExpr(); expect(']'); expect('='); items.push({ key, e: parseExpr() }); }
        else if (is('{')) { kind = 'dict'; p++; const key = parseExpr(); expect(','); const v = parseExpr(); expect('}'); items.push({ key, e: v }); }
        else items.push({ e: parseExpr() });
        if (!is('}')) expect(',');
      }
      p++;
      return { kind, items, line };
    }
    function parsePrimary() {
      const t = next();
      const line = t.line;
      switch (t.t) {
        case 'num': return { k: 'Lit', v: t.v, t: t.d ? 'double' : (t.l ? 'long' : 'int'), line };
        case 'str': return { k: 'Lit', v: t.v, t: 'string', line };
        case 'chr': return { k: 'Lit', v: t.v, t: 'char', line };
        case 'istr': {
          const parts = t.v.map(pt => {
            if (pt.lit !== undefined) return pt;
            let ex;
            try { const sub = parse('__X__ = ' + pt.expr + ';'); ex = sub.items[0].e.right; }
            catch (er) { throw new CompileError('Hibás kifejezés a $"..." szövegben: {' + pt.expr + '} – ' + er.message, line); }
            return { e: ex, fmt: pt.fmt, align: pt.align };
          });
          return { k: 'Interp', parts, line };
        }
        case 'id': return { k: 'Id', name: t.v, line };
        case 'kw':
          switch (t.v) {
            case 'true': return { k: 'Lit', v: true, t: 'bool', line };
            case 'false': return { k: 'Lit', v: false, t: 'bool', line };
            case 'null': return { k: 'Lit', v: null, t: 'null', line };
            case 'this': return { k: 'This', line };
            case 'base': return { k: 'Base', line };
            case 'typeof': { expect('('); const ty = parseType(); expect(')'); return { k: 'Lit', v: ty.name, t: 'string', line }; }
            case 'new': {
              if (is('{')) { // névtelen típus: new { A = 1, B }
                p++; const items = [];
                while (!is('}')) {
                  if (isId() && is('=', 1)) { const name = next().v; p++; items.push({ name, e: parseExpr() }); }
                  else { const ex = parseExpr(); const name = ex.k === 'Member' ? ex.name : ex.k === 'Id' ? ex.name : null; if (!name) err('A névtelen típus mezőjének nevet kell adni: new { Nev = ... }'); items.push({ name, e: ex }); }
                  if (!is('}')) expect(',');
                }
                p++;
                return { k: 'Anon', items, line };
              }
              if (is('(')) err('A céltípusos new() rövidítést a futtató nem támogatja – írd ki a típust (pl. new List<int>()).');
              if (is('[')) { // new[] { ... }
                p++; expect(']'); const init = parseArrayInit(); return { k: 'NewArr', type: null, sizes: null, init, line };
              }
              // típus név + generikus
              const save = p;
              const tyTok = peek();
              if (!(tyTok.t === 'id')) err('A new után típusnevet vártam.');
              p++;
              let name = tyTok.v;
              while (is('.') && isId(1)) { p++; name += '.' + next().v; }
              let args = [];
              if (is('<')) {
                p++; while (!is('>')) { args.push(parseType()); if (is(',')) p++; else if (!is('>')) err('Hibás generikus típus a new után.'); }
                p++;
              }
              const type = { name, args, rank: [] };
              if (is('[')) {
                p++;
                if (is(']') || is(',')) {
                  // new int[] {..} vagy new int[,] {..}
                  let r = 1; while (is(',')) { p++; r++; } expect(']');
                  type.rank.push(r);
                  while (is('[')) { p++; let r2 = 1; while (is(',')) { p++; r2++; } expect(']'); type.rank.push(r2); }
                  const init = parseArrayInit();
                  return { k: 'NewArr', type, sizes: null, init, line };
                }
                const sizes = [parseExpr()]; while (is(',')) { p++; sizes.push(parseExpr()); } expect(']');
                const extra = [];
                while (is('[')) { p++; let r2 = 1; while (is(',')) { p++; r2++; } expect(']'); extra.push(r2); }
                let init = null; if (is('{')) init = parseArrayInit();
                return { k: 'NewArr', type, sizes, extra, init, line };
              }
              let cargs = [];
              if (is('(')) cargs = parseArgs();
              let init = null;
              if (is('{')) init = parseInitializer();
              if (!cargs.length && !init && !toks[p - 1].v === ')') err('Hiányzik a () a new ' + name + ' után.');
              return { k: 'New', type, args: cargs, init, line };
            }
            default:
              if (t.v === 'var') return { k: 'Id', name: 'var', line };
              throw new CompileError('Váratlan kulcsszó itt: „' + t.v + '”', line);
          }
        case 'op':
          if (t.v === '(') { const e = parseExpr(); if (is(',')) err('A tuple (több érték zárójelben, pl. (a, b)) a gyakorló futtatóban nem támogatott – használj két változót vagy egy osztályt.'); expect(')'); return { k: 'Paren', e, line }; }
          throw new CompileError('Váratlan jel: „' + t.v + '”' + (t.v === '}' ? ' – lehet, hogy eggyel több } van, vagy hiányzik valami előtte.' : ''), line);
        case 'eof': throw new CompileError('Váratlanul véget ért a kód – valószínűleg hiányzik egy } vagy ).', line);
      }
      throw new CompileError('Váratlan elem: ' + desc(t), line);
    }
    return parseProgram();
  }

  // ---------------- Típus segédek ----------------
  const NUM = new Set(['int', 'long', 'double', 'char', 'float', 'decimal', 'byte', 'short']);
  const INTEGRAL = new Set(['int', 'long', 'char', 'byte', 'short']);
  const ALIAS = { String: 'string', Int32: 'int', Int64: 'long', Double: 'double', Boolean: 'bool', Char: 'char', float: 'double', decimal: 'double', Object: 'object', byte: 'int', short: 'int', uint: 'int', ulong: 'long', sbyte: 'int', ushort: 'int', IEnumerable: 'List', IList: 'List', ICollection: 'List', IDictionary: 'Dictionary', IReadOnlyList: 'List' };
  const NSRE = /^System\.(?:(?:Collections\.Generic|Collections|IO|Text|Linq|Threading|Globalization)\.)?/;
  function tstr(ty) {
    if (!ty) return '?';
    let nm = ty.name.replace(NSRE, '');
    nm = ALIAS[nm] || nm;
    let s = nm;
    if (nm === 'var') s = 'var';
    if (ty.args && ty.args.length) s += '<' + ty.args.map(tstr).join(',') + '>';
    for (const r of (ty.rank || [])) s += '[' + ','.repeat(r - 1) + ']';
    return s;
  }
  function splitTop(s) { const out = []; let d = 0, cur = ''; for (const c of s) { if (c === '<') d++; if (c === '>') d--; if (c === ',' && d === 0) { out.push(cur); cur = ''; } else cur += c; } out.push(cur); return out; }
  function gen1(t) { const m = /^(\w+)<(.*)>$/.exec(t); if (!m) return null; return { base: m[1], args: splitTop(m[2]) }; }
  function elemType(t) {
    if (!t || t === '?') return '?';
    if (t === 'string') return 'char';
    if (t.endsWith('[]')) return t.slice(0, -2);
    if (t.endsWith('[,]')) return t.slice(0, -3);
    const g = gen1(t);
    if (!g) return '?';
    if (g.base === 'Dictionary' || g.base === 'SortedDictionary') return 'KeyValuePair<' + g.args.join(',') + '>';
    if (g.base === 'Group') return g.args[1];
    return g.args[g.args.length - 1];
  }
  const isNum = t => NUM.has(t);
  const isIntegral = t => INTEGRAL.has(t);
  function promote(a, b) {
    if (a === 'double' || b === 'double') return 'double';
    if (a === 'long' || b === 'long') return 'long';
    if (isNum(a) && isNum(b)) return 'int';
    return '?';
  }
  function defaultFor(t) {
    if (t === 'int' || t === 'long' || t === 'double') return '0';
    if (t === 'bool') return 'false';
    if (t === 'char') return '"\\0"';
    return 'null';
  }
  const JS_RESERVED = new Set(('break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof new return super switch this throw try typeof var void while with yield let static enum await implements package protected interface private public arguments eval undefined NaN Infinity RT').split(' '));
  const jsName = n => JS_RESERVED.has(n) || n.startsWith('__') ? n + '_' : n;

  // Statikus (beépített) osztályok és metódusaik visszatérési típusa
  const STATIC_TYPES = {
    Console: { WriteLine: 'void', Write: 'void', ReadLine: 'string', ReadKey: 'void', Clear: 'void', Read: 'int' },
    Math: { Sqrt: 'double', Pow: 'double', Floor: 'double', Ceiling: 'double', Round: 'double', Abs: '$arg', Max: '$prom', Min: '$prom', Truncate: 'double', Sign: 'int', Log: 'double', Log10: 'double', Exp: 'double', Sin: 'double', Cos: 'double', Tan: 'double', Atan: 'double', Atan2: 'double', PI: 'double', E: 'double' },
    int: { Parse: 'int', TryParse: 'bool', MaxValue: 'int', MinValue: 'int' },
    long: { Parse: 'long', TryParse: 'bool', MaxValue: 'long', MinValue: 'long' },
    double: { Parse: 'double', TryParse: 'bool', MaxValue: 'double', MinValue: 'double', IsNaN: 'bool' },
    bool: { Parse: 'bool' },
    char: { IsDigit: 'bool', IsLetter: 'bool', IsUpper: 'bool', IsLower: 'bool', IsWhiteSpace: 'bool', IsLetterOrDigit: 'bool', IsPunctuation: 'bool', ToUpper: 'char', ToLower: 'char', GetNumericValue: 'double', Parse: 'char' },
    string: { Join: 'string', Format: 'string', IsNullOrEmpty: 'bool', IsNullOrWhiteSpace: 'bool', Concat: 'string', Compare: 'int', Empty: 'string', Equals: 'bool' },
    Convert: { ToInt32: 'int', ToInt64: 'long', ToDouble: 'double', ToString: 'string', ToChar: 'char', ToBoolean: 'bool', ToDecimal: 'double', ToSingle: 'double', ToInt16: 'int' },
    File: { ReadAllLines: 'string[]', ReadAllText: 'string', ReadLines: 'string[]', WriteAllText: 'void', WriteAllLines: 'void', AppendAllText: 'void', AppendAllLines: 'void', Exists: 'bool' },
    Array: { Sort: 'void', Reverse: 'void', IndexOf: 'int', Fill: 'void', Copy: 'void', Resize: 'void', Exists: 'bool' },
    Encoding: { UTF8: 'object', Default: 'object', ASCII: 'object', Unicode: 'object', GetEncoding: 'object', Latin1: 'object' },
    Environment: { NewLine: 'string', Exit: 'void' },
    StringSplitOptions: { RemoveEmptyEntries: 'int', None: 'int', TrimEntries: 'int' },
    Thread: { Sleep: 'void', CurrentThread: 'object' },
    CultureInfo: { InvariantCulture: 'object', CurrentCulture: 'object', GetCultureInfo: 'object', CreateSpecificCulture: 'object' },
    NumberStyles: { Any: 'int', Float: 'int', Integer: 'int' },
    TimeSpan: { FromMinutes: 'TimeSpan', FromHours: 'TimeSpan', FromSeconds: 'TimeSpan', Parse: 'TimeSpan', Zero: 'TimeSpan' },
    Enumerable: { Range: 'List<int>', Repeat: 'List<?>' },
    ConsoleColor: {},
  };
  const NEWABLE = new Set(['List', 'Dictionary', 'SortedDictionary', 'HashSet', 'StreamReader', 'StreamWriter', 'Random', 'Exception', 'FormatException', 'ArgumentException', 'InvalidOperationException', 'IndexOutOfRangeException', 'string', 'StringBuilder', 'Queue', 'Stack', 'KeyValuePair', 'TimeSpan', 'Tuple', 'object']);
  const STRING_M = { Split: 'string[]', Substring: 'string', ToUpper: 'string', ToLower: 'string', Trim: 'string', TrimEnd: 'string', TrimStart: 'string', Replace: 'string', PadLeft: 'string', PadRight: 'string', Insert: 'string', Remove: 'string', IndexOf: 'int', LastIndexOf: 'int', CompareTo: 'int', Contains: 'bool', StartsWith: 'bool', EndsWith: 'bool', Equals: 'bool', ToCharArray: 'char[]', ToString: 'string', Length: 'int', IndexOfAny: 'int' };

  // ---------------- Kódgenerátor ----------------
  let TRACE = false;
  const NS_SEG = new Set(['System', 'IO', 'Text', 'Collections', 'Generic', 'Linq', 'Threading', 'Globalization']);
  function stripNs(n) {
    if (!n || typeof n !== 'object') return n;
    if (Array.isArray(n)) { for (let i = 0; i < n.length; i++) n[i] = stripNs(n[i]); return n; }
    if (n.k === 'Member') {
      const chain = []; let x = n;
      while (x.k === 'Member') { chain.unshift(x); x = x.o; }
      if (x.k === 'Id' && x.name === 'System') {
        let i = 0; while (i < chain.length && NS_SEG.has(chain[i].name)) i++;
        if (i < chain.length) {
          let cur = { k: 'Id', name: chain[i].name, line: chain[i].line };
          for (let j = i + 1; j < chain.length; j++) cur = Object.assign({}, chain[j], { o: cur });
          n = cur;
        }
      }
    }
    for (const k in n) { const v = n[k]; if (v && typeof v === 'object' && k !== 'type') n[k] = stripNs(v); }
    return n;
  }
  function compile(src, trace) {
    TRACE = !!trace;
    const ast = stripNs(parse(src));
    const classes = {}; // név -> info
    const anonTypes = [];
    const enums = {};
    const topStmts = [];
    function regClass(c) {
      const info = { name: c.name, base: c.base, fields: {}, statics: {}, methods: {}, smethods: {}, props: {}, node: c };
      classes[c.name] = info;
      for (const m of c.members) {
        if (m.k === 'Class') { regClass(m); continue; }
        if (m.k === 'Enum') { enums[m.name] = m; continue; }
        const st = m.mods && (m.mods.has('static') || m.mods.has('const'));
        if (m.k === 'Field') for (const d of m.decls) (st ? info.statics : info.fields)[d.name] = tstr(m.type);
        if (m.k === 'Prop') (st ? info.statics : info.props)[m.name] = tstr(m.type);
        if (m.k === 'Method') { const tgt = st ? info.smethods : info.methods; (tgt[m.name] = tgt[m.name] || []).push(m); }
      }
    }
    for (const it of ast.items) {
      if (it.k === 'Class') regClass(it);
      else if (it.k === 'Enum') enums[it.name] = it;
      else topStmts.push(it);
    }
    const out = [];
    let curClass = null, curStatic = false;
    let scopes = [];
    let localFuncs = [];
    let pending = [];
    let tmpId = 0;
    const err = (m, line) => { throw new CompileError(m, line); };
    function pushScope() { scopes.push(new Map()); localFuncs.push(new Map()); }
    function popScope() { scopes.pop(); localFuncs.pop(); }
    function declare(name, type, line) {
      const sc = scopes[scopes.length - 1];
      for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(name) && scopes[i].get(name).fnLevel === fnLevel) {
        err('A(z) „' + name + '” nevű változó már létezik ebben a hatókörben (vagy egy külső blokkban). Válassz másik nevet!', line);
      }
      sc.set(name, { type, js: jsName(name), fnLevel });
    }
    let fnLevel = 0;
    function lookup(name) { for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(name)) return scopes[i].get(name); return null; }
    function lookupFunc(name) { for (let i = localFuncs.length - 1; i >= 0; i--) if (localFuncs[i].has(name)) return localFuncs[i].get(name); return null; }
    function classField(cls, name) {
      let c = classes[cls];
      while (c) {
        if (name in c.fields) return { type: c.fields[name], st: false, cls: c.name };
        if (name in c.props) return { type: c.props[name], st: false, cls: c.name };
        if (name in c.statics) return { type: c.statics[name], st: true, cls: c.name };
        c = c.base && classes[c.base];
      }
      return null;
    }
    function classMethod(cls, name, argc) {
      let c = classes[cls];
      while (c) {
        if (c.methods[name]) return { list: c.methods[name], st: false, cls: c.name };
        if (c.smethods[name]) return { list: c.smethods[name], st: true, cls: c.name };
        c = c.base && classes[c.base];
      }
      return null;
    }
    function mname(list, name, argc) {
      if (list.length === 1) return '$' + name;
      return '$' + name + '_' + argc;
    }
    function pickOverload(list, argc) {
      const m = list.find(x => x.params.length === argc) || list.find(x => x.params.length >= argc && x.params.slice(argc).every(pp => pp.def)) || list[0];
      return m;
    }
    const cls = n => 'U_' + n;

    // ---------- kifejezések ----------
    function E(e, expect) { // -> {c, t}
      switch (e.k) {
        case 'Lit': {
          if (e.t === 'string' || e.t === 'char') return { c: JSON.stringify(e.v), t: e.t, lit: true };
          if (e.t === 'null') return { c: 'null', t: 'null' };
          return { c: String(e.v), t: e.t, lit: true };
        }
        case 'Paren': { const r = E(e.e); return { c: '(' + r.c + ')', t: r.t }; }
        case 'Interp': {
          const ps = e.parts.map(pt => {
            if (pt.lit !== undefined) return JSON.stringify(pt.lit);
            const r = E(pt.e);
            if (pt.fmt != null || pt.align != null) return '__fmtv(' + r.c + ',' + JSON.stringify(pt.fmt) + ',' + (pt.align == null ? 'null' : pt.align) + ')';
            return '__str(' + r.c + ')';
          });
          return { c: '(' + (ps.length ? ps.join('+') : '""') + ')', t: 'string' };
        }
        case 'This': return { c: 'this', t: curClass || '?' };
        case 'Base': return { c: 'super', t: '?' };
        case 'Id': return Id(e);
        case 'Member': return Member(e);
        case 'Call': return Call(e);
        case 'Index': return Index(e);
        case 'Assign': return Assign(e);
        case 'Inc': return Inc(e);
        case 'Un': {
          const r = E(e.e);
          if (e.op === '!') { if (r.t !== 'bool' && r.t !== '?') err('A ! (tagadás) csak logikai (bool) értékre alkalmazható.', e.line); return { c: '!' + wrap(r.c), t: 'bool' }; }
          if (e.op === '-') { const c = r.t === 'char' ? '__cc(' + r.c + ')' : r.c; return { c: '(-' + wrap(c) + ')', t: r.t === 'char' ? 'int' : r.t }; }
          if (e.op === '+') return r;
          return { c: '(~' + r.c + ')', t: r.t };
        }
        case 'Cast': return Cast(e);
        case 'Cond': {
          const c = E(e.c); const a = E(e.a); const b = E(e.b);
          if (c.t !== 'bool' && c.t !== '?') err('A ?: feltételének logikai (bool) értéknek kell lennie.', e.line);
          return { c: '(' + c.c + ' ? ' + a.c + ' : ' + b.c + ')', t: a.t !== '?' && a.t !== 'null' ? a.t : b.t };
        }
        case 'Bin': return Bin(e);
        case 'New': return New(e);
        case 'NewArr': return NewArr(e, expect);
        case 'ArrayInit': {
          const et = expect ? elemType(expect) : '?';
          if (expect && /\[,\]$/.test(expect)) return { c: '__arr2Init([' + e.items.map(it => '[' + it.items.map(x => E(x, et).c).join(',') + ']').join(',') + '])', t: expect };
          return { c: '[' + e.items.map(x => E(x, et).c).join(', ') + ']', t: expect || '?[]' };
        }
        case 'Lambda': return Lambda(e, []);
        case 'Anon': {
          const fs = {}; const parts = e.items.map(it => { const r = E(it.e); fs[it.name] = r.t; return JSON.stringify(it.name) + ': ' + r.c; });
          const id = 'anon:' + (anonTypes.push(fs) - 1);
          return { c: '__anon({' + parts.join(', ') + '})', t: id };
        }
        default: err('Nem támogatott kifejezés: ' + e.k, e.line);
      }
    }
    function wrap(c) { return /^[\w$.]+$/.test(c) ? c : '(' + c + ')'; }
    function Id(e) {
      const n = e.name;
      const v = lookup(n);
      if (v) return { c: v.js, t: v.type };
      if (curClass) {
        const f = classField(curClass, n);
        if (f) {
          if (f.st) return { c: cls(f.cls) + '.' + n, t: f.type };
          if (curStatic) err('A(z) „' + n + '” egy példány-mező, statikus metódusból nem érhető el. Tedd static-ká, vagy hozz létre objektumot.', e.line);
          return { c: 'this.' + n, t: f.type };
        }
      }
      if (classes[n]) return { c: cls(n), t: 'class:' + n, cls: n };
      if (enums[n]) return { c: 'E_' + n, t: 'enum:' + n };
      const sn = ALIAS[n] || n;
      if (STATIC_TYPES[sn] || NEWABLE.has(sn)) return { c: 'RT.T_' + sn, t: 'static:' + sn };
      if (n === 'var') err('A var csak változódeklarációban használható.', e.line);
      if (n === 'Console' ) return { c: 'RT.T_Console', t: 'static:Console' };
      const hint = /^(main|console|writeline|readline)$/i.test(n) ? ' (Figyelj a kis- és nagybetűkre: a C# megkülönbözteti őket, pl. Console, WriteLine.)' : '';
      err('Ismeretlen név: „' + n + '”. Nincs ilyen változó deklarálva (vagy elírtad, vagy másik blokkban van).' + hint, e.line);
    }
    function Member(e) {
      // statikus típus tagja?
      let o;
      if (e.o.k === 'Id' && !lookup(e.o.name) && !(curClass && classField(curClass, e.o.name))) {
        const n = e.o.name;
        const sn = ALIAS[n] || n;
        if (classes[n]) {
          const f = classField(n, e.name);
          if (f) return { c: cls(f.cls) + '.' + e.name, t: f.type };
          err('A(z) ' + n + ' osztálynak nincs „' + e.name + '” nevű statikus tagja.', e.line);
        }
        if (enums[n]) {
          const m = enums[n].members.find(x => x.name === e.name);
          if (!m) err('A(z) ' + n + ' felsorolásban nincs „' + e.name + '”.', e.line);
          return { c: String(m.val), t: n };
        }
        if (STATIC_TYPES[sn]) {
          const rt = STATIC_TYPES[sn][e.name];
          if (rt === undefined && sn !== 'ConsoleColor') err('A(z) ' + n + ' típusnak nincs „' + e.name + '” tagja (vagy a futtató nem ismeri). Figyelj a kis- és nagybetűkre!', e.line);
          return { c: 'RT.T_' + sn + '.' + e.name, t: rt || '?' };
        }
      }
      o = E(e.o);
      if (o.t.startsWith('static:')) err('A(z) ' + o.t.slice(7) + '.' + e.name + ' nem ismert.', e.line);
      const t = memberType(o.t, e.name, e.line);
      const acc = e.nullc ? '?.' : '.';
      return { c: wrap(o.c) + acc + e.name, t };
    }
    function memberType(t, name, line) {
      if (t === 'string') {
        if (name === 'Length') return 'int';
        if (name === 'length') err('A szöveg hossza: .Length (nagy L-lel).', line);
        err('A string típusnak nincs „' + name + '” tulajdonsága. (Metódus esetén ne felejtsd el a zárójelet: pl. ' + name + '())', line);
      }
      if (t.endsWith('[]')) {
        if (name === 'Length') return 'int';
        if (name === 'Count') err('Tömb elemszáma: .Length (a .Count a List-nél használatos).', line);
        if (name === 'length') err('A tömb hossza: .Length (nagy L-lel).', line);
      }
      const g = gen1(t);
      if (g && (g.base === 'List' || g.base === 'HashSet' || g.base === 'Queue' || g.base === 'Stack')) {
        if (name === 'Count') return 'int';
        if (name === 'Length') err('A List elemszáma: .Count (a .Length a tömböknél és szövegeknél használatos).', line);
      }
      if (g && (g.base === 'Dictionary' || g.base === 'SortedDictionary')) {
        if (name === 'Count') return 'int';
        if (name === 'Keys') return 'List<' + g.args[0] + '>';
        if (name === 'Values') return 'List<' + g.args[1] + '>';
      }
      if (g && g.base === 'KeyValuePair') { if (name === 'Key') return g.args[0]; if (name === 'Value') return g.args[1]; }
      if (g && g.base === 'Group') { if (name === 'Key') return g.args[0]; }
      if (t === 'StreamReader' && name === 'EndOfStream') return 'bool';
      if (t === 'TimeSpan') { if (/^(Hours|Minutes|Seconds|Days)$/.test(name)) return 'int'; if (/^Total/.test(name)) return 'double'; }
      if (t.startsWith('anon:')) { const fs = anonTypes[+t.slice(5)]; if (!(name in fs)) err('Ennek a névtelen típusnak nincs „' + name + '” mezője.', line); return fs[name]; }
      if (classes[t]) {
        const f = classField(t, name);
        if (f) return f.type;
        err('A(z) ' + t + ' osztálynak nincs „' + name + '” nevű mezője/tulajdonsága.', line);
      }
      if (name === 'Message') return 'string';
      return '?';
    }
    function argList(args, params, line) {
      return args.map((a, i) => {
        if (a.k === 'OutDecl' || a.k === 'OutRef') err('ref/out paramétert a futtató csak int.TryParse, double.TryParse és TryGetValue esetén támogat.', line);
        return E(a, params && params[i] ? tstr(params[i].type) : undefined).c;
      });
    }
    function outTarget(a, type) {
      // visszaad: JS értékadó lambda
      if (a.k === 'OutDecl') {
        const t = a.type.name === 'var' ? type : tstr(a.type);
        declare(a.name, t, a.line);
        const v = lookup(a.name);
        pending.push('let ' + v.js + ';');
        return '(__v)=>{' + v.js + '=__v;}';
      }
      if (a.k === 'OutRef') {
        const r = E(a.e);
        return '(__v)=>{' + r.c + '=__v;}';
      }
      err('Az out paraméter elé ki kell írni az „out” kulcsszót.', a.line);
    }
    function Call(e) {
      const f = e.f;
      const argc = e.args.length;
      if (f.k === 'Id') {
        const n = f.name;
        const lf = lookupFunc(n);
        if (lf) { const m = pickOverload(lf.list, argc); return { c: (lf.list.length > 1 ? '$' + n + '_' + argc : '$' + n) + '(' + argList(e.args, m.params, e.line).join(', ') + ')', t: tstr(m.type) }; }
        if (curClass) {
          const cm = classMethod(curClass, n, argc);
          if (cm) {
            const m = pickOverload(cm.list, argc);
            if (!cm.st && curStatic) err('A(z) ' + n + '() példánymetódus, statikus metódusból (pl. Main) nem hívható. Tedd elé: static', e.line);
            const recv = cm.st ? cls(cm.cls) : 'this';
            return { c: recv + '.' + mname(cm.list, n, argc) + '(' + argList(e.args, m.params, e.line).join(', ') + ')', t: tstr(m.type) };
          }
        }
        const v = lookup(n);
        if (v) return { c: v.js + '(' + argList(e.args, null, e.line).join(', ') + ')', t: '?' };
        err('Ismeretlen metódus: „' + n + '()”. Nincs ilyen nevű függvény. (Figyelj a kis- és nagybetűkre!)', e.line);
      }
      if (f.k === 'Member') {
        const name = f.name;
        // statikus hívás
        if (f.o.k === 'Id' && !lookup(f.o.name) && !(curClass && classField(curClass, f.o.name))) {
          const n = f.o.name, sn = ALIAS[n] || n;
          if (classes[n]) {
            const cm = classMethod(n, name, argc);
            if (!cm) err('A(z) ' + n + ' osztálynak nincs „' + name + '” metódusa.', e.line);
            const m = pickOverload(cm.list, argc);
            return { c: cls(cm.cls) + '.' + mname(cm.list, name, argc) + '(' + argList(e.args, m.params, e.line).join(', ') + ')', t: tstr(m.type) };
          }
          if (STATIC_TYPES[sn]) {
            let rt = STATIC_TYPES[sn][name];
            if (rt === undefined) {
              const near = Object.keys(STATIC_TYPES[sn]).find(k => k.toLowerCase() === name.toLowerCase());
              err('A(z) ' + n + ' típusnak nincs „' + name + '” metódusa' + (near ? ' – erre gondoltál: ' + near + '?' : ' (vagy a futtató nem ismeri).'), e.line);
            }
            if ((name === 'TryParse') && argc === 2) {
              const s = E(e.args[0]).c;
              return { c: 'RT.T_' + sn + '.TryParse(' + s + ',' + outTarget(e.args[1], sn) + ')', t: 'bool' };
            }
            const as = e.args.map(a => E(a));
            if (rt === '$arg') rt = as[0] ? (as[0].t === 'char' ? 'int' : as[0].t) : '?';
            if (rt === '$prom') rt = as.length === 2 ? promote(as[0].t, as[1].t) : '?';
            if (sn === 'Math' && name === 'Round' && as.length) rt = 'double';
            if (sn === 'Convert' && name === 'ToInt32' && as[0] && as[0].t === 'char') return { c: '__cc(' + as[0].c + ')', t: 'int' };
            if (sn === 'Console' && (name === 'WriteLine' || name === 'Write') && as.length === 1 && as[0].t === 'char[]') return { c: 'RT.T_Console.$' + name + '(' + as[0].c + '.join(""))', t: 'void' };
            const cs = as.map((a, i) => (sn === 'Math' && a.t === 'char') ? '__cc(' + a.c + ')' : a.c);
            return { c: 'RT.T_' + sn + '.$' + name + '(' + cs.join(', ') + ')', t: rt };
          }
        }
        // példánymetódus
        const o = E(f.o);
        if (o.t.startsWith('class:')) err('Hibás hívás.', e.line);
        let rt = '?';
        const t = o.t;
        const et = elemType(t);
        let lamT = et;
        if (classes[t]) {
          const cm = classMethod(t, name, argc);
          if (!cm) {
            if (name === 'ToString' || name === 'Equals' || name === 'GetHashCode') rt = name === 'ToString' ? 'string' : name === 'Equals' ? 'bool' : 'int';
            else err('A(z) ' + t + ' osztálynak nincs „' + name + '()” metódusa.', e.line);
          } else {
            const m = pickOverload(cm.list, argc);
            return { c: wrap(o.c) + '.' + mname(cm.list, name, argc) + '(' + argList(e.args, m.params, e.line).join(', ') + ')', t: tstr(m.type) };
          }
        }
        if (t === 'string') {
          if (STRING_M[name] === undefined && !LINQ_RT[name]) {
            const near = Object.keys(STRING_M).find(k => k.toLowerCase() === name.toLowerCase());
            err('A string típusnak nincs „' + name + '()” metódusa' + (near ? ' – erre gondoltál: ' + near + '()?' : '.'), e.line);
          }
          if (name === 'Length') err('A .Length tulajdonság, nem metódus: ne tegyél utána zárójelet.', e.line);
          rt = STRING_M[name] || '?';
        }
        if ((name === 'TryGetValue') && argc === 2) {
          const g = gen1(t);
          const k = E(e.args[0]).c;
          return { c: wrap(o.c) + '.$TryGetValue(' + k + ',' + outTarget(e.args[1], g ? g.args[1] : '?') + ')', t: 'bool' };
        }
        if (/^(List|HashSet)</.test(t) && name === 'Count' && argc === 0) { /* LINQ Count() is ok */ }
        if (t.endsWith('[]') && name === 'Length') err('A .Length tulajdonság, nem metódus: ne tegyél utána zárójelet.', e.line);
        // lambda paraméter típus
        const args = e.args.map((a, i) => {
          if (a.k === 'Lambda') {
            let pts = a.params.map(() => lamT);
            if (name === 'Aggregate' && a.params.length === 2) pts = ['?', lamT];
            return Lambda(a, pts);
          }
          if (a.k === 'OutDecl' || a.k === 'OutRef') err('ref/out paramétert itt a futtató nem támogat.', e.line);
          return E(a);
        });
        if (rt === '?') rt = linqType(t, et, name, args);
        let cs = args.map(a => a.c);
        if (t === 'string' && (name === 'IndexOf' || name === 'Contains' || name === 'Split') ) { /* ok */ }
        return { c: wrap(o.c) + (f.nullc ? '?.' : '.') + '$' + name + '(' + cs.join(', ') + ')', t: rt };
      }
      if (f.k === 'Lambda') err('Hibás hívás.', e.line);
      const fx = E(f);
      return { c: fx.c + '(' + argList(e.args, null, e.line).join(', ') + ')', t: '?' };
    }
    const LINQ_RT = { Where: 1, Select: 1, Count: 1, Sum: 1, Max: 1, Min: 1, Average: 1, OrderBy: 1, OrderByDescending: 1, ThenBy: 1, ThenByDescending: 1, First: 1, FirstOrDefault: 1, Last: 1, LastOrDefault: 1, Any: 1, All: 1, Distinct: 1, ToList: 1, ToArray: 1, GroupBy: 1, Take: 1, Skip: 1, Reverse: 1, ElementAt: 1, Contains: 1, Concat: 1, SequenceEqual: 1, Aggregate: 1, ToDictionary: 1, TakeWhile: 1, SkipWhile: 1, Single: 1, MaxBy: 1, MinBy: 1 };
    function linqType(t, et, name, args) {
      const la = args[0] && args[0].lt ? args[0].lt : null;
      const lst = 'List<' + et + '>';
      switch (name) {
        case 'Count': case 'IndexOf': case 'FindIndex': case 'LastIndexOf': case 'CompareTo': case 'GetLength': case 'RemoveAll': return 'int';
        case 'Contains': case 'Any': case 'All': case 'Remove': case 'ContainsKey': case 'ContainsValue': case 'Exists': case 'Equals': case 'SequenceEqual': return 'bool';
        case 'Average': return 'double';
        case 'Sum': return la ? la : (et === 'char' ? 'int' : et);
        case 'Max': case 'Min': return la ? la : et;
        case 'First': case 'FirstOrDefault': case 'Last': case 'LastOrDefault': case 'ElementAt': case 'Find': case 'Single': case 'MaxBy': case 'MinBy': case 'Dequeue': case 'Pop': case 'Peek': return et;
        case 'Where': case 'OrderBy': case 'OrderByDescending': case 'ThenBy': case 'ThenByDescending': case 'Distinct': case 'Take': case 'Skip': case 'FindAll': case 'Concat': case 'GetRange': case 'TakeWhile': case 'SkipWhile': return lst;
        case 'Reverse': return t.endsWith('[]') || t === 'string' ? lst : 'void';
        case 'ToList': return lst;
        case 'ToArray': return et + '[]';
        case 'Select': return 'List<' + (la || '?') + '>';
        case 'GroupBy': return 'List<Group<' + (la || '?') + ',' + et + '>>';
        case 'ToString': case 'ReadLine': case 'ReadToEnd': return 'string';
        case 'Next': case 'Peek_': return 'int';
        case 'NextDouble': return 'double';
        case 'ToDictionary': return 'Dictionary<' + (la || '?') + ',' + (args[1] && args[1].lt || '?') + '>';
        case 'Add': return gen1(t) && gen1(t).base === 'HashSet' ? 'bool' : 'void';
      }
      return '?';
    }
    function Lambda(e, ptypes) {
      fnLevel++;
      pushScope();
      e.params.forEach((pn, i) => declare(pn, ptypes[i] || '?', e.line));
      let c, lt = '?';
      if (e.body.k === 'Block') {
        const saveP = pending; pending = [];
        c = '(' + e.params.map(pn => lookup(pn).js).join(', ') + ') => ' + Block(e.body, true);
        pending = saveP;
      } else {
        const r = E(e.body);
        lt = r.t;
        c = '(' + e.params.map(pn => lookup(pn).js).join(', ') + ') => (' + r.c + ')';
      }
      popScope();
      fnLevel--;
      return { c, t: 'lambda', lt };
    }
    function Index(e) {
      const o = E(e.o);
      if (e.idx.length === 2) { const a = E(e.idx[0]), b = E(e.idx[1]); return { c: '__ix2(' + o.c + ',' + a.c + ',' + b.c + ')', t: elemType(o.t) }; }
      const i = E(e.idx[0]);
      const g = gen1(o.t);
      if ((o.t.endsWith('[]') || o.t === 'string' || (g && g.base === 'List')) && i.t !== '?' && !isIntegral(i.t)) {
        err('Az index csak egész szám (int) lehet' + (i.t === 'double' ? ' – a double értéket alakítsd át: (int)' : '') + '.', e.line);
      }
      let t;
      if (g && (g.base === 'Dictionary' || g.base === 'SortedDictionary')) t = g.args[1];
      else t = elemType(o.t);
      return { c: '__ix(' + o.c + ',' + (i.t === 'char' && !g ? i.c : i.c) + ')', t };
    }
    function checkAssignable(to, from, line, what) {
      if (enums[to] || enums[from]) return;
      if (to === '?' || from === '?' || to === from || !to || !from) return;
      const P = new Set(['int', 'long', 'double', 'string', 'char', 'bool']);
      if (!P.has(to)) {
        if (from === 'null' || to === 'object' || to === 'var') return;
        if (P.has(from)) err('Típushiba: ' + from + ' értéket nem lehet ' + to + ' típusú ' + what + ' adni.', line);
        return;
      }
      if (from === 'null') { if (to !== 'string') err('A null értéket nem lehet ' + to + ' típusnak adni.', line); return; }
      if (!P.has(from)) { if (from.endsWith('[]') || from.startsWith('List<')) err('Típushiba: egy egész gyűjteményt (' + from + ') próbálsz egyetlen ' + to + ' értékbe tenni.', line); return; }
      const ok = { long: ['int', 'char'], double: ['int', 'long', 'char'], int: ['char'] };
      if (ok[to] && ok[to].includes(from)) return;
      let tip = '';
      if (to === 'int' && from === 'string') tip = ' Szövegből számot így kapsz: int.Parse(szoveg) vagy Convert.ToInt32(szoveg).';
      else if (to === 'double' && from === 'string') tip = ' Szövegből valós számot így kapsz: double.Parse(szoveg).';
      else if (to === 'string' && isNum(from)) tip = ' Számból szöveget így kapsz: szam.ToString().';
      else if ((to === 'int' || to === 'long') && from === 'double') tip = ' A double nem alakul automatikusan int-té (elveszne a törtrész). Használj explicit konverziót: (int)ertek vagy Convert.ToInt32(ertek).';
      else if (to === 'char' && from === 'string') tip = ' Karakter aposztrófok közé kerül: \'a\' – a "a" szöveg (string).';
      else if (to === 'string' && from === 'char') tip = ' Használd: karakter.ToString()';
      else if (to === 'bool') tip = ' A bool csak true vagy false lehet (vagy egy összehasonlítás eredménye).';
      err('Típushiba: ' + from + ' típusú értéket nem lehet ' + to + ' típusú ' + what + ' adni.' + tip, line);
    }
    function Assign(e) {
      const l = e.left;
      let op = e.op;
      if (l.k === 'Index') {
        const o = E(l.o);
        const idx = l.idx.map(x => E(x).c);
        const g = gen1(o.t);
        const lt = g && (g.base === 'Dictionary' || g.base === 'SortedDictionary') ? g.args[1] : elemType(o.t);
        if (o.t === 'string') err('A string karakterei nem módosíthatók indexeléssel (a string megváltoztathatatlan). Építs új szöveget, vagy használj char[] tömböt.', e.line);
        let rv;
        if (op === '=') { const r = E(e.right, lt); checkAssignable(lt, r.t, e.line, 'elemnek'); rv = r.c; }
        else { const cur = { c: (idx.length === 2 ? '__ix2(' + o.c + ',' + idx.join(',') + ')' : '__ix(' + o.c + ',' + idx[0] + ')'), t: lt }; rv = binCode(op.slice(0, -1), cur, E(e.right), e.line).c; }
        if (idx.length === 2) return { c: '__ixs2(' + o.c + ',' + idx.join(',') + ',' + rv + ')', t: lt };
        return { c: '__ixs(' + o.c + ',' + idx[0] + ',' + rv + ')', t: lt };
      }
      const L = E(l);
      if (l.k === 'Member' && L.t === 'int' && /\.(Length|Count)$/.test(L.c)) err('A .Length / .Count csak olvasható, nem lehet neki értéket adni.', e.line);
      if (l.k === 'Id') { const v = lookup(l.name); if (v && v.isConst) err('Konstansnak (const) nem lehet új értéket adni.', e.line); if (v && v.isForeach) err('A foreach ciklusváltozója („' + l.name + '”) csak olvasható – nem adhatsz neki értéket. Ha módosítani akarsz, használj for ciklust indexszel.', e.line); }
      if (op === '=') {
        const R = E(e.right, L.t);
        checkAssignable(L.t, R.t, e.line, 'változónak');
        return { c: L.c + ' = ' + R.c, t: L.t };
      }
      if (op === '??=') { const R = E(e.right); return { c: L.c + ' ??= ' + R.c, t: L.t }; }
      const r = binCode(op.slice(0, -1), L, E(e.right), e.line);
      if (L.t === 'int' && r.t === 'double') err('Típushiba: int változóhoz double értéket adnál (' + op + '). Használj double változót vagy kerekíts.', e.line);
      return { c: L.c + ' = ' + r.c, t: L.t };
    }
    function Inc(e) {
      const d = e.op === '++' ? 1 : -1;
      if (e.e.k === 'Index') {
        const o = E(e.e.o); const i = E(e.e.idx[0]);
        const g = gen1(o.t);
        const lt = g && (g.base === 'Dictionary') ? g.args[1] : elemType(o.t);
        return { c: '__ixinc(' + o.c + ',' + i.c + ',' + d + ',' + (e.pre ? 'false' : 'true') + ')', t: lt };
      }
      if (e.e.k !== 'Id' && e.e.k !== 'Member') err('A ++ és -- csak változóra alkalmazható.', e.line);
      const r = E(e.e);
      if (r.t === 'string' || r.t === 'bool') err('A ++/-- csak számra alkalmazható, ' + r.t + ' típusra nem.', e.line);
      if (e.e.k === 'Id') { const v = lookup(e.e.name); if (v && v.isForeach) err('A foreach ciklusváltozója csak olvasható, nem növelhető.', e.line); }
      if (r.t === 'char') return { c: '(' + r.c + ' = String.fromCharCode(' + r.c + '.charCodeAt(0)' + (d > 0 ? '+1' : '-1') + '))', t: 'char' };
      return { c: e.pre ? e.op + r.c : r.c + e.op, t: r.t };
    }
    function Cast(e) {
      const to = tstr(e.type);
      const r = E(e.e);
      if (to === 'int' || to === 'long') {
        if (r.t === 'char') return { c: '__cc(' + r.c + ')', t: to };
        if (r.t === 'int' || r.t === 'long') return { c: r.c, t: to };
        if (r.t === 'string') err('Szöveget nem lehet (int)-tel számmá alakítani – használd az int.Parse(...) metódust.', e.line);
        return { c: '__toInt(' + r.c + ')', t: to };
      }
      if (to === 'double') { if (r.t === 'char') return { c: '__cc(' + r.c + ')', t: 'double' }; if (r.t === 'string') err('Szöveget nem lehet (double)-lel számmá alakítani – használd a double.Parse(...) metódust.', e.line); return { c: r.c, t: 'double' }; }
      if (to === 'char') { if (r.t === 'char') return r; return { c: 'String.fromCharCode(' + r.c + ')', t: 'char' }; }
      if (to === 'string') return { c: r.c, t: 'string' };
      if (to === 'bool') return { c: r.c, t: 'bool' };
      return { c: r.c, t: to };
    }
    function Bin(e) {
      const a = E(e.a), b = E(e.b);
      return binCode(e.op, a, b, e.line);
    }
    function binCode(op, a, b, line) {
      const ta = a.t, tb = b.t;
      const num = x => (x.t === 'char' ? '__cc(' + x.c + ')' : x.c);
      if ((ta === 'TimeSpan' || tb === 'TimeSpan') && (op === '+' || op === '-')) return { c: '__tsop(' + a.c + ', ' + b.c + ', ' + JSON.stringify(op) + ')', t: 'TimeSpan' };
      if (ta === 'TimeSpan' && tb === 'TimeSpan' && ['<', '>', '<=', '>=', '==', '!='].includes(op)) return { c: '(+' + a.c + ' ' + (op === '==' ? '===' : op === '!=' ? '!==' : op) + ' +' + b.c + ')', t: 'bool' };
      switch (op) {
        case '+':
          if (ta === 'string' || tb === 'string') return { c: '__cat(' + a.c + ', ' + b.c + ')', t: 'string' };
          if ((ta === 'char' || tb === 'char') && (isNum(ta) && isNum(tb))) return { c: '(' + num(a) + ' + ' + num(b) + ')', t: promote(ta === 'char' ? 'int' : ta, tb === 'char' ? 'int' : tb) };
          if (isNum(ta) && isNum(tb)) return { c: '(' + a.c + ' + ' + b.c + ')', t: promote(ta, tb) };
          if (ta === 'bool' || tb === 'bool') err('Logikai (bool) értékkel nem lehet összeadni.', line);
          return { c: '__add(' + a.c + ', ' + b.c + ')', t: ta === '?' || tb === '?' ? '?' : '?' };
        case '-': case '*': {
          if (ta === 'string' || tb === 'string') err('A „' + op + '” művelet szövegekre (string) nem értelmezett. Ha számmal akarsz számolni, előbb alakítsd át: int.Parse(...)', line);
          if (ta === 'bool' || tb === 'bool') err('Logikai értékkel nem lehet számolni.', line);
          return { c: '(' + num(a) + ' ' + op + ' ' + num(b) + ')', t: promote(ta === 'char' ? 'int' : ta, tb === 'char' ? 'int' : tb) };
        }
        case '/': case '%': {
          if (ta === 'string' || tb === 'string') err('A „' + op + '” művelet szövegekre (string) nem értelmezett.', line);
          const ia = isIntegral(ta), ib = isIntegral(tb);
          if (ia && ib) return { c: (op === '/' ? '__idiv(' : '__imod(') + num(a) + ', ' + num(b) + ')', t: promote(ta === 'char' ? 'int' : ta, tb === 'char' ? 'int' : tb) };
          if (ta === 'double' || tb === 'double') return { c: '(' + num(a) + ' ' + op + ' ' + num(b) + ')', t: 'double' };
          return { c: (op === '/' ? '__div(' : '__mod(') + a.c + ', ' + b.c + ')', t: promote(ta, tb) };
        }
        case '==': case '!=': {
          const jop = op === '==' ? '===' : '!==';
          if ((ta === 'char' && tb === 'string') || (ta === 'string' && tb === 'char'))
            err('Egy karaktert (char) nem lehet szöveggel (string) összehasonlítani. Karakter literál aposztróffal: \'a\' – szöveg idézőjellel: "a".', line);
          if ((ta === 'char' && (tb === 'int' || tb === 'long')) || (tb === 'char' && (ta === 'int' || ta === 'long'))) return { c: '(' + num(a) + ' ' + jop + ' ' + num(b) + ')', t: 'bool' };
          if ((ta === 'string' && isNum(tb) && tb !== 'char') || (tb === 'string' && isNum(ta) && ta !== 'char')) err('Szöveget (string) nem lehet számmal összehasonlítani. Előbb alakítsd át: int.Parse(...)', line);
          if ((ta === 'bool' && isNum(tb)) || (tb === 'bool' && isNum(ta))) err('Logikai értéket nem lehet számmal összehasonlítani.', line);
          return { c: '(' + a.c + ' ' + jop + ' ' + b.c + ')', t: 'bool' };
        }
        case '<': case '>': case '<=': case '>=': {
          if (ta === 'string' || tb === 'string') err('Szövegeket nem lehet ' + op + ' jellel összehasonlítani. Használd: a.CompareTo(b) ' + op + ' 0 (vagy string.Compare).', line);
          if (ta === 'bool' || tb === 'bool') err('Logikai értékekre a ' + op + ' nem értelmezett.', line);
          if (ta === 'char' && tb === 'char') return { c: '(' + a.c + ' ' + op + ' ' + b.c + ')', t: 'bool' };
          return { c: '(' + num(a) + ' ' + op + ' ' + num(b) + ')', t: 'bool' };
        }
        case '&&': case '||':
          if ((ta !== 'bool' && ta !== '?') || (tb !== 'bool' && tb !== '?')) err('Az ' + op + ' két oldalán logikai (bool) kifejezésnek kell állnia (pl. x > 3 ' + op + ' x < 10).', line);
          return { c: '(' + a.c + ' ' + op + ' ' + b.c + ')', t: 'bool' };
        case '&': case '|': case '^':
          if (ta === 'bool') return { c: '!!(' + a.c + ' ' + op + ' ' + b.c + ')', t: 'bool' };
          return { c: '(' + a.c + ' ' + op + ' ' + b.c + ')', t: 'int' };
        case '??': return { c: '(' + a.c + ' ?? ' + b.c + ')', t: ta };
        case '<<': case '>>': return { c: '(' + a.c + ' ' + op + ' ' + b.c + ')', t: ta };
      }
      err('Ismeretlen művelet: ' + op, line);
    }
    function New(e) {
      const tn = tstr(e.type);
      const bn = e.type.name.replace(NSRE, '');
      const base = ALIAS[bn] || bn;
      if (classes[base]) {
        const info = classes[base];
        const ctors = info.node.members.filter(m => m.k === 'Ctor');
        let ps = null;
        if (ctors.length) { const c = ctors.find(x => x.params.length === e.args.length); if (!c) err('A(z) ' + base + ' osztálynak nincs ' + e.args.length + ' paraméteres konstruktora.', e.line); ps = c.params; }
        else if (e.args.length) err('A(z) ' + base + ' osztálynak nincs konstruktora, így paramétert sem kaphat.', e.line);
        let c = 'new ' + cls(base) + '(' + argList(e.args, ps, e.line).join(', ') + ')';
        if (e.init) {
          if (e.init.kind !== 'obj') err('Objektum-inicializálóban Nev = ertek alakú elemek kellenek.', e.line);
          c = '__init(' + c + ', {' + e.init.items.map(it => { if (!classField(base, it.name)) err('A(z) ' + base + ' osztálynak nincs „' + it.name + '” mezője.', e.line); return JSON.stringify(it.name) + ': ' + E(it.e).c; }).join(', ') + '})';
        }
        return { c, t: tn === base ? base : tn };
      }
      if (base === 'string') return { c: 'RT.T_string.$new(' + argList(e.args).join(', ') + ')', t: 'string' };
      if (!NEWABLE.has(base)) err('Ismeretlen típus: „' + e.type.name + '” (vagy a futtató nem támogatja). Figyelj a kis- és nagybetűkre!', e.line);
      let et = elemType(tn);
      const args = e.args.map(a => E(a).c);
      let c = 'new RT.T_' + base + '(' + args.join(', ') + ')';
      if (e.init) {
        if (e.init.kind === 'dict') c = '__dictInit(' + c + ', [' + e.init.items.map(it => '[' + E(it.key).c + ',' + E(it.e).c + ']').join(', ') + '])';
        else if (e.init.kind === 'coll') c = '__collInit(' + c + ', [' + e.init.items.map(it => E(it.e, et).c).join(', ') + '])';
        else err('Ehhez a típushoz nem használható objektum-inicializáló.', e.line);
      }
      return { c, t: tn };
    }
    function NewArr(e, expect) {
      if (!e.type) { // new[] {..}
        const items = e.init.items.map(x => E(x));
        const t = items.length ? items[0].t : '?';
        return { c: '[' + items.map(x => x.c).join(', ') + ']', t: t + '[]' };
      }
      const et0 = tstr({ name: e.type.name, args: e.type.args, rank: [] });
      if (e.sizes) {
        const sizes = e.sizes.map(s => { const r = E(s); if (r.t !== '?' && !isIntegral(r.t)) err('A tömb mérete csak egész szám lehet.', e.line); return r.c; });
        const extra = (e.extra || []).map(r => '[' + ','.repeat(r - 1) + ']').join('');
        const full = et0 + extra + '[' + ','.repeat(sizes.length - 1) + ']';
        const dv = extra ? 'null' : defaultFor(et0);
        if (e.init) return { c: (sizes.length === 2 ? '__arr2Init([' + e.init.items.map(it => '[' + it.items.map(x => E(x).c).join(',') + ']').join(',') + '])' : '[' + e.init.items.map(x => E(x, et0).c).join(', ') + ']'), t: full };
        if (sizes.length === 2) return { c: '__newArr2(' + sizes[0] + ',' + sizes[1] + ',' + dv + ')', t: full };
        return { c: '__newArr(' + sizes[0] + ', ' + dv + ')', t: full };
      }
      const full = tstr(e.type);
      return E(e.init, full);
    }

    // ---------- utasítások ----------
    let ind = 1;
    const pad = () => '  '.repeat(ind);
    function snapVars() {
      const m = new Map();
      for (let i = 0; i < scopes.length; i++) for (const [k, v] of scopes[i]) m.set(k, v.js);
      return '()=>({' + [...m].map(([k, js]) => JSON.stringify(k) + ':' + js).join(',') + '})';
    }
    function loopGuard(line) { return '__g();' + (TRACE ? ' __T(' + line + ',' + snapVars() + ');' : ''); }
    function S(s, inLoop) {
      const L = s.line ? '__L=' + s.line + '; ' + (TRACE && !['Block', 'LocalFunc', 'Empty'].includes(s.k) ? '__T(' + s.line + ',' + snapVars() + '); ' : '') : '';
      switch (s.k) {
        case 'Block': return Block(s);
        case 'Empty': return '';
        case 'VarDecl': {
          let t = tstr(s.type);
          const parts = [];
          for (const d of s.decls) {
            let initC = null, it = t;
            if (d.init) {
              const r = E(d.init, t === 'var' ? undefined : t);
              if (t === 'var') { if (r.t === 'null') err('A var-ral deklarált változó nem kaphat null kezdőértéket – írd ki a típust.', d.line); it = r.t; }
              else checkAssignable(t, r.t, d.line || s.line, 'változónak');
              initC = r.c;
            } else if (t === 'var') err('A var-ral deklarált változónak kezdőértéket kell adni.', d.line);
            declare(d.name, it, d.line || s.line);
            const v = lookup(d.name); if (s.isConst) v.isConst = true;
            parts.push(v.js + (initC != null ? ' = ' + initC : ''));
          }
          return pad() + L + 'let ' + parts.join(', ') + ';\n';
        }
        case 'ExprStmt': {
          const saveP = pending; pending = [];
          const r = E(s.e);
          const pre = pending.length ? pad() + pending.join(' ') + '\n' : '';
          pending = saveP;
          return pre + pad() + L + r.c + ';\n';
        }
        case 'If': {
          const saveP = pending; pending = [];
          const c = E(s.c);
          if (s.c.k === 'Assign') err('Az if feltételében értékadás (=) áll. Összehasonlításhoz két egyenlőségjel kell: ==', s.line);
          if (c.t !== 'bool' && c.t !== '?') err('Az if feltételének logikai (bool) értéknek kell lennie' + (c.t !== '?' ? ', de ez ' + c.t + ' típusú.' : '.'), s.line);
          const pre = pending.length ? pad() + pending.join(' ') + '\n' : '';
          pending = saveP;
          let r = pre + pad() + L + 'if (' + c.c + ') ' + Sub(s.th, inLoop);
          if (s.el) r = r.replace(/\n$/, '') + ' else ' + Sub(s.el, inLoop);
          return r;
        }
        case 'While': {
          const c = E(s.c);
          if (s.c.k === 'Assign') err('A while feltételében értékadás (=) áll. Összehasonlításhoz: ==', s.line);
          if (c.t !== 'bool' && c.t !== '?') err('A while feltételének logikai (bool) értéknek kell lennie.', s.line);
          return pad() + L + 'while (' + c.c + ') ' + Sub(s.body, true, loopGuard(s.line));
        }
        case 'DoWhile': {
          const body = Sub(s.body, true, '__g();').replace(/\n$/, '');
          const c = E(s.c);
          return pad() + L + 'do ' + body + ' while (' + c.c + ');\n';
        }
        case 'For': {
          pushScope();
          let init = '';
          if (s.init) {
            if (s.init.k === 'VarDecl') { const sv = s.init.line; s.init.line = 0; init = S(s.init).trim().replace(/;$/, ''); s.init.line = sv; }
            else init = s.init.es.map(x => E(x).c).join(', ');
          }
          const c = s.c ? E(s.c) : null;
          if (s.c && s.c.k === 'Assign') err('A for feltételében értékadás (=) áll. Összehasonlításhoz: <, <=, ==', s.line);
          if (c && c.t !== 'bool' && c.t !== '?') err('A for ciklus középső részének (feltétel) logikai értéknek kell lennie, pl. i < n', s.line);
          const it = s.it.map(x => E(x).c).join(', ');
          const r = pad() + L + 'for (' + init + '; ' + (c ? c.c : '') + '; ' + it + ') ' + Sub(s.body, true, loopGuard(s.line));
          popScope();
          return r;
        }
        case 'Foreach': {
          const coll = E(s.coll);
          if (coll.t !== '?' && !(coll.t === 'string' || coll.t.endsWith(']') || /^(List|Dictionary|SortedDictionary|HashSet|Group|Queue|Stack)</.test(coll.t)))
            err('A foreach csak gyűjteményen (tömb, List, Dictionary, string) tud végigmenni – a(z) ' + coll.t + ' nem az.', s.line);
          pushScope();
          let t = tstr(s.type);
          const et = elemType(coll.t);
          if (t === 'var') t = et;
          else if (et !== '?' && t !== et && !(t === 'int' && et === 'char')) {
            if (!(t === 'double' && et === 'int')) err('A foreach változójának típusa (' + t + ') nem egyezik a gyűjtemény elemeinek típusával (' + et + ').', s.line);
          }
          declare(s.name, t, s.line);
          const v = lookup(s.name); v.isForeach = true;
          const r = pad() + L + 'for (const ' + v.js + ' of __it(' + coll.c + ')) ' + Sub(s.body, true, loopGuard(s.line));
          popScope();
          return r;
        }
        case 'Switch': {
          const v = E(s.e);
          let r = pad() + L + 'switch (' + (v.t === 'char' ? v.c : v.c) + ') {\n';
          ind++;
          for (const cs of s.cases) {
            for (const lb of cs.labels) r += pad() + (lb ? 'case ' + E(lb).c + ':' : 'default:') + '\n';
            ind++;
            pushScope();
            const body = cs.body;
            if (body.length) {
              const last = body[body.length - 1];
              const term = ['Break', 'Return', 'Throw', 'Continue'].includes(last.k) || (last.k === 'Block' && last.body.length && ['Break', 'Return', 'Throw', 'Continue'].includes(last.body[last.body.length - 1].k));
              if (!term) err('A switch minden case ágát break; (vagy return) utasítással kell lezárni. (C#-ban nincs „átesés” a következő ágba.)', last.line || s.line);
            }
            r += pad() + '{\n'; ind++;
            for (const st of body) r += S(st, inLoop);
            ind--; r += pad() + '}\n';
            popScope();
            ind--;
          }
          ind--;
          return r + pad() + '}\n';
        }
        case 'Break': return pad() + 'break;\n';
        case 'Continue': if (!inLoop) err('A continue csak cikluson belül használható.', s.line); return pad() + 'continue;\n';
        case 'Return': return pad() + L + 'return' + (s.e ? ' ' + E(s.e).c : '') + ';\n';
        case 'Throw': return pad() + L + 'throw ' + (s.e ? E(s.e).c : '__curEx') + ';\n';
        case 'Try': {
          let r = pad() + L + 'try ' + Block(s.body).trimStart();
          r = r.replace(/\n$/, '');
          if (s.catches.length) {
            r += ' catch (__ex) {\n'; ind++;
            r += pad() + '__ex = __wrapEx(__ex);\n';
            let first = true;
            for (const c of s.catches) {
              const tn = c.type ? tstr(c.type).replace(/^System\./, '') : 'Exception';
              pushScope();
              let head = tn === 'Exception' ? (first ? 'if (true)' : 'else') : (first ? '' : 'else ') + 'if (__isEx(__ex, ' + JSON.stringify(tn) + '))';
              if (tn === 'Exception' && !first) head = 'else';
              let decl = '';
              if (c.name) { declare(c.name, 'Exception', s.line); decl = 'let ' + lookup(c.name).js + ' = __ex; '; }
              const saveInd = ind;
              r += pad() + head + ' { ' + decl + 'let __curEx = __ex;\n'; ind++;
              for (const st of c.body.body) r += S(st, inLoop);
              ind--; r += pad() + '}\n';
              popScope();
              first = false;
            }
            if (!s.catches.some(c => !c.type || tstr(c.type).replace(/^System\./, '') === 'Exception')) r += pad() + 'else throw __ex;\n';
            ind--; r += pad() + '}';
          }
          if (s.fin) r += ' finally ' + Block(s.fin).trimStart().replace(/\n$/, '');
          return r + '\n';
        }
        case 'Using': {
          pushScope();
          let r = pad() + '{\n'; ind++;
          let nm = null;
          if (s.decl.k === 'VarDecl') { r += S(s.decl); nm = lookup(s.decl.decls[0].name).js; }
          else { nm = '__u' + (tmpId++); r += pad() + 'const ' + nm + ' = ' + E(s.decl.e).c + ';\n'; }
          r += pad() + 'try ' + Sub(s.body, inLoop).replace(/\n$/, '') + ' finally { if (' + nm + ' && ' + nm + '.$Dispose) ' + nm + '.$Dispose(); }\n';
          ind--; r += pad() + '}\n';
          popScope();
          return r;
        }
        case 'LocalFunc': return Func(s, true);
        case 'Class': err('Osztályt nem lehet metóduson belül deklarálni.', s.line);
      }
      err('Nem támogatott utasítás: ' + s.k, s.line);
    }
    function Sub(s, inLoop, guard) {
      if (s.k === 'VarDecl') err('Itt nem állhat egymagában változódeklaráció – tedd { } blokkba.', s.line);
      if (s.k === 'Block') return Block(s, false, inLoop, guard);
      pushScope();
      ind++;
      const body = (guard ? pad() + guard + '\n' : '') + S(s, inLoop);
      ind--;
      popScope();
      return '{\n' + body + pad() + '}\n';
    }
    function hoistFuncs(stmts) {
      for (const st of stmts) if (st.k === 'LocalFunc') {
        const fs = localFuncs[localFuncs.length - 1];
        if (!fs.has(st.name)) fs.set(st.name, { list: [] });
        fs.get(st.name).list.push(st);
      }
    }
    function Block(b, isFn, inLoop, guard) {
      pushScope();
      hoistFuncs(b.body);
      ind++;
      let r = guard ? pad() + guard + '\n' : '';
      for (const st of b.body) r += S(st, inLoop);
      ind--;
      popScope();
      return '{\n' + r + pad() + '}\n';
    }
    function params(ps, line) {
      return ps.map(pp => {
        if (pp.mod === 'ref' || pp.mod === 'out') err('ref/out paramétereket a gyakorló futtató nem támogat – adj vissza értéket return-nel.', line);
        const t = tstr(pp.type);
        declare(pp.name, t, line);
        const v = lookup(pp.name);
        if (pp.mod === 'params') return '...' + v.js;
        return v.js + (pp.def ? ' = ' + E(pp.def).c : '');
      }).join(', ');
    }
    function hasReturn(b) {
      // egyszerű ellenőrzés: van-e return valahol
      let found = false;
      (function w(n) { if (!n || typeof n !== 'object' || found) return; if (n.k === 'Return' && n.e) { found = true; return; } if (n.k === 'Lambda' || n.k === 'LocalFunc') return; for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(w); else if (v && typeof v === 'object' && v.k) w(v); else if (v && typeof v === 'object' && k !== 'type') w(v); } })(b);
      return found;
    }
    function Func(m, local) {
      const rt = tstr(m.type);
      if (rt !== 'void' && m.body && !hasReturn(m.body)) err('A(z) ' + m.name + '() metódus visszatérési típusa ' + rt + ', de nincs benne return utasítás.', m.line);
      fnLevel++;
      pushScope();
      const ps = params(m.params, m.line);
      const saveRet = curRet; curRet = rt;
      const body = Block(m.body, true);
      curRet = saveRet;
      popScope();
      fnLevel--;
      if (local) {
        const lf = lookupFunc(m.name);
        const nm = lf && lf.list.length > 1 ? '$' + m.name + '_' + m.params.length : '$' + m.name;
        return pad() + 'function ' + nm + '(' + ps + ') ' + body;
      }
      return { ps, body };
    }
    let curRet = null;

    // ---------- osztályok ----------
    const classOrder = [];
    (function order() {
      const done = new Set();
      function visit(n) { if (done.has(n)) return; done.add(n); const c = classes[n]; if (c.base && classes[c.base]) visit(c.base); classOrder.push(n); }
      Object.keys(classes).forEach(visit);
    })();
    const staticInits = [];
    for (const en of Object.values(enums)) out.push('const E_' + en.name + ' = {' + en.members.map(m => m.name + ':' + m.val).join(',') + '};');
    for (const cn of classOrder) {
      const info = classes[cn];
      const c = info.node;
      if (c.base && !classes[c.base]) err('Ismeretlen ősosztály: ' + c.base, c.line);
      curClass = cn;
      let r = 'class ' + cls(cn) + ' extends ' + (c.base ? cls(c.base) : 'RT.CsObject') + ' {\n';
      // konstruktor
      const ctors = c.members.filter(m => m.k === 'Ctor');
      const inits = [];
      curStatic = false;
      for (const m of c.members) {
        if (m.k === 'Field' && !(m.mods.has('static') || m.mods.has('const'))) {
          const t = tstr(m.type);
          for (const d of m.decls) {
            fnLevel++; pushScope();
            const iv = d.init ? E(d.init, t).c : defaultFor(t);
            popScope(); fnLevel--;
            inits.push('this.' + d.name + ' = ' + iv + ';');
          }
        }
      }
      ind = 1;
      if (ctors.length <= 1) {
        const ct = ctors[0];
        let ps = '', body = '{\n}\n';
        fnLevel++;
        pushScope();
        if (ct) {
          ps = params(ct.params, ct.line);
          if (ct.chain && ct.chain.kind === 'this') err('A this(...) konstruktorláncolást a futtató nem támogatja.', ct.line);
          body = Block(ct.body, true);
        }
        const sup = ct && ct.chain && ct.chain.kind === 'base' ? 'super(' + argList(ct.chain.args, null, ct.line).join(', ') + ');' : 'super();';
        popScope();
        fnLevel--;
        r += '  constructor(' + ps + ') { ' + sup + ' __L=' + (ct ? ct.line : c.line) + '; ' + inits.join(' ') + ' (() => ' + body.trim() + ')(); }\n';
      } else {
        r += '  constructor(...__a) { super(); ' + inits.join(' ') + ' this["__ctor" + __a.length](...__a); }\n';
        for (const ct of ctors) {
          fnLevel++; pushScope();
          const ps = params(ct.params, ct.line);
          const body = Block(ct.body, true);
          popScope(); fnLevel--;
          r += '  __ctor' + ct.params.length + '(' + ps + ') ' + body;
        }
      }
      for (const m of c.members) {
        if (m.k === 'Method') {
          if (!m.body) continue;
          const st = m.mods.has('static');
          curStatic = st;
          const list = (st ? info.smethods : info.methods)[m.name];
          const nm = mname(list, m.name, m.params.length);
          if (list.length > 1 && list.filter(x => x.params.length === m.params.length).length > 1) err('Azonos paraméterszámú túlterhelt metódusokat (' + m.name + ') a futtató nem tud megkülönböztetni.', m.line);
          const f = Func(m, false);
          r += '  ' + (st ? 'static ' : '') + nm + '(' + f.ps + ') ' + f.body;
          if (m.name === 'ToString' && !st) r += '  toString() { return this.$ToString(); }\n';
        }
        if (m.k === 'Prop') {
          const st = m.mods.has('static');
          curStatic = st;
          if (m.getter) { fnLevel++; pushScope(); curRet = tstr(m.type); r += '  ' + (st ? 'static ' : '') + 'get ' + m.name + '() ' + Block(m.getter, true); popScope(); fnLevel--; }
          if (m.setter) { fnLevel++; pushScope(); declare('value', tstr(m.type), m.line); r += '  ' + (st ? 'static ' : '') + 'set ' + m.name + '(value) ' + Block(m.setter, true); popScope(); fnLevel--; }
        }
        if (m.k === 'Field' && (m.mods.has('static') || m.mods.has('const'))) {
          const t = tstr(m.type);
          curStatic = true;
          for (const d of m.decls) {
            fnLevel++; pushScope();
            const iv = d.init ? E(d.init, t).c : defaultFor(t);
            popScope(); fnLevel--;
            staticInits.push(cls(cn) + '.' + d.name + ' = ' + iv + ';');
          }
        }
      }
      r += '}\n' + cls(cn) + '.__name = ' + JSON.stringify(cn) + ';\n';
      out.push(r);
      curClass = null; curStatic = false;
    }
    out.push(...staticInits);
    // belépési pont
    let entry = '';
    const realTop = topStmts.filter(s => s.k !== 'Empty');
    if (realTop.length) {
      ind = 1;
      pushScope();
      hoistFuncs(realTop);
      let body = '';
      for (const st of realTop) body += S(st, false);
      popScope();
      entry = 'function __main() {\n' + body + '}\n__main();\n';
    } else {
      const mainCls = Object.values(classes).find(c => c.smethods.Main);
      if (!mainCls && !Object.keys(classes).length) { out.push(''); return { js: out.join('\n'), ast }; }
      if (!mainCls) throw new CompileError('Nincs belépési pont: hiányzik a static void Main() metódus (vagy írj utasításokat közvetlenül a fájlba).', 1);
      const mm = mainCls.smethods.Main[0];
      entry = cls(mainCls.name) + '.' + mname(mainCls.smethods.Main, 'Main', mm.params.length) + '(' + (mm.params.length ? '[]' : '') + ');\n';
    }
    out.push(entry);
    return { js: out.join('\n'), ast };
  }

  // ---------------- Runtime ----------------
  class CsException extends Error {
    constructor(type, msg) { super(msg); this.csType = type; }
    get Message() { return this.message; }
    $ToString() { return 'System.' + this.csType + ': ' + this.message; }
  }
  const EXH = { // öröklési lánc egyszerűsítve
    FormatException: ['FormatException', 'SystemException', 'Exception'],
    IndexOutOfRangeException: ['IndexOutOfRangeException', 'SystemException', 'Exception'],
    ArgumentOutOfRangeException: ['ArgumentOutOfRangeException', 'ArgumentException', 'SystemException', 'Exception'],
    ArgumentException: ['ArgumentException', 'SystemException', 'Exception'],
    ArgumentNullException: ['ArgumentNullException', 'ArgumentException', 'SystemException', 'Exception'],
    DivideByZeroException: ['DivideByZeroException', 'ArithmeticException', 'SystemException', 'Exception'],
    OverflowException: ['OverflowException', 'ArithmeticException', 'SystemException', 'Exception'],
    NullReferenceException: ['NullReferenceException', 'SystemException', 'Exception'],
    KeyNotFoundException: ['KeyNotFoundException', 'SystemException', 'Exception'],
    InvalidOperationException: ['InvalidOperationException', 'SystemException', 'Exception'],
    FileNotFoundException: ['FileNotFoundException', 'IOException', 'SystemException', 'Exception'],
    IOException: ['IOException', 'SystemException', 'Exception'],
    Exception: ['Exception'],
  };
  const ex = (t, m) => new CsException(t, m);
  const MSG = {
    idx: 'Az index a tömb határain kívülre mutatott.',
    argRange: 'Az index a tartományon kívül esett. Nem lehet negatív, és kisebbnek kell lennie a gyűjtemény méreténél.',
    fmt: 'A bemeneti karakterlánc formátuma helytelen.',
    nullref: 'Az objektumhivatkozás nincs beállítva egy objektumpéldányra.',
    div0: 'Nullával való osztást kísérelt meg.',
    empty: 'A sorozat nem tartalmaz elemeket.',
  };

  function makeRuntime(io) {
    let output = '';
    const files = io.files;
    const stdin = (io.stdin || '').replace(/\r/g, '').split('\n');
    if (stdin.length && stdin[stdin.length - 1] === '') stdin.pop();
    let stdinPos = 0;
    let steps = 0;
    const MAX = io.maxSteps || 20000000;
    const RT = {};
    RT.echo = !!io.echo;
    RT.state = { L: 0 };
    let decSep = ',';
    const numStr = v => {
      if (Number.isInteger(v)) return Math.abs(v) >= 1e15 && !Number.isSafeInteger(v) ? String(v) : String(v);
      if (Number.isNaN(v)) return 'NaN';
      if (v === Infinity) return '∞'; if (v === -Infinity) return '-∞';
      let s = String(v);
      if (s.includes('e')) { const m = /^(-?[\d.]+)e([+-])(\d+)$/.exec(s); if (m) s = m[1] + 'E' + m[2] + m[3].padStart(2, '0'); }
      return s.replace('.', decSep);
    };
    function str(v) {
      if (v === null || v === undefined) return '';
      switch (typeof v) {
        case 'string': return v;
        case 'number': return numStr(v);
        case 'boolean': return v ? 'True' : 'False';
      }
      if (v instanceof CsDict) return 'System.Collections.Generic.Dictionary`2[System.String,System.Int32]';
      if (Array.isArray(v)) {
        const g = v.length ? (typeof v[0] === 'number' ? (v.every(Number.isInteger) ? 'System.Int32' : 'System.Double') : typeof v[0] === 'string' ? 'System.String' : typeof v[0] === 'boolean' ? 'System.Boolean' : 'System.Object') : 'System.Int32';
        if (v instanceof CsList) return 'System.Collections.Generic.List`1[' + g + ']';
        return g + '[]';
      }
      if (v instanceof CsArr2D) return 'System.Int32[,]';
      if (typeof v.$ToString === 'function') return v.$ToString();
      if (v.__anonT) return '{ ' + Object.keys(v).map(k => k + ' = ' + str(v[k])).join(', ') + ' }';
      if (v.__kv) return '[' + str(v.Key) + ', ' + str(v.Value) + ']';
      return String(v);
    }
    function fixed(v, d) {
      // ToString("F2") - kerekítés: távolodva a nullától
      const m = Math.pow(10, d);
      let r = Math.round(Math.abs(v) * m + 1e-9 * (Math.abs(v) * m > 1 ? 1 : 0)) / m;
      r = r * Math.sign(v);
      return r.toFixed(d);
    }
    function fmtNum(v, spec) { let r = fmtNum0(v, spec); if (decSep === '.' && typeof v === 'number') r = r.replace(/\u00a0/g, ',').replace(/,(\d+)(%| Ft)?$/, '.$1$2'); return r; }
    function fmtNum0(v, spec) {
      if (typeof v !== 'number') return str(v);
      if (!spec) return numStr(v);
      const m = /^([FfNnDdPpCcEeXxGg])(\d*)$/.exec(spec);
      if (m) {
        const k = m[1].toUpperCase(); const d = m[2] === '' ? null : parseInt(m[2], 10);
        if (k === 'F') return fixed(v, d == null ? 2 : d).replace('.', ',');
        if (k === 'N') { const s = fixed(v, d == null ? 2 : d); let [ip, fp] = s.split('.'); const neg = ip.startsWith('-'); if (neg) ip = ip.slice(1); ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ' '); return (neg ? '-' : '') + ip + (fp ? ',' + fp : ''); }
        if (k === 'D') { const s = String(Math.abs(Math.trunc(v))).padStart(d || 0, '0'); return (v < 0 ? '-' : '') + s; }
        if (k === 'P') return fixed(v * 100, d == null ? 2 : d).replace('.', ',') + '%';
        if (k === 'C') return fixed(v, d == null ? 2 : d).replace('.', ',') + ' Ft';
        if (k === 'X') { let s = Math.trunc(v).toString(16); if (m[1] === 'X') s = s.toUpperCase(); return s.padStart(d || 0, '0'); }
        if (k === 'E') return v.toExponential(d == null ? 6 : d).replace('.', ',').replace(/e([+-])(\d+)/, (_, s, n) => (m[1]) + s + n.padStart(3, '0'));
        if (k === 'G') return numStr(v);
      }
      // egyedi minta: 0.00, #.##, 0.0#, 000
      if (/^[0#,.%\s]+$/.test(spec)) {
        const pct = spec.includes('%');
        if (pct) v = v * 100;
        const sp = spec.replace(/[%\s]/g, '');
        const [ip, fp = ''] = sp.split('.');
        const minD = (fp.match(/0/g) || []).length, maxD = fp.length;
        let s = fixed(v, maxD);
        if (maxD > minD) { let [a, b] = s.split('.'); b = (b || '').replace(/0+$/, ''); while (b.length < minD) b += '0'; s = b ? a + '.' + b : a; }
        let [a, b] = s.split('.');
        const neg = a.startsWith('-'); if (neg) a = a.slice(1);
        const minI = (ip.replace(/,/g, '').match(/0/g) || []).length;
        a = a.padStart(minI, '0');
        if (minI === 0 && a === '0' && ip.replace(/,/g, '').length > 0) a = b ? '' : '0';
        if (ip.includes(',')) a = a.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return (neg ? '-' : '') + a + (b ? ',' + b : '') + (pct ? '%' : '');
      }
      return numStr(v);
    }
    function fmtv(v, spec, align) {
      let s = typeof v === 'number' ? fmtNum(v, spec) : str(v);
      if (align != null) s = align < 0 ? s.padEnd(-align) : s.padStart(align);
      return s;
    }
    function format(f, args) {
      if (f == null) throw ex('ArgumentNullException', 'Az érték nem lehet null.');
      return String(f).replace(/\{\{|\}\}|\{(\d+)(?:,\s*(-?\d+))?(?::([^}]*))?\}/g, (m0, i, al, sp) => {
        if (m0 === '{{') return '{'; if (m0 === '}}') return '}';
        const k = parseInt(i, 10);
        if (k >= args.length) throw ex('FormatException', 'Az index (nulla alapú) értéke nem lehet negatív, és kisebbnek kell lennie, mint az argumentumlista mérete. ({' + k + '} szerepel, de csak ' + args.length + ' érték van megadva.)');
        return fmtv(args[k], sp, al == null ? null : parseInt(al, 10));
      });
    }
    const bankRound = (x, d = 0) => {
      const m = Math.pow(10, d);
      const v = x * m;
      const fl = Math.floor(v);
      const diff = v - fl;
      let r;
      if (Math.abs(diff - 0.5) < 1e-9) r = (fl % 2 === 0) ? fl : fl + 1;
      else r = Math.round(v);
      return r / m;
    };
    function parseIntStrict(s, typ) {
      if (s === null || s === undefined) throw ex('ArgumentNullException', 'Az érték nem lehet null. (Valószínűleg nincs több beolvasható sor.)');
      const t = String(s).trim();
      if (!/^[+-]?\d+$/.test(t)) throw ex('FormatException', MSG.fmt + ' („' + s + '” nem egész szám)');
      const v = parseInt(t, 10);
      if (typ === 'int' && (v > 2147483647 || v < -2147483648)) throw ex('OverflowException', 'Az érték túl nagy vagy túl kicsi egy Int32 számhoz.');
      return v;
    }
    function parseDbl(s) {
      if (s === null || s === undefined) throw ex('ArgumentNullException', 'Az érték nem lehet null.');
      const t = String(s).trim().replace(',', '.');
      if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) throw ex('FormatException', MSG.fmt + ' („' + s + '” nem szám)');
      return parseFloat(t);
    }
    // osztályok
    class CsObject { $ToString() { return this.constructor.__name || 'Object'; } $Equals(o) { return this === o; } $GetHashCode() { return 0; } }
    class CsList extends Array {
      static get [Symbol.species]() { return Array; }
      constructor(a) { super(); if (a && typeof a !== 'number' && a[Symbol.iterator]) for (const x of it(a)) this.push(x); }
    }
    class CsHashSet extends CsList {
      constructor(a) { super(); if (a && typeof a !== 'number') for (const x of it(a)) this.$Add(x); }
      $Add(x) { if (this.includes(x)) return false; this.push(x); return true; }
    }
    class CsQueue extends CsList { $Enqueue(x) { this.push(x); } $Dequeue() { if (!this.length) throw ex('InvalidOperationException', 'A sor üres.'); return this.shift(); } $Peek() { if (!this.length) throw ex('InvalidOperationException', 'A sor üres.'); return this[0]; } }
    class CsStack extends CsList { $Push(x) { this.push(x); } $Pop() { if (!this.length) throw ex('InvalidOperationException', 'A verem üres.'); return this.pop(); } $Peek() { if (!this.length) throw ex('InvalidOperationException', 'A verem üres.'); return this[this.length - 1]; } }
    class CsDict {
      constructor(src) { this.m = new Map(); if (src instanceof CsDict) for (const [k, v] of src.m) this.m.set(k, v); }
      get Count() { return this.m.size; }
      get Keys() { const l = new CsList(); for (const k of this.m.keys()) l.push(k); return l; }
      get Values() { const l = new CsList(); for (const v of this.m.values()) l.push(v); return l; }
      get(k) { if (k === null || k === undefined) throw ex('ArgumentNullException', 'A kulcs nem lehet null.'); if (!this.m.has(k)) throw ex('KeyNotFoundException', 'A megadott kulcs („' + str(k) + '”) nem szerepelt a szótárban. Használd előtte a ContainsKey() ellenőrzést!'); return this.m.get(k); }
      set(k, v) { if (k === null || k === undefined) throw ex('ArgumentNullException', 'A kulcs nem lehet null.'); this.m.set(k, v); }
      $Add(k, v) { if (this.m.has(k)) throw ex('ArgumentException', 'Már van ilyen kulccsal („' + str(k) + '”) elem a szótárban.'); this.set(k, v); }
      $ContainsKey(k) { return this.m.has(k); }
      $ContainsValue(v) { for (const x of this.m.values()) if (x === v) return true; return false; }
      $Remove(k) { return this.m.delete(k); }
      $Clear() { this.m.clear(); }
      $TryGetValue(k, setter) { if (this.m.has(k)) { setter(this.m.get(k)); return true; } setter(null); return false; }
      pairs() { const l = new CsList(); for (const [k, v] of this.m) l.push({ Key: k, Value: v, __kv: true }); return l; }
      [Symbol.iterator]() { return this.pairs()[Symbol.iterator](); }
    }
    class CsSortedDict extends CsDict {
      pairs() { const l = super.pairs(); l.sort((a, b) => cmp(a.Key, b.Key)); return l; }
      get Keys() { return this.pairs().map(p => p.Key); }
      get Values() { return this.pairs().map(p => p.Value); }
    }
    class CsArr2D {
      constructor(r, c, dv) { this.r = r; this.c = c; this.d = new Array(r * c).fill(dv); }
      get Length() { return this.r * this.c; }
      $GetLength(dim) { return dim === 0 ? this.r : this.c; }
      chk(i, j) { if (!Number.isInteger(i) || !Number.isInteger(j) || i < 0 || j < 0 || i >= this.r || j >= this.c) throw ex('IndexOutOfRangeException', MSG.idx + ' [' + i + ',' + j + '] – a méret: ' + this.r + '×' + this.c); }
      [Symbol.iterator]() { return this.d[Symbol.iterator](); }
    }
    function cmp(a, b) {
      if (typeof a === 'number' && typeof b === 'number') return a < b ? -1 : a > b ? 1 : 0;
      if (typeof a === 'string' && typeof b === 'string') { if (a.length === 1 && b.length === 1) return a < b ? -1 : a > b ? 1 : 0; const r = a.localeCompare(b, 'hu'); return r < 0 ? -1 : r > 0 ? 1 : 0; }
      if (typeof a === 'boolean') return (a ? 1 : 0) - (b ? 1 : 0);
      if (a && typeof a.$CompareTo === 'function') return a.$CompareTo(b);
      if (a == null && b == null) return 0; if (a == null) return -1; if (b == null) return 1;
      throw ex('InvalidOperationException', 'Nem tudom összehasonlítani az objektumokat – rendezéshez adj meg kulcsot (pl. OrderBy(x => x.Pont)) vagy összehasonlító függvényt.');
    }
    function it(o) {
      if (o == null) throw ex('NullReferenceException', MSG.nullref);
      if (typeof o === 'string') return Array.from(o);
      if (o instanceof CsDict) return o.pairs();
      if (o instanceof CsArr2D) return o.d;
      return o;
    }
    const toArr = o => (typeof o === 'string' ? Array.from(o) : o instanceof CsDict ? o.pairs() : Array.from(o));
    function ix(o, i) {
      if (o == null) throw ex('NullReferenceException', MSG.nullref + ' (A tömb/lista még nincs létrehozva – kell egy new.)');
      if (o instanceof CsDict) return o.get(i);
      if (typeof o === 'string' || Array.isArray(o)) {
        if (typeof i !== 'number' || !Number.isInteger(i)) throw ex('IndexOutOfRangeException', 'Az index csak egész szám lehet.');
        if (i < 0 || i >= o.length) {
          if (o instanceof CsList) throw ex('ArgumentOutOfRangeException', MSG.argRange + ' (index: ' + i + ', elemszám: ' + o.length + ')');
          throw ex('IndexOutOfRangeException', MSG.idx + ' (index: ' + i + ', ' + (typeof o === 'string' ? 'szöveg hossza' : 'tömb mérete') + ': ' + o.length + (i === o.length ? ' – az utolsó elem indexe ' + (o.length - 1) + '!' : '') + ')');
        }
        return o[i];
      }
      return o[i];
    }
    function ixs(o, i, v) {
      if (o == null) throw ex('NullReferenceException', MSG.nullref + ' (A tömb/lista még nincs létrehozva – kell egy new.)');
      if (o instanceof CsDict) { o.set(i, v); return v; }
      if (Array.isArray(o)) {
        if (typeof i !== 'number' || !Number.isInteger(i) || i < 0 || i >= o.length) {
          if (o instanceof CsList) throw ex('ArgumentOutOfRangeException', MSG.argRange + ' (index: ' + i + ', elemszám: ' + o.length + '. Új elemet az Add() metódussal adhatsz a listához!)');
          throw ex('IndexOutOfRangeException', MSG.idx + ' (index: ' + i + ', tömb mérete: ' + o.length + ')');
        }
      }
      o[i] = v; return v;
    }
    function ixinc(o, i, d, post) { const old = ix(o, i); const nv = typeof old === 'string' ? String.fromCharCode(old.charCodeAt(0) + d) : old + d; ixs(o, i, nv); return post ? old : nv; }
    function ix2(o, i, j) { if (o == null) throw ex('NullReferenceException', MSG.nullref); if (!(o instanceof CsArr2D)) return ix(ix(o, i), j); o.chk(i, j); return o.d[i * o.c + j]; }
    function ixs2(o, i, j, v) { if (o == null) throw ex('NullReferenceException', MSG.nullref); o.chk(i, j); o.d[i * o.c + j] = v; return v; }
    const cat = (a, b) => str(a) + str(b);
    const add = (a, b) => (typeof a === 'string' || typeof b === 'string' || (a && typeof a === 'object') || (b && typeof b === 'object')) ? str(a) + str(b) : a + b;
    const idiv = (a, b) => { if (b === 0) throw ex('DivideByZeroException', MSG.div0); return Math.trunc(a / b); };
    const imod = (a, b) => { if (b === 0) throw ex('DivideByZeroException', MSG.div0); return a % b; };
    const div = (a, b) => (Number.isInteger(a) && Number.isInteger(b)) ? idiv(a, b) : a / b;
    const mod = (a, b) => (Number.isInteger(a) && Number.isInteger(b)) ? imod(a, b) : a % b;
    const cc = c => (typeof c === 'string' ? c.charCodeAt(0) : c);
    const toInt = v => { if (typeof v === 'string') return v.charCodeAt(0); if (typeof v === 'boolean') throw ex('InvalidCastException', 'bool nem alakítható int-té castolással.'); if (!isFinite(v)) return -2147483648; return Math.trunc(v); };
    function newArr(n, dv) { if (n < 0) throw ex('OverflowException', 'A tömb mérete nem lehet negatív.'); if (!Number.isInteger(n)) throw ex('ArgumentException', 'A tömb mérete egész szám kell legyen.'); return new Array(n).fill(dv); }
    function newArr2(r, c, dv) { return new CsArr2D(r, c, dv); }
    function arr2Init(rows) { const a = new CsArr2D(rows.length, rows.length ? rows[0].length : 0, 0); rows.forEach((row, i) => row.forEach((v, j) => { a.d[i * a.c + j] = v; })); return a; }
    const trace = [];
    function snap(v, d) {
      if (v === null || v === undefined) return 'null';
      if (typeof v === 'string') return v.length === 1 ? "'" + v + "'" : '"' + v + '"';
      if (typeof v === 'number' || typeof v === 'boolean') return str(v);
      if (typeof v === 'function') return null;
      if (d > 1) return '…';
      if (Array.isArray(v)) return { arr: v.slice(0, 40).map(x => snap(x, d + 1)), n: v.length, list: v instanceof CsList };
      if (v instanceof CsDict) return { dict: v.pairs().slice(0, 30).map(p => [snap(p.Key, d + 1), snap(p.Value, d + 1)]), n: v.Count };
      if (v instanceof CsArr2D) return '[' + v.r + '×' + v.c + ' mátrix]';
      if (v instanceof T_StreamReader || v instanceof T_StreamWriter) return '(fájl)';
      if (v instanceof CsObject) { const o = {}; for (const k of Object.keys(v)) o[k] = snap(v[k], d + 1); return { obj: v.constructor.__name, f: o }; }
      return String(v);
    }
    function T(line, f) {
      if (trace.length >= (io.maxTrace || 400)) return;
      let vars = {};
      try { const o = f(); for (const k in o) { const s = snap(o[k], 0); if (s !== null) vars[k] = s; } } catch (e) { }
      trace.push({ line, vars, out: output.length });
    }
    function g() { if (++steps > MAX) throw ex('Timeout', 'Túl sok lépés (több mint ' + (MAX / 1e6) + ' millió ciklusismétlés) – valószínűleg végtelen ciklus van a programban. Ellenőrizd a ciklusfeltételt és hogy a ciklusváltozó változik-e!'); }

    // ----- statikus típusok -----
    const T_Console = {
      $WriteLine(...a) { if (a.length === 0) output += '\n'; else if (a.length > 1 && typeof a[0] === 'string') output += format(a[0], a.slice(1)) + '\n'; else output += str(a[0]) + '\n'; if (output.length > 2e6) throw ex('Timeout', 'Túl sok kimenet – valószínűleg végtelen ciklus.'); },
      $Write(...a) { if (a.length > 1 && typeof a[0] === 'string') output += format(a[0], a.slice(1)); else output += str(a[0]); if (output.length > 2e6) throw ex('Timeout', 'Túl sok kimenet – valószínűleg végtelen ciklus.'); },
      $ReadLine() { if (stdinPos < stdin.length) { const l = stdin[stdinPos++]; RT.echo && (output += l + '\n'); return l; } return null; },
      $ReadKey() { }, $Clear() { }, $Read() { return -1; },
      ForegroundColor: 0, BackgroundColor: 0, $ResetColor() { },
    };
    const T_Math = {
      $Sqrt: Math.sqrt, $Pow: Math.pow, $Floor: Math.floor, $Ceiling: Math.ceil, $Truncate: Math.trunc,
      $Abs(x) { return Math.abs(x); }, $Max(a, b) { return Math.max(a, b); }, $Min(a, b) { return Math.min(a, b); },
      $Round(x, d, mode) { if (typeof d === 'number' && d > 15) { mode = d; d = 0; } return bankRound(x, d || 0); },
      $Sign: Math.sign, $Log(x, b) { return b ? Math.log(x) / Math.log(b) : Math.log(x); }, $Log10: Math.log10, $Exp: Math.exp,
      $Sin: Math.sin, $Cos: Math.cos, $Tan: Math.tan, $Atan: Math.atan, $Atan2: Math.atan2, PI: Math.PI, E: Math.E,
    };
    const mkIntT = (typ, max, min) => ({
      $Parse: s => parseIntStrict(s, typ),
      TryParse(s, set) { try { set(parseIntStrict(s, typ)); return true; } catch (e) { set(0); return false; } },
      MaxValue: max, MinValue: min,
    });
    const T_int = mkIntT('int', 2147483647, -2147483648);
    const T_long = mkIntT('long', 9223372036854775807, -9223372036854775808);
    const T_double = { $Parse: parseDbl, TryParse(s, set) { try { set(parseDbl(s)); return true; } catch (e) { set(0); return false; } }, MaxValue: Number.MAX_VALUE, MinValue: -Number.MAX_VALUE, $IsNaN: Number.isNaN };
    const T_bool = { $Parse(s) { const t = String(s).trim().toLowerCase(); if (t === 'true') return true; if (t === 'false') return false; throw ex('FormatException', 'A karakterlánc nem ismerhető fel érvényes logikai értékként.'); } };
    const T_char = {
      $IsDigit: c => /^[0-9]$/.test(c), $IsLetter: c => /^\p{L}$/u.test(c), $IsUpper: c => /^\p{Lu}$/u.test(c), $IsLower: c => /^\p{Ll}$/u.test(c),
      $IsWhiteSpace: c => /^\s$/.test(c), $IsLetterOrDigit: c => /^[\p{L}\p{N}]$/u.test(c), $IsPunctuation: c => /^\p{P}$/u.test(c),
      $ToUpper: c => c.toUpperCase(), $ToLower: c => c.toLowerCase(), $GetNumericValue: c => (/^[0-9]$/.test(c) ? +c : -1), $Parse: s => { if (String(s).length !== 1) throw ex('FormatException', 'A karakterlánc pontosan egy karakter hosszú kell legyen.'); return s; },
    };
    const T_string = {
      $Join(sep, ...items) { const arr = items.length === 1 && items[0] && typeof items[0] === 'object' ? toArr(items[0]) : items; return arr.map(str).join(str(sep)); },
      $Format(f, ...a) { return format(f, a); },
      $IsNullOrEmpty: s => s == null || s === '', $IsNullOrWhiteSpace: s => s == null || s.trim() === '',
      $Concat(...a) { if (a.length === 1 && typeof a[0] === 'object') return toArr(a[0]).map(str).join(''); return a.map(str).join(''); },
      $Compare(a, b, ic) { if (ic === true) { a = a.toLowerCase(); b = b.toLowerCase(); } return cmp(a, b); },
      $Equals: (a, b) => a === b, Empty: '',
      $new(a, n) { if (Array.isArray(a)) return a.join(''); return a.repeat(n); },
    };
    const T_Convert = {
      $ToInt32(v) { if (typeof v === 'string') return parseIntStrict(v, 'int'); if (typeof v === 'boolean') return v ? 1 : 0; if (v == null) return 0; return bankRound(v); },
      $ToInt64(v) { return T_Convert.$ToInt32(v); }, $ToInt16(v) { return T_Convert.$ToInt32(v); },
      $ToDouble(v) { if (typeof v === 'string') return parseDbl(v); if (typeof v === 'boolean') return v ? 1 : 0; if (v == null) return 0; return v; },
      $ToDecimal(v) { return T_Convert.$ToDouble(v); }, $ToSingle(v) { return T_Convert.$ToDouble(v); },
      $ToString(v) { return str(v); }, $ToChar(v) { return typeof v === 'number' ? String.fromCharCode(v) : String(v)[0]; },
      $ToBoolean(v) { if (typeof v === 'string') return T_bool.$Parse(v); return !!v; },
    };
    function getFile(p) {
      const name = String(p).replace(/^.*[\\/]/, '');
      if (name in files) return files[name];
      if (p in files) return files[p];
      throw ex('FileNotFoundException', 'Nem található a fájl: „' + p + '”. (Elérhető fájlok: ' + (Object.keys(files).join(', ') || 'nincs') + ')');
    }
    const fname = p => String(p).replace(/^.*[\\/]/, '');
    function linesOf(text) { const ls = text.replace(/\r/g, '').split('\n'); if (ls.length && ls[ls.length - 1] === '') ls.pop(); return ls; }
    const T_File = {
      $ReadAllLines: p => linesOf(getFile(p)), $ReadLines: p => linesOf(getFile(p)), $ReadAllText: p => getFile(p),
      $WriteAllText(p, t) { files[fname(p)] = str(t); }, $WriteAllLines(p, ls) { files[fname(p)] = toArr(ls).map(str).join('\n') + '\n'; },
      $AppendAllText(p, t) { files[fname(p)] = (files[fname(p)] || '') + str(t); }, $AppendAllLines(p, ls) { files[fname(p)] = (files[fname(p)] || '') + toArr(ls).map(str).join('\n') + '\n'; },
      $Exists: p => fname(p) in files,
    };
    const T_Array = {
      $Sort(a, cmpf) { a.sort(cmpf ? (x, y) => cmpf(x, y) : cmp); }, $Reverse(a) { a.reverse(); }, $IndexOf(a, x) { return a.indexOf(x); },
      $Fill(a, v) { a.fill(v); }, $Copy(s, d, n) { for (let i = 0; i < n; i++) d[i] = s[i]; }, $Exists(a, f) { return a.some(f); },
      $Resize() { throw ex('NotSupported', 'Az Array.Resize-t a futtató nem támogatja – használj List-et!'); },
    };
    const T_Encoding = { UTF8: {}, Default: {}, ASCII: {}, Unicode: {}, Latin1: {}, $GetEncoding: () => ({}) };
    const T_Environment = { NewLine: '\n', $Exit() { throw { __exit: true }; } };
    const T_StringSplitOptions = { None: 0, RemoveEmptyEntries: 1, TrimEntries: 2 };
    const INV = { __inv: true, Name: '' }, HU = { __inv: false, Name: 'hu-HU' };
    const setCul = c => { decSep = c && c.__inv ? '.' : ','; };
    const T_CultureInfo = { InvariantCulture: INV, get CurrentCulture() { return decSep === '.' ? INV : HU; }, set CurrentCulture(c) { setCul(c); }, $GetCultureInfo: n => (/^hu/i.test(n) ? HU : INV), $CreateSpecificCulture: n => (/^hu/i.test(n) ? HU : INV) };
    const T_NumberStyles = { Any: 511, Float: 167, Integer: 7 };
    const T_Thread = { $Sleep() { }, CurrentThread: { get CurrentCulture() { return T_CultureInfo.CurrentCulture; }, set CurrentCulture(c) { setCul(c); }, set CurrentUICulture(c) { } } };
    const T_Enumerable = { $Range(s, n) { const l = new CsList(); for (let i = 0; i < n; i++) l.push(s + i); return l; }, $Repeat(v, n) { const l = new CsList(); for (let i = 0; i < n; i++) l.push(v); return l; } };
    class T_StreamReader {
      constructor(p) { this.lines = linesOf(getFile(p)); this.pos = 0; this.text = getFile(p); }
      $ReadLine() { return this.pos < this.lines.length ? this.lines[this.pos++] : null; }
      get EndOfStream() { return this.pos >= this.lines.length; }
      $ReadToEnd() { const r = this.lines.slice(this.pos).join('\n'); this.pos = this.lines.length; return r; }
      $Peek() { return this.pos < this.lines.length ? 1 : -1; }
      $Close() { } $Dispose() { }
    }
    class T_StreamWriter {
      constructor(p, append) { this.n = fname(p); if (append !== true) files[this.n] = ''; else files[this.n] = files[this.n] || ''; }
      $Write(...a) { files[this.n] += a.length > 1 && typeof a[0] === 'string' ? format(a[0], a.slice(1)) : str(a[0]); }
      $WriteLine(...a) { files[this.n] += (a.length === 0 ? '' : a.length > 1 && typeof a[0] === 'string' ? format(a[0], a.slice(1)) : str(a[0])) + '\n'; }
      $Close() { } $Dispose() { } $Flush() { }
    }
    class T_Random {
      constructor(seed) { this.s = (seed == null ? 12345 : seed) >>> 0 || 1; }
      nx() { this.s = (this.s * 1103515245 + 12345) & 0x7fffffff; return this.s / 0x80000000; }
      $Next(a, b) { if (a === undefined) return Math.floor(this.nx() * 2147483647); if (b === undefined) { b = a; a = 0; } return a + Math.floor(this.nx() * (b - a)); }
      $NextDouble() { return this.nx(); }
    }
    class T_TimeSpan {
      constructor(a, b, c, d) { if (d !== undefined) this.t = ((a * 24 + b) * 60 + c) * 60 + d; else if (c !== undefined) this.t = (a * 60 + b) * 60 + c; else this.t = (a || 0) / 1e7; }
      static of(sec) { const x = new T_TimeSpan(); x.t = sec; return x; }
      static $FromMinutes(m) { return T_TimeSpan.of(m * 60); } static $FromHours(h) { return T_TimeSpan.of(h * 3600); } static $FromSeconds(s) { return T_TimeSpan.of(s); }
      static $Parse(s) { const p = String(s).split(':').map(Number); if (p.some(isNaN)) throw ex('FormatException', MSG.fmt); return T_TimeSpan.of((p[0] || 0) * 3600 + (p[1] || 0) * 60 + (p[2] || 0)); }
      static get Zero() { return T_TimeSpan.of(0); }
      valueOf() { return this.t; }
      get Days() { return Math.trunc(this.t / 86400); } get Hours() { return Math.trunc(this.t / 3600) % 24; } get Minutes() { return Math.trunc(this.t / 60) % 60; } get Seconds() { return Math.trunc(this.t) % 60; }
      get TotalMinutes() { return this.t / 60; } get TotalHours() { return this.t / 3600; } get TotalSeconds() { return this.t; } get TotalDays() { return this.t / 86400; }
      $Add(o) { return T_TimeSpan.of(this.t + o.t); } $Subtract(o) { return T_TimeSpan.of(this.t - o.t); }
      $CompareTo(o) { return this.t < o.t ? -1 : this.t > o.t ? 1 : 0; } $Equals(o) { return o && this.t === o.t; }
      $ToString(f) { const a = Math.abs(this.t), p = n => String(n).padStart(2, '0'); const d = Math.trunc(a / 86400); return (this.t < 0 ? '-' : '') + (d ? d + '.' : '') + p(Math.trunc(a / 3600) % 24) + ':' + p(Math.trunc(a / 60) % 60) + ':' + p(Math.trunc(a) % 60); }
    }
    class T_StringBuilder { constructor(s) { this.s = s ? str(s) : ''; } $Append(x) { this.s += str(x); return this; } $AppendLine(x) { this.s += (x === undefined ? '' : str(x)) + '\n'; return this; } get Length() { return this.s.length; } $ToString() { return this.s; } $Clear() { this.s = ''; return this; } $Insert(i, x) { this.s = this.s.slice(0, i) + str(x) + this.s.slice(i); return this; } }
    const mkEx = t => class extends CsException { constructor(m) { super(t, m == null ? 'Kivétel történt.' : m); } };
    Object.assign(RT, {
      CsObject, T_Console, T_Math, T_int, T_long, T_double, T_bool, T_char, T_string, T_Convert, T_File, T_Array, T_Encoding,
      T_Environment, T_StringSplitOptions, T_Thread, T_CultureInfo, T_NumberStyles, T_Enumerable, T_StreamReader, T_StreamWriter, T_Random, T_StringBuilder, T_TimeSpan,
      T_List: CsList, T_Dictionary: CsDict, T_SortedDictionary: CsSortedDict, T_HashSet: CsHashSet, T_Queue: CsQueue, T_Stack: CsStack,
      T_Exception: mkEx('Exception'), T_FormatException: mkEx('FormatException'), T_ArgumentException: mkEx('ArgumentException'),
      T_InvalidOperationException: mkEx('InvalidOperationException'), T_IndexOutOfRangeException: mkEx('IndexOutOfRangeException'),
      T_ConsoleColor: {}, T_object: CsObject,
      T_KeyValuePair: class { constructor(k, v) { this.Key = k; this.Value = v; this.__kv = true; } },
      T_Tuple: class { constructor(...a) { a.forEach((v, i) => { this['Item' + (i + 1)] = v; }); } },
    });
    const helpers = {
      __str: str, __fmtv: fmtv, __cat: cat, __add: add, __idiv: idiv, __imod: imod, __div: div, __mod: mod, __cc: cc, __toInt: toInt,
      __T: T, __ix: ix, __ixs: ixs, __ixinc: ixinc, __ix2: ix2, __ixs2: ixs2, __newArr: newArr, __newArr2: newArr2, __arr2Init: arr2Init, __g: g, __it: it,
      __tsop(a, b, op) { return RT.T_TimeSpan.of(op === '+' ? +a + +b : +a - +b); },
      __anon(o) { Object.defineProperty(o, '__anonT', { value: true }); return o; },
      __init(o, props) { Object.assign(o, props); return o; },
      __dictInit(d, pairs) { for (const [k, v] of pairs) d.$Add(k, v); return d; },
      __collInit(c, items) { for (const x of items) c.$Add(x); return c; },
      __wrapEx(e) { return wrapJsError(e); },
      __isEx(e, t) { const chain = EXH[e.csType] || [e.csType, 'Exception']; return chain.includes(t) || t === 'SystemException' && chain.includes('SystemException'); },
    };
    installProto(CsList, CsDict, cmp, it, toArr, str, fmtNum, parseDbl);
    return { RT, helpers, getOutput: () => output, files, state: RT.state, trace };
  }

  function wrapJsError(e) {
    if (e instanceof CsException) return e;
    if (e && e.__exit) return e;
    if (e instanceof RangeError && /call stack/i.test(e.message)) return ex('StackOverflowException', 'Túl mély rekurzió (verem-túlcsordulás) – a rekurzív függvénynek nincs jó leállási feltétele.');
    if (e instanceof TypeError) {
      const m = /\.?\$(\w+) is not a function/.exec(e.message) || /\$(\w+)\)? is not a function/.exec(e.message);
      if (m) return ex('MissingMethodException', 'A(z) „' + m[1] + '()” metódus nem létezik ennél a típusnál (vagy a futtató nem ismeri). Ellenőrizd a nevét és a kis-/nagybetűket!');
      if (/null|undefined/.test(e.message)) return ex('NullReferenceException', MSG.nullref + ' (Egy változó értéke null – pl. a ReadLine() már nem adott vissza sort, vagy egy objektum nincs létrehozva.)');
      return ex('Exception', e.message);
    }
    return ex('Exception', String(e && e.message || e));
  }

  let protoInstalled = false;
  function installProto(CsList, CsDict, cmp, it, toArr, str, fmtNum, parseDbl) {
    // A prototípus-metódusok a futtatásonként új futtatókörnyezetre hivatkoznak, ezért mindig újratelepítjük.
    const AP = Array.prototype, SP = String.prototype, NP = Number.prototype, BP = Boolean.prototype;
    const def = (P, n, f) => Object.defineProperty(P, n, { value: f, configurable: true, writable: true, enumerable: false });
    const getter = (P, n, f) => Object.defineProperty(P, n, { get: f, configurable: true, enumerable: false });
    const err = (t, m) => new CsException(t, m);
    const newList = a => { const l = new CsList(); for (const x of a) l.push(x); return l; };
    getter(AP, 'Length', function () { return this.length; });
    getter(AP, 'Count', function () { return this.length; });
    getter(SP, 'Length', function () { return this.length; });
    // List metódusok
    def(AP, '$Add', function (x) { this.push(x); });
    def(AP, '$AddRange', function (xs) { for (const x of it(xs)) this.push(x); });
    def(AP, '$Remove', function (x) { const i = this.indexOf(x); if (i < 0) return false; this.splice(i, 1); return true; });
    def(AP, '$RemoveAt', function (i) { if (i < 0 || i >= this.length) throw err('ArgumentOutOfRangeException', 'Az index a tartományon kívül esett. (index: ' + i + ', elemszám: ' + this.length + ')'); this.splice(i, 1); });
    def(AP, '$RemoveAll', function (f) { let n = 0; for (let i = this.length - 1; i >= 0; i--) if (f(this[i])) { this.splice(i, 1); n++; } return n; });
    def(AP, '$RemoveRange', function (i, n) { this.splice(i, n); });
    def(AP, '$Insert', function (i, x) { if (i < 0 || i > this.length) throw err('ArgumentOutOfRangeException', 'Az index a tartományon kívül esett.'); this.splice(i, 0, x); });
    def(AP, '$Clear', function () { this.length = 0; });
    def(AP, '$Contains', function (x) { return this.includes(x); });
    def(AP, '$IndexOf', function (x) { return this.indexOf(x); });
    def(AP, '$LastIndexOf', function (x) { return this.lastIndexOf(x); });
    def(AP, '$Sort', function (f) { if (f && f.length === 2) this.sort((a, b) => f(a, b)); else this.sort(cmp); });
    def(AP, '$Reverse', function () { if (this instanceof CsList) { this.reverse(); return undefined; } return newList(this.slice().reverse()); });
    def(AP, '$Find', function (f) { const r = this.find(f); return r === undefined ? null : r; });
    def(AP, '$FindAll', function (f) { return newList(this.filter(x => f(x))); });
    def(AP, '$FindIndex', function (f) { return this.findIndex(x => f(x)); });
    def(AP, '$Exists', function (f) { return this.some(x => f(x)); });
    def(AP, '$ForEach', function (f) { for (const x of this) f(x); });
    def(AP, '$GetRange', function (i, n) { return newList(this.slice(i, i + n)); });
    def(AP, '$CopyTo', function (d) { this.forEach((x, i) => { d[i] = x; }); });
    def(AP, '$ToString', function () { return str(this); });
    def(AP, '$Equals', function (o) { return this === o; });
    def(AP, '$GetLength', function (d) { if (d === 0) return this.length; throw err('IndexOutOfRangeException', 'Az egydimenziós tömbnek csak 0. dimenziója van.'); });
    // LINQ
    const L = {
      Where(f) { return newList(toArr(this).filter((x, i) => f(x, i))); },
      Select(f) { return newList(toArr(this).map((x, i) => f(x, i))); },
      Count(f) { const a = toArr(this); return f ? a.filter(x => f(x)).length : a.length; },
      Sum(f) { let s = 0; for (const x of toArr(this)) s += f ? f(x) : (typeof x === 'string' ? x.charCodeAt(0) : x); return s; },
      Max(f) { const a = toArr(this); if (!a.length) throw err('InvalidOperationException', 'A sorozat nem tartalmaz elemeket. (Üres gyűjtemény maximuma nem értelmezett.)'); let m = f ? f(a[0]) : a[0]; for (const x of a) { const v = f ? f(x) : x; if (cmp(v, m) > 0) m = v; } return m; },
      Min(f) { const a = toArr(this); if (!a.length) throw err('InvalidOperationException', 'A sorozat nem tartalmaz elemeket. (Üres gyűjtemény minimuma nem értelmezett.)'); let m = f ? f(a[0]) : a[0]; for (const x of a) { const v = f ? f(x) : x; if (cmp(v, m) < 0) m = v; } return m; },
      MaxBy(f) { const a = toArr(this); if (!a.length) return null; let m = a[0]; for (const x of a) if (cmp(f(x), f(m)) > 0) m = x; return m; },
      MinBy(f) { const a = toArr(this); if (!a.length) return null; let m = a[0]; for (const x of a) if (cmp(f(x), f(m)) < 0) m = x; return m; },
      Average(f) { const a = toArr(this); if (!a.length) throw err('InvalidOperationException', 'A sorozat nem tartalmaz elemeket. (Üres gyűjtemény átlaga nem értelmezett.)'); let s = 0; for (const x of a) s += f ? f(x) : x; return s / a.length; },
      OrderBy(f) { return ordered(toArr(this), [{ f, d: 1 }]); },
      OrderByDescending(f) { return ordered(toArr(this), [{ f, d: -1 }]); },
      ThenBy(f) { return ordered(this.__src || toArr(this), (this.__keys || []).concat([{ f, d: 1 }])); },
      ThenByDescending(f) { return ordered(this.__src || toArr(this), (this.__keys || []).concat([{ f, d: -1 }])); },
      First(f) { const a = toArr(this); const r = f ? a.find(x => f(x)) : a[0]; if (r === undefined) throw err('InvalidOperationException', f ? 'Nincs a feltételnek megfelelő elem.' : 'A sorozat nem tartalmaz elemeket.'); return r; },
      FirstOrDefault(f) { const a = toArr(this); const r = f ? a.find(x => f(x)) : a[0]; return r === undefined ? null : r; },
      Last(f) { const a = toArr(this).filter(x => !f || f(x)); if (!a.length) throw err('InvalidOperationException', 'A sorozat nem tartalmaz elemeket.'); return a[a.length - 1]; },
      LastOrDefault(f) { const a = toArr(this).filter(x => !f || f(x)); return a.length ? a[a.length - 1] : null; },
      Single(f) { const a = toArr(this).filter(x => !f || f(x)); if (a.length !== 1) throw err('InvalidOperationException', 'A sorozat nem pontosan egy elemet tartalmaz.'); return a[0]; },
      Any(f) { const a = toArr(this); return f ? a.some(x => f(x)) : a.length > 0; },
      All(f) { return toArr(this).every(x => f(x)); },
      Distinct() { return newList([...new Set(toArr(this))]); },
      ToList() { return newList(toArr(this)); },
      ToArray() { return toArr(this).slice(); },
      Take(n) { return newList(toArr(this).slice(0, n)); },
      Skip(n) { return newList(toArr(this).slice(n)); },
      TakeWhile(f) { const r = []; for (const x of toArr(this)) { if (!f(x)) break; r.push(x); } return newList(r); },
      SkipWhile(f) { const a = toArr(this); let i = 0; while (i < a.length && f(a[i])) i++; return newList(a.slice(i)); },
      ElementAt(i) { const a = toArr(this); if (i < 0 || i >= a.length) throw err('ArgumentOutOfRangeException', 'Az index a tartományon kívül esett.'); return a[i]; },
      Concat(b) { return newList(toArr(this).concat(toArr(b))); },
      SequenceEqual(b) { const a = toArr(this), c = toArr(b); return a.length === c.length && a.every((x, i) => x === c[i]); },
      Aggregate(f, g) { const a = toArr(this); if (g) { let acc = f; for (const x of a) acc = g(acc, x); return acc; } let acc = a[0]; for (let i = 1; i < a.length; i++) acc = f(acc, a[i]); return acc; },
      GroupBy(f) {
        const m = new Map();
        for (const x of toArr(this)) { const k = f(x); if (!m.has(k)) { const g = new CsList(); g.Key = k; m.set(k, g); } m.get(k).push(x); }
        return newList([...m.values()]);
      },
      ToDictionary(kf, vf) { const d = new CsDict(); for (const x of toArr(this)) d.$Add(kf(x), vf ? vf(x) : x); return d; },
    };
    function ordered(src, keys) {
      const a = src.map((x, i) => [x, i]);
      a.sort((p, q) => { for (const k of keys) { const r = cmp(k.f(p[0]), k.f(q[0])) * k.d; if (r) return r; } return p[1] - q[1]; });
      const l = newList(a.map(p => p[0]));
      Object.defineProperty(l, '__src', { value: src }); Object.defineProperty(l, '__keys', { value: keys });
      return l;
    }
    for (const k in L) {
      def(AP, '$' + k, L[k]);
      def(SP, '$' + k, L[k]);
      def(CsDict.prototype, '$' + k, L[k]);
    }
    def(AP, '$Contains', function (x) { return this.includes(x); });
    def(AP, '$Reverse', function () { if (this instanceof CsList) { this.reverse(); return undefined; } return newList(this.slice().reverse()); });
    def(CsDict.prototype, '$Count', function (f) { const a = this.pairs(); return f ? a.filter(x => f(x)).length : a.length; });
    // string metódusok
    const chkStr = (s, i, n, nm) => { if (i < 0 || i > s.length || (n !== undefined && (n < 0 || i + n > s.length))) throw err('ArgumentOutOfRangeException', nm + ': a kezdőpozíció (' + i + ')' + (n !== undefined ? ' és a hossz (' + n + ')' : '') + ' túlmutat a szöveg végén (a szöveg hossza ' + s.length + ').'); };
    def(SP, '$Substring', function (i, n) { chkStr(String(this), i, n, 'Substring'); return n === undefined ? this.slice(i) : this.substr(i, n); });
    def(SP, '$Split', function (...a) {
      let seps = [], opt = 0;
      for (const x of a) { if (typeof x === 'number') opt = x; else if (Array.isArray(x)) seps.push(...x); else if (typeof x === 'string') seps.push(x); }
      let parts;
      if (!seps.length) parts = String(this).split(/[ \t\n\r]/);
      else { const re = new RegExp(seps.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')); parts = String(this).split(re); }
      if (opt & 2) parts = parts.map(s => s.trim());
      if (opt & 1) parts = parts.filter(s => s !== '');
      return parts;
    });
    def(SP, '$ToUpper', function () { return this.toUpperCase(); });
    def(SP, '$ToLower', function () { return this.toLowerCase(); });
    def(SP, '$ToUpperInvariant', function () { return this.toUpperCase(); });
    def(SP, '$ToLowerInvariant', function () { return this.toLowerCase(); });
    const trimRe = (chars, mode) => { const c = chars.map(x => x.replace(/[\]\\^-]/g, '\\$&')).join(''); return new RegExp(mode === 's' ? '^[' + c + ']+' : mode === 'e' ? '[' + c + ']+$' : '^[' + c + ']+|[' + c + ']+$', 'g'); };
    def(SP, '$Trim', function (...c) { return c.length ? this.replace(trimRe(c.flat(), 'b'), '') : this.trim(); });
    def(SP, '$TrimEnd', function (...c) { return c.length ? this.replace(trimRe(c.flat(), 'e'), '') : this.trimEnd(); });
    def(SP, '$TrimStart', function (...c) { return c.length ? this.replace(trimRe(c.flat(), 's'), '') : this.trimStart(); });
    def(SP, '$Replace', function (a, b) { if (a === '') throw err('ArgumentException', 'A keresett szöveg nem lehet üres.'); return this.split(a).join(str(b)); });
    def(SP, '$Contains', function (x) { return this.includes(x); });
    def(SP, '$StartsWith', function (x) { return this.startsWith(x); });
    def(SP, '$EndsWith', function (x) { return this.endsWith(x); });
    def(SP, '$IndexOf', function (x, s) { return this.indexOf(x, s || 0); });
    def(SP, '$IndexOfAny', function (xs) { let b = -1; for (const x of xs) { const i = this.indexOf(x); if (i >= 0 && (b < 0 || i < b)) b = i; } return b; });
    def(SP, '$LastIndexOf', function (x) { return this.lastIndexOf(x); });
    def(SP, '$PadLeft', function (n, c) { return this.padStart(n, c || ' '); });
    def(SP, '$PadRight', function (n, c) { return this.padEnd(n, c || ' '); });
    def(SP, '$Insert', function (i, s) { chkStr(String(this), i, undefined, 'Insert'); return this.slice(0, i) + s + this.slice(i); });
    def(SP, '$Remove', function (i, n) { chkStr(String(this), i, n, 'Remove'); return n === undefined ? this.slice(0, i) : this.slice(0, i) + this.slice(i + n); });
    def(SP, '$ToCharArray', function () { return Array.from(this); });
    def(SP, '$CompareTo', function (o) { return cmp(String(this), o); });
    def(SP, '$Equals', function (o) { return String(this) === o; });
    def(SP, '$ToString', function () { return String(this); });
    def(SP, '$GetHashCode', function () { let h = 0; for (const c of this) h = (h * 31 + c.charCodeAt(0)) | 0; return h; });
    def(SP, '$Contains', function (x) { return this.includes(x); });
    def(SP, '$Reverse', function () { return newList(Array.from(this).reverse()); });
    def(SP, '$Count', function (f) { const a = Array.from(this); return f ? a.filter(x => f(x)).length : a.length; });
    // szám, bool
    def(NP, '$ToString', function (f, c) { if (f && typeof f === 'object') { c = f; f = null; } let r = f ? fmtNum(Number(this), f) : str(Number(this)); if (c && c.__inv) r = r.replace(/\u00a0/g, ',').replace(/,(?=\d+$)/, '.').replace(/(\d),(\d+)$/, '$1.$2'); else if (c && !c.__inv) r = r.replace(/\.(?=\d+$)/, ','); return r; });
    def(NP, '$CompareTo', function (o) { return cmp(Number(this), o); });
    def(NP, '$Equals', function (o) { return Number(this) === o; });
    def(NP, '$GetHashCode', function () { return Number(this) | 0; });
    def(BP, '$ToString', function () { return this.valueOf() ? 'True' : 'False'; });
    def(BP, '$Equals', function (o) { return this.valueOf() === o; });
  }

  // ---------------- Futtatás ----------------
  function run(src, opts) {
    opts = opts || {};
    const files = Object.assign({}, opts.files || {});
    let compiled;
    try { compiled = compile(src, opts.trace); }
    catch (e) {
      if (e instanceof CompileError) return { ok: false, kind: 'compile', error: e.message, line: e.line, output: '', files };
      return { ok: false, kind: 'compile', error: 'Belső fordítási hiba: ' + e.message, line: 0, output: '', files };
    }
    const env = makeRuntime({ stdin: opts.stdin, files, maxSteps: opts.maxSteps, maxTrace: opts.maxTrace, echo: opts.echo });
    const h = env.helpers;
    const names = Object.keys(h);
    let lineVar = { v: 0 };
    const code = '"use strict";\nlet __L = 0;\ntry {\n' + compiled.js + '\n} catch (e) { e.__line = __L; throw e; }';
    let fn;
    try { fn = new Function('RT', ...names, code); }
    catch (e) { return { ok: false, kind: 'compile', error: 'Belső hiba a fordításban: ' + e.message, line: 0, output: '', files, js: compiled.js }; }
    try {
      fn(env.RT, ...names.map(n => h[n]));
    } catch (e0) {
      if (e0 && e0.__exit) return { ok: true, output: env.getOutput(), files: env.files };
      const e = wrapJsError(e0);
      const line = e0 && e0.__line;
      return { ok: false, kind: e.csType === 'Timeout' ? 'timeout' : 'runtime', exType: e.csType, error: e.message, line, output: env.getOutput(), files: env.files, js: compiled.js, trace: env.trace };
    }
    return { ok: true, output: env.getOutput(), files: env.files, js: compiled.js, trace: env.trace };
  }

  // ---------------- Kódelemzés (vezérlési szerkezetek) ----------------
  function analyze(src) {
    let ast;
    try { ast = parse(src); } catch (e) { return null; }
    const res = { for: [], foreach: [], while: [], do: [], if: [], else: [], elseif: [], switch: [], cond: [], method: [], cls: [], linq: [], list: 0, dict: 0, array: 0, maxDepth: 0, breakInLoop: [], streamReader: 0, readAll: 0, interp: 0, logical: 0, tryCatch: [], nestedLoops: [] };
    const LQ = new Set(['Where', 'Select', 'Count', 'Sum', 'Max', 'Min', 'Average', 'OrderBy', 'OrderByDescending', 'First', 'FirstOrDefault', 'Any', 'All', 'Distinct', 'GroupBy', 'ToList', 'Last', 'MaxBy', 'MinBy']);
    function w(n, depth, inLoop) {
      if (!n || typeof n !== 'object') return;
      if (Array.isArray(n)) { n.forEach(x => w(x, depth, inLoop)); return; }
      let d = depth, loop = inLoop;
      switch (n.k) {
        case 'For': res.for.push(n.line); d++; loop = true; break;
        case 'Foreach': res.foreach.push(n.line); d++; loop = true; break;
        case 'While': res.while.push(n.line); d++; loop = true; break;
        case 'DoWhile': res.do.push(n.line); d++; loop = true; break;
        case 'If': res.if.push(n.line); if (n.el) { if (n.el.k === 'If') res.elseif.push(n.el.line); else res.else.push(n.line); } break;
        case 'Switch': res.switch.push(n.line); break;
        case 'Cond': res.cond.push(n.line); break;
        case 'Method': case 'LocalFunc': if (n.name !== 'Main') res.method.push(n.name); break;
        case 'Class': if (!n.members.some(m => m.k === 'Method' && m.name === 'Main')) res.cls.push(n.name); break;
        case 'Break': if (inLoop) res.breakInLoop.push(n.line); break;
        case 'Try': res.tryCatch.push(n.line); break;
        case 'Interp': res.interp++; break;
        case 'Bin': if (n.op === '&&' || n.op === '||') res.logical++; break;
        case 'Call': if (n.f.k === 'Member' && LQ.has(n.f.name) && !(n.f.o.k === 'Id' && /^[A-Z]/.test(n.f.o.name) && ['Math', 'Console', 'File'].includes(n.f.o.name))) res.linq.push(n.f.name); if (n.f.k === 'Member' && n.f.name === 'ReadAllLines') res.readAll++; break;
        case 'New': { const nm = n.type.name; if (nm === 'List') res.list++; if (nm === 'Dictionary') res.dict++; if (nm === 'StreamReader') res.streamReader++; break; }
        case 'NewArr': res.array++; break;
      }
      if (d > res.maxDepth) res.maxDepth = d;
      if (d >= 2 && d > depth && depth >= 1) res.nestedLoops.push(n.line);
      for (const k in n) { if (k === 'line' || k === 'k') continue; const v = n[k]; if (v && typeof v === 'object') w(v, d, loop); }
    }
    w(ast, 0, false);
    return res;
  }

  return { run, compile, parse, analyze, CompileError };
})();
if (typeof module !== 'undefined') module.exports = CSharp;
// Kódcsengő: háttérszálban fut, hogy a végtelen ciklus se fagyassza le az oldalt.
if (typeof WorkerGlobalScope !== 'undefined') onmessage = e => { const r = CSharp.run(e.data, { maxSteps: 300000 }); postMessage({ ok: r.ok, ki: String(r.output || '').slice(0, 8000), kind: r.kind, hiba: r.error, sor: r.line }); };

