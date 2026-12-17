/* Föci-Pálya – 🧪 Labor (3D modellek, virtuális kísérletek) és 🎬 Videók (animált magyarázók).
   A motor (erettsegi-palya.js) a COURSE.routes-on keresztül hívja meg ezeket a nézeteket. */
(function () {
  'use strict';
  const C = window.COURSE;
  let CLEAN = [];
  const cleanup = () => { CLEAN.forEach(f => { try { f(); } catch (e) { } }); CLEAN = []; };
  C.onLeave = cleanup;

  const css = document.createElement('style');
  css.textContent = `
  .labgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:14px;margin-bottom:8px}
  .labcard{display:flex;flex-direction:column;gap:6px;padding:18px;border-radius:20px;color:#fff;text-decoration:none;min-height:140px;box-shadow:0 8px 20px rgba(0,0,0,.12);transition:transform .15s}
  .labcard:hover{transform:translateY(-3px)}
  .labcard .gi{font-size:38px}.labcard b{font-size:19px}.labcard span{font-weight:700;opacity:.93;line-height:1.35}
  .lab3d{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}
  @media(max-width:900px){.lab3d{grid-template-columns:1fr}}
  .stage{position:relative;border-radius:20px;overflow:hidden;background:radial-gradient(circle at 50% 40%,#1e2a44,#0b1020);height:min(70vh,560px);touch-action:none;cursor:grab}
  .stage canvas{display:block;width:100%;height:100%}
  .stage .hint{position:absolute;left:12px;bottom:10px;right:12px;color:#c5d0e6;font-size:13px;font-weight:700;pointer-events:none}
  .stage .tag{position:absolute;top:12px;left:12px;background:rgba(255,255,255,.92);color:#1c2333;border-radius:12px;padding:8px 12px;font-weight:800;max-width:70%;pointer-events:none}
  .parts{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
  .parts button,.parts a{border:2px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-weight:800;cursor:pointer;min-height:38px;font-size:14px}
  .parts button.on{border-color:var(--acc);background:var(--soft);color:var(--acc)}
  .parts i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px}
  .exp{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}
  @media(max-width:900px){.exp{grid-template-columns:1fr}}
  .cv{width:100%;border-radius:18px;background:#f8fbff;box-shadow:var(--sh);display:block}
  .ctrl{display:grid;gap:12px}
  .ctrl label{display:grid;gap:4px;font-weight:800;font-size:15px}
  .ctrl input[type=range]{width:100%;accent-color:var(--acc);height:28px}
  .ctrl select,.ctrl input[type=text]{font:inherit;font-size:16px;padding:10px;border-radius:12px;border:2px solid var(--line);background:#fff}
  .ctrl .val{color:var(--acc)}
  .qrow{display:flex;flex-wrap:wrap;gap:6px}
  .qrow button{border:2px solid var(--line);background:#fff;border-radius:999px;padding:6px 10px;font-weight:800;cursor:pointer;font-size:13px}
  .state{background:var(--soft);border-radius:14px;padding:12px 14px;font-weight:700}
  .mtab{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}
  .mtab th,.mtab td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left}
  .player{max-width:900px;margin:0 auto}
  .player .cv{background:#fff}
  .pbar{display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap}
  .pbar input[type=range]{flex:1;min-width:160px;accent-color:var(--acc)}
  .cap{margin-top:10px;background:#1f2937;color:#fff;border-radius:14px;padding:12px 16px;font-weight:700;min-height:56px}
  .chap{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
  .chap button{border:2px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-weight:800;cursor:pointer;font-size:13px}
  .chap button.on{border-color:var(--acc);color:var(--acc);background:var(--soft)}
  .qbox{margin-top:16px}
  .task{margin-top:16px}
  .task .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}
  .task input{font:inherit;font-size:18px;padding:10px 12px;border-radius:12px;border:2px solid var(--line);width:150px}
  `;
  document.head.appendChild(css);

  if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const nfs = x => Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const nf = (x, d) => (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toString().replace('.', ',');
  function fitCanvas(cv, ratio) {
    const dpr = Math.min(2, window.devicePixelRatio || 1); const w = cv.clientWidth || 600; const h = Math.round(w * ratio);
    cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx, w, h };
  }
  function loop(fn) { let id, last = performance.now(), on = true; const f = t => { if (!on) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; fn(dt, t / 1000); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); CLEAN.push(() => { on = false; cancelAnimationFrame(id); }); }
  const awarded = new Set();
  function award(api, key, n) { if (awarded.has(key)) return; awarded.add(key); api.addXP(n); api.toast('🧪 +' + n + ' XP – szép munka!'); }
  function head(title, sub, back) { return '<a class="btn sm ghost" href="' + (back || '#labor') + '">← ' + (back === '#videok' ? 'Videók' : 'Labor') + '</a><h1 style="margin:12px 0 4px">' + title + '</h1><p class="mut" style="margin-top:0">' + sub + '</p>'; }
  function quizBox(api, key, qs) {
    return { html: '<div class="card qbox" id="qb"><h3>✅ Ellenőrizd magad</h3>' + qs.map((q, i) => '<div style="margin:10px 0"><b>' + (i + 1) + '. ' + api.esc(q[0]) + '</b><div class="opts" style="margin-top:6px">' + api.shuf(q.slice(1).map((o, j) => [o, j])).map(([o, j]) => '<button class="opt" data-q="' + i + '" data-j="' + j + '">' + api.esc(o) + '</button>').join('') + '</div></div>').join('') + '</div>',
      bind() { const done = {}; $$('#qb .opt').forEach(b => b.onclick = () => { const i = b.dataset.q; if (done[i]) return; done[i] = 1; const ok = b.dataset.j === '0'; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $('#qb .opt[data-q="' + i + '"][data-j="0"]').classList.add('right'); if (Object.keys(done).length === qs.length) award(api, key, 15); }); } };
  }
  const ease = p => p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p);
  const lerp = (a, b, p) => a + (b - a) * p;
  function label(ctx, txt, x, y, size, col, align) { ctx.fillStyle = col || '#1c2333'; ctx.font = '800 ' + (size || 14) + 'px Nunito, sans-serif'; ctx.textAlign = align || 'left'; ctx.fillText(txt, x, y); ctx.textAlign = 'left'; }
  function arrow(ctx, x1, y1, x2, y2, c, wdt) { ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = wdt || 3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 12 * Math.cos(a - .4), y2 - 12 * Math.sin(a - .4)); ctx.lineTo(x2 - 12 * Math.cos(a + .4), y2 - 12 * Math.sin(a + .4)); ctx.fill(); }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

  // csillagászati segédek
  const decl = n => 23.44 * Math.sin(2 * Math.PI * (284 + n) / 365);
  function dayLen(lat, d) { const c = -Math.tan(lat * Math.PI / 180) * Math.tan(d * Math.PI / 180); if (c <= -1) return 24; if (c >= 1) return 0; return Math.acos(c) * 180 / Math.PI / 7.5; }
  const MON = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'], MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function dateOf(n) { let m = 0; while (n > MD[m]) { n -= MD[m]; m++; } return MON[m] + ' ' + n + '.'; }
  const hm = h => { h = ((h % 24) + 24) % 24; let H = Math.floor(h), M = Math.round((h - H) * 60); if (M === 60) { H = (H + 1) % 24; M = 0; } return H + ':' + String(M).padStart(2, '0'); };

  // ================= LABOR – áttekintés =================
  const MODELS3D = [
    ['foldgomb', '🌐', 'Földgömb és fokhálózat', 'Egyenlítő, térítők, sarkkörök, kezdő délkör – forgasd a ferde tengelyű Földet!', '#1864ab', '#4dabf7'],
    ['belso', '🥚', 'A Föld belső szerkezete', 'Kivágott Föld: kéreg, köpeny, külső és belső mag.', '#c92a2a', '#ffa94d'],
    ['evszak', '☀️', 'Keringés és évszakok', 'A Föld négy helyzete a Nap körül – ferde tengellyel.', '#e67700', '#ffd43b'],
    ['vulkan', '🌋', 'Rétegvulkán metszete', 'Magmakamra, kürtő, kráter, láva- és hamurétegek.', '#862e9c', '#f783ac'],
    ['lemez', '🧩', 'Alábukás (szubdukció)', 'Óceáni és szárazföldi lemez ütközése, árok, vulkán, földrengés.', '#2b8a3e', '#94d82d']
  ];
  const EXPS = [
    ['napmagassag', '📐', 'Napmagasság és nappalhossz', 'Állítsd a földrajzi szélességet és a dátumot!', '#e67700', '#ffc078'],
    ['idozona', '🕒', 'Időzónák és helyi idő', 'Forgasd a Földet, és számolj időeltolódást!', '#1864ab', '#74c0fc'],
    ['meretarany', '📏', 'Méretarány és távolság', 'Mérj távolságot Magyarország térképén!', '#c92a2a', '#ff8787'],
    ['klima', '📊', 'Klímadiagramok', 'Melyik éghajlati területhez tartozik? Találd ki!', '#0b7285', '#66d9e8'],
    ['korfa', '👥', 'Korfa-szimulátor', 'Termékenység és élettartam – hogyan változik a népesség?', '#5f3dc4', '#b197fc']
  ];
  function viewLab(app) {
    app.innerHTML = '<h1 style="margin-bottom:6px">🧪 Labor</h1><p class="mut" style="margin-top:0">Forgatható 3D modellek és virtuális kísérletek. Minden befejezett kísérlet és megvizsgált modell pontot ér. A vaktérképes gyakorlót a <a href="#terkep">🗺️ Térkép</a> menüben találod.</p>' +
      '<h2 class="sec">🧊 3D modellek</h2><div class="labgrid">' + MODELS3D.map(m => '<a class="labcard" href="#labor-3d-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">🔬 Virtuális kísérletek</h2><div class="labgrid">' + EXPS.map(m => '<a class="labcard" href="#labor-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>';
  }

  // ================= 3D =================
  function loadThree(cb, fail) {
    if (window.THREE) return cb();
    const s = document.createElement('script'); s.src = '../assets/vendor/three-0.149.min.js'; s.onload = cb; s.onerror = fail; document.head.appendChild(s);
  }
  // Földtextúra a Natural Earth szárazföldekből (ekvidisztáns hengervetület)
  let EARTHTEX = null;
  function earthCanvas() {
    if (EARTHTEX) return Promise.resolve(EARTHTEX);
    return window.FMAP.loadMap().then(W => {
      const cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024; const ctx = cv.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, '#1d4f8c'); g.addColorStop(.5, '#2b6cb0'); g.addColorStop(1, '#1d4f8c'); ctx.fillStyle = g; ctx.fillRect(0, 0, 2048, 1024);
      const pj = d3.geoEquirectangular().scale(2048 / (2 * Math.PI)).translate([1024, 512]);
      const path = d3.geoPath(pj, ctx);
      ctx.beginPath(); path(W.land); ctx.fillStyle = '#6fae5a'; ctx.fill();
      ctx.save(); ctx.beginPath(); path(W.land); ctx.clip();
      const yl = lat => 512 - lat / 90 * 512;
      ctx.fillStyle = 'rgba(222,196,120,.85)'; ctx.fillRect(0, yl(33), 2048, yl(14) - yl(33)); ctx.fillRect(0, yl(-18), 2048, yl(-30) - yl(-18));
      ctx.fillStyle = 'rgba(48,120,60,.55)'; ctx.fillRect(0, yl(8), 2048, yl(-8) - yl(8));
      ctx.fillStyle = '#f1f5f9'; ctx.fillRect(0, 0, 2048, yl(68)); ctx.fillRect(0, yl(-62), 2048, 1024 - yl(-62));
      ctx.restore();
      ctx.beginPath(); path(W.land); ctx.strokeStyle = 'rgba(30,60,30,.5)'; ctx.lineWidth = 1.2; ctx.stroke();
      EARTHTEX = cv; return cv;
    });
  }
  const PARTINFO = {
    foldgomb: [
      ['egyenlito', 'Egyenlítő (0°)', '#e03131', 'A leghosszabb szélességi kör (kb. 40 000 km); a Földet északi és déli félgömbre osztja.'],
      ['rak', 'Ráktérítő (é. sz. 23,5°)', '#f59f00', 'Itt delel a Nap merőlegesen a nyári napfordulón (jún. 21. körül).'],
      ['bak', 'Baktérítő (d. sz. 23,5°)', '#fab005', 'Itt delel a Nap merőlegesen a téli napfordulón (dec. 21. körül).'],
      ['esk', 'Északi sarkkör (66,5°)', '#74c0fc', 'Ettől északra van sarki nappal (nyáron) és sarki éjszaka (télen).'],
      ['dsk', 'Déli sarkkör (66,5°)', '#a5d8ff', 'Ettől délre fordul elő sarki nappal és sarki éjszaka.'],
      ['kezdo', 'Kezdő délkör (0°)', '#be4bdb', 'A londoni Greenwichen halad át; ettől mérjük a földrajzi hosszúságot keletre és nyugatra.'],
      ['datum', '180°-os délkör', '#f783ac', 'Nagyjából mentén húzódik a dátumválasztó vonal: átlépésekor a naptári nap változik.'],
      ['tengely', 'Forgástengely', '#f8f9fa', 'A Föld nyugatról keletre forog körülötte; kb. 23,5°-kal hajlik el a keringési sík merőlegesétől.'],
      ['hu', 'Magyarország', '#ff6b6b', 'Kb. é. sz. 45,7–48,6° és k. h. 16–23° között, az északi mérsékelt övezetben.']],
    belso: [
      ['kereg', 'Földkéreg', '#8d6e3f', 'A legkülső, szilárd réteg: óceáni kéreg 5–10 km, szárazföldi átlagosan 30–40 km vastag. (A modellben jóval vastagabbnak rajzoltuk.)'],
      ['kopeny', 'Földköpeny', '#e8590c', 'Kb. 2900 km mélységig. A felső részén a képlékeny asztenoszféra; lassú hőáramlás zajlik benne, ez mozgatja a kőzetlemezeket.'],
      ['kmag', 'Külső mag', '#fcc419', 'Kb. 2900–5100 km: folyékony vas és nikkel. Áramlása kelti a Föld mágneses terét.'],
      ['bmag', 'Belső mag', '#fff3bf', 'Kb. 5100–6370 km: a hatalmas nyomás miatt szilárd vas-nikkel, kb. 5000 °C.'],
      ['felszin', 'Felszín (szárazföldek, óceánok)', '#4dabf7', 'A földfelszín kb. 71%-át víz borítja.']],
    evszak: [
      ['nap', 'Nap', '#ffd43b', 'A Naprendszer központi csillaga; a Föld kb. 150 millió km-re kering körülötte (a modell nem méretarányos).'],
      ['palya', 'A Föld pályája', '#adb5bd', 'Enyhén elliptikus pálya, egy keringés kb. 365,25 nap. A Föld január elején van a legközelebb a Naphoz.'],
      ['mar', 'Március 21. – tavaszi napéjegyenlőség', '#69db7c', 'A Nap az Egyenlítő felett delel merőlegesen; mindenhol 12 órás a nappal.'],
      ['jun', 'Június 21. – nyári napforduló', '#ff8787', 'Az északi félgömb hajlik a Nap felé: a Nap a Ráktérítő felett delel. Nálunk a leghosszabb nappal.'],
      ['szep', 'Szeptember 23. – őszi napéjegyenlőség', '#ffa94d', 'A Nap ismét az Egyenlítő felett delel merőlegesen; mindenhol 12 órás a nappal.'],
      ['dec', 'December 21. – téli napforduló', '#74c0fc', 'A déli félgömb hajlik a Nap felé: a Nap a Baktérítő felett delel. Nálunk a legrövidebb nappal.'],
      ['tengely', 'Forgástengely', '#f8f9fa', 'Iránya keringés közben állandó (a Sarkcsillag felé mutat) – ezért változik, melyik félgömb kap több fényt.']],
    vulkan: [
      ['retegek', 'Láva- és hamurétegek', '#868e96', 'A rétegvulkán kúpját egymást váltó láva- és vulkáni hamurétegek építik fel.'],
      ['krater', 'Kráter', '#e03131', 'A kürtő tölcsér alakú felső vége; itt törnek a felszínre a vulkáni anyagok.'],
      ['kurto', 'Kürtő', '#ff6b6b', 'A magmakamrát a felszínnel összekötő csatorna.'],
      ['kamra', 'Magmakamra', '#fd7e14', 'A mélyben felhalmozódott olvadt kőzet (magma). Rétegvulkánoknál sűrű, gázdús, savanyú magma.'],
      ['mellek', 'Mellékkráter', '#d6336c', 'A vulkán oldalán nyíló kisebb kitörési pont.'],
      ['lava', 'Lávafolyás', '#ff922b', 'A felszínre jutott magma a láva; a lejtőn lefolyva megszilárdul.'],
      ['hamu', 'Hamufelhő', '#ced4da', 'Robbanásos kitöréskor gázok, hamu és kőzettörmelék lövell a magasba.'],
      ['kereg', 'Kőzetburok', '#8d6e3f', 'A szilárd kőzetburok, amelyen át a magma utat tör magának.']],
    lemez: [
      ['oceani', 'Óceáni lemez', '#495057', 'Vékonyabb, nagyobb sűrűségű (bazaltos) lemez – ezért bukik alá.'],
      ['szaraz', 'Szárazföldi lemez', '#a9714b', 'Vastagabb, kisebb sűrűségű (gránitos) lemez – fennmarad a felszínen.'],
      ['asztenoszfera', 'Asztenoszféra', '#f08c00', 'A felső köpeny képlékeny része; ezen mozognak a kőzetlemezek.'],
      ['arok', 'Mélytengeri árok', '#1c3d6e', 'Az alábukás helyén kialakuló, keskeny, nagyon mély mélyedés (pl. Perui-árok).'],
      ['ocean', 'Óceán', '#74c0fc', 'Az óceáni lemezt víz borítja.'],
      ['vulkan', 'Vulkáni hegység', '#862e9c', 'Az alábukó lemez megolvad, a felszálló magma vulkánokat épít (pl. Andok).'],
      ['magma', 'Felszálló magma', '#ff6b6b', 'Az alábukó lemezből felszabaduló víz miatt megolvadó köpenyanyag.'],
      ['rengés', 'Földrengésfészkek', '#fa5252', 'A lemezek súrlódása miatt a lebukó lemez mentén földrengések keletkeznek.'],
      ['mozgas', 'Lemezmozgás iránya', '#ffd43b', 'A két lemez egymás felé mozog (évente néhány cm).']]
  };
  function view3D(app, id, api) {
    const M = MODELS3D.find(m => m[0] === id); if (!M) { location.hash = '#labor'; return; }
    const P = PARTINFO[id];
    app.innerHTML = head(M[1] + ' ' + M[2], M[3]) + '<div class="lab3d"><div class="stage" id="stage"><div class="tag" id="tag">Koppints egy részre!</div><div class="hint">🖱️ Húzd: forgatás · görgő / két ujj: nagyítás · koppintás: részlet</div></div>' +
      '<aside class="card"><h3 id="pt">Részek</h3><div id="pi" class="mut">Koppints a modellen egy részre, vagy válassz a listából.</div><div class="parts">' + P.map(p => '<button data-p="' + p[0] + '"><i style="background:' + p[2] + '"></i>' + api.esc(p[1]) + '</button>').join('') + '</div><p class="mut" style="font-size:13px;margin-bottom:0">A modell leegyszerűsített, a méretarányok nem valósak.</p></aside></div>';
    const stage = $('#stage');
    loadThree(() => build3D(stage, id, P, api), () => { stage.innerHTML = '<p style="color:#fff;padding:20px">A 3D-könyvtár nem tölthető be.</p>'; });
  }
  function build3D(stage, id, P, api) {
    const T = window.THREE;
    let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { stage.insertAdjacentHTML('beforeend', '<p style="color:#fff;padding:60px 20px">Ez az eszköz nem támogatja a 3D megjelenítést (WebGL).</p>'); return; }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    stage.insertBefore(renderer.domElement, stage.firstChild);
    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(42, 1, 0.1, 300); cam.position.set(0, 0, 16);
    const amb = new T.AmbientLight(0xffffff, 0.55); scene.add(amb);
    const dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(5, 8, 10); scene.add(dl);
    const dl2 = new T.DirectionalLight(0x9db4ff, 0.35); dl2.position.set(-6, -4, -5); scene.add(dl2);
    const root = new T.Group(); scene.add(root);
    const col = k => (P.find(p => p[0] === k) || [0, 0, '#ccc'])[2];
    const mat = (k, o) => new T.MeshStandardMaterial(Object.assign({ color: col(k), roughness: .6, metalness: .05 }, o || {}));
    const tagged = [];
    const add = (mesh, k, parent) => { mesh.userData.part = k; (parent || root).add(mesh); tagged.push(mesh); return mesh; };
    const V = (x, y, z) => new T.Vector3(x, y, z);
    function cyl(a, b, r, m, k, parent) { const d = new T.Vector3().subVectors(b, a); const g = new T.CylinderGeometry(r, r, d.length(), 14); const mesh = new T.Mesh(g, m); mesh.position.copy(a).addScaledVector(d, .5); mesh.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); return add(mesh, k, parent); }
    function sph(p, r, m, k, parent) { const mesh = new T.Mesh(new T.SphereGeometry(r, 40, 24), m); mesh.position.copy(p); return add(mesh, k, parent); }
    // földrajzi koordináta → pont a gömbön (a three.js gömb UV-kiosztásával egyező)
    const LL = (lat, lon, r) => { const u = (lon + 180) / 360, v = (90 - lat) / 180; return V(-r * Math.cos(2 * Math.PI * u) * Math.sin(Math.PI * v), r * Math.cos(Math.PI * v), r * Math.sin(2 * Math.PI * u) * Math.sin(Math.PI * v)); };
    function ring(pts, r, m, k, parent) { return add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts, false), Math.max(64, pts.length * 2), r, 8, false), m), k, parent); }
    const latLine = (lat, R) => { const a = []; for (let lo = -180; lo <= 180; lo += 4) a.push(LL(lat, lo, R)); return a; };
    const lonLine = (lon, R) => { const a = []; for (let la = -90; la <= 90; la += 3) a.push(LL(la, lon, R)); return a; };
    const earthMesh = (r, parent, k) => {
      const m = new T.MeshStandardMaterial({ color: 0x3b82c4, roughness: .9 }); const e = new T.Mesh(new T.SphereGeometry(r, 64, 40), m);
      earthCanvas().then(cv => { const t = new T.CanvasTexture(cv); m.map = t; m.color.set(0xffffff); m.needsUpdate = true; }).catch(() => { });
      if (k) add(e, k, parent); else (parent || root).add(e); return e;
    };
    let rx = .25, ry = 0, auto = true, autoSpeed = .3, spinner = null;

    if (id === 'foldgomb') {
      const tilt = new T.Group(); tilt.rotation.z = -23.44 * Math.PI / 180; root.add(tilt);
      const globe = new T.Group(); tilt.add(globe); spinner = globe;
      earthMesh(4, globe);
      const R = 4.03;
      ring(latLine(0, R), .05, mat('egyenlito', { emissive: 0x550000 }), 'egyenlito', globe);
      ring(latLine(23.44, R), .04, mat('rak'), 'rak', globe); ring(latLine(-23.44, R), .04, mat('bak'), 'bak', globe);
      ring(latLine(66.56, R), .04, mat('esk'), 'esk', globe); ring(latLine(-66.56, R), .04, mat('dsk'), 'dsk', globe);
      ring(lonLine(0, R), .045, mat('kezdo'), 'kezdo', globe); ring(lonLine(180, R), .045, mat('datum'), 'datum', globe);
      cyl(V(0, -5.6, 0), V(0, 5.6, 0), .06, mat('tengely'), 'tengely', globe);
      const hp = LL(47.2, 19.4, 4.02); const hm = sph(hp, .16, mat('hu', { emissive: 0x661111 }), 'hu', globe);
      const lab = new T.Mesh(new T.ConeGeometry(.12, .6, 12), mat('hu')); lab.position.copy(LL(47.2, 19.4, 4.35)); lab.lookAt(0, 0, 0); lab.rotateX(-Math.PI / 2); add(lab, 'hu', globe);
      globe.rotation.y = -1.9; rx = .2; autoSpeed = 0; cam.position.z = 15;
    } else if (id === 'belso') {
      const layers = [['kereg', 6.37, 5.6], ['kopeny', 5.6, 3.47], ['kmag', 3.47, 1.22], ['bmag', 1.22, 0]];
      const cutM = (k) => mat(k, { side: T.DoubleSide });
      // külső felszín (Föld-textúra) kivágással
      const surf = new T.MeshStandardMaterial({ color: 0x3b82c4, roughness: .9, side: T.DoubleSide });
      const sg = new T.Mesh(new T.SphereGeometry(6.4, 64, 40, 0, Math.PI * 1.5), surf); add(sg, 'felszin');
      earthCanvas().then(cv => { const t = new T.CanvasTexture(cv); surf.map = t; surf.color.set(0xffffff); surf.needsUpdate = true; }).catch(() => { });
      layers.forEach(([k, ro, ri], i) => {
        if (k !== 'kereg') add(new T.Mesh(new T.SphereGeometry(ro, 48, 32, 0, Math.PI * 1.5), cutM(k)), k);
        // vágási lapok (félgyűrűk) a két síkban
        const g = ri > 0 ? new T.RingGeometry(ri, ro, 64, 1, Math.PI / 2, Math.PI) : new T.CircleGeometry(ro, 64, Math.PI / 2, Math.PI);
        const off = .004 * (i + 1);
        const a = new T.Mesh(g, cutM(k)); a.position.z = off; add(a, k);
        const b = new T.Mesh(g, cutM(k)); b.rotation.y = -Math.PI / 2; b.position.x = -off; add(b, k);
      });
      ry = Math.PI * .75; rx = .35; autoSpeed = .12; cam.position.z = 19;
    } else if (id === 'evszak') {
      scene.remove(dl); scene.remove(dl2); amb.intensity = .18;
      const sun = new T.Mesh(new T.SphereGeometry(1.6, 40, 24), new T.MeshBasicMaterial({ color: 0xffd43b })); add(sun, 'nap');
      const glow = new T.Mesh(new T.SphereGeometry(2.1, 32, 20), new T.MeshBasicMaterial({ color: 0xffa94d, transparent: true, opacity: .25 })); root.add(glow);
      const pl = new T.PointLight(0xffffff, 1.8, 0, 0); root.add(pl);
      const orbit = new T.Mesh(new T.TorusGeometry(7, .03, 8, 160), mat('palya', { emissive: 0x333333 })); orbit.rotation.x = Math.PI / 2; add(orbit, 'palya');
      const POS = [['dec', 0], ['mar', 90], ['jun', 180], ['szep', 270]];
      POS.forEach(([k, deg]) => {
        const th = deg * Math.PI / 180; const g = new T.Group(); g.position.set(7 * Math.cos(th), 0, -7 * Math.sin(th)); root.add(g);
        const tilt = new T.Group(); tilt.rotation.z = -23.44 * Math.PI / 180; g.add(tilt);
        const e = earthMesh(.85, tilt, k); e.rotation.y = deg / 50;
        cyl(V(0, -1.4, 0), V(0, 1.4, 0), .035, mat('tengely', { emissive: 0x777777 }), 'tengely', tilt);
        const mk = new T.Mesh(new T.TorusGeometry(1.05, .04, 8, 48), new T.MeshBasicMaterial({ color: col(k) })); mk.rotation.x = Math.PI / 2; g.add(mk);
      });
      rx = .45; autoSpeed = .08; cam.position.z = 21;
    } else if (id === 'vulkan') {
      const L = 1.5 * Math.PI;
      const slab = new T.Mesh(new T.BoxGeometry(15, 1.2, 15), mat('kereg', { transparent: true, opacity: .5 })); slab.position.y = -.62; add(slab, 'kereg');
      const cols = ['#5c5f66', '#ced4da', '#495057', '#adb5bd'];
      for (let i = 0; i < 4; i++) {
        const R = 6 - 1.25 * i, H = 4 - .75 * i, rt = .95;
        const prof = [new T.Vector2(.01, 0), new T.Vector2(R, 0), new T.Vector2(rt, H), new T.Vector2(.01, H)];
        const m = new T.MeshStandardMaterial({ color: cols[i], roughness: .85, side: T.DoubleSide });
        add(new T.Mesh(new T.LatheGeometry(prof, 64, 0, L), m), 'retegek');
        const sh = new T.Shape(); sh.moveTo(0, 0); sh.lineTo(R, 0); sh.lineTo(rt, H); sh.lineTo(0, H); sh.lineTo(0, 0);
        const off = .006 * (i + 1);
        const a = new T.Mesh(new T.ShapeGeometry(sh), m); a.rotation.y = -Math.PI / 2; a.position.x = -off; add(a, 'retegek');
        const sh2 = new T.Shape(); sh2.moveTo(0, 0); sh2.lineTo(-R, 0); sh2.lineTo(-rt, H); sh2.lineTo(0, H); sh2.lineTo(0, 0);
        const b = new T.Mesh(new T.ShapeGeometry(sh2), m); b.position.z = off; add(b, 'retegek');
      }
      cyl(V(0, -2.6, 0), V(0, 4.05, 0), .38, mat('kurto', { emissive: 0x661100 }), 'kurto');
      const rim = new T.Mesh(new T.TorusGeometry(.95, .14, 10, 40), mat('krater')); rim.rotation.x = Math.PI / 2; rim.position.y = 4.02; add(rim, 'krater');
      const ch = sph(V(0, -3.4, 0), 1, mat('kamra', { emissive: 0x7a2a00 }), 'kamra'); ch.scale.set(2.8, 1.05, 2.8);
      const vent = new T.Mesh(new T.ConeGeometry(.75, 1, 24), mat('mellek')); vent.position.set(0, 2.15, -3.4); add(vent, 'mellek');
      cyl(V(0, .6, 0), V(0, 2.4, -3.4), .16, mat('kurto', { emissive: 0x661100 }), 'kurto');
      const flow = [[1.0, 4.1], [1.8, 3.5], [3, 2.6], [4.2, 1.65], [5.3, .8], [6.4, .15]].map(([r, y]) => V(r * Math.sin(.9), y + .12, r * Math.cos(.9)));
      ring(flow, .2, mat('lava', { emissive: 0x803300 }), 'lava');
      const R0 = seeded(5);
      for (let i = 0; i < 16; i++) { const s = sph(V((R0() - .5) * 2.2 * (1 + i / 10), 5 + i * .22, (R0() - .5) * 2.2 * (1 + i / 10)), .55 + R0() * .5, mat('hamu', { transparent: true, opacity: .72 }), 'hamu'); s.userData.f = R0() * 6; }
      root.position.y = -1; ry = Math.PI / 4; rx = .3; autoSpeed = .12; cam.position.z = 20;
    } else if (id === 'lemez') {
      const box = (w, h, d, x, y, z, m, k) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return add(b, k); };
      box(18, 3, 6, 0, -4.2, 0, mat('asztenoszfera', { emissive: 0x4a2000, transparent: true, opacity: .8 }), 'asztenoszfera');
      box(9.5, .9, 6, -4.25, -2.25, 0, mat('oceani'), 'oceani');
      const sl = new T.Mesh(new T.BoxGeometry(6.5, .9, 6.08), mat('oceani')); sl.position.set(2.8, -3.75, 0); sl.rotation.z = -Math.atan2(3, 5.6); add(sl, 'oceani');
      box(8.2, 2.5, 6, 4.9, -1.05, 0, mat('szaraz'), 'szaraz');
      box(9.2, 1.7, 6, -4.4, -.95, 0, mat('ocean', { transparent: true, opacity: .5 }), 'ocean');
      const tr = new T.Shape(); tr.moveTo(-.9, -.1); tr.lineTo(.8, -.1); tr.lineTo(.35, -2.6); tr.lineTo(-.9, -.1);
      const tg = new T.Mesh(new T.ExtrudeGeometry(tr, { depth: 6, bevelEnabled: false }), mat('arok', { transparent: true, opacity: .85 })); tg.position.set(.2, 0, -3); add(tg, 'arok');
      const vc = new T.Mesh(new T.ConeGeometry(1.5, 2.2, 28), mat('vulkan')); vc.position.set(4.8, 1.3, 0); add(vc, 'vulkan');
      ring([V(3.9, -3.6, 3.06), V(4.3, -2.2, 3.06), V(4.7, -.6, 3.06), V(4.8, .3, 3.06), V(4.8, 2.3, 0)], .17, mat('magma', { emissive: 0x801010 }), 'magma');
      [[0.9, -2.75], [1.9, -3.2], [2.9, -3.75], [3.8, -4.3], [4.8, -4.85]].forEach(([x, y]) => sph(V(x, y + .5, 3.08), .16, mat('rengés', { emissive: 0x991111 }), 'rengés'));
      const ar = (from, dir) => { const a = new T.ArrowHelper(dir, from, 2.2, 0xffd43b, .6, .45); root.add(a); a.cone.userData.part = 'mozgas'; tagged.push(a.cone); a.line.userData.part = 'mozgas'; };
      ar(V(-6, -1.2, 3.3), V(1, 0, 0)); ar(V(7.5, .5, 3.3), V(-1, 0, 0));
      ry = -.35; rx = .22; autoSpeed = 0; cam.position.z = 19;
    }

    // --- interakció ---
    const baseDist = cam.position.z; let dist = baseDist;
    const ptrs = new Map(); let pinch0 = 0, dist0 = dist, moved = 0;
    const el = renderer.domElement;
    el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; auto = false; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = dist; } });
    el.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); if (ptrs.size === 1) { ry += dx * .01; rx = Math.max(-1.4, Math.min(1.4, rx + dy * .01)); } p.x = e.clientX; p.y = e.clientY; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) dist = Math.max(6, Math.min(40, dist0 * pinch0 / d)); } });
    const up = e => { if (ptrs.size === 1 && moved < 8) pick(e); ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
    el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(6, Math.min(40, dist * (e.deltaY > 0 ? 1.08 : .92))); }, { passive: false });
    const ray = new T.Raycaster(), mv = new T.Vector2();
    const seen = new Set();
    function select(k) {
      tagged.forEach(m => { const on = m.userData.part === k; if (m.material && m.material.emissive) { if (!m.userData.em0) m.userData.em0 = m.material.emissive.getHex(); m.material = m.material.clone(); m.material.emissive = new T.Color(on ? 0x555555 : m.userData.em0); } });
      const info = P.find(p => p[0] === k); if (!info) return;
      $('#tag').textContent = info[1]; $('#pt').textContent = info[1]; $('#pi').textContent = info[3];
      $$('.parts button').forEach(b => b.classList.toggle('on', b.dataset.p === k));
      seen.add(k); if (seen.size >= Math.min(P.length, 4)) award(api, '3d-' + id, 10);
    }
    function pick(e) { const r = el.getBoundingClientRect(); mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1; ray.setFromCamera(mv, cam); const hits = ray.intersectObjects(tagged, false); const hit = hits.find(h => !(h.object.material.opacity < .6)) || hits[0]; if (hit) select(hit.object.userData.part); }
    $$('.parts button').forEach(b => b.onclick = () => select(b.dataset.p));
    let first = true; const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); if (first && w / h < 1) { dist = baseDist * Math.min(1.7, 1.05 / (w / h)); cam.position.z = dist; } first = false; };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    loop((dt, t) => {
      if (auto) ry += dt * autoSpeed;
      if (spinner) spinner.rotation.y += dt * .25;
      if (id === 'vulkan') tagged.forEach(m => { if (m.userData.part === 'hamu') m.position.y += Math.sin(t + m.userData.f) * .002; });
      root.rotation.y = ry; root.rotation.x = rx; cam.position.z += (dist - cam.position.z) * .2; renderer.render(scene, cam);
    });
    CLEAN.push(() => { ro.disconnect(); renderer.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) o.material.map.dispose(); }); });
  }

  // ================= KÍSÉRLETEK =================
  function expShell(app, api, title, sub, ctrlHTML, ratio) {
    app.innerHTML = head(title, sub) + '<div class="exp"><div><canvas class="cv" id="cv"></canvas><div class="state" id="st" style="margin-top:12px"></div></div><aside class="card ctrl" id="ctrl">' + ctrlHTML + '</aside></div><div id="extra"></div>';
    const cv = $('#cv'); let g = fitCanvas(cv, ratio);
    const ro = new ResizeObserver(() => { g = fitCanvas(cv, ratio); }); ro.observe(cv); CLEAN.push(() => ro.disconnect());
    return () => g;
  }
  const slider = (id, label, min, max, step, val, unit) => '<label>' + label + ': <span class="val" id="' + id + 'v">' + val + (unit || '') + '</span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';
  const latTxt = l => l === 0 ? '0° (Egyenlítő)' : (l > 0 ? 'é. sz. ' : 'd. sz. ') + nf(Math.abs(l), 1) + '°';

  // --- Napmagasság és nappalhossz ---
  function expSun(app, api) {
    const G = expShell(app, api, '📐 Napmagasság és nappalhossz', 'Hogyan függ a delelő Nap magassága és a nappalok hossza a földrajzi szélességtől és az évszaktól?',
      slider('lat', 'Földrajzi szélesség', -90, 90, .5, 47.5, '') + '<div class="qrow"><button data-l="47.5">Budapest</button><button data-l="0">Egyenlítő</button><button data-l="23.5">Ráktérítő</button><button data-l="66.5">Sarkkör</button><button data-l="80">é. sz. 80°</button><button data-l="-33.9">Fokváros</button></div>' +
      slider('nap', 'Dátum (az év napja)', 1, 365, 1, 172, '') + '<div class="qrow"><button data-n="80">márc. 21.</button><button data-n="172">jún. 21.</button><button data-n="266">szept. 23.</button><button data-n="355">dec. 21.</button></div>', .62);
    let lat = 47.5, n = 172; const tried = new Set();
    const upd = () => { lat = +$('#lat').value; n = +$('#nap').value; $('#latv').textContent = latTxt(lat); $('#napv').textContent = dateOf(n); tried.add(Math.round(lat) + '/' + n); if (tried.size >= 6) award(api, 'sun', 10); };
    $('#lat').oninput = upd; $('#nap').oninput = upd;
    $$('[data-l]').forEach(b => b.onclick = () => { $('#lat').value = b.dataset.l; upd(); });
    $$('[data-n]').forEach(b => b.onclick = () => { $('#nap').value = b.dataset.n; upd(); });
    upd();
    loop(() => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const d = decl(n), hgt = 90 - Math.abs(lat - d), dl = dayLen(lat, d);
      const sunSouth = lat >= d;
      // bal: égbolt, horizont
      const cx = w * .3, gy = h * .72, R = Math.min(w * .26, h * .58);
      const sky = ctx.createLinearGradient(0, gy - R, 0, gy); sky.addColorStop(0, hgt > 0 ? '#a5d8ff' : '#1c2b4a'); sky.addColorStop(1, hgt > 0 ? '#e7f5ff' : '#364fc7');
      ctx.fillStyle = sky; ctx.beginPath(); ctx.arc(cx, gy, R, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#8ce99a'; ctx.fillRect(cx - R - 10, gy, 2 * R + 20, 10); ctx.fillStyle = '#2f9e44'; ctx.fillRect(cx - R - 10, gy + 10, 2 * R + 20, 4);
      label(ctx, sunSouth ? 'É' : 'D', cx - R - 4, gy + 34, 15, '#495057', 'center'); label(ctx, sunSouth ? 'D' : 'É', cx + R + 4, gy + 34, 15, '#495057', 'center');
      ctx.fillStyle = '#1c2333'; ctx.beginPath(); ctx.arc(cx, gy - 9, 5, 0, 7); ctx.fill(); ctx.fillRect(cx - 2, gy - 6, 4, 6);
      if (hgt > 0) {
        const a = hgt * Math.PI / 180; const sx = cx + Math.cos(a) * R * .86, sy = gy - Math.sin(a) * R * .86;
        ctx.strokeStyle = 'rgba(245,159,0,.7)'; ctx.setLineDash([6, 5]); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, gy); ctx.lineTo(sx, sy); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle = '#e8590c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, gy, 44, -a, 0); ctx.stroke();
        label(ctx, nf(hgt, 1) + '°', cx + 50, gy - 10, 16, '#e8590c');
        const gl = ctx.createRadialGradient(sx, sy, 2, sx, sy, 30); gl.addColorStop(0, '#fff3bf'); gl.addColorStop(1, 'rgba(255,212,59,0)'); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(sx, sy, 30, 0, 7); ctx.fill();
        ctx.fillStyle = '#fcc419'; ctx.beginPath(); ctx.arc(sx, sy, 13, 0, 7); ctx.fill();
      } else label(ctx, '🌙 A Nap delelésekor is a horizont alatt van', cx, gy - R * .5, 14, '#fff', 'center');
      label(ctx, 'Delelési napmagasság', cx, 22, 15, '#1c2333', 'center');
      // jobb: 24 órás sáv
      const bx = w * .6, bw = w * .36, by = h * .12;
      label(ctx, 'A nappal hossza: ' + Math.floor(dl) + ' óra ' + Math.round((dl % 1) * 60) + ' perc', bx, by - 6, 15);
      ctx.fillStyle = '#343a40'; rr(ctx, bx, by + 4, bw, 26, 8); ctx.fill();
      ctx.fillStyle = '#ffd43b'; const x0 = bx + bw * (12 - dl / 2) / 24; rr(ctx, x0, by + 4, bw * dl / 24, 26, 8); ctx.fill();
      [0, 6, 12, 18, 24].forEach(hh => label(ctx, hh + 'h', bx + bw * hh / 24, by + 46, 11, '#495057', 'center'));
      // éves görbe
      const gy0 = h * .45, gh = h * .45, gx = bx, gw = bw;
      ctx.strokeStyle = '#dee2e6'; ctx.lineWidth = 1; [0, 12, 24].forEach(v => { const y = gy0 + gh - gh * v / 24; ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); label(ctx, v + 'h', gx - 6, y + 4, 11, '#868e96', 'right'); });
      ctx.strokeStyle = '#1971c2'; ctx.lineWidth = 2.5; ctx.beginPath();
      for (let i = 1; i <= 365; i += 2) { const x = gx + gw * (i - 1) / 364, y = gy0 + gh - gh * dayLen(lat, decl(i)) / 24; i === 1 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
      const mx = gx + gw * (n - 1) / 364, my = gy0 + gh - gh * dl / 24; ctx.fillStyle = '#e8590c'; ctx.beginPath(); ctx.arc(mx, my, 6, 0, 7); ctx.fill();
      ['jan', 'ápr', 'júl', 'okt'].forEach((m, i) => label(ctx, m, gx + gw * i / 4 + 4, gy0 + gh + 16, 11, '#868e96'));
      label(ctx, 'A nappal hossza az év során', gx, gy0 - 8, 13, '#495057');
      const polar = dl >= 24 ? ' · ☀️ sarki nappal' : dl <= 0 ? ' · 🌙 sarki éjszaka' : '';
      $('#st').innerHTML = api.inl(latTxt(lat) + ', ' + dateOf(n) + ' – a Nap merőlegesen delel: **' + latTxt(Math.round(d * 10) / 10) + '**. Delelési napmagasság: **' + (hgt > 0 ? nf(hgt, 1) + '°' : 'nem kel fel') + '**, nappal: **' + hm(dl).replace(':', ' óra ') + ' perc**' + polar + '.');
    });
    const q = quizBox(api, 'sun-q', [
      ['Mekkora Budapesten (é. sz. 47,5°) a delelési napmagasság a nyári napfordulón?', 'kb. 66°', 'kb. 90°', 'kb. 42,5°', 'kb. 19°'],
      ['Hol delel a Nap merőlegesen december 21-én?', 'a Baktérítő felett', 'a Ráktérítő felett', 'az Egyenlítő felett', 'a déli sarkkörön'],
      ['Milyen hosszú a nappal az Egyenlítőn egész évben?', 'kb. 12 óra', 'kb. 24 óra', 'kb. 6 óra', 'évszakonként 8 és 16 óra között']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Időzónák ---
  const CITIES = [['Budapest', 19.04, 47.5, 1], ['London', -0.12, 51.5, 0], ['New York', -74.0, 40.7, -5], ['Los Angeles', -118.25, 34.05, -8], ['Rio de Janeiro', -43.2, -22.9, -3], ['Moszkva', 37.62, 55.75, 3],
    ['Kairó', 31.24, 30.04, 2], ['Mumbai', 72.88, 19.08, 5.5], ['Peking', 116.4, 39.9, 8], ['Tokió', 139.7, 35.7, 9], ['Sydney', 151.2, -33.87, 10]];
  function expZone(app, api) {
    const G = expShell(app, api, '🕒 Időzónák és helyi idő', 'A Föld 24 óra alatt 360°-ot fordul: 15° = 1 óra, 1° = 4 perc. A zónaidő egy időzónán belül egységes.',
      slider('utc', 'Greenwichi idő (UTC)', 0, 23.75, .25, 12, '') + '<p class="mut" style="margin:0;font-size:14px">A zónaidők téli (normál) időszámítás szerint értendők. A sötét sáv az éjszakás félgömb.</p><div id="ztab"></div>', .55);
    let utc = 12, land = null;
    window.FMAP.loadMap().then(W => { land = W.land; }).catch(() => { });
    const upd = () => { utc = +$('#utc').value; $('#utcv').textContent = hm(utc);
      $('#ztab').innerHTML = '<table class="mtab"><tr><th>Város</th><th>Zónaidő</th><th>Helyi idő</th></tr>' + CITIES.map(c => { const z = utc + c[3], dd = z >= 24 ? ' (+1 nap)' : z < 0 ? ' (−1 nap)' : ''; return '<tr><td>' + c[0] + '</td><td><b>' + hm(z) + '</b>' + dd + '</td><td>' + hm(utc + c[1] / 15) + '</td></tr>'; }).join('') + '</table>'; };
    $('#utc').oninput = upd; upd();
    let off = null;
    loop(() => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const X = lo => (lo + 180) / 360 * w, Y = la => (90 - la) / 180 * h;
      ctx.fillStyle = '#cfe6fb'; ctx.fillRect(0, 0, w, h);
      for (let z = 0; z < 24; z++) { if (z % 2) { ctx.fillStyle = 'rgba(25,113,194,.08)'; ctx.fillRect(X(-187.5 + z * 15), 0, w / 24, h); } }
      if (land && window.d3) {
        if (!off || off.width !== Math.round(w)) { off = document.createElement('canvas'); off.width = Math.round(w); off.height = Math.round(h); const c2 = off.getContext('2d'); const pj = d3.geoEquirectangular().scale(w / (2 * Math.PI)).translate([w / 2, h / 2]); c2.beginPath(); d3.geoPath(pj, c2)(land); c2.fillStyle = '#e9e3cf'; c2.fill(); c2.strokeStyle = '#a69f88'; c2.lineWidth = .6; c2.stroke(); }
        ctx.drawImage(off, 0, 0, w, h);
      }
      // éjszaka: a Nap delelése az UTC alapján (a napéjegyenlőség egyszerűsítésével)
      const sub = (12 - utc) * 15; ctx.fillStyle = 'rgba(16,24,48,.42)';
      [sub + 90, sub + 90 - 360].forEach(a => ctx.fillRect(X(a), 0, w / 2, h));
      const sx = X(((sub + 540) % 360) - 180);
      ctx.fillStyle = '#fcc419'; ctx.beginPath(); ctx.arc(sx, h * .5, 9, 0, 7); ctx.fill(); label(ctx, '☀ dél', sx, h * .5 - 14, 12, '#e67700', 'center');
      ctx.strokeStyle = '#be4bdb'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(X(0), 0); ctx.lineTo(X(0), h); ctx.stroke(); ctx.setLineDash([]);
      label(ctx, 'Greenwich', X(0) + 4, 14, 11, '#9c36b5');
      CITIES.forEach(c => { const x = X(c[1]), y = Y(c[2]); ctx.fillStyle = '#e03131'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); const z = utc + c[3]; ctx.font = '800 11px Nunito,sans-serif'; const t = c[0] + ' ' + hm(z); const tw = ctx.measureText(t).width; ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.fillRect(Math.min(x + 5, w - tw - 8), y - 11, tw + 6, 15); label(ctx, t, Math.min(x + 8, w - tw - 5), y + 1, 11); });
      $('#st').innerHTML = api.inl('Greenwichben **' + hm(utc) + '** van. Budapesten (zónaidő: UTC+1) **' + hm(utc + 1) + '**, Tokióban **' + hm(utc + 9) + '**, New Yorkban **' + hm(utc - 5) + '**. Kelet felé haladva órával előre kell állítani, nyugat felé vissza.');
    });
    // feladat-generátor
    let task;
    const newTask = () => {
      let a, b, ta; do { a = (Math.floor(Math.random() * 30) - 10) * 5; b = (Math.floor(Math.random() * 60) - 30) * 5; ta = 6 + Math.floor(Math.random() * 12); } while (a === b || ta + (b - a) / 15 < 0 || ta + (b - a) / 15 >= 24);
      const lt = v => v === 0 ? '0°' : v > 0 ? 'k. h. ' + v + '°' : 'ny. h. ' + (-v) + '°';
      task = { ans: ta + (b - a) / 15, q: 'Egy helyen (' + lt(a) + ') a helyi idő **' + ta + ':00**. Mennyi ugyanekkor a helyi idő a ' + lt(b) + '-on?', sol: 'Különbség: ' + Math.abs(b - a) + '° × 4 perc = ' + Math.abs(b - a) * 4 + ' perc = ' + hm(Math.abs(b - a) / 15).replace(':', ' óra ') + ' perc. ' + (b > a ? 'Keletebbre később van → hozzáadjuk.' : b < a ? 'Nyugatabbra korábban van → levonjuk.' : 'Azonos délkör.') };
      $('#tq').innerHTML = api.inl(task.q); $('#tans').value = ''; $('#tres').innerHTML = '';
    };
    $('#extra').innerHTML = '<div class="card task"><h3>✍️ Számold ki!</h3><p id="tq"></p><div class="row"><input id="tans" placeholder="óó:pp" inputmode="numeric" aria-label="Válasz"><button class="btn pri" id="tok">Ellenőrzés</button><button class="btn" id="tnew">Új feladat</button></div><div id="tres" style="margin-top:10px"></div></div>';
    let good = 0;
    $('#tok').onclick = () => {
      const m = /^(\d{1,2})[:.,\s]?(\d{2})?$/.exec($('#tans').value.trim()); if (!m) { $('#tres').innerHTML = '<span style="color:var(--bad)">Írd be így: 14:20</span>'; return; }
      const v = +m[1] + (+(m[2] || 0)) / 60; const want = ((task.ans % 24) + 24) % 24; const ok = Math.abs(v - want) < .01;
      $('#tres').innerHTML = (ok ? '<b style="color:var(--ok)">✔ Helyes!</b> ' : '<b style="color:var(--bad)">✘ A helyes válasz: ' + hm(task.ans) + '.</b> ') + api.esc(task.sol);
      if (ok && ++good === 2) award(api, 'zone', 15);
    };
    $('#tnew').onclick = newTask; newTask();
  }

  // --- Méretarány ---
  function expScale(app, api) {
    app.innerHTML = head('📏 Méretarány és távolság', 'Koppints két városra a térképen! Kiszámoljuk a légvonalbeli távolságot és azt, hány cm ez különböző méretarányú térképeken.') +
      '<div class="exp"><div><div class="mapwrap" id="mw"><div class="ld">Térkép betöltése…</div></div><div class="state" id="st" style="margin-top:12px">Válassz ki két várost!</div></div><aside class="card ctrl"><label>Méretarány<select id="sc"><option value="500000">1 : 500 000</option><option value="1000000" selected>1 : 1 000 000</option><option value="2000000">1 : 2 000 000</option><option value="5000000">1 : 5 000 000</option></select></label><div id="calc" class="mut">Az eredmény itt jelenik meg.</div></aside></div><div id="extra"></div>';
    let sel = [], map = null;
    const km = (a, b) => d3.geoDistance(a.ll, b.ll) * 6371;
    const show = () => {
      const s = +$('#sc').value;
      if (sel.length < 2) { $('#calc').innerHTML = sel.length ? 'Első pont: <b>' + sel[0].n + '</b>. Koppints a második városra!' : 'Koppints két városra!'; return; }
      const d = km(sel[0], sel[1]), cm = Math.round(d) * 100000 / s;
      $('#calc').innerHTML = '<b>' + sel[0].n + ' – ' + sel[1].n + '</b><br>Légvonalban: <b>' + nf(d, 0) + ' km</b><br><br>Átváltás: ' + nf(d, 0) + ' km = ' + nfs(Math.round(d) * 100000) + ' cm<br>Térképen: ' + nfs(Math.round(d) * 100000) + ' cm ÷ ' + nfs(s) + ' = <b>' + nf(cm, 1) + ' cm</b>' +
        '<br><br><span class="mut">Fordítva: 1 cm a térképen = ' + nf(s / 100000, 0) + ' km.</span>';
      $('#st').innerHTML = api.inl('Mért szakasz: **' + sel[0].n + ' – ' + sel[1].n + '**, kb. ' + nf(d, 0) + ' km. 1 : ' + nfs(s) + ' méretarányú térképen ez **' + nf(cm, 1) + ' cm**.');
      award(api, 'scale', 5);
    };
    $('#sc').onchange = show;
    window.FMAP.loadMap().then(W => {
      map = window.FMAP.Map($('#mw'), 'hu', W, { onTap: p => {
        const f = map.hit(p, map.FS.filter(x => x.k === 'varos'), 24); if (!f) return;
        if (sel.length >= 2) sel = []; if (sel[0] === f) return; sel.push(f);
        map.clearMarks(); sel.forEach(x => map.mark(x, 'ok'));
        if (sel.length === 2) $('#mk', map.el).insertAdjacentHTML('beforeend', '<path d="M' + sel[0].xy.join(',') + 'L' + sel[1].xy.join(',') + '" stroke="#e8590c" stroke-width="3" stroke-dasharray="8 6" vector-effect="non-scaling-stroke"/>');
        show();
      } });
      $$('.m-pt', map.el).forEach(p => { if (map.FS[p.dataset.f].k !== 'varos') p.style.display = 'none'; });
      map.labels(map.FS.filter(f => f.k === 'varos'));
      // feladat
      let task, good = 0;
      const cities = map.FS.filter(f => f.k === 'varos');
      const newTask = () => {
        let a, b; do { a = cities[Math.floor(Math.random() * cities.length)]; b = cities[Math.floor(Math.random() * cities.length)]; } while (a === b || km(a, b) < 40);
        const s = [500000, 1000000, 2000000, 5000000][Math.floor(Math.random() * 4)];
        const cm = Math.round(km(a, b) * 100000 / s * 10) / 10;
        task = { ans: cm * s / 100000, s, cm };
        $('#tq').innerHTML = api.inl('Egy **1 : ' + nfs(s) + '** méretarányú térképen ' + a.n + ' és ' + b.n + ' távolsága **' + nf(cm, 1) + ' cm**. Hány km a valóságban?'); $('#tans').value = ''; $('#tres').innerHTML = '';
      };
      $('#extra').innerHTML = '<div class="card task"><h3>✍️ Számold ki!</h3><p id="tq"></p><div class="row"><input id="tans" placeholder="km" inputmode="decimal" aria-label="Válasz km-ben"><button class="btn pri" id="tok">Ellenőrzés</button><button class="btn" id="tnew">Új feladat</button></div><div id="tres" style="margin-top:10px"></div></div>';
      $('#tok').onclick = () => {
        const v = parseFloat($('#tans').value.replace(',', '.')); if (isNaN(v)) return;
        const ok = Math.abs(v - task.ans) <= Math.max(1, task.ans * .01);
        $('#tres').innerHTML = (ok ? '<b style="color:var(--ok)">✔ Helyes!</b> ' : '<b style="color:var(--bad)">✘ A helyes válasz: ' + nf(task.ans, 1) + ' km.</b> ') + nf(task.cm, 1) + ' cm × ' + nfs(task.s) + ' = ' + nfs(task.cm * task.s) + ' cm = ' + nf(task.ans, 1) + ' km.';
        if (ok && ++good === 2) award(api, 'scale-t', 15);
      };
      $('#tnew').onclick = newTask; newTask();
    }).catch(() => { $('#mw').innerHTML = '<div class="ld" style="position:static;padding:30px">A térkép nem tölthető be.</div>'; });
  }

  // --- Klímadiagramok (kerekített sokéves átlagok) ---
  const CLIM = [
    ['Manaus (Brazília)', 'egyenlítői öv', [26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 27, 27], [260, 290, 310, 290, 220, 110, 90, 60, 80, 110, 170, 220]],
    ['Niamey (Niger)', 'átmeneti (szavanna) öv', [25, 28, 32, 35, 34, 32, 29, 28, 29, 31, 29, 26], [0, 0, 3, 7, 35, 70, 140, 190, 90, 15, 0, 0]],
    ['Kairó (Egyiptom)', 'térítői öv (sivatag)', [14, 15, 18, 22, 25, 27, 28, 28, 26, 24, 19, 15], [5, 4, 4, 1, 0, 0, 0, 0, 0, 1, 3, 5]],
    ['Mumbai (India)', 'monszun vidék', [24, 25, 27, 29, 30, 29, 28, 28, 28, 29, 28, 26], [1, 0, 0, 0, 10, 500, 840, 560, 330, 70, 10, 2]],
    ['Róma (Olaszország)', 'mediterrán terület', [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9], [80, 75, 60, 60, 35, 20, 15, 25, 70, 110, 110, 90]],
    ['London (Egyesült Királyság)', 'óceáni terület', [5, 5, 7, 9, 13, 16, 18, 18, 15, 12, 8, 6], [55, 41, 42, 44, 49, 45, 45, 50, 49, 69, 59, 55]],
    ['Budapest', 'mérsékelten szárazföldi terület', [-1, 1, 6, 12, 17, 20, 22, 22, 17, 11, 5, 0], [37, 32, 32, 42, 62, 63, 45, 50, 42, 39, 55, 45]],
    ['Jakutszk (Oroszország)', 'hideg mérsékelt öv (tajga)', [-38, -34, -21, -6, 6, 15, 19, 15, 6, -8, -28, -37], [10, 8, 7, 10, 20, 35, 40, 40, 25, 18, 15, 11]],
    ['Utqiagvik (Alaszka)', 'sarkköri öv (tundra)', [-25, -27, -26, -18, -6, 2, 5, 4, -1, -9, -18, -23], [4, 4, 3, 3, 4, 8, 25, 27, 17, 11, 6, 4]]
  ];
  function expClim(app, api) {
    const G = expShell(app, api, '📊 Klímadiagramok', 'Oszlop: havi csapadék (mm), vonal: havi középhőmérséklet (°C). Ismerd fel az éghajlati területeket!',
      '<label>Mód<select id="md"><option value="guess">🎯 Találd ki!</option><option value="look">🔍 Nézegetés</option></select></label><label id="cl">Állomás<select id="ct">' + CLIM.map((c, i) => '<option value="' + i + '">' + c[0] + '</option>').join('') + '</select></label><div id="gq"></div>', .62);
    let cur = 0, hidden = true, good = 0, round = 0;
    const stats = c => { const t = c[2], p = c[3]; const avg = t.reduce((a, b) => a + b, 0) / 12, amp = Math.max(...t) - Math.min(...t), sum = p.reduce((a, b) => a + b, 0); return { avg, amp, sum }; };
    const guess = () => {
      cur = Math.floor(Math.random() * CLIM.length); hidden = true; round++;
      const opts = api.shuf([CLIM[cur][1]].concat(api.shuf(CLIM.filter((c, i) => i !== cur).map(c => c[1])).slice(0, 3)));
      $('#gq').innerHTML = '<b>Melyik éghajlati területé ez a diagram?</b><div class="opts" style="margin-top:8px">' + opts.map(o => '<button class="opt" data-o="' + api.esc(o) + '">' + api.esc(o) + '</button>').join('') + '</div><div id="gr" style="margin-top:8px"></div>';
      $$('#gq .opt').forEach(b => b.onclick = () => { if (!hidden) return; hidden = false; const ok = b.dataset.o === CLIM[cur][1]; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $$('#gq .opt').find(x => x.dataset.o === CLIM[cur][1]).classList.add('right'); if (ok && ++good === 3) award(api, 'clim', 15); $('#gr').innerHTML = '<b>' + CLIM[cur][0] + '</b> – ' + CLIM[cur][1] + '<br><button class="btn pri" id="gn" style="margin-top:8px">Következő ➜</button>'; $('#gn').onclick = guess; });
    };
    const mode = () => { if ($('#md').value === 'guess') { $('#cl').style.display = 'none'; guess(); } else { $('#cl').style.display = ''; hidden = false; cur = +$('#ct').value; $('#gq').innerHTML = ''; } };
    $('#md').onchange = mode; $('#ct').onchange = () => { cur = +$('#ct').value; }; mode();
    loop(() => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const c = CLIM[cur], L = 46, Rm = 50, top = 34, bot = h - 34, gw = w - L - Rm, bw = gw / 12;
      const tMin = -40, tMax = 40, pMax = Math.max(160, Math.ceil(Math.max(...c[3]) / 100) * 100);
      const yT = v => bot - (v - tMin) / (tMax - tMin) * (bot - top), yP = v => bot - v / pMax * (bot - top);
      ctx.strokeStyle = '#e9ecef'; ctx.lineWidth = 1;
      for (let v = tMin; v <= tMax; v += 10) { ctx.beginPath(); ctx.moveTo(L, yT(v)); ctx.lineTo(L + gw, yT(v)); ctx.stroke(); label(ctx, v + '°', L - 6, yT(v) + 4, 11, '#c92a2a', 'right'); label(ctx, Math.round((v - tMin) / (tMax - tMin) * pMax), L + gw + 6, yT(v) + 4, 11, '#1971c2'); }
      ctx.strokeStyle = '#adb5bd'; ctx.beginPath(); ctx.moveTo(L, yT(0)); ctx.lineTo(L + gw, yT(0)); ctx.stroke();
      c[3].forEach((p, i) => { ctx.fillStyle = '#4dabf7'; ctx.fillRect(L + i * bw + bw * .15, yP(Math.min(p, pMax)), bw * .7, bot - yP(Math.min(p, pMax))); });
      ctx.strokeStyle = '#e03131'; ctx.lineWidth = 3; ctx.beginPath(); c[2].forEach((t, i) => { const x = L + i * bw + bw / 2; i ? ctx.lineTo(x, yT(t)) : ctx.moveTo(x, yT(t)); }); ctx.stroke();
      c[2].forEach((t, i) => { ctx.fillStyle = '#e03131'; ctx.beginPath(); ctx.arc(L + i * bw + bw / 2, yT(t), 3.5, 0, 7); ctx.fill(); });
      'JFMÁMJJASOND'.split('').forEach((m, i) => label(ctx, m, L + i * bw + bw / 2, bot + 16, 12, '#495057', 'center'));
      label(ctx, '°C', L - 30, top - 12, 12, '#c92a2a'); label(ctx, 'mm', L + gw + 6, top - 12, 12, '#1971c2');
      label(ctx, hidden ? '❓ Ismeretlen állomás' : c[0], L + gw / 2, 20, 15, '#1c2333', 'center');
      const s = stats(c);
      $('#st').innerHTML = api.inl('Évi középhőmérséklet: **' + nf(s.avg, 1) + ' °C** · évi közepes hőingás: **' + nf(s.amp, 0) + ' °C** · évi csapadék: **' + nf(s.sum, 0) + ' mm**' + (hidden ? '' : ' · ' + c[1]));
    });
    $('#extra').innerHTML = '<div class="card qbox"><h3>💡 Hogyan olvasd?</h3><ul><li>Egész évben 25 °C körül + sok eső → <b>egyenlítői öv</b>.</li><li>Nagyon kevés csapadék, nagy hőség → <b>sivatag</b>.</li><li>Száraz, forró nyár + csapadékos tél → <b>mediterrán</b>.</li><li>Kis hőingás, egyenletes csapadék → <b>óceáni</b>; nagy hőingás → <b>szárazföldi</b>.</li><li>Nyáron rengeteg eső, egyébként száraz → <b>monszun</b>.</li></ul><p class="mut" style="font-size:13px">Az adatok kerekített, tájékoztató jellegű sokéves átlagok.</p></div>';
  }

  // --- Korfa-szimulátor (5 éves korcsoportok) ---
  function expPyr(app, api) {
    const PRE = { niger: ['Niger-típus', 6.5, 62], india: ['India-típus', 2.0, 71], hu: ['Magyarország-típus', 1.5, 76], jp: ['Japán-típus', 1.2, 84] };
    const G = expShell(app, api, '👥 Korfa-szimulátor', 'Állítsd a termékenységet és a várható élettartamot, és futtasd az időt 5 évenként! Figyeld, hogyan alakul a korfa.',
      '<label>Kiinduló ország<select id="pre">' + Object.entries(PRE).map(([k, v]) => '<option value="' + k + '">' + v[0] + '</option>').join('') + '</select></label>' + slider('tfr', 'Termékenység (gyermek/nő)', 1, 7, .1, 6.5, '') + slider('le', 'Várható élettartam (év)', 45, 90, 1, 62, ' év') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" id="st5">+5 év ▶</button><button class="btn" id="run">▶ 50 év</button><button class="btn" id="rst">↺</button></div>', .7);
    const N = 20; let pop, year, hist, runN = 0;
    // túlélési arány 5 év alatt a korcsoportban – egyszerű modell a várható élettartamból
    const surv = (i, le) => { const age = i * 5 + 2.5; if (i === 0) return 1 - Math.max(.004, (75 - le) * .004); const base = Math.exp((age - le - 8) / 9); return Math.max(0, 1 - Math.min(.95, .002 + base)); };
    const step = () => {
      const tfr = +$('#tfr').value, le = +$('#le').value; const np = new Array(N).fill(0);
      let fem = 0; for (let i = 3; i <= 9; i++) fem += pop[i] / 2; const births = fem * tfr / 7;
      for (let i = N - 1; i > 0; i--) np[i] = pop[i - 1] * surv(i - 1, le);
      np[0] = births * surv(0, le); pop = np; year += 5; hist.push(pop.reduce((a, b) => a + b, 0));
    };
    const reset = () => { const p = PRE[$('#pre').value]; $('#tfr').value = p[1]; $('#le').value = p[2]; $('#tfrv').textContent = nf(p[1], 1); $('#lev').textContent = p[2] + ' év'; pop = new Array(N).fill(0).map((_, i) => 1000 * Math.pow(.92, i)); year = 0; hist = []; for (let k = 0; k < 30; k++) step(); const s = pop.reduce((a, b) => a + b, 0); pop = pop.map(v => v / s * 10); year = 2025; hist = [10]; };
    $('#pre').onchange = reset; $('#tfr').oninput = () => { $('#tfrv').textContent = nf(+$('#tfr').value, 1); }; $('#le').oninput = () => { $('#lev').textContent = $('#le').value + ' év'; };
    let steps = 0;
    $('#st5').onclick = () => { step(); if (++steps >= 6) award(api, 'pyr', 10); }; $('#run').onclick = () => { runN = 10; }; $('#rst').onclick = reset; reset();
    let acc = 0;
    loop(dt => {
      if (runN > 0) { acc += dt; if (acc > .25) { acc = 0; step(); runN--; if (++steps >= 6) award(api, 'pyr', 10); } }
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const tot = pop.reduce((a, b) => a + b, 0), mx = Math.max(...pop) / 2, cx = w * .5, top = 30, bh = (h - 70) / N, half = w * .4;
      for (let i = 0; i < N; i++) {
        const y = h - 40 - (i + 1) * bh, v = pop[i] / 2 / mx * half * .95;
        ctx.fillStyle = '#4dabf7'; ctx.fillRect(cx - 2 - v, y + 1, v, bh - 2); ctx.fillStyle = '#f783ac'; ctx.fillRect(cx + 2, y + 1, v, bh - 2);
        if (i % 2 === 0) label(ctx, i * 5 + '', cx, y + bh - 2, 10, '#fff', 'center');
      }
      label(ctx, '♂ férfiak', cx - half, top - 8, 13, '#1971c2'); label(ctx, 'nők ♀', cx + half, top - 8, 13, '#c2255c', 'right');
      label(ctx, year + '. év · népesség: ' + nf(tot, 1) + ' millió (modell)', cx, h - 14, 14, '#1c2333', 'center');
      const young = (pop[0] + pop[1] + pop[2]) / tot, old = pop.slice(13).reduce((a, b) => a + b, 0) / tot;
      const shape = young > .33 ? 'piramis alakú – fiatal, gyorsan növő népesség' : old > young ? 'urna alakú – öregedő, fogyó népesség' : 'harang alakú – lassan változó népesség';
      const ch = hist.length > 1 ? hist[hist.length - 1] / hist[hist.length - 2] - 1 : 0;
      $('#st').innerHTML = api.inl('A korfa **' + shape + '**. 0–14 évesek: **' + nf(young * 100, 0) + '%**, 65 év felettiek: **' + nf(old * 100, 0) + '%**. Változás az utolsó 5 évben: **' + (ch >= 0 ? '+' : '') + nf(ch * 100, 1) + '%**.');
    });
    const q = quizBox(api, 'pyr-q', [['Milyen alakú a korfa, ha nagyon magas a termékenység?', 'széles alapú piramis', 'urna', 'fordított piramis', 'téglalap'], ['Mi történik hosszú távon, ha a termékenység 2,1 alatt marad?', 'a népesség öregszik és fogy', 'népességrobbanás', 'a népesség változatlan marad', 'nő a fiatalok aránya']]);
    $('#extra').innerHTML = q.html + '<p class="mut" style="font-size:13px">A szimulátor leegyszerűsített modell (nincs benne vándorlás), a számok szemléltető jellegűek.</p>'; q.bind();
  }

  // ================= VIDEÓK (animált magyarázók) =================
  const VIDS = [
    ['evszakok', '🌍', 'Miért vannak évszakok?', 'Keringés, ferde tengely, napfordulók és napéjegyenlőségek.', '#e67700', '#ffd43b'],
    ['lemeztektonika', '🧩', 'Lemeztektonika', 'Távolodás, alábukás, vulkánok, földrengések, gyűrthegység.', '#c92a2a', '#ff8787'],
    ['vizkorforgas', '💧', 'A víz körforgása', 'Párolgás, felhőképződés, csapadék, lefolyás, beszivárgás.', '#0b7285', '#3bc9db'],
    ['legkorzes', '🌬️', 'Az általános légkörzés', 'Passzát, nyugati szél, sivatagok és esőövek.', '#1864ab', '#74c0fc']
  ];
  const YT = [['Lemeztektonika', 'lemeztektonika földrajz érettségi'], ['Vulkánok', 'vulkánok típusai földrajz'], ['Évszakok', 'évszakok váltakozása föld keringése'], ['Légkörzés', 'általános légkörzés passzátszél'],
    ['Éghajlati övezetek', 'földrajzi övezetesség éghajlati övek'], ['Topográfia', 'magyarország topográfia érettségi'], ['Népesség', 'demográfiai átmenet korfa földrajz'], ['Világgazdaság', 'globalizáció földrajz érettségi'], ['Magyarország földrajza', 'magyarország nagytájai földrajz']];
  function viewVideos(app) {
    app.innerHTML = '<h1 style="margin-bottom:6px">🎬 Videók</h1><p class="mut" style="margin-top:0">Animált magyarázó videók narrációval (a 🔊 gombbal felolvastathatod), fejezetekkel. Megnézésük pontot ér.</p>' +
      '<div class="labgrid">' + VIDS.map(m => '<a class="labcard" href="#videok-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">📺 További videók témakörönként</h2><div class="card"><p class="mut" style="margin-top:0">Ezek a gombok YouTube-keresést nyitnak meg az adott témára – válassz megbízható csatornát (pl. iskolai, egyetemi, ismeretterjesztő).</p><div class="parts">' +
      YT.map(y => '<a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(y[1]) + '">▶ ' + y[0] + '</a>').join('') + '</div></div>';
  }
  function earthSide(ctx, x, y, R, dDeg, sunLeft) {
    // oldalnézet: a napsugarak balról (vagy jobbról) jönnek, a tengely dDeg-gel hajlik a Nap felé
    const a = (sunLeft ? -1 : 1) * dDeg * Math.PI / 180;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#4dabf7'; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(16,24,48,.55)'; ctx.beginPath(); ctx.arc(0, 0, R, sunLeft ? -Math.PI / 2 : Math.PI / 2, sunLeft ? Math.PI / 2 : Math.PI * 1.5); ctx.fill();
    ctx.rotate(a);
    const lat = (l, c, w) => { const yy = -R * Math.sin(l * Math.PI / 180), xx = R * Math.cos(l * Math.PI / 180); ctx.strokeStyle = c; ctx.lineWidth = w || 1.5; ctx.beginPath(); ctx.moveTo(-xx, yy); ctx.lineTo(xx, yy); ctx.stroke(); };
    lat(0, '#e03131', 2); lat(23.44, '#f59f00'); lat(-23.44, '#f59f00'); lat(66.56, '#e7f5ff'); lat(-66.56, '#e7f5ff');
    ctx.strokeStyle = '#1c2333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -R - 16); ctx.lineTo(0, R + 16); ctx.stroke();
    label(ctx, 'É', 0, -R - 20, 12, '#1c2333', 'center');
    ctx.restore();
  }
  const ANIM = {
    evszakok: {
      scenes: [
        [0, 6, 'A Föld pályája', 'A Föld kb. 365 nap alatt kerüli meg a Napot. Forgástengelye kb. 23,5°-kal ferde, és iránya keringés közben nem változik.'],
        [6, 12, 'Tavaszi napéjegyenlőség (március 21.)', 'A Nap az Egyenlítő felett delel merőlegesen. A Föld minden pontján egyenlő hosszú a nappal és az éjszaka.'],
        [12, 18, 'Nyári napforduló (június 21.)', 'Az északi félgömb hajlik a Nap felé: a Nap a Ráktérítő felett delel merőlegesen. Nálunk ekkor a leghosszabb a nappal, az északi sarkkörön túl sarki nappal van.'],
        [18, 24, 'Őszi napéjegyenlőség (szeptember 23.)', 'A Nap ismét az Egyenlítő felett delel merőlegesen, mindenhol 12 órás a nappal.'],
        [24, 30, 'Téli napforduló (december 21.)', 'A déli félgömb hajlik a Nap felé: a Nap a Baktérítő felett delel merőlegesen. Nálunk ekkor a legrövidebb a nappal, az északi sarkkörön túl sarki éjszaka van.'],
        [30, 36, 'Összegzés', 'Az évszakokat a ferde forgástengely és a keringés együtt okozza – nem a Nap–Föld távolság! A Föld éppen januárban van a legközelebb a Naphoz.']],
      draw(ctx, w, h, t) {
        ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, w, h);
        const R0 = seeded(9); for (let i = 0; i < 80; i++) { ctx.fillStyle = 'rgba(255,255,255,' + (.3 + R0() * .6) + ')'; ctx.fillRect(R0() * w, R0() * h, 1.5, 1.5); }
        const nar = w < 600;
        const cx = nar ? w * .5 : w * .33, cy = nar ? h * .27 : h * .52, rx = nar ? w * .36 : w * .26, ry = nar ? h * .16 : h * .26;
        ctx.strokeStyle = 'rgba(173,181,189,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.stroke();
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 40); g.addColorStop(0, '#fff3bf'); g.addColorStop(.5, '#ffd43b'); g.addColorStop(1, 'rgba(255,169,77,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 40, 0, 7); ctx.fill();
        label(ctx, 'Nap', cx, cy + 52, 13, '#ffd43b', 'center');
        // dátumok: márc (fent), jún (bal), szept (lent), dec (jobb) – felülnézet
        const marks = [['márc. 21.', -90], ['jún. 21.', 180], ['szept. 23.', 90], ['dec. 21.', 0]];
        marks.forEach(([s, deg]) => { const a = deg * Math.PI / 180; label(ctx, s, cx + Math.cos(a) * (rx + 4), cy + Math.sin(a) * (ry + 4) + (deg === -90 ? -18 : deg === 90 ? 26 : 4), 12, '#adb5bd', deg === 180 ? 'right' : deg === 0 ? 'left' : 'center'); });
        const ang = -90 - (t - 9) * 15; // pálya-szög a képernyőn: márc. fent, jún. balra, szept. lent, dec. jobbra
        const ar = ang * Math.PI / 180, ex = cx + Math.cos(ar) * rx, ey = cy + Math.sin(ar) * ry;
        // tengely mindig ugyanabba az irányba dől (balra = a jún. helyzetben a Nap felé)
        ctx.fillStyle = '#4dabf7'; ctx.beginPath(); ctx.arc(ex, ey, 13, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(16,24,48,.55)'; const toSun = Math.atan2(cy - ey, cx - ex); ctx.beginPath(); ctx.arc(ex, ey, 13, toSun + Math.PI / 2, toSun + Math.PI * 1.5); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ex - 7, ey + 18); ctx.lineTo(ex + 7, ey - 18); ctx.stroke(); label(ctx, 'É', ex + 9, ey - 20, 11, '#fff');
        // jobb panel: oldalnézet
        const dayIdx = ((-(ang + 90) / 360) * 365.25 + 80 + 365 * 4) % 365; const d = decl(dayIdx);
        const px = nar ? w * .6 : w * .8, py = nar ? h * .7 : h * .45, PR = nar ? h * .12 : Math.min(w * .12, h * .25);
        for (let i = -3; i <= 3; i++) arrow(ctx, px - PR - 90, py + i * PR / 3.2, px - PR - 20, py + i * PR / 3.2, 'rgba(255,212,59,.8)', 2);
        earthSide(ctx, px, py, PR, d, true);
        ctx.fillStyle = '#ff6b6b'; ctx.beginPath(); ctx.arc(px - PR, py, 6, 0, 7); ctx.fill();
        const tx = nar ? w * .5 : px, ty = nar ? py + PR + 28 : py + PR + 40;
        label(ctx, 'merőleges napsugár: ' + (Math.abs(d) < .5 ? 'Egyenlítő' : (d > 0 ? 'é. sz. ' : 'd. sz. ') + nf(Math.abs(d), 1) + '°'), tx, ty, 13, '#ffd43b', 'center');
        const bl = dayLen(47.5, d); label(ctx, 'Budapesten a nappal: ' + hm(bl).replace(':', ' ó ') + ' p', tx, ty + 20, 13, '#e7f5ff', 'center');
        if (!nar) label(ctx, 'Oldalnézet (napsugarak balról)', px, 26, 12, '#adb5bd', 'center');
      }
    },
    lemeztektonika: {
      scenes: [
        [0, 7, 'Kőzetlemezek', 'A kőzetburok lemezekre tagolódik, amelyek a képlékeny asztenoszférán mozognak. A mozgást a köpeny hőáramlása hajtja.'],
        [7, 14, 'Távolodó lemezszegély', 'Az óceánközépi hátságon magma nyomul fel, és új óceáni kéreg keletkezik: a lemezek távolodnak egymástól.'],
        [14, 21, 'Alábukás', 'Ahol az óceáni lemez szárazföldi lemezzel ütközik, a nehezebb óceáni lemez a könnyebb szárazföldi alá bukik. Itt mélytengeri árok alakul ki.'],
        [21, 28, 'Vulkánok és földrengések', 'Az alábukó lemez felett megolvad a kőzet, a felszálló magma vulkáni hegységet épít, mint az Andok. A lemezek súrlódása földrengéseket okoz.'],
        [28, 35, 'Két szárazföld ütközése', 'Ha két szárazföldi lemez ütközik, egyik sem bukik alá: a kőzetrétegek feltorlódnak, és gyűrthegység keletkezik, mint a Himalája.']],
      draw(ctx, w, h, t) {
        ctx.fillStyle = '#d0ebff'; ctx.fillRect(0, 0, w, h * .3);
        const surf = h * .38, lith = h * .12;
        const mg = ctx.createLinearGradient(0, surf, 0, h); mg.addColorStop(0, '#ffa94d'); mg.addColorStop(1, '#e8590c'); ctx.fillStyle = mg; ctx.fillRect(0, surf, w, h - surf);
        // konvekció
        [[w * .3, h * .78], [w * .7, h * .78]].forEach(([x, y], k) => { ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, w * .17, h * .12, 0, 0, 7); ctx.stroke(); const a = t * (k ? -1 : 1) * .8; arrow(ctx, x + Math.cos(a) * w * .17, y + Math.sin(a) * h * .12, x + Math.cos(a + (k ? -.3 : .3)) * w * .17, y + Math.sin(a + (k ? -.3 : .3)) * h * .12, 'rgba(255,255,255,.8)', 3); });
        label(ctx, 'asztenoszféra (képlékeny)', w * .5, h * .95, 13, '#fff', 'center');
        if (t >= 28) {
          const p = ease((t - 28) / 4);
          ctx.fillStyle = '#d0ebff'; ctx.fillRect(0, 0, w, surf);
          const mx = w * .5, up = h * .26 * p;
          ctx.fillStyle = '#a9714b'; ctx.beginPath(); ctx.moveTo(0, surf - 10); ctx.lineTo(mx - 160, surf - 10); ctx.lineTo(mx - 40, surf - 10 - up); ctx.lineTo(mx, surf - 20 - up * 1.15); ctx.lineTo(mx + 40, surf - 10 - up); ctx.lineTo(mx + 160, surf - 10); ctx.lineTo(w, surf - 10); ctx.lineTo(w, surf + lith * 1.4); ctx.lineTo(0, surf + lith * 1.4); ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, surf + i * lith * .3); ctx.quadraticCurveTo(mx, surf + i * lith * .3 - up * 1.4, w, surf + i * lith * .3); ctx.stroke(); }
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(mx - 30, surf - 14 - up * .95); ctx.lineTo(mx, surf - 20 - up * 1.15); ctx.lineTo(mx + 30, surf - 14 - up * .95); ctx.fill();
          arrow(ctx, w * .1, surf + lith * .6, w * .25, surf + lith * .6, '#1c2333', 4); arrow(ctx, w * .9, surf + lith * .6, w * .75, surf + lith * .6, '#1c2333', 4);
          label(ctx, 'gyűrthegység (pl. Himalája)', mx, surf - up - 40, 15, '#1c2333', 'center'); return;
        }
        const rid = w * .28, sub = w * .66, sp = (t * 6) % 30;
        // óceán
        ctx.fillStyle = '#4dabf7'; ctx.fillRect(0, h * .3, sub + 10, surf - h * .3);
        // óceáni lemezek
        ctx.fillStyle = '#495057'; ctx.fillRect(0, surf, rid - 6, lith); ctx.fillRect(rid + 6, surf, sub - rid - 6, lith);
        ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 2;
        for (let x = rid + 6 + sp; x < sub; x += 30) { ctx.beginPath(); ctx.moveTo(x, surf); ctx.lineTo(x, surf + lith); ctx.stroke(); }
        for (let x = rid - 6 - sp; x > 0; x -= 30) { ctx.beginPath(); ctx.moveTo(x, surf); ctx.lineTo(x, surf + lith); ctx.stroke(); }
        // alábukó rész
        ctx.fillStyle = '#495057'; ctx.beginPath(); ctx.moveTo(sub, surf); ctx.lineTo(sub + w * .28, surf + h * .42); ctx.lineTo(sub + w * .28 - 18, surf + h * .42 + 26); ctx.lineTo(sub - 10, surf + lith); ctx.fill();
        // szárazföld
        ctx.fillStyle = '#a9714b'; ctx.beginPath(); ctx.moveTo(sub + 14, surf - 6); ctx.lineTo(w, surf - 24); ctx.lineTo(w, surf + lith * 1.5); ctx.lineTo(sub + 50, surf + lith * 1.5); ctx.closePath(); ctx.fill();
        // hátság
        if (t >= 7) { const p = ease((t - 7) / 2); ctx.fillStyle = '#ff6b6b'; ctx.beginPath(); ctx.moveTo(rid - 8, surf + lith); ctx.lineTo(rid, surf - 14 * p); ctx.lineTo(rid + 8, surf + lith); ctx.fill(); arrow(ctx, rid - 12, surf - 26, rid - 70, surf - 26, '#1c2333', 3); arrow(ctx, rid + 12, surf - 26, rid + 70, surf - 26, '#1c2333', 3); label(ctx, 'óceánközépi hátság', rid, h * .27, 13, '#1c2333', 'center'); }
        if (t >= 14) { const p = ease((t - 14) / 2); ctx.fillStyle = '#1c3d6e'; ctx.beginPath(); ctx.moveTo(sub - 30, h * .3); ctx.lineTo(sub + 4, surf + 18 * p); ctx.lineTo(sub + 20, h * .3); ctx.fill(); label(ctx, 'mélytengeri árok', sub - 10, h * .27, 13, '#1c2333', 'center'); arrow(ctx, sub - 60, surf + lith + 18, sub - 10, surf + lith + 18, '#fff', 3); arrow(ctx, w - 30, surf + lith * 1.5 + 14, w - 80, surf + lith * 1.5 + 14, '#fff', 3); }
        if (t >= 21) {
          const p = ease((t - 21) / 3), vx = sub + w * .17;
          ctx.fillStyle = '#862e9c'; ctx.beginPath(); ctx.moveTo(vx - 50, surf - 14); ctx.lineTo(vx, surf - 14 - 70 * p); ctx.lineTo(vx + 50, surf - 14); ctx.fill();
          ctx.strokeStyle = '#ff6b6b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sub + w * .2, surf + h * .3); ctx.quadraticCurveTo(vx + 10, surf + lith, vx, surf - 14 - 68 * p); ctx.stroke();
          if (p > .9) { for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(134,142,150,.6)'; ctx.beginPath(); ctx.arc(vx + Math.sin(t * 2 + i) * 10, surf - 90 - i * 12 - (t % 1) * 10, 8 + i * 2, 0, 7); ctx.fill(); } }
          label(ctx, 'vulkán', vx, surf - 100 - 40 * p, 14, '#1c2333', 'center');
          const fl = (t * 3) % 1 < .5; if (fl) [[.12, .1], [.18, .2], [.23, .3]].forEach(([dx, dy]) => { ctx.fillStyle = '#fa5252'; ctx.beginPath(); ctx.arc(sub + w * dx, surf + h * dy, 7, 0, 7); ctx.fill(); });
          label(ctx, '⚡ földrengések', sub + w * .3, surf + h * .26, 13, '#fff', 'left');
        }
        label(ctx, 'óceáni lemez', w * .45, surf + lith * .65, 13, '#fff', 'center'); label(ctx, 'szárazföldi lemez', w * .86, surf + lith * .9, 13, '#fff', 'center');
      }
    },
    vizkorforgas: {
      scenes: [
        [0, 6, 'Párolgás', 'A Nap melegének hatására a tengerek, tavak és a növények felszínéről víz párolog el. A vízgőz felemelkedik.'],
        [6, 12, 'Páralecsapódás', 'Felfelé a levegő lehűl, a harmatpont alatt a vízgőz apró cseppekké csapódik ki: felhő keletkezik.'],
        [12, 18, 'Szállítás', 'A szél a felhőket a szárazföld fölé sodorja. A hegység felfelé kényszeríti a levegőt, amely tovább hűl.'],
        [18, 24, 'Csapadék', 'A cseppek összeállnak, és eső vagy hó formájában lehullanak. A szél felőli lejtő csapadékos, a szélárnyékos oldal száraz.'],
        [24, 30, 'Lefolyás és beszivárgás', 'A víz egy része a felszínen folyókban lefolyik a tengerbe, más része beszivárog a talajba, és felszín alatti vízként áramlik tovább.'],
        [30, 35, 'A körforgás bezárul', 'A víz visszajut a tengerbe, és kezdődik elölről. A körforgást a Nap energiája és a gravitáció hajtja.']],
      draw(ctx, w, h, t) {
        const sky = ctx.createLinearGradient(0, 0, 0, h * .6); sky.addColorStop(0, '#a5d8ff'); sky.addColorStop(1, '#e7f5ff'); ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fcc419'; ctx.beginPath(); ctx.arc(w * .1, h * .12, 26, 0, 7); ctx.fill();
        const sea = h * .7;
        ctx.fillStyle = '#1c7ed6'; ctx.fillRect(0, sea, w * .4, h - sea);
        for (let i = 0; i < 8; i++) { ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.beginPath(); const x = (i * 60 + t * 20) % (w * .4); ctx.arc(x, sea + 8, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
        // szárazföld és hegy
        ctx.fillStyle = '#8ce99a'; ctx.beginPath(); ctx.moveTo(w * .4, sea); ctx.lineTo(w * .55, sea - 10); ctx.lineTo(w * .7, h * .28); ctx.lineTo(w * .78, h * .36); ctx.lineTo(w * .86, h * .3); ctx.lineTo(w, h * .45); ctx.lineTo(w, h); ctx.lineTo(w * .4, h); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(w * .67, h * .32); ctx.lineTo(w * .7, h * .28); ctx.lineTo(w * .73, h * .32); ctx.fill();
        ctx.fillStyle = '#a9714b'; ctx.fillRect(w * .4, h * .86, w * .6, h * .14);
        label(ctx, 'tenger', w * .2, h * .95, 14, '#fff', 'center');
        if (t < 30) { for (let i = 0; i < 6; i++) { const ph = ((t * .5 + i / 6) % 1); arrow(ctx, w * (.06 + i * .06), sea - 10 - ph * h * .3, w * (.06 + i * .06), sea - 30 - ph * h * .3, 'rgba(255,255,255,' + (1 - ph) + ')', 2); } }
        if (t < 6) label(ctx, '↑ párolgás', w * .2, h * .5, 16, '#1c2333', 'center');
        let cx = w * .2, cs = 0;
        if (t >= 6) cs = ease((t - 6) / 3);
        if (t >= 12) cx = lerp(w * .2, w * .62, ease((t - 12) / 5));
        if (cs > 0) { const cy = h * .2; ctx.fillStyle = t >= 18 ? '#868e96' : '#fff'; [[0, 0, 30], [30, 6, 24], [-30, 6, 24], [14, -14, 22], [-14, -12, 20]].forEach(([dx, dy, r]) => { ctx.beginPath(); ctx.arc(cx + dx * cs, cy + dy * cs, r * cs, 0, 7); ctx.fill(); }); if (t < 12) label(ctx, 'felhő', cx, cy - 40, 14, '#1c2333', 'center'); }
        if (t >= 12 && t < 18) arrow(ctx, w * .25, h * .1, w * .45, h * .1, '#495057', 3), label(ctx, 'szél', w * .35, h * .08, 13, '#495057', 'center');
        if (t >= 18 && t < 30) { for (let i = 0; i < 26; i++) { const x = cx - 40 + (i * 37 % 80), y = h * .25 + ((t * 120 + i * 29) % (h * .2)); ctx.strokeStyle = '#1971c2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 3, y + 10); ctx.stroke(); } label(ctx, 'csapadék', cx + 60, h * .32, 14, '#1c2333'); }
        if (t >= 24) {
          const p = ease((t - 24) / 3);
          ctx.strokeStyle = '#339af0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * .66, h * .36); ctx.quadraticCurveTo(w * .6, h * .6, lerp(w * .66, w * .4, p), lerp(h * .36, sea, p)); ctx.stroke(); ctx.lineCap = 'butt';
          label(ctx, 'lefolyás (folyó)', w * .55, h * .55, 13, '#1c2333');
          for (let i = 0; i < 5; i++) arrow(ctx, w * (.6 + i * .07), h * .7, w * (.6 + i * .07), h * .7 + 30 * p, '#1864ab', 2);
          ctx.strokeStyle = 'rgba(25,113,194,.6)'; ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w * .9, h * .9); ctx.lineTo(w * .42, h * .9); ctx.stroke(); ctx.setLineDash([]);
          label(ctx, 'beszivárgás → felszín alatti víz', w * .62, h * .96, 13, '#fff', 'center');
        }
      }
    },
    legkorzes: {
      scenes: [
        [0, 6, 'Egyenlőtlen felmelegedés', 'Az Egyenlítő környékét a meredeken érkező napsugarak erősen felmelegítik, a sarkokat alig.'],
        [6, 12, 'Egyenlítői alacsony nyomás', 'Az Egyenlítőnél a meleg levegő felemelkedik, lehűl, és nagy felhőket, heves esőket hoz: itt vannak az esőerdők.'],
        [12, 18, 'Térítői magas nyomás', 'A magasban a sarkok felé áramló levegő a térítők táján leszáll. A leszálló levegő felmelegszik és kiszárad: itt vannak a nagy sivatagok.'],
        [18, 24, 'Passzátszél', 'A felszínen a térítőktől az Egyenlítő felé fúj a passzátszél. Az eltérítő erő miatt az északi félgömbön északkeleti irányú.'],
        [24, 30, 'Nyugati szelek', 'A térítőktől a sarkok felé fújó szelek nyugatira fordulnak. A mérsékelt övben ciklonokat hoznak, ezért változékony az időjárás.'],
        [30, 36, 'Sarki keleti szél', 'A hideg sarkok fölött magas nyomás van; innen a sarki keleti szelek fújnak. Az általános légkörzés így szállítja a hőt az Egyenlítőtől a sarkok felé.']],
      draw(ctx, w, h, t) {
        ctx.fillStyle = '#0b1020'; ctx.fillRect(0, 0, w, h);
        const nar = w < 600, cx = nar ? w * .3 : w * .36, cy = h * .5, R = nar ? w * .25 : Math.min(w * .3, h * .44), fs = nar ? 11 : 13;
        ctx.fillStyle = '#4dabf7'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
        const Y = l => cy - R * Math.sin(l * Math.PI / 180), X = l => cx + R * Math.cos(l * Math.PI / 180);
        [0, 30, -30, 60, -60].forEach(l => { ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1; ctx.beginPath(); const xx = R * Math.cos(l * Math.PI / 180); ctx.moveTo(cx - xx, Y(l)); ctx.lineTo(cx + xx, Y(l)); ctx.stroke(); label(ctx, (l ? Math.abs(l) + '°' + (l > 0 ? 'É' : 'D') : '0°'), cx - xx - 8, Y(l) + 4, 11, '#adb5bd', 'right'); });
        if (t < 6) { for (let i = -4; i <= 4; i++) arrow(ctx, cx + R + 120, cy + i * R / 4.5, cx + R + 40, cy + i * R / 4.5, 'rgba(255,212,59,.85)', 2); label(ctx, 'napsugarak', cx + R + 80, Math.max(16, cy - R - 10), 13, '#ffd43b', 'center'); const gr = ctx.createLinearGradient(0, cy - R, 0, cy + R); gr.addColorStop(0, 'rgba(116,192,252,.0)'); gr.addColorStop(.5, 'rgba(255,107,107,.5)'); gr.addColorStop(1, 'rgba(116,192,252,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); }
        // cellák (jobb oldali félkörív mentén, a felszín felett)
        const cell = (l1, l2, up) => { const a1 = l1 * Math.PI / 180, a2 = l2 * Math.PI / 180, r1 = R + 8, r2 = R + 46; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy, r2, -a2, -a1, a1 > a2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r1, -a2, -a1, a1 > a2); ctx.stroke(); };
        if (t >= 6) { const p = ease((t - 6) / 2); ctx.fillStyle = 'rgba(255,255,255,.9)'; [[0, 0], [10, 8], [-10, 8]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(X(0) + 30 + dx, Y(0) - 6 + dy, 14 * p, 0, 7); ctx.fill(); }); arrow(ctx, X(0) + 10, Y(0), X(0) + 60, Y(0), '#ff6b6b', 3); label(ctx, nar ? 'A · eső' : 'A (alacsony nyomás) · eső', X(0) + (nar ? 50 : 70), Y(0) + 5, fs, '#ff8787'); }
        if (t >= 12) { [30, -30].forEach(l => { arrow(ctx, X(l) + 60, Y(l), X(l) + 12, Y(l), '#ffd43b', 3); label(ctx, 'M · sivatag', X(l) + 66, Y(l) + 5, fs, '#ffd43b'); }); cell(0, 30); cell(0, -30); }
        if (t >= 18) { [[30, 0], [-30, 0]].forEach(([a, b]) => { const m = (a + b) / 2; arrow(ctx, X(a) - 4, Y(a) + (a > 0 ? 8 : -8), X(m) + 2, Y(m) + (a > 0 ? -6 : 6), '#69db7c', 4); }); label(ctx, 'passzát', X(15) - 60, Y(15) + 4, fs, '#69db7c'); label(ctx, 'passzát', X(-15) - 60, Y(-15) + 4, fs, '#69db7c'); }
        if (t >= 24) { [[30, 60], [-30, -60]].forEach(([a, b]) => { arrow(ctx, X(a) - 6, Y(a) - (a > 0 ? 6 : -6), X((a + b) / 2), Y((a + b) / 2), '#74c0fc', 4); }); label(ctx, nar ? 'nyugati szél' : 'nyugati szél · ciklonok', X(45) + 14, Y(45), fs, '#a5d8ff'); cell(30, 60); cell(-30, -60); }
        if (t >= 30) { [[90, 60], [-90, -60]].forEach(([a, b]) => { arrow(ctx, X(a - (a > 0 ? 12 : -12)) + 2, Y(a - (a > 0 ? 12 : -12)), X(b + (a > 0 ? 8 : -8)), Y(b + (a > 0 ? 8 : -8)), '#e599f7', 4); }); label(ctx, nar ? 'sarki keleti' : 'sarki keleti szél', X(75) + 14, Y(75) + 4, fs, '#e599f7'); cell(60, 88); cell(-60, -88); }
        label(ctx, nar ? 'Felszíni szelek és cellák' : 'Oldalnézet – a nyilak a felszíni szeleket és a cellákat mutatják', w * .5, h - 10, 12, '#adb5bd', 'center');
      }
    }
  };
  function viewVideo(app, id, api) {
    const V = VIDS.find(v => v[0] === id), A = ANIM[id]; if (!V || !A) { location.hash = '#videok'; return; }
    const D = A.scenes[A.scenes.length - 1][1];
    app.innerHTML = head(V[1] + ' ' + V[2], V[3], '#videok') + '<div class="player"><canvas class="cv" id="cv"></canvas><div class="pbar"><button class="btn pri" id="pp">⏸ Szünet</button><input type="range" id="sk" min="0" max="' + D + '" step="0.1" value="0" aria-label="Idővonal"><span id="tm" style="font-weight:800;min-width:90px">0:00</span><button class="btn" id="nar">🔊 Narráció: ki</button><select id="spd" class="btn" aria-label="Sebesség"><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="1.5">1,5×</option></select></div>' +
      '<div class="cap" id="cap"></div><div class="chap">' + A.scenes.map((s, i) => '<button data-i="' + i + '">' + (i + 1) + '. ' + api.esc(s[2]) + '</button>').join('') + '</div></div>';
    const cv = $('#cv'); const rat = () => (cv.clientWidth < 600 ? .9 : .56); let g = fitCanvas(cv, rat()); const ro = new ResizeObserver(() => { g = fitCanvas(cv, rat()); }); ro.observe(cv); CLEAN.push(() => ro.disconnect());
    let t = 0, play = true, nar = false, cur = -1, spd = 1, ended = false;
    const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    $('#pp').onclick = () => { if (ended) { t = 0; ended = false; } play = !play; $('#pp').textContent = play ? '⏸ Szünet' : '▶ Lejátszás'; if (!play) api.TTS.stop(); };
    $('#sk').oninput = e => { t = +e.target.value; cur = -1; ended = false; };
    $('#nar').onclick = () => { nar = !nar; $('#nar').textContent = '🔊 Narráció: ' + (nar ? 'be' : 'ki'); if (nar) { cur = -1; } else api.TTS.stop(); };
    $('#spd').onchange = e => { spd = +e.target.value; };
    $$('.chap button').forEach(b => b.onclick = () => { t = A.scenes[+b.dataset.i][0]; cur = -1; play = true; ended = false; $('#pp').textContent = '⏸ Szünet'; });
    let narrating = false;
    loop(dt => {
      if (play && !narrating) t += dt * spd;
      if (t >= D) { t = D; if (!ended) { ended = true; play = false; $('#pp').textContent = '↺ Újra'; award(api, 'vid-' + id, 10); } }
      const si = A.scenes.findIndex(s => t >= s[0] && t < s[1]); const idx = si < 0 ? A.scenes.length - 1 : si;
      if (idx !== cur) { cur = idx; const s = A.scenes[idx]; $('#cap').innerHTML = '<b>' + api.esc(s[2]) + '.</b> ' + api.esc(s[3]); $$('.chap button').forEach((b, i) => b.classList.toggle('on', i === idx)); if (nar && play) { narrating = true; api.TTS.say(s[2] + '. ' + s[3], () => { narrating = false; }); setTimeout(() => { narrating = false; }, 20000); } }
      $('#sk').value = t; $('#tm').textContent = fmt(t) + ' / ' + fmt(D);
      const { ctx, w, h } = g; ctx.clearRect(0, 0, w, h); ctx.save(); try { A.draw(ctx, w, h, Math.min(t, D - .001)); } catch (e) { if (!window._vidErr) { window._vidErr = 1; console.error(e); } } ctx.restore();
    });
  }

  // ---------------- útvonalak ----------------
  C.routes = Object.assign(C.routes || {}, {
    labor(app, h, api) {
      cleanup();
      if (h === 'labor') return viewLab(app);
      const m = /^labor-3d-(\w+)/.exec(h); if (m) return view3D(app, m[1], api);
      const k = h.replace(/^labor-/, '');
      const f = { napmagassag: expSun, idozona: expZone, meretarany: expScale, klima: expClim, korfa: expPyr }[k]; if (f) f(app, api); else viewLab(app);
    },
    videok(app, h, api) { cleanup(); if (h === 'videok') return viewVideos(app); viewVideo(app, h.replace(/^videok-/, ''), api); }
  });
})();
