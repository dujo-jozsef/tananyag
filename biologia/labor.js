/* Bio-Pálya – 🧪 Labor (3D modellek, virtuális kísérletek) és 🎬 Videók (animált magyarázók).
   A motor (erettsegi-palya.js) a COURSE.routes-on keresztül hívja meg ezeket a nézeteket. */
(function () {
  'use strict';
  const C = window.COURSE;
  let CLEAN = [];
  const cleanup = () => { CLEAN.forEach(f => { try { f(); } catch (e) { } }); CLEAN = []; };
  C.onLeave = cleanup;

  // ---------- közös stílus ----------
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
  .parts button{border:2px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-weight:800;cursor:pointer;min-height:38px;font-size:14px}
  .parts button.on{border-color:var(--acc);background:var(--soft);color:var(--acc)}
  .parts i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px}
  .exp{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}
  @media(max-width:900px){.exp{grid-template-columns:1fr}}
  .cv{width:100%;border-radius:18px;background:#f8fbff;box-shadow:var(--sh);display:block}
  .ctrl{display:grid;gap:12px}
  .ctrl label{display:grid;gap:4px;font-weight:800;font-size:15px}
  .ctrl input[type=range]{width:100%;accent-color:var(--acc);height:28px}
  .ctrl select{font:inherit;font-size:16px;padding:10px;border-radius:12px;border:2px solid var(--line);background:#fff}
  .ctrl .val{color:var(--acc)}
  .state{background:var(--soft);border-radius:14px;padding:12px 14px;font-weight:700}
  .mtab{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}
  .mtab th,.mtab td{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left}
  .pun{border-collapse:collapse;margin:8px 0;font-size:18px}
  .pun td,.pun th{border:2px solid #ced4da;width:64px;height:56px;text-align:center;font-weight:800}
  .pun th{background:#f1f3f5}
  .bars div{display:grid;grid-template-columns:120px 1fr 50px;gap:8px;align-items:center;margin:4px 0;font-weight:700;font-size:14px}
  .bars i{display:block;height:18px;border-radius:6px;background:linear-gradient(90deg,var(--acc2),var(--acc))}
  .player{max-width:900px;margin:0 auto}
  .player .cv{background:#fff}
  .pbar{display:flex;gap:10px;align-items:center;margin-top:10px;flex-wrap:wrap}
  .pbar input[type=range]{flex:1;min-width:160px;accent-color:var(--acc)}
  .cap{margin-top:10px;background:#1f2937;color:#fff;border-radius:14px;padding:12px 16px;font-weight:700;min-height:56px}
  .chap{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
  .chap button{border:2px solid var(--line);background:#fff;border-radius:999px;padding:6px 12px;font-weight:800;cursor:pointer;font-size:13px}
  .chap button.on{border-color:var(--acc);color:var(--acc);background:var(--soft)}
  .qbox{margin-top:16px}
  `;
  document.head.appendChild(css);

  if (window.CanvasRenderingContext2D && !CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const rnd = (a, b) => a + Math.random() * (b - a);
  function seeded(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function fitCanvas(cv, ratio) {
    const dpr = Math.min(2, window.devicePixelRatio || 1); const w = cv.clientWidth; const h = Math.round(w * ratio);
    cv.style.height = h + 'px'; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return { ctx, w, h };
  }
  function loop(fn) { let id, last = performance.now(), on = true; const f = t => { if (!on) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; fn(dt, t / 1000); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); CLEAN.push(() => { on = false; cancelAnimationFrame(id); }); }
  const awarded = new Set();
  function award(api, key, n) { if (awarded.has(key)) return; awarded.add(key); api.addXP(n); api.toast('🧪 +' + n + ' XP – szép munka!'); }
  function head(title, sub, back) { return '<a class="btn sm ghost" href="' + (back || '#labor') + '">← ' + (back === '#videok' ? 'Videók' : 'Labor') + '</a><h1 style="margin:12px 0 4px">' + title + '</h1><p class="mut" style="margin-top:0">' + sub + '</p>'; }
  // ellenőrző kérdések a kísérletek végén
  function quizBox(api, key, qs) {
    return { html: '<div class="card qbox" id="qb"><h3>✅ Ellenőrizd magad</h3>' + qs.map((q, i) => '<div style="margin:10px 0"><b>' + (i + 1) + '. ' + api.esc(q[0]) + '</b><div class="opts" style="margin-top:6px">' + api.shuf(q.slice(1).map((o, j) => [o, j])).map(([o, j]) => '<button class="opt" data-q="' + i + '" data-j="' + j + '">' + api.esc(o) + '</button>').join('') + '</div></div>').join('') + '</div>',
      bind() { const done = {}; $$('#qb .opt').forEach(b => b.onclick = () => { const i = b.dataset.q; if (done[i]) return; done[i] = 1; const ok = b.dataset.j === '0'; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $('#qb .opt[data-q="' + i + '"][data-j="0"]').classList.add('right'); if (Object.keys(done).length === qs.length) award(api, key, 15); }); } };
  }

  // ================= LABOR – áttekintés =================
  const MODELS3D = [
    ['dns', '🧬', 'DNS kettős spirál', 'Bázispárok, cukor-foszfát gerinc – forgasd és fedezd fel!', '#5f3dc4', '#9775fa'],
    ['allati', '🔴', 'Állati sejt', 'Sejtmag, mitokondrium, ER, Golgi, lizoszóma, centriólum.', '#c2255c', '#f06595'],
    ['novenyi', '🌿', 'Növényi sejt', 'Sejtfal, zöld színtest, sejtüreg – és ami közös az állatival.', '#2b8a3e', '#69db7c'],
    ['neuron', '⚡', 'Idegsejt', 'Dendritek, sejttest, axon, velőshüvely, Ranvier-befűződés.', '#1864ab', '#4dabf7'],
    ['virus', '🦠', 'Bakteriofág vírus', 'Fehérjeburok, DNS, farok, farokrostok.', '#495057', '#adb5bd'],
    ['sziv', '🫀', 'A szív', 'Pitvarok, kamrák, billentyűk, nagyerek – nézd meg működés közben a szívciklust!', '#a61e4d', '#ff8787'],
    ['csont', '🦴', 'Csöves csont', 'Csonthártya, tömör és szivacsos állomány, csontvelő, porcok.', '#a87e3a', '#e9d8a6'],
    ['bor', '🖐️', 'A bőr metszete', 'Felhám, irha, bőralja – szőrtüsző, mirigyek, erek, idegvégződések.', '#c2410c', '#ffa8a8'],
    ['virag', '🌸', 'A virág', 'Csésze, szirom, porzó, termő – nézz bele a magházba!', '#c2255c', '#fcc2d7'],
    ['level', '🍃', 'A levél keresztmetszete', 'Kutikula, oszlopos és szivacsos alapszövet, gázcserenyílás, levélér.', '#2b8a3e', '#8ce99a']
  ];
  const EXPS = [
    ['ozmozis', '💧', 'Ozmózis', 'Vörösvértest és hagymasejt különböző töménységű sóoldatban.', '#0b7285', '#3bc9db'],
    ['enzim', '🔑', 'Enzimaktivitás', 'Hogyan hat a hőmérséklet és a pH az enzimekre?', '#e67700', '#ffc078'],
    ['fotoszintezis', '☀️', 'Fotoszintézis', 'Számold a vízipestis buborékait különböző fényben!', '#5c940d', '#a9e34b'],
    ['punnett', '🫛', 'Öröklődés – Punnett-tábla', 'Keresztezések, vércsoportok, nemhez kötött öröklődés.', '#862e9c', '#da77f2'],
    ['populacio', '🦊', 'Ragadozó–zsákmány', 'Rókák és nyulak populációjának változása.', '#d9480f', '#ffa94d'],
    ['parologtatas', '🌬️', 'Párologtatás', 'Potométer: hogyan hat a fény, a pára, a szél és a hő a növény vízfelvételére?', '#1864ab', '#74c0fc'],
    ['idegrost', '⚡', 'Ingerületvezetés', 'Küszöb, minden vagy semmi, velőshüvelyes és velőtlen rost.', '#5f3dc4', '#b197fc']
  ];
  function viewLab(app, h, api) {
    app.innerHTML = '<h1 style="margin-bottom:6px">🧪 Labor</h1><p class="mut" style="margin-top:0">Forgatható 3D modellek és virtuális kísérletek. Minden befejezett kísérlet és megvizsgált modell pontot ér.</p>' +
      '<a class="labcard" href="#labor-test" style="background:linear-gradient(135deg,#a61e4d,#4263eb);min-height:110px;margin:6px 0 4px"><span class="gi">🧍</span><b>Az emberi test – 3D</b><span>Csontok, izmok, erek és vérkeringés rétegenként: kapcsold, húzd szét, pakold!</span></a>' +
      '<h2 class="sec">🧊 3D modellek</h2><div class="labgrid">' + MODELS3D.map(m => '<a class="labcard" href="#labor-3d-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">🔬 Virtuális kísérletek</h2><div class="labgrid">' + EXPS.map(m => '<a class="labcard" href="#labor-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>';
  }

  // ================= 3D =================
  function loadThree(cb, fail) {
    if (window.THREE) return cb();
    const s = document.createElement('script'); s.src = '../assets/vendor/three-0.149.min.js'; s.onload = cb; s.onerror = fail; document.head.appendChild(s);
  }
  const PARTINFO = {
    dns: [
      ['gerinc', 'Cukor-foszfát gerinc', '#dee2e6', 'A két szál „korlátja”: dezoxiribóz cukor és foszfátcsoport váltakozik. A két szál ellentétes lefutású (antiparallel).'],
      ['A', 'Adenin (A)', '#e03131', 'Purinbázis. A DNS-ben mindig timinnel (T) párosodik, két hidrogénkötéssel.'],
      ['T', 'Timin (T)', '#1c7ed6', 'Pirimidinbázis. Adeninnel párosodik. Az RNS-ben helyette uracil (U) van.'],
      ['G', 'Guanin (G)', '#2f9e44', 'Purinbázis. Citozinnal párosodik, három hidrogénkötéssel – ezért a G–C pár erősebb.'],
      ['C', 'Citozin (C)', '#f59f00', 'Pirimidinbázis. Guaninnal párosodik.']],
    allati: [
      ['membran', 'Sejthártya', '#ff8fab', 'Kettős foszfolipidréteg fehérjékkel. Határol, és szabályozza az anyagok ki- és beáramlását.'],
      ['mag', 'Sejtmag', '#7048e8', 'Kettős maghártya, benne a DNS. A sejt működésének irányítója.'],
      ['magvacska', 'Sejtmagvacska', '#3b1f9e', 'A sejtmagon belül: itt készülnek a riboszóma-alegységek.'],
      ['mito', 'Mitokondrium', '#f76707', 'Kettős hártyás, a belső hártya krisztákat alkot. A sejtlégzés helye, ATP-termelés – a sejt „erőműve”.'],
      ['er', 'Durva felszínű ER', '#1c7ed6', 'Riboszómákkal borított hártyarendszer: fehérjék szintézise és szállítása.'],
      ['golgi', 'Golgi-készülék', '#fab005', 'Lapos hártyazsákok halmaza: a fehérjék módosítása, csomagolása, kiválasztása.'],
      ['lizo', 'Lizoszóma', '#c2255c', 'Emésztőenzimeket tartalmazó hólyag: lebontja a felvett anyagokat és az elöregedett sejtalkotókat.'],
      ['ribo', 'Riboszómák', '#343a40', 'Hártya nélküli, apró sejtalkotók: a fehérjeszintézis helyei.'],
      ['centri', 'Centriólum (sejtközpont)', '#12b886', 'Két egymásra merőleges henger; az állati sejt osztódásában a húzófonalak szervezője.']],
    novenyi: [
      ['fal', 'Sejtfal', '#8d6e3f', 'Cellulózból álló merev réteg a sejthártyán kívül: alakot ad, véd, ellenáll a turgornak.'],
      ['membran', 'Sejthártya', '#ffa8a8', 'Közvetlenül a sejtfal alatt; szabályozza az anyagforgalmat.'],
      ['vakuolum', 'Központi sejtüreg (vakuólum)', '#74c0fc', 'Nagy, folyadékkal telt tér: víz, ionok, festékek tárolása; a turgor (feszesség) fenntartása.'],
      ['kloro', 'Zöld színtest', '#2f9e44', 'Kloroplasztisz: a fotoszintézis helye; klorofillt tartalmaz, saját DNS-e van.'],
      ['mag', 'Sejtmag', '#7048e8', 'A DNS-t tartalmazó irányító központ; a növényi sejtben gyakran a szélre szorul.'],
      ['mito', 'Mitokondrium', '#f76707', 'A növényi sejtben is van! A sejtlégzés helye.']],
    neuron: [
      ['soma', 'Sejttest', '#7048e8', 'Itt van a sejtmag; az idegsejt anyagcseréjének központja.'],
      ['dendrit', 'Dendritek', '#4dabf7', 'Rövid, elágazó nyúlványok: más idegsejtektől fogadják az ingerületet.'],
      ['axon', 'Axon (idegrost)', '#fcc419', 'Hosszú nyúlvány: az ingerületet a sejttesttől elvezeti.'],
      ['mielin', 'Velőshüvely (mielin)', '#f8f9fa', 'Szigetelő burok; az ingerület a befűződések között „ugrálva”, gyorsabban halad.'],
      ['ranvier', 'Ranvier-befűződés', '#e03131', 'A velőshüvely megszakadása: itt keletkezik újra az akciós potenciál.'],
      ['vegbunko', 'Szinaptikus végbunkók', '#e64980', 'Az axon végződései: ingerületátvivő anyagot ürítenek a szinapszisba.']],
    virus: [
      ['fej', 'Fej (fehérjeburok, kapszid)', '#91a7ff', 'Fehérjékből álló, húszlapú (ikozaéder) burok, amely az örökítőanyagot védi.'],
      ['dns', 'Örökítőanyag (DNS)', '#e03131', 'A fertőzéskor a baktériumba jut, és átprogramozza azt új vírusok gyártására.'],
      ['farok', 'Farok (összehúzódó hüvely)', '#adb5bd', 'Összehúzódva „befecskendezi” a DNS-t a baktériumba.'],
      ['alaplemez', 'Alaplemez', '#495057', 'A farok végén; a baktérium felszínéhez kapcsolódik.'],
      ['rost', 'Farokrostok', '#f59f00', 'Felismerik és megragadják a baktérium sejtfalának receptorait.']],
    sziv: [
      ['jpitvar', 'Jobb pitvar', '#74c0fc', 'Ide ömlik a felső és az alsó üres véna: a testből érkező oxigénszegény vér gyűlik itt. Falában van a szinuszcsomó, a szív ritmusadója.'],
      ['jkamra', 'Jobb kamra', '#4dabf7', 'A tüdőverőérbe, vagyis a kis vérkörbe pumpálja az oxigénszegény vért. Fala vékonyabb a balénál, mert csak a tüdőig kell eljuttatnia a vért.'],
      ['bpitvar', 'Bal pitvar', '#ffa8a8', 'A négy tüdővéna ide hozza a tüdőből az oxigéndús vért.'],
      ['bkamra', 'Bal kamra', '#ff6b6b', 'Az aortába, vagyis a nagy vérkörbe pumpál. A szív legvastagabb falú része, mert az egész testbe kell eljuttatnia a vért.'],
      ['sovany', 'Kamrai sövény', '#c2255c', 'Szívizomból álló fal a két kamra között: nem engedi keveredni az oxigéndús és az oxigénszegény vért.'],
      ['vitorlas', 'Vitorlás billentyűk', '#fff3bf', 'A pitvarok és a kamrák között vannak: jobb oldalon a háromhegyű, bal oldalon a kéthegyű (mitrális) billentyű. Kamrai összehúzódáskor bezárulnak, így a vér nem folyik vissza a pitvarba. Ínhúrok rögzítik őket a kamrafalhoz.'],
      ['felhold', 'Félholdas billentyűk', '#ffd43b', 'A tüdőverőér és az aorta kezdeténél: kamrai összehúzódáskor kinyílnak, elernyedéskor bezárulnak, hogy a vér ne folyjon vissza a kamrákba.'],
      ['uresvena', 'Felső és alsó üres véna', '#1971c2', 'A test vénás vérét szállítják a jobb pitvarba.'],
      ['tudovero', 'Tüdőverőér', '#4263eb', 'A jobb kamrából indul, és két ágra válva a két tüdőbe viszi az oxigénszegény vért.'],
      ['tudovena', 'Tüdővénák', '#fa5252', 'Négy véna, amely a tüdőből a bal pitvarba hozza az oxigéndús vért.'],
      ['aorta', 'Aorta', '#c92a2a', 'A bal kamrából indul; az aortaívből erednek a fej és a karok artériái, majd a gerinc előtt halad lefelé.'],
      ['koszoru', 'Koszorúerek', '#e8590c', 'Az aorta kezdeti szakaszából erednek, és magát a szívizmot látják el vérrel. Elzáródásuk szívinfarktust okoz.']],
    csont: [
      ['hartya', 'Csonthártya', '#ffa8a8', 'Erekben, idegekben gazdag hártya a csont felszínén. Innen vastagodik a csont, és ez gyógyítja a törést.'],
      ['tomor', 'Tömör csontállomány', '#f1e3c8', 'A csont középső szakaszának (diafízis) vastag, kemény fala. Oszteonokból (Havers-rendszerekből) épül fel.'],
      ['sarga', 'Velőüreg – sárga csontvelő', '#ffd43b', 'Felnőttben a velőüreget zsírszövet, sárga csontvelő tölti ki.'],
      ['szivacsos', 'Szivacsos csontállomány', '#e9d8a6', 'A csontvégekben: vékony csontgerendák hálózata, amelyek a terhelés irányába rendeződnek. Könnyű, mégis erős.'],
      ['voros', 'Vörös csontvelő', '#e03131', 'A szivacsos állomány hézagaiban: itt képződnek a vérsejtek.'],
      ['porc', 'Ízületi porc', '#a5d8ff', 'Sima üvegporc az ízületi felszíneken: csökkenti a súrlódást, tompítja az ütéseket.'],
      ['novporc', 'Növekedési porckorong', '#74c0fc', 'A csontvég és a középső szakasz határán: itt nő a csont hosszában. A növekedés végén elcsontosodik.']],
    virag: [
      ['kocsany', 'Virágkocsány, vacok', '#2f9e44', 'A kocsány tartja a virágot; a vacok a kiszélesedő vége, erre ülnek a virágrészek.'],
      ['csesze', 'Csészelevelek', '#69db7c', 'A legkülső virágtakaró levelek: a bimbót védik.'],
      ['szirom', 'Sziromlevelek', '#f783ac', 'Feltűnő színük, illatuk a beporzó rovarokat csalogatja.'],
      ['porzoszal', 'Porzószál', '#fff3bf', 'A porzó szára; a portokot tartja.'],
      ['portok', 'Portok', '#fab005', 'A porzó feje: itt képződik a virágpor (pollen), benne a hímivarsejtek.'],
      ['bibe', 'Bibe', '#d6336c', 'A termő ragacsos csúcsa: ide jut megporzáskor a virágpor.'],
      ['bibeszal', 'Bibeszál', '#e599f7', 'A bibét a magházzal köti össze; ebben nő le a pollentömlő.'],
      ['maghaz', 'Magház', '#b2f2bb', 'A termő kiszélesedő alsó része. Megtermékenyítés után termés fejlődik belőle.'],
      ['magkezd', 'Magkezdemények', '#ffffff', 'A magházban ülnek, bennük a petesejt. Megtermékenyítés után magvak lesznek.']],
    bor: [
      ['felham', 'Felhám', '#e8b796', 'Többrétegű, elszarusodó laphám, erek nélkül. Alsó rétege osztódik, a felső sejtek elszarusodnak és lehámlanak. Itt termelődik a melanin.'],
      ['irha', 'Irha', '#ffc9c9', 'Tömött rostos kötőszövet: erős és rugalmas. Benne vannak az erek, az idegvégződések, a mirigyek és a szőrtüszők.'],
      ['boralja', 'Bőralja (zsírszövet)', '#ffe066', 'Laza kötőszövet sok zsírsejttel: hőszigetelés, energiaraktár, ütéstompítás.'],
      ['szor', 'Szőr és szőrhagyma', '#5c3d2e', 'A szőr elszarusodott sejtekből áll; a szőrhagymában lévő sejtek osztódásával nő.'],
      ['tuszo', 'Szőrtüsző', '#d0bfff', 'A felhám betüremkedése az irhába, amely körülveszi a szőrt.'],
      ['faggyu', 'Faggyúmirigy', '#ffd8a8', 'A szőrtüszőbe ürülő zsíros váladék puhán, vízhatlanul tartja a bőrt és a szőrt.'],
      ['verejtek', 'Verejtékmirigy', '#4dabf7', 'Gombolyag alakú mirigy, kivezetőcsöve a bőr felszínére nyílik. A verejték párolgása hűti a testet.'],
      ['er', 'Erek', '#e03131', 'Az irhában futó artériák, vénák és a felhám alá nyúló hajszálérhurkok. Tágulásuk és szűkülésük a hőszabályozást szolgálja.'],
      ['ideg', 'Idegvégződések', '#fcc419', 'Érintés-, nyomás-, hő- és fájdalomérzékelő receptorok. A réteges tok a mély nyomást érzékelő Pacini-test.']],
    level: [
      ['kutikula', 'Kutikula', '#e6fcf5', 'Viaszos réteg a felső bőrszövet felett: csökkenti a párologtatást.'],
      ['felsobor', 'Felső bőrszövet', '#c3fae8', 'Egyrétegű, színtelen sejtek: átengedik a fényt, védenek. Gázcserenyílás itt alig van.'],
      ['oszlopos', 'Oszlopos alapszövet', '#51cf66', 'Hosszúkás, szorosan álló sejtek sok zöld színtesttel – a fotoszintézis fő helye.'],
      ['kloro', 'Zöld színtestek', '#2b8a3e', 'A fotoszintézis sejtalkotói. A bőrszövet sejtjeiben nincsenek, a zárósejtekben viszont vannak.'],
      ['szivacsos', 'Szivacsos alapszövet', '#8ce99a', 'Lazán álló sejtek, köztük nagy, levegővel telt járatok: ezekben áramlik a CO₂, az O₂ és a vízgőz.'],
      ['alsobor', 'Alsó bőrszövet', '#96f2d7', 'A levél fonákja: itt van a legtöbb gázcserenyílás.'],
      ['zaro', 'Zárósejtek (gázcserenyílás)', '#37b24d', 'Bab alakú sejtpár. Ha vizet vesznek fel, meggörbülnek, és a nyílás kinyílik; vízhiányban bezáródik.'],
      ['faresz', 'Farész (levélér)', '#c92a2a', 'Elhalt sejtekből álló vízszállító csövek: vizet és ásványi sókat hoznak a levélbe.'],
      ['hancs', 'Háncsrész (levélér)', '#f59f00', 'Élő rostacsövek: a fotoszintézisben készült cukrot szállítják el a levélből.']]
  };
  function view3D(app, id, api) {
    const M = MODELS3D.find(m => m[0] === id); if (!M) { location.hash = '#labor'; return; }
    const P = PARTINFO[id];
    app.innerHTML = head(M[1] + ' ' + M[2], M[3]) + '<div class="lab3d"><div class="stage" id="stage"><div class="tag" id="tag">Koppints egy részre!</div><div class="hint">🖱️ Húzd: forgatás · görgő / két ujj: nagyítás · koppintás: részlet</div></div>' +
      '<aside class="card"><h3 id="pt">Részek</h3><div id="pi" class="mut">Koppints a modellen egy részre, vagy válassz a listából.</div><div id="x3"></div><div class="parts">' + P.map(p => '<button data-p="' + p[0] + '"><i style="background:' + p[2] + '"></i>' + api.esc(p[1]) + '</button>').join('') + '</div><p class="mut" style="font-size:13px;margin-bottom:0">A modell leegyszerűsített, a méretarányok nem valósak.</p></aside></div>';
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
    const cam = new T.PerspectiveCamera(42, 1, 0.1, 200); cam.position.set(0, 0, 14);
    scene.add(new T.AmbientLight(0xffffff, 0.55));
    const dl = new T.DirectionalLight(0xffffff, 0.9); dl.position.set(5, 8, 10); scene.add(dl);
    const dl2 = new T.DirectionalLight(0x9db4ff, 0.35); dl2.position.set(-6, -4, -5); scene.add(dl2);
    const root = new T.Group(); scene.add(root);
    const col = k => (P.find(p => p[0] === k) || [0, 0, '#ccc'])[2];
    const mats = {};
    const mat = (k, o) => { const key = k + JSON.stringify(o || {}); if (!mats[key]) mats[key] = new T.MeshStandardMaterial(Object.assign({ color: col(k), roughness: .55, metalness: .05 }, o || {})); return mats[key]; };
    const tagged = [];
    const add = (mesh, k, parent) => { mesh.userData.part = k; (parent || root).add(mesh); tagged.push(mesh); return mesh; };
    const V = (x, y, z) => new T.Vector3(x, y, z);
    function cyl(a, b, r, m, k, parent) { const d = new T.Vector3().subVectors(b, a); const g = new T.CylinderGeometry(r, r, d.length(), 10); const mesh = new T.Mesh(g, m); mesh.position.copy(a).addScaledVector(d, .5); mesh.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); return add(mesh, k, parent); }
    function sph(p, r, m, k, sx, sy, sz, parent) { const mesh = new T.Mesh(new T.SphereGeometry(r, 24, 16), m); mesh.position.copy(p); if (sx) mesh.scale.set(sx, sy, sz); return add(mesh, k, parent); }
    const R = seeded(7); let tick = null;
    const inBall = (rad, avoid, ar) => { for (let i = 0; i < 200; i++) { const p = V(R() * 2 - 1, R() * 2 - 1, R() * 2 - 1).multiplyScalar(rad); if (p.length() < rad && (!avoid || p.distanceTo(avoid) > ar)) return p; } return V(0, 0, 0); };

    if (id === 'dns') {
      const n = 26, rad = 1.6, rise = .42, turn = Math.PI * 2 / 10, seq = 'ATGCGTACCGATTGCAGCTAGGCTAT';
      let prev1, prev2;
      for (let i = 0; i < n; i++) {
        const a = i * turn, y = (i - n / 2) * rise;
        const p1 = V(Math.cos(a) * rad, y, Math.sin(a) * rad), p2 = V(Math.cos(a + Math.PI * .78) * rad, y, Math.sin(a + Math.PI * .78) * rad);
        sph(p1, .2, mat('gerinc'), 'gerinc'); sph(p2, .2, mat('gerinc'), 'gerinc');
        if (prev1) { cyl(prev1, p1, .08, mat('gerinc'), 'gerinc'); cyl(prev2, p2, .08, mat('gerinc'), 'gerinc'); }
        prev1 = p1; prev2 = p2;
        const b = seq[i % seq.length], pair = { A: 'T', T: 'A', G: 'C', C: 'G' }[b];
        const mid = p1.clone().add(p2).multiplyScalar(.5);
        cyl(p1, mid, .13, mat(b), b); cyl(mid, p2, .13, mat(pair), pair);
      }
      root.rotation.z = .25; cam.position.z = 16;
    } else if (id === 'allati') {
      sph(V(0, 0, 0), 4, mat('membran', { transparent: true, opacity: .18, depthWrite: false, side: T.DoubleSide }), 'membran');
      const nuc = V(.4, .2, 0);
      sph(nuc, 1.35, mat('mag', { transparent: true, opacity: .75 }), 'mag');
      sph(nuc.clone().add(V(.35, .3, .3)), .45, mat('magvacska'), 'magvacska');
      for (let i = 0; i < 7; i++) { const p = inBall(3.1, nuc, 2.1); const m = new T.Mesh(new T.CapsuleGeometry(.22, .7, 6, 12), mat('mito')); m.position.copy(p); m.rotation.set(R() * 3, R() * 3, R() * 3); add(m, 'mito'); }
      for (let i = 0; i < 4; i++) { const t = new T.Mesh(new T.TorusGeometry(1.75 + i * .28, .07, 8, 40, Math.PI * 1.1), mat('er')); t.position.copy(nuc); t.rotation.set(.3 * i, 1.2 + .2 * i, .4); add(t, 'er'); }
      for (let i = 0; i < 40; i++) { const a = R() * Math.PI * 1.1, rr = 1.75 + Math.floor(R() * 4) * .28; const p = V(Math.cos(a) * rr, Math.sin(a) * rr, 0); const e = new T.Euler(.3 * Math.floor(R() * 4), 1.3, .4); p.applyEuler(e).add(nuc); sph(p, .06, mat('ribo'), 'ribo'); }
      for (let i = 0; i < 30; i++) sph(inBall(3.5, nuc, 1.6), .05, mat('ribo'), 'ribo');
      const gp = V(-2.1, -.9, .6);
      for (let i = 0; i < 5; i++) { const d = new T.Mesh(new T.CylinderGeometry(.75 - i * .07, .75 - i * .07, .09, 24, 1, false, 0, Math.PI), mat('golgi')); d.position.copy(gp).add(V(0, i * .17, 0)); d.rotation.set(0, .8, 0); add(d, 'golgi'); }
      for (let i = 0; i < 5; i++) sph(inBall(3.2, nuc, 2), .22, mat('lizo'), 'lizo');
      const cp = V(-1.6, 1.8, .9);
      cyl(cp.clone().add(V(-.25, 0, 0)), cp.clone().add(V(.25, 0, 0)), .1, mat('centri'), 'centri');
      cyl(cp.clone().add(V(.1, -.25, .25)), cp.clone().add(V(.1, .25, .25)), .1, mat('centri'), 'centri');
    } else if (id === 'novenyi') {
      const box = (w, h, d, m, k) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); return add(b, k); };
      box(8, 5, 5, mat('fal', { transparent: true, opacity: .28, depthWrite: false }), 'fal');
      const e = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(8, 5, 5)), new T.LineBasicMaterial({ color: 0x8d6e3f })); e.userData.part = 'fal'; root.add(e);
      box(7.6, 4.6, 4.6, mat('membran', { transparent: true, opacity: .12, depthWrite: false }), 'membran');
      sph(V(.4, 0, 0), 1, mat('vakuolum', { transparent: true, opacity: .45, depthWrite: false }), 'vakuolum', 3, 1.8, 1.8);
      for (let i = 0; i < 14; i++) { const side = i % 4; const x = (R() * 2 - 1) * 3.3; const y = side < 2 ? (side ? 1.95 : -1.95) : (R() * 2 - 1) * 1.8; const z = side >= 2 ? (side === 2 ? 1.95 : -1.95) : (R() * 2 - 1) * 1.8; const m = sph(V(x, y, z), .34, mat('kloro'), 'kloro', 1.4, .7, 1); m.rotation.set(R() * 2, R() * 2, R() * 2); }
      sph(V(-3, 1.2, 1.2), .75, mat('mag'), 'mag');
      for (let i = 0; i < 4; i++) { const m = new T.Mesh(new T.CapsuleGeometry(.16, .5, 6, 10), mat('mito')); m.position.set((R() * 2 - 1) * 3.2, -1.8 + R() * .3, (R() * 2 - 1) * 1.6); m.rotation.set(R() * 3, R() * 3, R() * 3); add(m, 'mito'); }
      cam.position.z = 15;
    } else if (id === 'neuron') {
      const so = V(-4, 0, 0);
      sph(so, .9, mat('soma'), 'soma');
      const branch = (from, dir, len, r, depth) => { const to = from.clone().addScaledVector(dir, len); cyl(from, to, r, mat('dendrit'), 'dendrit'); if (depth > 0) for (let k = 0; k < 2; k++) { const nd = dir.clone().add(V(R() - .5, R() - .5, R() - .5)).normalize(); branch(to, nd, len * .7, r * .7, depth - 1); } };
      for (let i = 0; i < 6; i++) { const a = Math.PI * (.55 + i * .18); const d = V(Math.cos(a), Math.sin(a) * (i % 2 ? 1 : -1), (R() - .5) * .8).normalize(); branch(so.clone().addScaledVector(d, .8), d, 1.2, .1, 2); }
      const ax0 = so.clone().add(V(.85, 0, 0)), ax1 = V(5, 0, 0);
      cyl(ax0, ax1, .1, mat('axon'), 'axon');
      for (let x = -2.6; x < 4.3; x += 1.15) { cyl(V(x, 0, 0), V(x + .9, 0, 0), .26, mat('mielin', { roughness: .3 }), 'mielin'); sph(V(x + 1.02, 0, 0), .13, mat('ranvier'), 'ranvier'); }
      for (let i = 0; i < 5; i++) { const d = V(1, (i - 2) * .45, (R() - .5) * .6).normalize(); const end = ax1.clone().addScaledVector(d, 1.2); cyl(ax1, end, .07, mat('axon'), 'axon'); sph(end, .2, mat('vegbunko'), 'vegbunko'); }
      cam.position.z = 13;
    } else if (id === 'virus') {
      const headM = new T.Mesh(new T.IcosahedronGeometry(1.5, 0), mat('fej', { transparent: true, opacity: .55, flatShading: true })); headM.position.set(0, 2.7, 0); headM.scale.set(1, 1.25, 1); add(headM, 'fej');
      const wire = new T.LineSegments(new T.EdgesGeometry(new T.IcosahedronGeometry(1.5, 0)), new T.LineBasicMaterial({ color: 0x3b5bdb })); wire.position.copy(headM.position); wire.scale.copy(headM.scale); wire.userData.part = 'fej'; root.add(wire);
      const pts = []; for (let i = 0; i < 160; i++) { const t = i / 160 * Math.PI * 12; pts.push(V(Math.cos(t) * .7 * Math.sin(i / 160 * Math.PI), 2.7 + (i / 160 - .5) * 2.4, Math.sin(t) * .7 * Math.sin(i / 160 * Math.PI))); }
      add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 300, .05, 6, false), mat('dns')), 'dns');
      cyl(V(0, 1.15, 0), V(0, -1.4, 0), .32, mat('farok'), 'farok');
      for (let y = 1; y > -1.4; y -= .28) { const ring = new T.Mesh(new T.TorusGeometry(.34, .05, 6, 20), mat('farok')); ring.position.set(0, y, 0); ring.rotation.x = Math.PI / 2; add(ring, 'farok'); }
      const plate = new T.Mesh(new T.CylinderGeometry(.75, .75, .18, 6), mat('alaplemez')); plate.position.set(0, -1.5, 0); add(plate, 'alaplemez');
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const p0 = V(Math.cos(a) * .7, -1.5, Math.sin(a) * .7); const p1 = V(Math.cos(a) * 1.9, -.6, Math.sin(a) * 1.9); const p2 = V(Math.cos(a) * 2.6, -2.9, Math.sin(a) * 2.6); cyl(p0, p1, .05, mat('rost'), 'rost'); cyl(p1, p2, .05, mat('rost'), 'rost'); }
      root.position.y = -.4; cam.position.z = 13;
    } else if (id === 'sziv') {
      const DS = T.DoubleSide, wall = k => mat(k, { transparent: true, opacity: .38, side: DS, depthWrite: false });
      const ch = {};
      ch.jp = sph(V(-1.15, .9, .2), .85, wall('jpitvar'), 'jpitvar', 1, 1.05, .9);
      ch.jk = sph(V(-.45, -.55, .45), 1.1, wall('jkamra'), 'jkamra', 1, 1.1, .75);
      ch.bp = sph(V(.85, 1.05, -.55), .8, wall('bpitvar'), 'bpitvar', 1.1, .9, .85);
      ch.bk = sph(V(.65, -.75, -.05), 1.2, wall('bkamra'), 'bkamra', .95, 1.25, .9); ch.bk.rotation.z = -.35;
      Object.values(ch).forEach(m => { m.userData.s0 = m.scale.clone(); });
      const sep = new T.Mesh(new T.BoxGeometry(.16, 1.9, 1.2), mat('sovany')); sep.position.set(.12, -.6, .22); sep.rotation.z = -.2; add(sep, 'sovany');
      const tb = (pts, r, k) => add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p))), 64, r, 12, false), mat(k)), k);
      tb([[-1.25, 3.2, 0], [-1.22, 2.2, .08], [-1.2, 1.5, .15]], .26, 'uresvena');
      tb([[-1.0, -2.2, -.3], [-1.05, -.8, -.15], [-1.1, .2, 0]], .28, 'uresvena');
      tb([[0, .7, .7], [.15, 1.4, .65], [.32, 1.9, .55]], .27, 'tudovero');
      tb([[.32, 1.9, .55], [.9, 2.1, .35], [1.6, 2.0, .05]], .17, 'tudovero');
      tb([[.32, 1.9, .55], [-.1, 2.15, -.1], [-.8, 2.1, -.35], [-1.6, 2.0, -.4]], .17, 'tudovero');
      tb([[-1.7, 1.35, -.85], [-.6, 1.25, -.85], [.35, 1.1, -.75]], .11, 'tudovena'); tb([[-1.7, .8, -.85], [-.6, .82, -.82], [.4, .85, -.7]], .11, 'tudovena');
      tb([[1.95, 1.4, -.6], [1.5, 1.25, -.6], [1.25, 1.15, -.6]], .11, 'tudovena'); tb([[1.95, .8, -.6], [1.5, .85, -.6], [1.3, .88, -.6]], .11, 'tudovena');
      tb([[.2, .45, .05], [-.25, 1.6, .25], [-.15, 2.6, .1], [.4, 3.0, -.3], [.9, 2.5, -.75], [.95, 1.0, -.95], [.9, -1.6, -.95]], .3, 'aorta');
      [[-.05, 2.9, 0], [.25, 3.05, -.15], [.6, 2.95, -.45]].forEach(([x, y, z]) => tb([[x, y - .1, z], [x - .05, y + .5, z], [x - .1, y + .9, z]], .09, 'aorta'));
      tb([[-.1, .7, .3], [-.6, .4, .78], [-1.3, -.2, .62], [-1.2, -1.0, 0]], .055, 'koszoru');
      tb([[.25, .75, .3], [.4, .3, .95], [.5, -.8, .98], [.8, -1.9, .5]], .055, 'koszoru');
      tb([[.35, .6, .1], [1.2, .1, -.2], [1.3, -.4, -.7]], .05, 'koszoru');
      // billentyűk: csuklópántos vitorlák, amelyek az áramlás irányába nyílnak
      const valves = [];
      const valve = (c, dir, n, r, k, av) => {
        const g = new T.Group(); g.position.copy(c); g.quaternion.setFromUnitVectors(V(0, -1, 0), dir.clone().normalize()); root.add(g);
        const ring = new T.Mesh(new T.TorusGeometry(r, .035, 8, 32), mat(k)); ring.rotation.x = Math.PI / 2; add(ring, k, g);
        const w = r * Math.sin(Math.PI / n) * 1.05, piv = [];
        for (let i = 0; i < n; i++) {
          const a = (i + .5) / n * Math.PI * 2, p = new T.Group(); p.position.set(r * Math.cos(a), 0, r * Math.sin(a)); p.rotation.set(0, -a, 0); g.add(p);
          const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute([0, 0, -w, 0, 0, w, -r * .97, 0, 0], 3)); geo.computeVertexNormals();
          add(new T.Mesh(geo, mat(k, { side: DS })), k, p); piv.push(p);
        }
        valves.push({ piv, av });
      };
      valve(V(-.85, .2, .35), V(.4, -1, .2), 3, .38, 'vitorlas', true);
      valve(V(.75, .3, -.35), V(-.1, -1, .35), 2, .36, 'vitorlas', true);
      valve(V(0, .7, .7), V(.15, 1, -.05), 3, .27, 'felhold', false);
      valve(V(.2, .45, .05), V(-.35, 1, .15), 3, .29, 'felhold', false);
      // véráramlás
      const FL = [
        [[-1.25, 3.2, 0], [-1.2, 1.4, .15], [-1.0, .7, .25], [-.85, .2, .35], [-.5, -.5, .55], [-.2, -.4, .7], [0, .7, .7], [.3, 1.9, .55], [1.6, 2.0, .05]],
        [[-1.0, -2.2, -.3], [-1.1, .3, .05], [-.95, .6, .25], [-.85, .2, .35], [-.5, -.6, .5], [-.15, -.3, .7], [0, .7, .7], [.25, 1.9, .55], [-.4, 2.12, -.2], [-1.6, 2.0, -.4]],
        [[-1.7, 1.35, -.85], [.3, 1.1, -.75], [.8, .9, -.5], [.75, .3, -.35], [.7, -.6, -.1], [.55, -.4, .05], [.2, .45, .05], [-.25, 1.6, .25], [-.15, 2.6, .1], [.4, 3.0, -.3], [.9, 2.5, -.75], [.95, 1.0, -.95], [.9, -1.6, -.95]],
        [[1.95, 1.4, -.6], [1.2, 1.1, -.6], [.75, .3, -.35], [.7, -.6, -.1], [.55, -.4, .05], [.2, .45, .05], [-.25, 1.6, .25], [-.15, 2.6, .1], [.4, 3.0, -.3], [.9, 2.5, -.75], [.95, 1.0, -.95], [.9, -1.6, -.95]]
      ].map((pts, i) => ({ c: new T.CatmullRomCurve3(pts.map(p => V(...p))), col: i < 2 ? 0x1c7ed6 : 0xe03131 }));
      const dg = new T.SphereGeometry(.07, 8, 6), dts = [];
      FL.forEach(f => { const L = f.c.getLength(), n = Math.round(L * 5), m = new T.MeshBasicMaterial({ color: f.col }); for (let i = 0; i < n; i++) { const d = new T.Mesh(dg, m); root.add(d); dts.push({ d, f, L, u: i / n }); } });
      const box = document.getElementById('x3');
      if (box) box.innerHTML = '<div class="state" id="ph" style="margin-top:10px;font-size:14px"></div><div class="parts"><button id="hplay" class="on">⏸ Szívciklus</button><select id="hspd" style="font:inherit;padding:6px;border-radius:10px;border:2px solid var(--line)"><option value=".25">lassú</option><option value=".45" selected>közepes</option><option value="1.1">valós (kb. 70/perc)</option></select></div>';
      let cyc = 0, playH = true, spdH = .45, lastPh = '';
      if (box) { $('#hplay').onclick = () => { playH = !playH; $('#hplay').textContent = (playH ? '⏸' : '▶') + ' Szívciklus'; $('#hplay').classList.toggle('on', playH); }; $('#hspd').onchange = e => { spdH = +e.target.value; }; }
      const PH = [
        [0, .15, 'Pitvari szisztolé', 'A pitvarok összehúzódnak, és a vért a nyitott vitorlás billentyűkön át a kamrákba préselik. A félholdas billentyűk zárva vannak.'],
        [.15, .5, 'Kamrai szisztolé', 'A kamrák összehúzódnak. A vitorlás billentyűk bezáródnak (első szívhang), a félholdas billentyűk kinyílnak: a jobb kamra a tüdőverőérbe, a bal kamra az aortába löki a vért.'],
        [.5, 1, 'Diasztolé (elernyedés)', 'A kamrák elernyednek, a félholdas billentyűk bezáródnak (második szívhang). A vitorlás billentyűk kinyílnak, a vénákból érkező vér a pitvarokon át a kamrákba áramlik.']
      ];
      const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
      tick = dt => {
        if (playH) cyc = (cyc + dt * spdH) % 1;
        const atr = cyc < .15 ? Math.sin(cyc / .15 * Math.PI) : 0, ven = cyc >= .15 && cyc < .5 ? Math.sin((cyc - .15) / .35 * Math.PI) : 0;
        [['jp', atr], ['bp', atr], ['jk', ven], ['bk', ven]].forEach(([k, a]) => ch[k].scale.copy(ch[k].userData.s0).multiplyScalar(1 - .14 * a));
        const avOpen = cyc < .15 ? 1 : cyc < .5 ? 1 - sm((cyc - .15) / .04) : sm((cyc - .5) / .1) * 1, slOpen = cyc >= .17 && cyc < .5 ? sm((cyc - .17) / .05) * (1 - sm((cyc - .46) / .04)) : 0;
        valves.forEach(v => v.piv.forEach(p => { p.rotation.z = (v.av ? avOpen : slOpen) * 1.15; }));
        const fs = .25 + 1.6 * Math.max(atr * .5, ven);
        if (playH) dts.forEach(o => { o.u = (o.u + dt * spdH * fs * 2.2 / o.L) % 1; o.d.position.copy(o.f.c.getPointAt(Math.min(.999, Math.max(0, o.u)))); });
        const ph = PH.find(p => cyc >= p[0] && cyc < p[1]) || PH[2];
        if (box && ph[2] !== lastPh) { lastPh = ph[2]; $('#ph').innerHTML = '<b>' + ph[2] + ':</b> ' + ph[3]; }
      };
      cam.position.z = 11;
    } else if (id === 'csont') {
      const DS = T.DoubleSide, cut = Math.PI * 1.45;
      // csonthártya és tömör állomány – egy szelet hiányzik, így belelátunk
      add(new T.Mesh(new T.CylinderGeometry(.98, .98, 6.6, 40, 1, true, 0, cut), mat('hartya', { transparent: true, opacity: .45, side: DS, depthWrite: false })), 'hartya');
      add(new T.Mesh(new T.CylinderGeometry(.9, .9, 6.6, 40, 1, true, 0, cut), mat('tomor', { side: DS })), 'tomor');
      add(new T.Mesh(new T.CylinderGeometry(.55, .55, 6.6, 40, 1, true, 0, cut), mat('tomor', { side: DS })), 'tomor');
      [3.3, -3.3].forEach(y => { const r = new T.Mesh(new T.RingGeometry(.55, .9, 40, 1, 0, cut), mat('tomor', { side: DS })); r.rotation.x = -Math.PI / 2; r.position.y = y; add(r, 'tomor'); });
      add(new T.Mesh(new T.CylinderGeometry(.53, .53, 6.5, 30, 1, false, 0, cut), mat('sarga')), 'sarga');
      [1, -1].forEach(s => {
        const c = V(0, s * 4.35, 0);
        sph(c, 1.35, mat('szivacsos', { transparent: true, opacity: .28, depthWrite: false }), 'szivacsos', 1, .85, 1);
        for (let i = 0; i < 46; i++) { const a = inBall(1.05).add(c), b = a.clone().add(V(R() - .5, R() - .5, R() - .5).multiplyScalar(.8)); cyl(a, b, .05, mat('szivacsos'), 'szivacsos'); }
        for (let i = 0; i < 22; i++) sph(inBall(.95).add(c), .1, mat('voros'), 'voros');
        const cap = new T.Mesh(new T.SphereGeometry(1.4, 32, 12, 0, Math.PI * 2, 0, .95), mat('porc', { side: DS })); cap.position.copy(c); cap.scale.set(1, .85, 1); if (s < 0) cap.rotation.x = Math.PI; add(cap, 'porc');
        const disc = new T.Mesh(new T.CylinderGeometry(1.02, 1.02, .14, 36), mat('novporc')); disc.position.set(0, s * 3.42, 0); add(disc, 'novporc');
      });
      cam.position.z = 17;
    } else if (id === 'virag') {
      cyl(V(0, -4.2, 0), V(0, -.1, 0), .16, mat('kocsany'), 'kocsany');
      sph(V(0, 0, 0), .5, mat('kocsany'), 'kocsany', 1.3, .6, 1.3);
      const ring = (n, k, off, len, wid, tilt, y, r0) => { for (let i = 0; i < n; i++) { const g = new T.Group(); g.position.y = y; g.rotation.y = -(i / n * Math.PI * 2 + off); root.add(g); const inner = new T.Group(); inner.rotation.z = tilt; g.add(inner); const m = new T.Mesh(new T.SphereGeometry(1, 24, 12), mat(k)); m.scale.set(len, .07, wid); m.position.x = r0 + len; add(m, k, inner); } };
      ring(5, 'csesze', .6, .85, .35, -.25, -.05, .2);
      ring(5, 'szirom', 0, 1.5, .7, .45, .15, .25);
      sph(V(0, .75, 0), .6, mat('maghaz', { transparent: true, opacity: .5, depthWrite: false }), 'maghaz', 1, 1.25, 1);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sph(V(Math.cos(a) * .28, .75 + (i % 2 ? .2 : -.2), Math.sin(a) * .28), .11, mat('magkezd'), 'magkezd'); }
      cyl(V(0, 1.4, 0), V(0, 2.75, 0), .08, mat('bibeszal'), 'bibeszal');
      sph(V(0, 2.85, 0), .24, mat('bibe'), 'bibe', 1.4, .6, 1.4);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + .2, b = V(Math.cos(a) * .75, .3, Math.sin(a) * .75), t2 = V(Math.cos(a) * 1.25, 2.1, Math.sin(a) * 1.25); cyl(b, t2, .04, mat('porzoszal'), 'porzoszal'); const an = new T.Mesh(new T.CapsuleGeometry(.1, .28, 6, 10), mat('portok')); an.position.copy(t2).add(V(0, .18, 0)); add(an, 'portok'); }
      cam.position.z = 13;
    } else if (id === 'bor') {
      const W = 6.4, D = 3.6, slab = (y0, y1, k, o) => { const b = new T.Mesh(new T.BoxGeometry(W, y1 - y0, D), mat(k, o)); b.position.y = (y0 + y1) / 2; return add(b, k); };
      slab(1.55, 2.05, 'felham', { transparent: true, opacity: .75 });
      slab(-.6, 1.55, 'irha', { transparent: true, opacity: .22, depthWrite: false });
      slab(-2.7, -.6, 'boralja', { transparent: true, opacity: .16, depthWrite: false });
      for (let i = 0; i < 34; i++) sph(V((R() * 2 - 1) * 2.75, -2.3 + R() * 1.35, (R() * 2 - 1) * 1.4), .24 + R() * .1, mat('boralja', { roughness: .3 }), 'boralja');
      // szőr, szőrtüsző, faggyúmirigy
      const hb = V(-1.7, -.9, 0), ht = V(-2.5, 3.6, 0);
      cyl(hb, ht, .09, mat('szor'), 'szor');
      sph(hb, .22, mat('szor'), 'szor', 1, 1.3, 1);
      cyl(hb.clone().add(V(0, -.1, 0)), V(-2.05, 1.95, 0), .3, mat('tuszo', { transparent: true, opacity: .45, depthWrite: false }), 'tuszo');
      for (let i = 0; i < 6; i++) sph(V(-1.4 + (i % 2) * .22, .65 + Math.floor(i / 2) * .2, (i % 3 - 1) * .2), .17, mat('faggyu'), 'faggyu');
      // verejtékmirigy
      const knot = new T.Mesh(new T.TorusKnotGeometry(.38, .09, 80, 8, 2, 3), mat('verejtek')); knot.position.set(1.6, -1.05, 0); add(knot, 'verejtek');
      const duct = []; for (let i = 0; i <= 20; i++) { const t = i / 20; duct.push(V(1.6 + Math.sin(t * 9) * .15, -.75 + t * 2.8, 0)); }
      add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(duct), 60, .06, 6, false), mat('verejtek')), 'verejtek');
      // erek: artéria (piros) és véna (kék), hajszálérhurkok a felhám alatt
      [[.9, '#e03131'], [-.9, '#1c7ed6']].forEach(([z, c]) => { cyl(V(-3.2, -.35, z), V(3.2, -.35, z), .12, mat('er', { color: c }), 'er'); });
      for (let x = -2.6; x <= 2.7; x += 1.3) { const pts = [V(x, -.35, .9), V(x, 1.35, .3), V(x + .15, 1.45, 0), V(x, 1.35, -.3), V(x, -.35, -.9)]; add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 30, .045, 6, false), mat('er', { color: '#c2255c' })), 'er'); }
      // idegvégződések: Pacini-test a bőraljában, szabad végződés a felhám alatt
      cyl(V(-.2, -2.6, .4), V(.2, 1.4, .4), .05, mat('ideg'), 'ideg');
      for (let i = 0; i < 4; i++) sph(V(.35, -1.9, .4), .18 + i * .07, mat('ideg', { transparent: true, opacity: .35 + i * .1, depthWrite: false }), 'ideg', 1, 1.6, 1);
      cam.position.z = 14;
    } else if (id === 'level') {
      const W = 8, D = 3;
      const k1 = new T.Mesh(new T.BoxGeometry(W, .12, D), mat('kutikula', { transparent: true, opacity: .7 })); k1.position.y = 2.1; add(k1, 'kutikula');
      for (let x = -3.5; x <= 3.5; x += 1) { const c = new T.Mesh(new T.BoxGeometry(.94, .5, D * .98), mat('felsobor')); c.position.set(x, 1.78, 0); add(c, 'felsobor'); }
      for (let x = -3.75; x <= 3.76; x += .5) for (let z = -1; z <= 1; z += 1) { const c = new T.Mesh(new T.CapsuleGeometry(.2, .75, 6, 10), mat('oszlopos')); c.position.set(x, .95, z); add(c, 'oszlopos'); for (let j = 0; j < 3; j++) sph(V(x + (j - 1) * .12, .7 + j * .25, z + .2), .07, mat('kloro'), 'kloro'); }
      for (let i = 0; i < 70; i++) { const p = V((R() * 2 - 1) * 3.7, -.9 + R() * 1.1, (R() * 2 - 1) * 1.3); if (Math.hypot(p.x, p.y + .35) < .95) continue; sph(p, .24, mat('szivacsos'), 'szivacsos', 1.2, .8, 1); }
      for (let x = -3.5; x <= 3.5; x += 1) { if (x === 1.5 || x === -2.5) continue; const c = new T.Mesh(new T.BoxGeometry(.94, .4, D * .98), mat('alsobor')); c.position.set(x, -1.3, 0); add(c, 'alsobor'); }
      [1.5, -2.5].forEach(x => { [-1, 1].forEach(s => { const g = new T.Mesh(new T.CapsuleGeometry(.17, D * .7, 6, 12), mat('zaro')); g.rotation.x = Math.PI / 2; g.position.set(x + s * .3, -1.3, 0); add(g, 'zaro'); for (let j = -1; j <= 1; j++) sph(V(x + s * .3, -1.3, j * .8), .07, mat('kloro'), 'kloro'); }); });
      const fa = new T.Mesh(new T.CylinderGeometry(.42, .42, D, 24), mat('faresz')); fa.rotation.x = Math.PI / 2; fa.position.set(0, -.15, 0); add(fa, 'faresz');
      const ha = new T.Mesh(new T.CylinderGeometry(.34, .34, D, 24), mat('hancs')); ha.rotation.x = Math.PI / 2; ha.position.set(0, -.75, 0); add(ha, 'hancs');
      cam.position.z = 14;
    }

    // --- interakció ---
    let rx = .25, ry = 0, auto = true, dist = cam.position.z;
    const ptrs = new Map(); let pinch0 = 0, dist0 = dist, moved = 0;
    const el = renderer.domElement;
    el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; auto = false; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = dist; } });
    el.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); if (ptrs.size === 1) { ry += dx * .01; rx = Math.max(-1.4, Math.min(1.4, rx + dy * .01)); } p.x = e.clientX; p.y = e.clientY; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) dist = Math.max(5, Math.min(30, dist0 * pinch0 / d)); } });
    const up = e => { if (ptrs.size === 1 && moved < 8) pick(e); ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => ptrs.delete(e.pointerId));
    el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(5, Math.min(30, dist * (e.deltaY > 0 ? 1.08 : .92))); }, { passive: false });
    const ray = new T.Raycaster(), mv = new T.Vector2();
    let sel = null; const seen = new Set();
    function select(k) {
      sel = k; tagged.forEach(m => { const on = m.userData.part === k; if (m.material.emissive) { m.material = m.material.clone(); m.material.emissive = new T.Color(on ? 0x444444 : 0x000000); } });
      const info = P.find(p => p[0] === k); if (!info) return;
      $('#tag').textContent = info[1]; $('#pt').textContent = info[1]; $('#pi').textContent = info[3];
      $$('.parts button').forEach(b => b.classList.toggle('on', b.dataset.p === k));
      seen.add(k); if (seen.size >= Math.min(P.length, 4)) award(api, '3d-' + id, 10);
    }
    function pick(e) { const r = el.getBoundingClientRect(); mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1; ray.setFromCamera(mv, cam); const hit = ray.intersectObjects(tagged, false).find(h => !(h.object.material.opacity < .2)) || ray.intersectObjects(tagged, false)[0]; if (hit) select(hit.object.userData.part); }
    $$('.parts button').forEach(b => b.onclick = () => select(b.dataset.p));
    const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    loop(dt => { if (tick) tick(dt); if (auto) ry += dt * .35; root.rotation.y = ry; root.rotation.x = rx; cam.position.z += (dist - cam.position.z) * .2; renderer.render(scene, cam); });
    CLEAN.push(() => { ro.disconnect(); renderer.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); });
  }

  // ================= AZ EMBERI TEST – rétegezhető 3D modell =================
  const BODY_LAYERS = [['bor', '🧍 Bőr'], ['izom', '💪 Izmok'], ['csont', '🦴 Csontok'], ['er', '🩸 Erek'], ['szerv', '🫁 Mellkas'], ['belso', '🫃 Hasi szervek']];
  const BODY = [
    ['bor', 'Bőr', 'bor', '#f4c7a8', 'A test burka. Kapcsold ki vagy húzd szét a testet, hogy belelássunk! A bőr rétegeit a „Bőr metszete” modellen nézheted meg.'],
    ['koponya', 'Koponya', 'csont', '#f1e9d2', 'Az agyat védő agykoponya és az arckoponya. Csontjait varratok kötik össze; egyedül az állkapocs mozgatható.'],
    ['gerinc', 'Gerincoszlop', 'csont', '#e9dfc4', '7 nyaki, 12 háti, 5 ágyéki csigolya, a keresztcsont és a farokcsont. Kettős S alakja rugalmasan tompít, csatornájában fut a gerincvelő; a csigolyák között porckorongok vannak.'],
    ['bordak', 'Bordák és szegycsont', 'csont', '#f1e9d2', '12 pár borda; a felső 7 pár porccal közvetlenül a szegycsonthoz kapcsolódik. A mellkas védi a szívet és a tüdőt, és mozgásával részt vesz a légzésben.'],
    ['vallov', 'Vállöv (kulcscsont, lapocka)', 'csont', '#f1e9d2', 'A kart a törzshöz kapcsolja. A vállízület gömbízület, ezért a karunkat minden irányba mozgathatjuk.'],
    ['felkar', 'Felkarcsont', 'csont', '#f1e9d2', 'Csöves csont: fent a lapockával (vállízület), lent az alkar csontjaival (könyökízület) ízesül.'],
    ['alkar', 'Alkar (orsócsont, singcsont)', 'csont', '#f1e9d2', 'Két párhuzamos csont. Egymáshoz képest elfordulva tudjuk a tenyerünket felfelé vagy lefelé fordítani.'],
    ['kez', 'Kéz csontjai', 'csont', '#f1e9d2', 'Kéztő-, kézközépcsontok és ujjpercek – kezenként 27 csont, a finom mozgások alapja.'],
    ['medence', 'Medenceöv', 'csont', '#e9dfc4', 'A két medencecsont a keresztcsonttal gyűrűt alkot: viseli a törzs súlyát, és védi a medence szerveit.'],
    ['comb', 'Combcsont', 'csont', '#f1e9d2', 'A test leghosszabb, legerősebb csöves csontja. A csípőízület gömbízület.'],
    ['labszar', 'Lábszár (sípcsont, szárkapocscsont) és térdkalács', 'csont', '#f1e9d2', 'A sípcsont viseli a testsúlyt; a térdízület elejét a térdkalács védi, amely a négyfejű combizom inában ül.'],
    ['labfej', 'Lábfej csontjai', 'csont', '#f1e9d2', 'Lábtő-, lábközépcsontok és ujjpercek. A lábboltozat rugalmasan tompítja a lépéseket.'],
    ['mell', 'Nagy mellizom', 'izom', '#c0504d', 'A kart előre és a törzs felé húzza (fekvőtámasz, ölelés). Erőltetett belégzéskor segédizomként is dolgozik.'],
    ['has', 'Egyenes hasizom', 'izom', '#c75a50', 'Előrehajlítja a törzset, és a hasprés része. Inas átkötései adják a „kockákat”.'],
    ['hat', 'Széles hátizom', 'izom', '#b5473f', 'A kart hátra- és lefelé húzza – a húzódzkodás és az evezés izma.'],
    ['delta', 'Deltaizom', 'izom', '#c0504d', 'A vállat borítja; a kart oldalra emeli.'],
    ['bicepsz', 'Kétfejű karizom (bicepsz)', 'izom', '#cf5f55', 'A könyököt hajlítja. Antagonistája a háromfejű karizom.'],
    ['tricepsz', 'Háromfejű karizom (tricepsz)', 'izom', '#b5473f', 'A könyököt feszíti (nyújtja) – a bicepsz antagonistája.'],
    ['alkarizom', 'Alkarizmok', 'izom', '#c0504d', 'A csukló és az ujjak hajlítói és feszítői; hosszú inaik a kézbe futnak.'],
    ['far', 'Nagy farizom', 'izom', '#b5473f', 'A combot hátrafelé feszíti (felállás, lépcsőzés) – a felegyenesedett testtartás fontos izma.'],
    ['negyfeju', 'Négyfejű combizom', 'izom', '#cf5f55', 'A térdet feszíti. A térdreflexkor ez az izom húzódik össze.'],
    ['combhajlito', 'Kétfejű combizom (combhajlító)', 'izom', '#b5473f', 'A térdet hajlítja, a csípőt feszíti – a négyfejű combizom antagonistája.'],
    ['vadli', 'Háromfejű lábszárizom (vádli)', 'izom', '#c0504d', 'Az Achilles-ínnal a sarokcsonthoz tapad; lábujjhegyre emel, a járás és futás elrugaszkodó izma.'],
    ['rekesz', 'Rekeszizom', 'izom', '#d9776c', 'Kupola alakú izomlemez a mellüreg és a hasüreg között. Összehúzódva lelapul – ez a nyugodt belégzés fő izma.'],
    ['sziv', 'Szív', 'szerv', '#a61e4d', 'Kettős pumpa: a bal kamra a nagy vérkörbe (aorta), a jobb kamra a kis vérkörbe (tüdőverőér) löki a vért. Nyugalomban percenként kb. 70-szer húzódik össze.'],
    ['tudo', 'Tüdő', 'szerv', '#f7a1b5', 'A gázcsere szerve: a léghólyagokban az oxigén a vérbe, a szén-dioxid a vérből a levegőbe diffundál.'],
    ['legcso', 'Légcső és hörgők', 'szerv', '#dee2e6', 'A gégéből induló, porcgyűrűkkel merevített cső; két főhörgőre ágazik, ezek viszik a levegőt a két tüdőbe. Belső felszínét csillós hám borítja.'],
    ['nyelocso', 'Nyelőcső', 'szerv', '#e8a0a0', 'Izmos cső a garattól a gyomorig, a légcső mögött. Perisztaltikus mozgással juttatja le a falatot.'],
    ['maj', 'Máj', 'belso', '#8b3a2b', 'A legnagyobb mirigyünk, a jobb bordaív alatt. Epét termel, glikogént raktároz, méregtelenít, és a vér fehérjéinek nagy részét is ez készíti.'],
    ['gyomor', 'Gyomor', 'belso', '#e599a0', 'J alakú, tágulékony szerv. Sósavas gyomornedve elöli a kórokozókat, pepszinje bontani kezdi a fehérjéket.'],
    ['hasnyal', 'Hasnyálmirigy', 'belso', '#f6c177', 'A gyomor mögött fekszik. Emésztőnedve a vékonybélbe ömlik (amiláz, tripszin, lipáz), Langerhans-szigetei inzulint és glukagont termelnek.'],
    ['lep', 'Lép', 'belso', '#7b2d5a', 'A bal bordaív alatt: az elöregedett vörösvértestek lebontása és az immunválasz egyik helye.'],
    ['vekony', 'Vékonybél', 'belso', '#f3b9a5', 'Kb. 5–6 m hosszú. Itt fejeződik be az emésztés, és itt szívódik fel a tápanyagok nagy része a bolyhok hatalmas felületén.'],
    ['vastag', 'Vastagbél', 'belso', '#d99a7e', 'Keretként veszi körül a vékonybelet. Vizet és sókat szív vissza, bélbaktériumai K-vitamint termelnek; a végbélben gyűlik a széklet.'],
    ['vese', 'Vesék', 'belso', '#9c3b3b', 'Bab alakú, páros szerv a hátsó hasfal mellett. Nefronjaik szűrik a vért és vizeletet képeznek; szabályozzák a víz- és sóháztartást.'],
    ['hugyut', 'Húgyvezetékek és húgyhólyag', 'belso', '#f2d16b', 'A húgyvezetékek a vesékből a húgyhólyagba vezetik a vizeletet, amely ott gyűlik, majd a húgycsövön át ürül.'],
    ['aorta', 'Aorta (főverőér)', 'er', '#e03131', 'A bal kamrából induló legnagyobb artéria: ívet képez, majd a gerinc előtt halad lefelé. Oxigéndús vért visz a nagy vérkörbe.'],
    ['fejvero', 'Fejverőerek', 'er', '#e03131', 'Az aortaívből erednek, az agyat és a fejet látják el. A nyakon tapintható a pulzusuk.'],
    ['karvero', 'Kulcscsont alatti és karverőér', 'er', '#e03131', 'A kart látják el oxigéndús vérrel. A csuklónál, az orsóverőéren szoktuk a pulzust mérni.'],
    ['combvero', 'Csípő- és combverőér', 'er', '#e03131', 'Az aorta kettéválásából erednek, és a lábakat látják el.'],
    ['felso_vena', 'Felső üres véna és ágai', 'er', '#1c7ed6', 'A fejből, a nyakból és a karokból gyűjti az oxigénszegény vért, és a jobb pitvarba vezeti.'],
    ['also_vena', 'Alsó üres véna és ágai', 'er', '#1971c2', 'Az alsó testfélből és a lábakból hozza a vért a jobb pitvarba. A lábvénák billentyűi megakadályozzák a visszafolyást, az izmok összehúzódása felfelé „pumpálja” a vért.'],
    ['tudovero', 'Tüdőverőér (kis vérkör)', 'er', '#4263eb', 'A jobb kamrából a tüdőbe viszi a vért. Artéria – mert a szívből visz el –, mégis oxigénszegény vér folyik benne!'],
    ['tudovena', 'Tüdővénák (kis vérkör)', 'er', '#f03e3e', 'A tüdőből a bal pitvarba hozzák az oxigéndús vért. Vénák, mégis oxigéndús vér van bennük.']
  ];
  function viewBody(app, api) {
    app.innerHTML = head('🧍 Az emberi test', 'Csontok, izmok, erek és vérkeringés – kapcsold a rétegeket, húzd szét a testet, pakold a részeket!') +
      '<div class="lab3d"><div class="stage" id="stage"><div class="tag" id="tag">Koppints egy részre!</div><div class="hint" id="hint">🖱️ Húzd: forgatás · görgő / két ujj: nagyítás · koppintás: magyarázat</div></div>' +
      '<aside class="card ctrl"><div id="info"><h3 id="pt" style="margin:0">Válassz egy részt!</h3><div id="pi" class="mut">Koppints a modellre, vagy válassz lent a listából.</div></div>' +
      '<div><b>Rétegek</b><div class="parts" id="lay">' + BODY_LAYERS.map(l => '<button data-l="' + l[0] + '" class="' + (l[0] === 'bor' ? '' : 'on') + '">' + l[1] + '</button>').join('') + '</div></div>' +
      '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="flow" checked style="width:22px;height:22px"> 💓 Vérkeringés animációja</label>' +
      slider('mop', 'Izmok átlátszósága', 0, 90, 5, 45, ' %') + slider('exp', 'Szétszedés', 0, 100, 5, 0, ' %') +
      '<div class="parts"><button id="mrot" class="on">🔄 Forgatás</button><button id="mdrag">✋ Pakolgatás</button><button id="rst">↺ Alaphelyzet</button></div>' +
      '<div class="state" style="font-size:14px">🔴 <b>Piros:</b> oxigéndús vér · 🔵 <b>Kék:</b> oxigénszegény vér<br><b>Nagy vérkör:</b> bal kamra → aorta → artériák → hajszálerek → vénák → üres vénák → jobb pitvar.<br><b>Kis vérkör:</b> jobb kamra → tüdőverőér → tüdő → tüdővénák → bal pitvar.<br>🔎 A szívet részletesen a „A szív” 3D modellen nézheted meg.</div>' +
      BODY_LAYERS.map(l => '<details' + (l[0] === 'er' ? ' open' : '') + '><summary style="font-weight:800;cursor:pointer">' + l[1] + '</summary><div class="parts">' + BODY.filter(p => p[2] === l[0]).map(p => '<button data-p="' + p[0] + '"><i style="background:' + p[3] + '"></i>' + api.esc(p[1]) + '</button>').join('') + '</div></details>').join('') +
      '<p class="mut" style="font-size:13px;margin:0">Egyszerűsített, tankönyvi ábra jellegű modell; nem minden izom és ér szerepel rajta, a méretarányok közelítőek.</p></aside></div>';
    const stage = $('#stage');
    loadThree(() => buildBody(stage, api), () => { stage.innerHTML = '<p style="color:#fff;padding:20px">A 3D-könyvtár nem tölthető be.</p>'; });
  }
  function buildBody(stage, api) {
    const T = window.THREE; let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { stage.insertAdjacentHTML('beforeend', '<p style="color:#fff;padding:60px 20px">Ez az eszköz nem támogatja a 3D megjelenítést (WebGL).</p>'); return; }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); stage.insertBefore(renderer.domElement, stage.firstChild);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 300);
    scene.add(new T.AmbientLight(0xffffff, .55)); const dl = new T.DirectionalLight(0xffffff, .9); dl.position.set(6, 10, 12); scene.add(dl); const dl2 = new T.DirectionalLight(0x9db4ff, .35); dl2.position.set(-8, -3, -8); scene.add(dl2);
    const root = new T.Group(); scene.add(root);
    const V = (x, y, z) => new T.Vector3(x, y, z), INFO = {}, G = {}, tagged = [];
    BODY.forEach(p => { INFO[p[0]] = p; const g = new T.Group(); g.userData = { part: p[0], layer: p[2], drag: V(0, 0, 0), exp: V(0, 0, 0) }; root.add(g); G[p[0]] = g; });
    const mats = {};
    const mat = (k, o) => { const key = k + JSON.stringify(o || {}); if (!mats[key]) { const P = INFO[k], tr = P[2] === 'bor' ? { transparent: true, opacity: .16, depthWrite: false } : P[2] === 'izom' ? { transparent: true, opacity: .55 } : P[2] === 'szerv' && k === 'tudo' ? { transparent: true, opacity: .6 } : {}; mats[key] = new T.MeshStandardMaterial(Object.assign({ color: P[3], roughness: .55, metalness: .03 }, tr, o || {})); } return mats[key]; };
    const put = (mesh, k) => { mesh.userData.part = k; G[k].add(mesh); tagged.push(mesh); return mesh; };
    const seg = (a, b, r, k, cap) => { const d = new T.Vector3().subVectors(b, a); const g = cap ? new T.CapsuleGeometry(r, Math.max(.01, d.length() - 2 * r), 6, 14) : new T.CylinderGeometry(r, r, d.length(), 12); const m = new T.Mesh(g, mat(k)); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); return put(m, k); };
    const ball = (p, r, k, sx, sy, sz) => { const m = new T.Mesh(new T.SphereGeometry(r, 28, 18), mat(k)); m.position.copy(p); m.scale.set(sx || 1, sy || 1, sz || 1); return put(m, k); };
    const tube = (pts, r, k) => { const c = new T.CatmullRomCurve3(pts.map(p => V(...p))); put(new T.Mesh(new T.TubeGeometry(c, Math.max(20, pts.length * 14), r, 8, false), mat(k)), k); return c; };
    const S = [-1, 1];

    // ---- bőr ----
    const torso = new T.Mesh(new T.LatheGeometry([[.01, -1.0], [1.5, -.75], [1.7, .3], [1.5, 1.6], [1.6, 2.9], [1.85, 4.5], [1.95, 5.6], [1.2, 6.05], [.55, 6.25], [.5, 6.75], [.01, 6.8]].map(p => new T.Vector2(p[0], p[1])), 40), mat('bor')); torso.scale.z = .62; put(torso, 'bor');
    ball(V(0, 7.6, .05), 1.15, 'bor', .85, 1.05, .95);
    S.forEach(s => { seg(V(s * 2.15, 5.5, 0), V(s * 2.45, 2.6, .1), .55, 'bor', 1); seg(V(s * 2.45, 2.6, .1), V(s * 2.7, -.3, .15), .45, 'bor', 1); ball(V(s * 2.78, -.95, .15), .42, 'bor', .7, 1.2, .45); seg(V(s * .85, -.4, 0), V(s * .85, -4.4, .05), .78, 'bor', 1); seg(V(s * .85, -4.4, .05), V(s * .8, -8.3, -.05), .58, 'bor', 1); ball(V(s * .8, -8.75, .45), .45, 'bor', .9, .45, 1.6); });

    // ---- csontok ----
    ball(V(0, 7.7, 0), 1, 'koponya', .88, 1.02, 1.05); ball(V(0, 6.95, .45), .55, 'koponya', 1.1, .55, .8);
    for (let i = 0; i < 24; i++) { const y = 6.4 - i * .26, z = -.35 + .18 * Math.sin((6.4 - y) / 6.2 * Math.PI * 1.6); const m = new T.Mesh(new T.CylinderGeometry(i < 7 ? .17 : i < 19 ? .21 : .26, i < 7 ? .17 : i < 19 ? .21 : .26, .19, 12), mat('gerinc')); m.position.set(0, y, z - .1); put(m, 'gerinc'); }
    for (let i = 0; i < 12; i++) { const y = 5.35 - i * .26, rx = 1.05 + Math.sin(Math.min(1, (i + 1) / 7) * Math.PI / 2) * .75 - (i > 8 ? (i - 8) * .15 : 0), fz = i < 10 ? .85 : .5; S.forEach(s => { const pts = []; for (let k = 0; k <= 12; k++) { const a = -Math.PI / 2 + k / 12 * Math.PI * (i < 10 ? 1 : .7); pts.push([s * (Math.cos(a) * rx * (k ? 1 : .2) + .12), y - k * .025, Math.sin(a) * (a < 0 ? .5 : fz)]); } tube(pts, .055, 'bordak'); }); }
    { const st = new T.Mesh(new T.BoxGeometry(.38, 2.1, .12), mat('bordak')); st.position.set(0, 4.25, .88); put(st, 'bordak'); }
    S.forEach(s => {
      seg(V(s * .2, 5.75, .55), V(s * 1.95, 5.9, .05), .09, 'vallov');
      const sc = new T.Mesh(new T.ConeGeometry(.75, 1.5, 3), mat('vallov')); sc.position.set(s * 1.25, 4.9, -.75); sc.rotation.set(0, 0, Math.PI); sc.scale.set(1, 1, .18); put(sc, 'vallov');
      seg(V(s * 2.12, 5.55, 0), V(s * 2.4, 2.65, .05), .14, 'felkar'); ball(V(s * 2.12, 5.55, 0), .24, 'felkar'); ball(V(s * 2.4, 2.62, .05), .2, 'felkar');
      seg(V(s * 2.33, 2.55, .15), V(s * 2.6, -.35, .25), .08, 'alkar'); seg(V(s * 2.52, 2.55, -.08), V(s * 2.78, -.35, .02), .08, 'alkar');
      ball(V(s * 2.75, -.6, .12), .28, 'kez', .9, .5, .4); for (let f = 0; f < 5; f++) seg(V(s * (2.55 + f * .08), -.8, .1 + (f === 0 ? .25 : 0)), V(s * (2.6 + f * .09), -1.55 + (f === 0 ? .35 : 0), .1 + (f === 0 ? .25 : 0)), .045, 'kez');
      seg(V(s * .95, -.45, 0), V(s * .85, -4.35, .05), .17, 'comb'); ball(V(s * .78, -.35, .02), .26, 'comb'); ball(V(s * .85, -4.4, .05), .25, 'comb');
      seg(V(s * .78, -4.6, .08), V(s * .75, -8.35, 0), .13, 'labszar'); seg(V(s * 1.05, -4.7, -.1), V(s * 1.0, -8.3, -.08), .06, 'labszar'); ball(V(s * .86, -4.35, .38), .15, 'labszar', 1, 1.2, .6);
      const ft = new T.Mesh(new T.BoxGeometry(.5, .2, 1.4), mat('labfej')); ft.position.set(s * .82, -8.65, .35); put(ft, 'labfej');
    });
    { const pv = new T.Mesh(new T.TorusGeometry(.85, .2, 12, 32), mat('medence')); pv.position.set(0, -.1, 0); pv.rotation.x = Math.PI / 2 - .55; pv.scale.set(1.25, 1, 1.2); put(pv, 'medence'); }

    // ---- szervek ----
    S.forEach(s => ball(V(s * 1.05, 4.2, .05), 1, 'tudo', .72, 1.35, .78));
    const heart = ball(V(.3, 3.85, .45), .55, 'sziv', 1, 1.2, .9); heart.rotation.z = -.45;

    // ---- légcső, nyelőcső, hasi szervek ----
    tube([[0, 6.6, .2], [0, 5.9, .18], [0, 5.2, .12]], .1, 'legcso'); S.forEach(s => tube([[0, 5.2, .12], [s * .35, 4.95, .1], [s * .7, 4.7, .05]], .07, 'legcso'));
    tube([[0, 6.4, -.08], [0, 5.0, -.15], [.05, 3.4, -.12], [.15, 2.4, 0], [.3, 1.95, .15]], .075, 'nyelocso');
    { const m = ball(V(-.65, 1.72, .2), 1, 'maj', 1.2, .55, .72); m.rotation.z = .3; }
    tube([[.3, 1.95, .15], [.75, 1.85, .3], [1.0, 1.45, .35], [.82, 1.0, .4], [.35, .92, .38], [-.05, 1.08, .32]], .3, 'gyomor');
    ball(V(.75, 1.82, .3), .34, 'gyomor');
    seg(V(-.15, 1.0, -.15), V(.95, 1.25, -.2), .14, 'hasnyal', 1);
    ball(V(1.25, 1.55, -.25), .36, 'lep', .7, 1.15, .6);
    { const pts = [[-.05, 1.08, .32]]; for (let i = 1; i <= 64; i++) pts.push([.62 * Math.sin(i * .83), .72 - i * .0165, .32 + .22 * Math.cos(i * 1.31)]); pts.push([-.72, -.4, .3]); tube(pts, .12, 'vekony'); }
    tube([[-.72, -.45, .3], [-.92, .2, .3], [-.92, .82, .35], [-.5, .88, .55], [.5, .86, .55], [.95, .82, .35], [.97, .2, .3], [.92, -.45, .3], [.5, -.72, .35], [.1, -.85, .05], [0, -1.0, -.25]], .19, 'vastag');
    S.forEach(s => { const y = s < 0 ? .78 : .98; const k = ball(V(s * .78, y, -.48), .38, 'vese', .72, 1.2, .6); k.rotation.z = s * .2; tube([[s * .62, y - .3, -.4], [s * .5, -.3, -.22], [s * .22, -.72, .3]], .04, 'hugyut'); });
    ball(V(0, -.78, .42), .34, 'hugyut', 1, .8, .9);

    // ---- izmok ----
    S.forEach(s => {
      ball(V(s * .85, 4.75, .92), 1, 'mell', .95, .62, .22);
      ball(V(s * .95, 3.55, -.78), 1, 'hat', .85, 1.45, .22);
      ball(V(s * 2.15, 5.55, 0), .55, 'delta', 1, 1.15, 1);
      seg(V(s * 2.2, 4.8, .32), V(s * 2.4, 3.0, .38), .28, 'bicepsz', 1); seg(V(s * 2.2, 4.8, -.3), V(s * 2.42, 3.0, -.3), .26, 'tricepsz', 1);
      seg(V(s * 2.45, 2.3, .1), V(s * 2.68, .2, .15), .27, 'alkarizom', 1);
      ball(V(s * .75, -.35, -.62), .78, 'far', 1, 1, .55);
      seg(V(s * .92, -1.2, .32), V(s * .88, -3.9, .3), .5, 'negyfeju', 1); seg(V(s * .92, -1.2, -.32), V(s * .88, -3.9, -.3), .42, 'combhajlito', 1);
      seg(V(s * .84, -4.8, -.3), V(s * .8, -6.6, -.32), .4, 'vadli', 1);
    });
    { const m = new T.Mesh(new T.CapsuleGeometry(.5, 1.9, 6, 14), mat('has')); m.position.set(0, 1.65, .82); m.scale.set(1.25, 1, .3); put(m, 'has'); }
    { const m = new T.Mesh(new T.SphereGeometry(1.6, 28, 12, 0, Math.PI * 2, 0, 1.2), mat('rekesz', { side: T.DoubleSide })); m.position.set(0, 2.15, 0); m.scale.set(1, .5, .7); put(m, 'rekesz'); }

    // ---- erek (a görbék a vér folyásának irányában) ----
    const FLOW = [];
    const vessel = (pts, r, k, col) => { const c = tube(pts, r, k); FLOW.push([c, k, col]); };
    const RED = 0xff6b6b, BLUE = 0x74c0fc;
    vessel([[.15, 4.15, .55], [.05, 4.85, .45], [.1, 5.2, .1], [.2, 5.0, -.25], [.15, 4.2, -.38], [.12, 2.5, -.38], [.1, .6, -.22], [.05, .1, -.12]], .13, 'aorta', RED);
    S.forEach(s => {
      vessel([[.08, 5.15, .25], [s * .35, 6.0, .25], [s * .42, 7.0, .15], [s * .35, 7.7, .2]], .06, 'fejvero', RED);
      vessel([[.1, 5.15, .2], [s * 1.2, 5.5, .25], [s * 2.05, 5.35, .25], [s * 2.3, 3.8, .35], [s * 2.45, 2.6, .45], [s * 2.6, 1.0, .4], [s * 2.72, -.4, .35]], .06, 'karvero', RED);
      vessel([[.05, .1, -.1], [s * .5, -.2, .2], [s * .85, -.8, .42], [s * .9, -2.5, .38], [s * .85, -4.3, -.12], [s * .8, -6.3, -.15], [s * .8, -8.3, .1]], .08, 'combvero', RED);
      vessel([[s * .55, 7.2, 0], [s * .55, 6.2, .1], [s * .45, 5.5, .15], [-.35, 5.15, .32], [-.15, 4.35, .45]], .07, 'felso_vena', BLUE);
      vessel([[s * 2.85, -.4, .05], [s * 2.7, 1.0, .12], [s * 2.55, 2.6, .18], [s * 2.4, 3.8, .08], [s * 2.15, 5.3, .05], [s * 1.3, 5.6, .05], [s * .5, 5.45, .15], [-.35, 5.15, .32], [-.15, 4.35, .45]], .065, 'felso_vena', BLUE);
      vessel([[s * .72, -8.3, -.05], [s * .75, -6.3, -.28], [s * .8, -4.3, -.22], [s * .78, -2.5, .2], [s * .72, -.8, .25], [s * .4, -.2, .05], [-.2, .2, -.12], [-.25, 1.5, -.22], [-.25, 3.0, -.1], [-.05, 3.6, .3]], .09, 'also_vena', BLUE);
      vessel([[.25, 4.25, .62], [.2, 4.75, .5], [s * .7, 4.65, .25], [s * 1.2, 4.35, .05]], .09, 'tudovero', BLUE);
      vessel([[s * 1.15, 3.95, .05], [s * .65, 3.9, .18], [.35, 3.95, .3]], .07, 'tudovena', RED);
    });

    // ---- vérsejtek: a görbéken mozgó pöttyök, az érrel együtt mozognak ----
    const dotG = new T.SphereGeometry(.075, 8, 6), dots = [];
    FLOW.forEach(([c, k, col]) => { const L = c.getLength(), n = Math.max(4, Math.round(L * 1.6)), m = new T.MeshBasicMaterial({ color: col }); for (let i = 0; i < n; i++) { const d = new T.Mesh(dotG, m); G[k].add(d); dots.push({ d, c, L, u: i / n }); } });

    // ---- szétszedés iránya rétegenként ----
    const LF = { bor: 5, izom: 3, szerv: 2, belso: 2.6, er: 1.1, csont: 0 };
    Object.values(G).forEach(g => { const b = new T.Box3().setFromObject(g), c = b.getCenter(new T.Vector3()); g.userData.center = c; const L = g.userData.layer; const dir = L === 'szerv' || L === 'belso' ? V(c.x * 1.4, 0, 1) : V(c.x * .35, 0, c.z >= 0 ? 1 : -1); g.userData.exp.copy(dir.multiplyScalar(LF[L])); });

    // ---- vezérlők ----
    let mode = 'rot', E = 0, rx = .05, ry = 0, auto = true, dist = 28, tgtY = 0, camY = 0, sel = null, flow = true;
    const show = { bor: false, izom: true, csont: true, er: true, szerv: true, belso: true };
    const applyVis = () => Object.values(G).forEach(g => { g.visible = show[g.userData.layer]; });
    applyVis();
    $$('#lay button').forEach(b => b.onclick = () => { const l = b.dataset.l; show[l] = !show[l]; b.classList.toggle('on', show[l]); applyVis(); });
    $('#flow').onchange = e => { flow = e.target.checked; dots.forEach(o => { o.d.visible = flow; }); };
    tagged.forEach(m => { m.material = m.material.clone(); });
    const setMop = () => { const v = +$('#mop').value; $('#mopv').textContent = v + ' %'; tagged.forEach(m => { if (INFO[m.userData.part][2] !== 'izom') return; const M = m.material; M.opacity = 1 - v / 100; M.transparent = v > 0; M.depthWrite = v < 30; M.needsUpdate = true; }); };
    $('#mop').oninput = setMop; setMop();
    $('#exp').oninput = () => { E = +$('#exp').value / 100; $('#expv').textContent = Math.round(E * 100) + ' %'; };
    const setMode = m => { mode = m; $('#mrot').classList.toggle('on', m === 'rot'); $('#mdrag').classList.toggle('on', m === 'drag'); $('#hint').textContent = m === 'drag' ? '✋ Fogj meg egy részt és húzd arrébb · üres helyen húzva forgatsz' : '🖱️ Húzd: forgatás · görgő / két ujj: nagyítás · koppintás: magyarázat'; stage.style.cursor = m === 'drag' ? 'move' : 'grab'; };
    $('#mrot').onclick = () => setMode('rot'); $('#mdrag').onclick = () => setMode('drag');
    $('#rst').onclick = () => { Object.values(G).forEach(g => g.userData.drag.set(0, 0, 0)); E = 0; $('#exp').value = 0; $('#expv').textContent = '0 %'; rx = .05; ry = 0; dist = 28; tgtY = 0; };
    const seen = new Set();
    function select(k, focus) {
      sel = k; const P = INFO[k];
      tagged.forEach(m => m.material.emissive.setHex(m.userData.part === k ? 0x553322 : 0));
      $('#tag').textContent = P[1]; $('#pt').textContent = P[1]; $('#pi').textContent = P[4];
      $$('aside .parts button[data-p]').forEach(b => b.classList.toggle('on', b.dataset.p === k));
      if (!show[P[2]]) { show[P[2]] = true; $('#lay button[data-l="' + P[2] + '"]').classList.add('on'); applyVis(); }
      if (focus) { tgtY = Math.max(-6, Math.min(6, G[k].userData.center.y)); if (dist > 16) dist = 16; }
      seen.add(k); if (seen.size >= 8) award(api, 'body3d', 20);
    }
    $$('aside .parts button[data-p]').forEach(b => b.onclick = () => select(b.dataset.p, true));
    const isVis = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
    const ray = new T.Raycaster(), mv = new T.Vector2();
    const hitAt = e => { const r = renderer.domElement.getBoundingClientRect(); mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1; ray.setFromCamera(mv, cam); const hs = ray.intersectObjects(tagged, false).filter(h => isVis(h.object)); return hs.find(h => h.object.userData.part !== 'bor' && !(h.object.material.opacity < .25)) || hs.find(h => h.object.userData.part !== 'bor') || hs[0]; };
    const el = renderer.domElement, ptrs = new Map(); let pinch0 = 0, dist0 = dist, moved = 0, drag = null;
    const plane = new T.Plane(), hitP = new T.Vector3();
    el.addEventListener('pointerdown', e => {
      el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; auto = false; drag = null;
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); dist0 = dist; return; }
      if (mode === 'drag') { const h = hitAt(e); if (h) { const g = G[h.object.userData.part]; plane.setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()).negate(), h.point); drag = { g, last: h.point.clone() }; select(g.userData.part); } }
    });
    el.addEventListener('pointermove', e => {
      const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; moved += Math.abs(dx) + Math.abs(dy); p.x = e.clientX; p.y = e.clientY;
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) dist = Math.max(6, Math.min(40, dist0 * pinch0 / d)); return; }
      if (drag) { const r = el.getBoundingClientRect(); mv.x = ((e.clientX - r.left) / r.width) * 2 - 1; mv.y = -((e.clientY - r.top) / r.height) * 2 + 1; ray.setFromCamera(mv, cam); if (ray.ray.intersectPlane(plane, hitP)) { const dlt = hitP.clone().sub(drag.last); drag.last.copy(hitP); dlt.applyQuaternion(root.quaternion.clone().invert()); drag.g.userData.drag.add(dlt); } return; }
      ry += dx * .01; rx = Math.max(-1.2, Math.min(1.2, rx + dy * .01));
    });
    const up = e => { if (ptrs.size === 1 && moved < 8 && !drag) { const h = hitAt(e); if (h) select(h.object.userData.part); } ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; drag = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); drag = null; });
    el.addEventListener('wheel', e => { e.preventDefault(); dist = Math.max(6, Math.min(40, dist * (e.deltaY > 0 ? 1.08 : .92))); if (dist > 20) tgtY *= .9; }, { passive: false });
    const resize = () => { const w = stage.clientWidth, h = stage.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    const ro = new ResizeObserver(resize); ro.observe(stage); resize();
    let tt = 0;
    loop(dt => {
      tt += dt; if (auto) ry += dt * .3;
      root.rotation.set(rx, ry, 0);
      Object.values(G).forEach(g => { g.position.copy(g.userData.exp).multiplyScalar(E).add(g.userData.drag); });
      const beat = 1 + .07 * Math.max(0, Math.sin(tt * 7.3)) ** 6; heart.scale.set(beat, 1.2 * beat, .9 * beat);
      if (flow) dots.forEach(o => { o.u = (o.u + dt * 1.3 / o.L) % 1; o.d.position.copy(o.c.getPointAt(Math.min(.999, Math.max(0, o.u)))); });
      camY += (tgtY - camY) * .1; cam.position.z += (dist - cam.position.z) * .2; cam.position.y = camY; cam.position.x = 0; cam.lookAt(0, camY, 0);
      renderer.render(scene, cam);
    });
    CLEAN.push(() => { ro.disconnect(); renderer.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); }); });
  }

  // ================= KÍSÉRLETEK =================
  function expShell(app, api, title, sub, ctrlHTML, ratio) {
    app.innerHTML = head(title, sub) + '<div class="exp"><div><canvas class="cv" id="cv"></canvas><div class="state" id="st" style="margin-top:12px"></div></div><aside class="card ctrl" id="ctrl">' + ctrlHTML + '</aside></div><div id="extra"></div>';
    const cv = $('#cv'); let g = fitCanvas(cv, ratio);
    const ro = new ResizeObserver(() => { g = fitCanvas(cv, ratio); }); ro.observe(cv); CLEAN.push(() => ro.disconnect());
    return () => g;
  }
  const slider = (id, label, min, max, step, val, unit) => '<label>' + label + ': <span class="val" id="' + id + 'v">' + val + (unit || '') + '</span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></label>';

  // --- Ozmózis ---
  function expOsmosis(app, api) {
    const G = expShell(app, api, '💧 Ozmózis', 'Tedd a sejtet különböző töménységű konyhasóoldatba, és figyeld, merre áramlik a víz!',
      '<label>Sejt<select id="ty"><option value="rbc">Emberi vörösvértest</option><option value="plant">Vöröshagyma-hámsejt</option></select></label>' + slider('nacl', 'NaCl-koncentráció', 0, 3, .1, .9, ' %') +
      '<p class="mut" style="margin:0;font-size:14px">Az emberi sejtekkel a 0,9%-os konyhasóoldat (fiziológiás sóoldat) izotóniás.</p>', .62);
    let ty = 'rbc', c = .9, size = 1, burst = 0, t = 0; const R = seeded(3); const drops = Array.from({ length: 26 }, () => ({ a: R() * 6.3, r: R(), s: .5 + R() }));
    let tried = new Set();
    const upd = () => { ty = $('#ty').value; c = +$('#nacl').value; $('#cv').setAttribute('aria-label', 'Ozmózis-szimuláció'); $('#cv').setAttribute('role', 'img'); $('#naclv').textContent = c.toFixed(1).replace('.', ',') + ' %'; burst = 0; const k = c < .85 ? 'hipo' : c > .95 ? 'hiper' : 'izo'; tried.add(ty + k); if (tried.size >= 4) award(api, 'osm', 10); };
    $('#ty').onchange = upd; $('#nacl').oninput = upd; upd();
    loop(dt => {
      t += dt; const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const tone = c < .85 ? -1 : c > .95 ? 1 : 0; // -1 hipotóniás, 1 hipertóniás
      ctx.fillStyle = 'rgba(116,192,252,' + (.15 + c * .12) + ')'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { ctx.fillStyle = '#fff'; ctx.globalAlpha = .55; const x = (i * 97 % w), y = (i * 53 % h); ctx.beginPath(); ctx.arc(x, y, 1.5 + c, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
      const cx = w / 2, cy = h / 2, base = Math.min(w, h) * .27;
      let target, msg;
      if (ty === 'rbc') {
        if (c < .4) { target = 1.45; msg = '💥 **Erősen hipotóniás** oldat: a víz beáramlik, a vörösvértest megduzzad és szétreped (**hemolízis**).'; }
        else if (tone < 0) { target = 1 + (.9 - c) * .9; msg = '⬇️ **Hipotóniás** oldat: hígabb, mint a sejt belseje – a víz **beáramlik**, a sejt megduzzad.'; }
        else if (tone > 0) { target = Math.max(.62, 1 - (c - .9) * .22); msg = '⬆️ **Hipertóniás** oldat: töményebb – a víz **kiáramlik**, a sejt összezsugorodik (fodros lesz).'; }
        else { target = 1; msg = '⚖️ **Izotóniás** oldat: a víz be- és kiáramlása egyensúlyban – a sejt alakja nem változik.'; }
        size += (target - size) * dt * 1.6;
        if (c < .4 && size > 1.38) burst = Math.min(1, burst + dt * .8);
        ctx.save(); ctx.translate(cx, cy);
        if (burst > 0) { ctx.globalAlpha = 1 - burst; }
        ctx.beginPath(); const rr = base * size, crenate = tone > 0 ? Math.min(1, (c - .9) / 1.2) : 0;
        for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2; const r = rr * (1 + crenate * .09 * Math.sin(a * 14)); const x = Math.cos(a) * r, y = Math.sin(a) * r * .82; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.closePath(); const gr = ctx.createRadialGradient(0, 0, rr * .15, 0, 0, rr); gr.addColorStop(0, '#ff8787'); gr.addColorStop(.5, '#e03131'); gr.addColorStop(1, '#a51111'); ctx.fillStyle = gr; ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(0, 0, rr * .45 * (2 - size) * .6, rr * .35 * (2 - size) * .6, 0, 0, 7); ctx.fill();
        if (burst > 0) { ctx.globalAlpha = burst; ctx.fillStyle = '#e03131'; for (let i = 0; i < 18; i++) { const a = i / 18 * 6.28; ctx.beginPath(); ctx.arc(Math.cos(a) * rr * (1 + burst), Math.sin(a) * rr * (1 + burst) * .8, 4, 0, 7); ctx.fill(); } }
        ctx.restore();
      } else {
        const wallW = base * 2.6, wallH = base * 1.7;
        let target2; if (c <= 1) { target2 = 1; msg = c < .85 ? '⬇️ **Hipotóniás** oldat: víz áramlik be, de a **sejtfal** megakadályozza a szétrepedést – a sejt feszes (**turgor**).' : '⚖️ Közel **izotóniás** oldat: a sejt feszes, a protoplaszt kitölti a sejtfalat.'; }
        else { target2 = Math.max(.45, 1 - (c - 1) * .3); msg = '⬆️ **Hipertóniás** oldat: a víz kiáramlik, a protoplaszt elválik a sejtfaltól – ez a **plazmolízis**.'; }
        size += (target2 - size) * dt * 1.6;
        ctx.save(); ctx.translate(cx, cy);
        ctx.fillStyle = '#e9f5db'; ctx.strokeStyle = '#8d6e3f'; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-wallW / 2, -wallH / 2, wallW, wallH, 14); ctx.fill(); ctx.stroke();
        const pw = (wallW - 14) * size, ph = (wallH - 14) * (size * .9 + .1);
        ctx.fillStyle = '#d0bfff'; ctx.strokeStyle = '#7950f2'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(-pw / 2, -ph / 2, pw, ph, 18 + (1 - size) * 40); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(116,192,252,.7)'; ctx.beginPath(); ctx.ellipse(0, 0, pw * .38, ph * .34, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#5f3dc4'; ctx.beginPath(); ctx.arc(-pw * .34, -ph * .2, Math.min(pw, ph) * .1, 0, 7); ctx.fill();
        ctx.restore();
      }
      // vízmolekulák mozgása
      drops.forEach(d => { const dir = tone < 0 ? -1 : tone > 0 ? 1 : 0; d.r += dir * dt * .25 * d.s; if (d.r > 1) d.r = 0; if (d.r < 0) d.r = 1; const rr = base * (1.05 + d.r * .9); const x = cx + Math.cos(d.a) * rr, y = cy + Math.sin(d.a) * rr * .8; ctx.fillStyle = '#1c7ed6'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); });
      ctx.fillStyle = '#1c2333'; ctx.font = '700 15px Nunito, sans-serif'; ctx.fillText('NaCl: ' + c.toFixed(1).replace('.', ',') + ' %', 12, 22);
      ctx.fillText('💧 = víz' + (tone ? (tone < 0 ? ' – befelé áramlik' : ' – kifelé áramlik') : ' – egyensúly'), 12, 42);
      $('#st').innerHTML = api.inl(msg);
    });
    const q = quizBox(api, 'osm-q', [['Milyen oldatban zsugorodik össze a vörösvértest?', 'hipertóniás', 'hipotóniás', 'izotóniás', 'desztillált vízben'], ['Mi a plazmolízis?', 'a protoplaszt elválása a sejtfaltól hipertóniás oldatban', 'a vörösvértest szétrepedése', 'a sejtfal feloldódása', 'a sejtmag osztódása'], ['Miért nem reped szét a növényi sejt desztillált vízben?', 'a sejtfal ellenáll a turgornak', 'nincs benne víz', 'nincs sejthártyája', 'a vakuólum kilöki a vizet']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Enzimaktivitás ---
  const ENZ = { amilaz: ['Nyál-amiláza (keményítőbontó)', 37, 6.8], pepszin: ['Pepszin (gyomor, fehérjebontó)', 37, 2], tripszin: ['Tripszin (vékonybél, fehérjebontó)', 37, 8], taq: ['Hőkedvelő baktérium DNS-polimeráza', 72, 8] };
  function activity(e, T, pH) {
    const [, To, pHo] = ENZ[e];
    let fT = T <= To ? Math.pow(2, (T - To) / 10) : Math.max(0, 1 - Math.pow((T - To) / 16, 2));
    if (T > To + 16) fT = 0;
    const fp = Math.exp(-Math.pow((pH - pHo) / 1.6, 2));
    return Math.max(0, fT * fp);
  }
  function expEnzyme(app, api) {
    const G = expShell(app, api, '🔑 Enzimaktivitás', 'Állítsd be a hőmérsékletet és a pH-t – figyeld, milyen gyorsan alakítja át az enzim a szubsztrátot!',
      '<label>Enzim<select id="en">' + Object.entries(ENZ).map(([k, v]) => '<option value="' + k + '">' + v[0] + '</option>').join('') + '</select></label>' + slider('T', 'Hőmérséklet', 0, 90, 1, 37, ' °C') + slider('pH', 'pH', 1, 13, .5, 7, '') +
      '<button class="btn pri" id="rec">📋 Mérés rögzítése</button><table class="mtab" id="tab"><tr><th>Enzim</th><th>°C</th><th>pH</th><th>Aktivitás</th></tr></table>', .62);
    const R = seeded(11); const parts = Array.from({ length: 70 }, () => ({ x: R(), y: R(), vx: R() - .5, vy: R() - .5, p: false }));
    let e = 'amilaz', T = 37, pH = 7, prod = 0, rows = 0;
    const upd = () => { e = $('#en').value; T = +$('#T').value; pH = +$('#pH').value; $('#Tv').textContent = T + ' °C'; $('#pHv').textContent = String(pH).replace('.', ','); };
    $('#en').onchange = () => { upd(); parts.forEach(p => p.p = false); prod = 0; }; $('#T').oninput = upd; $('#pH').oninput = upd; upd();
    $('#rec').onclick = () => { const a = activity(e, T, pH); rows++; $('#tab').insertAdjacentHTML('beforeend', '<tr><td>' + ENZ[e][0].split(' (')[0] + '</td><td>' + T + '</td><td>' + pH + '</td><td>' + Math.round(a * 100) + '%</td></tr>'); if (rows >= 4) award(api, 'enz', 10); };
    let reset = 0;
    loop(dt => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const a = activity(e, T, pH); const half = w * .55;
      // részecskék
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, half, h); ctx.clip();
      ctx.fillStyle = '#f1f8ff'; ctx.fillRect(0, 0, half, h);
      const ez = [[.3, .35], [.7, .6], [.45, .8]];
      ez.forEach(([x, y]) => { ctx.fillStyle = a > .02 ? '#7048e8' : '#adb5bd'; ctx.beginPath(); const X = x * half, Y = y * h; ctx.moveTo(X - 18, Y - 14); ctx.lineTo(X + 18, Y - 14); ctx.lineTo(X + 18, Y + 14); ctx.lineTo(X + 4, Y + 14); ctx.lineTo(X + 4, Y + 4); ctx.lineTo(X - 4, Y + 4); ctx.lineTo(X - 4, Y + 14); ctx.lineTo(X - 18, Y + 14); ctx.closePath(); ctx.fill(); });
      parts.forEach(p => { p.x += p.vx * dt * .25; p.y += p.vy * dt * .25; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; if (!p.p && Math.random() < a * dt * .35) { p.p = true; prod++; } ctx.fillStyle = p.p ? '#f76707' : '#1c7ed6'; ctx.beginPath(); ctx.arc(p.x * half, p.y * h, p.p ? 4 : 6, 0, 7); ctx.fill(); });
      ctx.restore();
      if (parts.every(p => p.p)) { reset += dt; if (reset > 1.5) { parts.forEach(p => p.p = false); reset = 0; } }
      ctx.fillStyle = '#1c2333'; ctx.font = '700 13px Nunito, sans-serif'; ctx.fillText('🟦 szubsztrát  🟧 termék  🟪 enzim', 10, h - 10);
      // grafikon: aktivitás – hőmérséklet
      const gx = half + 24, gw = w - gx - 14, gy = 24, gh = h - 70;
      ctx.strokeStyle = '#495057'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      ctx.strokeStyle = '#7048e8'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let x = 0; x <= 90; x++) { const X = gx + x / 90 * gw, Y = gy + gh - activity(e, x, pH) * gh; x ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
      ctx.fillStyle = '#e03131'; ctx.beginPath(); ctx.arc(gx + T / 90 * gw, gy + gh - a * gh, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#1c2333'; ctx.font = '700 12px Nunito, sans-serif'; ctx.fillText('aktivitás', gx + 4, gy - 8); ctx.fillText('0 °C', gx - 6, gy + gh + 16); ctx.fillText('90 °C', gx + gw - 30, gy + gh + 16);
      ctx.fillText('optimum: ' + ENZ[e][1] + ' °C, pH ' + String(ENZ[e][2]).replace('.', ','), gx, gy + gh + 34);
      let msg = 'Aktivitás: **' + Math.round(a * 100) + '%**. ';
      if (T > ENZ[e][1] + 8) msg += 'Túl magas a hőmérséklet: az enzim fehérjeszerkezete **denaturálódik**, működése leáll.';
      else if (T < ENZ[e][1] - 15) msg += 'Hidegben a molekulák lassan mozognak – a reakció lassú, de az enzim nem károsodik.';
      else if (Math.abs(pH - ENZ[e][2]) > 2) msg += 'A pH messze van az enzim optimumától – az aktív centrum alakja megváltozik.';
      else msg += 'Közel az optimumhoz: gyors reakció!';
      $('#st').innerHTML = api.inl(msg);
    });
    const q = quizBox(api, 'enz-q', [['Mi történik az emberi enzimmel 70 °C-on?', 'denaturálódik, aktivitása megszűnik', 'gyorsabban működik', 'nem változik', 'megkettőződik'], ['Melyik enzim működik savas közegben?', 'pepszin', 'nyál-amiláza', 'tripszin', 'egyik sem'], ['Miért működik a hőkedvelő baktérium enzime 72 °C-on?', 'a hőforrásokhoz alkalmazkodott, hőstabil fehérje', 'mert nem fehérje', 'mert nincs aktív centruma', 'mert a pH-ja 2']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Fotoszintézis ---
  function expPhoto(app, api) {
    const G = expShell(app, api, '☀️ Fotoszintézis – buborékszámlálás', 'A vízipestis (Elodea) hajtása fényben oxigénbuborékokat termel. Hogyan függ ez a fényerősségtől?',
      slider('L', 'Fényerősség', 0, 100, 5, 50, ' %') + '<label>CO₂ a vízben<select id="co"><option value="4">kevés</option><option value="9" selected>közepes</option><option value="15">sok (szódavíz)</option></select></label>' + slider('Tt', 'Hőmérséklet', 5, 45, 1, 25, ' °C') +
      '<button class="btn pri" id="rec">📋 Mérés rögzítése</button><table class="mtab" id="tab"><tr><th>Fény</th><th>CO₂</th><th>°C</th><th>buborék/perc</th></tr></table>', .62);
    let L = 50, co = 9, Tt = 25, acc = 0; const bubbles = []; const pts = [];
    const fT = t => t <= 27 ? Math.max(0, (t - 3) / 24) : Math.max(0, 1 - (t - 27) / 14);
    const rate = () => co * (L / (L + 30)) * 2.2 * fT(Tt);
    const upd = () => { L = +$('#L').value; co = +$('#co').value; Tt = +$('#Tt').value; $('#Lv').textContent = L + ' %'; $('#Ttv').textContent = Tt + ' °C'; };
    ['L', 'Tt'].forEach(i => $('#' + i).oninput = upd); $('#co').onchange = upd; upd();
    $('#rec').onclick = () => { const r = Math.round(rate()); pts.push([L, r, co]); $('#tab').insertAdjacentHTML('beforeend', '<tr><td>' + L + '%</td><td>' + $('#co').selectedOptions[0].text + '</td><td>' + Tt + '</td><td>' + r + '</td></tr>'); if (pts.length >= 5) award(api, 'photo', 10); };
    loop(dt => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const r = rate(); acc += r / 60 * dt * 6; while (acc > 1) { acc--; bubbles.push({ x: 0, y: 0, s: 3 + Math.random() * 3 }); }
      const bx = w * .42, by = h * .12, bw = w * .3, bh = h * .78;
      // lámpa
      const lx = w * .1, ly = h * .45; const glow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 60 + L * 2); glow.addColorStop(0, 'rgba(255,224,102,' + (L / 100) + ')'); glow.addColorStop(1, 'rgba(255,224,102,0)'); ctx.fillStyle = glow; ctx.fillRect(0, 0, w * .6, h);
      ctx.fillStyle = '#495057'; ctx.fillRect(lx - 14, ly - 22, 28, 44); ctx.fillStyle = L ? '#ffe066' : '#868e96'; ctx.beginPath(); ctx.arc(lx + 16, ly, 13, 0, 7); ctx.fill();
      // főzőpohár
      ctx.fillStyle = 'rgba(165,216,255,.45)'; ctx.fillRect(bx, by + 20, bw, bh - 20); ctx.strokeStyle = '#495057'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
      // tölcsér és kémcső
      const tx = bx + bw / 2; ctx.strokeStyle = '#868e96'; ctx.beginPath(); ctx.moveTo(tx - bw * .32, by + bh * .55); ctx.lineTo(tx - 8, by + bh * .3); ctx.lineTo(tx - 8, by + 10); ctx.moveTo(tx + bw * .32, by + bh * .55); ctx.lineTo(tx + 8, by + bh * .3); ctx.lineTo(tx + 8, by + 10); ctx.stroke();
      // növény
      ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(tx, by + bh - 4); ctx.lineTo(tx, by + bh * .62); ctx.stroke();
      for (let i = 0; i < 9; i++) { const y = by + bh - 10 - i * (bh * .38 / 9); ctx.fillStyle = '#37b24d'; ctx.beginPath(); ctx.ellipse(tx - 10, y, 10, 4, -.5, 0, 7); ctx.ellipse(tx + 10, y - 3, 10, 4, .5, 0, 7); ctx.fill(); }
      // buborékok
      bubbles.forEach(b => { b.y += dt * 90; const y = by + bh * .6 - b.y; const x = tx + Math.sin(b.y / 12) * 3; ctx.strokeStyle = '#1971c2'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, b.s, 0, 7); ctx.stroke(); });
      while (bubbles.length && by + bh * .6 - bubbles[0].y < by + 14) bubbles.shift();
      // grafikon
      const gx = w * .78, gw = w * .2, gy = h * .1, gh = h * .62;
      ctx.strokeStyle = '#495057'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      pts.forEach(p => { ctx.fillStyle = p[2] === 15 ? '#2f9e44' : p[2] === 4 ? '#f59f00' : '#1c7ed6'; ctx.beginPath(); ctx.arc(gx + p[0] / 100 * gw, gy + gh - Math.min(1, p[1] / 30) * gh, 4, 0, 7); ctx.fill(); });
      ctx.fillStyle = '#1c2333'; ctx.font = '700 11px Nunito, sans-serif'; ctx.fillText('buborék/perc', gx - 4, gy - 6); ctx.fillText('fény →', gx + gw - 34, gy + gh + 14);
      ctx.font = '800 18px Nunito, sans-serif'; ctx.fillText(Math.round(r) + ' buborék/perc', 12, 26);
      let msg = 'A fotoszintézis sebessége: **' + Math.round(r) + ' buborék/perc**. ';
      if (L === 0) msg += 'Sötétben nincs fényszakasz – nem keletkezik oxigén.';
      else if (L >= 70 && co < 9) msg += 'Hiába erős a fény: most a **kevés CO₂ a limitáló tényező**.';
      else if (Tt > 35) msg += 'Túl meleg: a fotoszintézis enzimjei károsodnak.';
      else if (L >= 70) msg += 'Erős fényben a görbe **telítődik** – a további fény már alig gyorsít.';
      else msg += 'A fényerősség növelésével nő a buborékok száma.';
      $('#st').innerHTML = api.inl(msg);
    });
    const q = quizBox(api, 'photo-q', [['Mi a buborékokban távozó gáz?', 'oxigén', 'szén-dioxid', 'nitrogén', 'vízgőz'], ['Mi történik, ha erős fényben kevés a CO₂?', 'a CO₂ lesz a limitáló tényező, nem nő tovább a sebesség', 'a sebesség korlátlanul nő', 'a növény széndioxidot termel', 'megáll a légzés'], ['Honnan származik a felszabaduló oxigén?', 'a víz bontásából', 'a CO₂-ből', 'a glükózból', 'a talajból']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Punnett ---
  const PMODES = {
    mono: { t: 'Egy gén, teljes dominancia (borsó magszíne)', opts: ['AA', 'Aa', 'aa'], ph: g => g.includes('A') ? 'sárga' : 'zöld', split: g => [g[0], g[1]] },
    inter: { t: 'Intermedier öröklődés (csodatölcsér virágszíne)', opts: ['PP', 'PF', 'FF'], ph: g => g === 'PP' ? 'piros' : g === 'FF' ? 'fehér' : 'rózsaszín', split: g => [g[0], g[1]] },
    abo: { t: 'AB0 vércsoport (kodominancia)', opts: ['AA', 'A0', 'BB', 'B0', 'AB', '00'], ph: g => { const s = g.split('').sort().join(''); return s === '00' ? '0' : s.includes('A') && s.includes('B') ? 'AB' : s.includes('A') ? 'A' : 'B'; }, split: g => [g[0], g[1]] },
    xl: { t: 'X-hez kötött recesszív (színtévesztés)', opts: ['XX', 'XXᶜ', 'XᶜXᶜ', 'XY', 'XᶜY'], ph: g => { const male = g.includes('Y'); const c = (g.match(/Xᶜ/g) || []).length; return male ? (c ? 'színtévesztő fiú' : 'ép fiú') : (c === 2 ? 'színtévesztő lány' : c === 1 ? 'hordozó lány (ép)' : 'ép lány'); }, split: g => g.match(/Xᶜ|X|Y/g) }
  };
  function expPunnett(app, api) {
    app.innerHTML = head('🫛 Öröklődés – Punnett-tábla', 'Válaszd ki a szülők genotípusát, és nézd meg az utódok lehetséges genotípusait és arányait!') +
      '<div class="exp"><div class="card" id="pres"></div><aside class="card ctrl"><label>Öröklésmenet<select id="pm">' + Object.entries(PMODES).map(([k, v]) => '<option value="' + k + '">' + v.t + '</option>').join('') + '</select></label><label>Anya<select id="pa"></select></label><label>Apa<select id="pb"></select></label><button class="btn pri" id="sim">🎲 100 utód szimulálása</button><div id="simres"></div></aside></div><div id="extra"></div>';
    let n = 0;
    const fill = () => { const m = PMODES[$('#pm').value]; const fem = $('#pm').value === 'xl' ? m.opts.filter(o => !o.includes('Y')) : m.opts; const mal = $('#pm').value === 'xl' ? m.opts.filter(o => o.includes('Y')) : m.opts; $('#pa').innerHTML = fem.map(o => '<option>' + o + '</option>').join(''); $('#pb').innerHTML = mal.map(o => '<option>' + o + '</option>').join(''); if (fem.length > 1) $('#pa').selectedIndex = 1; if (mal.length > 1) $('#pb').selectedIndex = Math.min(1, mal.length - 1); draw(); };
    const kids = () => { const m = PMODES[$('#pm').value]; const a = m.split($('#pa').value), b = m.split($('#pb').value); const out = []; a.forEach(x => b.forEach(y => { const ord = { mono: 'Aa', inter: 'PF', abo: 'AB0' }[$('#pm').value] || ''; let g = $('#pm').value === 'xl' ? (y === 'Y' ? x + 'Y' : [x, y].sort((p, q) => p.length - q.length).join('')) : [x, y].sort((p, q) => ord.indexOf(p) - ord.indexOf(q)).join(''); out.push(g); })); return { a, b, out, m }; };
    const draw = () => {
      const { a, b, out, m } = kids(); const cnt = {}; out.forEach(g => { const p = m.ph(g); cnt[p] = (cnt[p] || 0) + 1; });
      $('#pres').innerHTML = '<h3>Punnett-tábla</h3><div class="scroll"><table class="pun"><tr><th>♀ \\ ♂</th>' + b.map(x => '<th>' + x + '</th>').join('') + '</tr>' + a.map((x, i) => '<tr><th>' + x + '</th>' + b.map((y, j) => '<td>' + out[i * b.length + j] + '<div style="font-size:11px;font-weight:700;color:#667085">' + m.ph(out[i * b.length + j]) + '</div></td>').join('') + '</tr>').join('') + '</table></div>' +
        '<h3>Várható fenotípus-arány</h3><div class="bars">' + Object.entries(cnt).map(([k, v]) => '<div><span>' + k + '</span><i style="width:' + (v / out.length * 100) + '%"></i><span>' + Math.round(v / out.length * 100) + '%</span></div>').join('') + '</div>';
      n++; if (n >= 6) award(api, 'pun', 10);
    };
    $('#pm').onchange = () => { $('#simres').innerHTML = ''; fill(); }; $('#pa').onchange = draw; $('#pb').onchange = draw; fill();
    $('#sim').onclick = () => { const { out, m } = kids(); const c = {}; for (let i = 0; i < 100; i++) { const p = m.ph(out[Math.floor(Math.random() * out.length)]); c[p] = (c[p] || 0) + 1; } $('#simres').innerHTML = '<p class="mut" style="margin:6px 0 0">100 véletlen utód:</p><div class="bars">' + Object.entries(c).map(([k, v]) => '<div><span>' + k + '</span><i style="width:' + v + '%"></i><span>' + v + '</span></div>').join('') + '</div><p class="mut" style="font-size:13px">A véletlen miatt a valós arány eltérhet a várttól – minél több utód, annál közelebb kerül hozzá.</p>'; };
    const q = quizBox(api, 'pun-q', [['Aa × Aa: hány százalék lesz recesszív fenotípusú?', '25%', '50%', '75%', '0%'], ['A0 × B0 szülők gyermeke milyen vércsoportú lehet?', 'A, B, AB vagy 0', 'csak AB', 'csak A vagy B', 'csak 0'], ['Hordozó anya (XXᶜ) és ép apa (XY) fiainak hány százaléka színtévesztő?', '50%', '25%', '100%', '0%']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Ragadozó–zsákmány ---
  function expPop(app, api) {
    const G = expShell(app, api, '🦊 Ragadozó–zsákmány modell', 'Nyulak és rókák populációjának változása (Lotka–Volterra-modell). Változtasd a paramétereket, és figyeld a ciklusokat!',
      slider('a', 'Nyulak szaporodása', .2, 1.5, .05, .8, '') + slider('b', 'Ragadozás erőssége', .005, .05, .005, .02, '') + slider('d', 'Rókák elhullása', .2, 1.2, .05, .6, '') + slider('e', 'Rókák szaporodása zsákmányból', .002, .02, .001, .008, '') +
      '<button class="btn pri" id="run">▶ Újraindítás</button>', .55);
    let pts = [], i = 0, runs = 0;
    const sim = () => { const a = +$('#a').value, b = +$('#b').value, d = +$('#d').value, e = +$('#e').value; ['a', 'b', 'd', 'e'].forEach(k => $('#' + k + 'v').textContent = String(+$('#' + k).value).replace('.', ',')); let x = 80, y = 20; pts = []; const dt = .02; for (let k = 0; k < 2500; k++) { const dx = a * x - b * x * y, dy = e * x * y - d * y; x = Math.max(.01, x + dx * dt); y = Math.max(.01, y + dy * dt); if (k % 5 === 0) pts.push([x, y]); } i = 0; runs++; if (runs >= 4) award(api, 'pop', 10); };
    ['a', 'b', 'd', 'e'].forEach(k => $('#' + k).oninput = sim); $('#run').onclick = sim; sim();
    loop(dt => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h); i = Math.min(pts.length, i + dt * 120);
      const mx = Math.max(...pts.map(p => Math.max(p[0], p[1]))) * 1.1; const gx = 40, gy = 20, gw = w - 60, gh = h - 60;
      ctx.strokeStyle = '#495057'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
      [[0, '#2f9e44', '🐰 nyulak'], [1, '#e8590c', '🦊 rókák']].forEach(([k, c, l], j) => { ctx.strokeStyle = c; ctx.lineWidth = 2.5; ctx.beginPath(); for (let n = 0; n < i; n++) { const X = gx + n / pts.length * gw, Y = gy + gh - pts[n][k] / mx * gh; n ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.fillStyle = c; ctx.font = '800 14px Nunito, sans-serif'; ctx.fillText(l, gx + 10 + j * 110, gy + 14); });
      ctx.fillStyle = '#1c2333'; ctx.font = '700 12px Nunito, sans-serif'; ctx.fillText('egyedszám', 4, gy + 4); ctx.fillText('idő →', gx + gw - 30, gy + gh + 18);
    });
    $('#st').innerHTML = api.inl('Figyeld meg: a **rókák csúcsa mindig késik** a nyulakéhoz képest. Sok nyúl → több táplálék → több róka → kevesebb nyúl → éhező rókák → újra sok nyúl. A két populáció **ciklikusan ingadozik**.');
    const q = quizBox(api, 'pop-q', [['Miért késik a rókák egyedszámának csúcsa a nyulakéhoz képest?', 'a rókák szaporodásához előbb sok zsákmány kell', 'a rókák lassabban mozognak', 'a nyulak megeszik a rókákat', 'véletlen egybeesés'], ['Mi történik a rókákkal, ha a nyulak száma nagyon lecsökken?', 'a rókák száma is csökken', 'a rókák száma nő', 'a rókák nyulakká alakulnak', 'semmi']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Párologtatás (potométer) ---
  function expTransp(app, api) {
    const G = expShell(app, api, '🌬️ Párologtatás – potométer', 'A levágott hajtás a csőből szívja a vizet. A légbuborék elmozdulásából látszik, mennyi vizet párologtat. Mitől függ?',
      slider('L', 'Fényerősség', 0, 100, 5, 60, ' %') + slider('RH', 'Levegő páratartalma', 20, 95, 5, 50, ' %') + slider('wd', 'Szél (ventilátor)', 0, 10, 1, 0, '') + slider('Tt', 'Hőmérséklet', 5, 40, 1, 22, ' °C') +
      '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="vaz" style="width:22px;height:22px"> A levelek fonákját vazelinnel bekenjük</label>' +
      '<button class="btn pri" id="rec">📋 Mérés rögzítése</button><button class="btn sm ghost" id="rst">↺ Buborék vissza</button><table class="mtab" id="tab"><tr><th>Fény</th><th>Pára</th><th>Szél</th><th>°C</th><th>mm/perc</th></tr></table>', .62);
    let L = 60, RH = 50, wd = 0, Tt = 22, vaz = false, pos = 0, t = 0; const tried = new Set(); let n = 0;
    const open = () => (.12 + .88 * L / 100) * (vaz ? .15 : 1);
    const rate = () => open() * (1 - RH / 100) * (1 + .12 * wd) * (.35 + Tt / 28) * 14;
    const upd = () => { L = +$('#L').value; RH = +$('#RH').value; wd = +$('#wd').value; Tt = +$('#Tt').value; vaz = $('#vaz').checked; $('#Lv').textContent = L + ' %'; $('#RHv').textContent = RH + ' %'; $('#wdv').textContent = wd ? wd : 'nincs'; $('#Ttv').textContent = Tt + ' °C'; };
    ['L', 'RH', 'wd', 'Tt'].forEach(i => $('#' + i).oninput = upd); $('#vaz').onchange = upd; upd();
    $('#rst').onclick = () => { pos = 0; };
    $('#rec').onclick = () => { const r = rate().toFixed(1); n++; tried.add([L, RH, wd, Tt, vaz].join()); $('#tab').insertAdjacentHTML('beforeend', '<tr><td>' + L + '%</td><td>' + RH + '%</td><td>' + wd + '</td><td>' + Tt + (vaz ? ' 🧴' : '') + '</td><td>' + r + '</td></tr>'); if (tried.size >= 5) award(api, 'transp', 10); };
    loop(dt => {
      t += dt; const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const r = rate(); pos += r * dt * 2; if (pos > w * .5) pos = w * .5;
      // potométer: függőleges cső a hajtással, vízszintes kapilláris skálával
      const tx = w * .2, ty = h * .32, cy = h * .8, cx0 = tx, cx1 = w * .78;
      ctx.fillStyle = 'rgba(165,216,255,.6)'; ctx.fillRect(tx - 10, ty, 20, cy - ty); ctx.fillRect(cx0, cy - 7, cx1 - cx0, 14);
      ctx.strokeStyle = '#495057'; ctx.lineWidth = 2; ctx.strokeRect(tx - 10, ty, 20, cy - ty); ctx.strokeRect(cx0, cy - 7, cx1 - cx0, 14);
      for (let x = cx0 + 20; x < cx1; x += 20) { ctx.beginPath(); ctx.moveTo(x, cy + 7); ctx.lineTo(x, cy + (x % 100 < 20 ? 16 : 11)); ctx.stroke(); }
      const bx = cx1 - 16 - pos; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1c7ed6'; ctx.beginPath(); ctx.ellipse(Math.max(cx0 + 12, bx), cy, 10, 5, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1c2333'; ctx.font = '700 12px Nunito, sans-serif'; ctx.fillText('légbuborék ← a víz a hajtás felé áramlik', cx0 + 30, cy + 32);
      // hajtás
      ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(tx, ty + 10); ctx.lineTo(tx, h * .08); ctx.stroke();
      for (let i = 0; i < 4; i++) { const y = h * .12 + i * h * .045, s = i % 2 ? 1 : -1; ctx.fillStyle = '#40c057'; ctx.beginPath(); ctx.ellipse(tx + s * 34, y, 30, 10, s * -.4, 0, 7); ctx.fill(); }
      // vízgőz-részecskék
      const nv = Math.round(r * 2.2); ctx.fillStyle = 'rgba(116,192,252,.8)';
      for (let i = 0; i < nv; i++) { const ph = (t * (.6 + wd * .12) + i * .37) % 1, ang = i * 2.4; ctx.beginPath(); ctx.arc(tx + Math.cos(ang) * 50 + ph * wd * 18, h * .18 - ph * h * .14 + Math.sin(ang) * 10, 2.5, 0, 7); ctx.fill(); }
      // napocska és ventilátor
      ctx.fillStyle = 'rgba(255,212,59,' + (.2 + .8 * L / 100) + ')'; ctx.beginPath(); ctx.arc(w * .06, h * .1, 16, 0, 7); ctx.fill();
      if (wd) { ctx.save(); ctx.translate(w * .42, h * .16); ctx.rotate(t * wd * 2); ctx.fillStyle = '#868e96'; for (let k = 0; k < 3; k++) { ctx.rotate(2.09); ctx.beginPath(); ctx.ellipse(0, -12, 5, 12, 0, 0, 7); ctx.fill(); } ctx.restore(); }
      // gázcserenyílás nagyítva
      const sx = w * .7, sy = h * .3, op = open() / (vaz ? .15 : 1), gap = 2 + op * 12;
      ctx.fillStyle = '#f1f3f5'; rr(ctx, sx - 70, sy - 62, 140, 124, 14); ctx.fill();
      label(ctx, 'gázcserenyílás', sx - 52, sy - 44, 12, '#495057');
      [-1, 1].forEach(s => { ctx.fillStyle = '#69db7c'; ctx.strokeStyle = '#2b8a3e'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(sx + s * (gap / 2 + 11), sy + 8, 11 + op * 3, 34, 0, 0, 7); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = vaz ? '#fff3bf' : '#343a40'; ctx.fillRect(sx - gap / 2 + 2, sy - 18, Math.max(0, gap - 4), 52);
      label(ctx, vaz ? 'vazelinnel elzárva' : op > .6 ? 'nyitva' : op > .3 ? 'félig nyitva' : 'majdnem zárva', sx - 56, sy + 56, 12, '#495057');
      label(ctx, r.toFixed(1) + ' mm/perc', 12, h - 12, 18);
      let msg = 'Vízfelvétel: **' + r.toFixed(1) + ' mm/perc**. ';
      if (vaz) msg += 'A gázcserenyílások zöme a **levél fonákján** van – a vazelin elzárja őket, ezért a párologtatás szinte megszűnik.';
      else if (L < 15) msg += 'Sötétben a **gázcserenyílások bezáródnak**, alig párologtat a hajtás.';
      else if (RH >= 85) msg += 'Párás levegőben kicsi a különbség a levél belseje és a levegő páratartalma között – **lassú a párolgás**.';
      else if (wd >= 5) msg += 'A **szél** elfújja a levél körül összegyűlő párás levegőt – gyorsul a párologtatás.';
      else if (Tt >= 32) msg += 'Melegben gyorsabb a párolgás.';
      else msg += 'Próbáld ki egyenként: fény, páratartalom, szél, hőmérséklet – és a vazelines levél!';
      $('#st').innerHTML = api.inl(msg);
    });
    const q = quizBox(api, 'transp-q', [['Mi a vízszállítás fő hajtóereje a fában?', 'a levelek párologtatása', 'a gyökérnyomás', 'a háncsrész', 'a gravitáció'], ['Miért csökken a párologtatás, ha a levél fonákját bekenjük?', 'mert ott van a legtöbb gázcserenyílás', 'mert a vazelin hűt', 'mert a fonákon zajlik a fotoszintézis', 'mert a vazelin vizet von el'], ['Hogyan hat a párás levegő a párologtatásra?', 'csökkenti', 'növeli', 'nincs hatása', 'megállítja a fotoszintézist'], ['Mi történik a gázcserenyílásokkal sötétben?', 'bezáródnak', 'kinyílnak', 'eltűnnek', 'a fonákról a színre vándorolnak']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // --- Ingerületvezetés ---
  function expNerve(app, api) {
    const G = expShell(app, api, '⚡ Ingerületvezetés az idegrostban', 'Ingereld az idegrostot! Keletkezik-e akciós potenciál, és milyen gyorsan halad végig a roston?',
      '<label>Idegrost<select id="ty"><option value="m">velőshüvelyes</option><option value="u">velőshüvely nélküli</option></select></label>' + slider('d', 'Rostátmérő', 1, 20, 1, 10, ' µm') + slider('s', 'Inger erőssége', 0, 100, 5, 60, ' %') +
      '<button class="btn pri" id="go">⚡ Inger!</button><div class="mut" style="font-size:13px">A küszöb az inger 30%-ánál van.</div><table class="mtab" id="tab"><tr><th>Rost</th><th>µm</th><th>Inger</th><th>AP?</th><th>m/s</th></tr></table>', .6);
    let ty = 'm', d = 10, s = 60, run = null; const seen = new Set();
    const speed = () => ty === 'm' ? 6 * d : Math.max(.5, Math.sqrt(d) * .9);
    const upd = () => { ty = $('#ty').value; d = +$('#d').value; s = +$('#s').value; $('#dv').textContent = d + ' µm'; $('#sv').textContent = s + ' %'; };
    ['d', 's'].forEach(i => $('#' + i).oninput = upd); $('#ty').onchange = upd; upd();
    $('#go').onclick = () => {
      const ap = s >= 30, v = speed(); run = { t: 0, ap, v, ty, s };
      seen.add(ap ? 'ap-' + ty : 'sub');
      $('#tab').insertAdjacentHTML('beforeend', '<tr><td>' + (ty === 'm' ? 'velőshüvelyes' : 'velőtlen') + '</td><td>' + d + '</td><td>' + s + '%</td><td>' + (ap ? '✅' : '–') + '</td><td>' + (ap ? (v >= 10 ? Math.round(v) : v.toFixed(1)) : '–') + '</td></tr>');
      if (seen.has('sub') && seen.has('ap-m') && seen.has('ap-u')) award(api, 'nerve', 10);
    };
    loop(dt => {
      const { ctx, w, h } = G(); ctx.clearRect(0, 0, w, h);
      const ax0 = w * .08, ax1 = w * .92, ay = h * .3, nodes = []; for (let x = ax0 + 40; x < ax1; x += 70) nodes.push(x);
      if (run) run.t += dt;
      // animáció: a hullám helye (képernyőn) – a sebességet logaritmikusan érzékeltetjük
      const vis = run ? 80 + Math.log10(run.v + 1) * 260 : 0;
      let front = run && run.ap && run.t * vis < ax1 - ax0 + 20 ? ax0 + run.t * vis : -1;
      if (run && run.ty === 'm' && front > 0) { const reached = nodes.filter(x => x <= front); front = reached.length ? reached[reached.length - 1] : ax0; }
      // axon
      ctx.fillStyle = '#ffe066'; ctx.fillRect(ax0, ay - 6, ax1 - ax0, 12);
      if ((run ? run.ty : ty) === 'm') nodes.forEach((x, i) => { if (i < nodes.length - 1) { ctx.fillStyle = '#f8f9fa'; ctx.strokeStyle = '#adb5bd'; ctx.lineWidth = 1.5; rr(ctx, x + 6, ay - 16, 58, 32, 12); ctx.fill(); ctx.stroke(); } });
      label(ctx, 'ingerlés', ax0 - 4, ay - 26, 12, '#495057'); label(ctx, '📍 elvezetés', ax1 - 90, ay - 26, 12, '#495057');
      // ionok a front körül
      if (front > ax0) {
        const g = ctx.createRadialGradient(front, ay, 2, front, ay, 30); g.addColorStop(0, 'rgba(224,49,49,.9)'); g.addColorStop(1, 'rgba(224,49,49,0)'); ctx.fillStyle = g; ctx.fillRect(front - 30, ay - 30, 60, 60);
        label(ctx, 'Na⁺ be', Math.min(front - 20, ax1 - 50), ay + 34, 12, '#c92a2a');
      }
      // oszcilloszkóp az elvezetési pontnál
      const ox = w * .08, oy = h * .55, ow = w * .84, oh = h * .38;
      ctx.fillStyle = '#0b1020'; rr(ctx, ox, oy, ow, oh, 12); ctx.fill();
      const Y = mv => oy + oh - (mv + 90) / 130 * oh;
      ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.setLineDash([5, 5]); [[-70, 'nyugalmi −70 mV'], [-55, 'küszöb −55 mV'], [0, '0 mV']].forEach(([m, l]) => { ctx.beginPath(); ctx.moveTo(ox + 8, Y(m)); ctx.lineTo(ox + ow - 8, Y(m)); ctx.stroke(); label(ctx, l, ox + ow - 130, Y(m) - 4, 11, '#adb5bd'); }); ctx.setLineDash([]);
      const arrive = run && run.ap ? (ax1 - ax0) / vis : 0;
      const V = tt => { if (!run) return -70; if (!run.ap) { const at = run.t; return -70 + (run.s / 30) * 13 * Math.exp(-Math.max(0, tt) * 6) * (tt >= 0 ? 1 : 0); } const k = (tt - arrive) * 8; if (k < 0 || k > 3) return -70; if (k < .5) return -70 + k / .5 * 100; if (k < 1.4) return 30 - (k - .5) / .9 * 110; if (k < 2.4) return -80 + (k - 1.4) * 10; return -70; };
      ctx.strokeStyle = '#69db7c'; ctx.lineWidth = 2.5; ctx.beginPath();
      const span = Math.max(1.2, arrive + .6), tmax = run ? Math.min(run.t, span) : span;
      for (let i = 0; i <= 240; i++) { const tt = i / 240 * span; if (run && tt > tmax) break; const X = ox + 8 + i / 240 * (ow - 16), Yv = Y(run && !run.ap ? V(tt) : V(tt)); i ? ctx.lineTo(X, Yv) : ctx.moveTo(X, Yv); }
      ctx.stroke();
      label(ctx, run && !run.ap ? 'helyi válasz az ingerlés helyén (küszöb alatt)' : 'membránpotenciál az elvezetési pontnál', ox + 12, oy + 18, 12, '#c5d0e6');
      let msg;
      if (!run) msg = 'Állítsd be a rostot és az inger erősségét, majd nyomd meg az **Inger!** gombot.';
      else if (!run.ap) msg = 'Az inger **küszöb alatti**: csak kis helyi feszültségváltozás jön létre, ami elhal – **nincs akciós potenciál**, és semmi sem jut el a rost végére.';
      else msg = 'Akciós potenciál keletkezett, és **' + (run.v >= 10 ? Math.round(run.v) : run.v.toFixed(1)) + ' m/s** sebességgel halad' + (run.ty === 'm' ? ' – **ugrálva**, Ranvier-befűződéstől befűződésig.' : ' – **folyamatosan**, lassan végigkúszva a hártyán.') + ' Bármilyen erős a küszöb feletti inger, a csúcs mindig ugyanakkora: **minden vagy semmi**.';
      $('#st').innerHTML = api.inl(msg);
    });
    const q = quizBox(api, 'nerve-q', [['Mi történik küszöb alatti ingerre?', 'nem keletkezik akciós potenciál', 'kisebb akciós potenciál keletkezik', 'lassabb akciós potenciál keletkezik', 'a rost tartósan ingerületbe jön'], ['Miért gyorsabb a vezetés a velőshüvelyes rostban?', 'az ingerület befűződéstől befűződésig ugrál', 'mert vastagabb a sejtmag', 'mert ott nincs Na⁺', 'mert a velőshüvely ingerületet termel'], ['Mi gyorsítja még a vezetést?', 'a nagyobb rostátmérő', 'a kisebb rostátmérő', 'az erősebb inger', 'a gyengébb inger'], ['Hogyan hat a küszöb feletti inger erősítése egy akciós potenciál nagyságára?', 'nem változtatja meg', 'arányosan növeli', 'csökkenti', 'megduplázza']]);
    $('#extra').innerHTML = q.html; q.bind();
  }

  // ================= VIDEÓK (animált magyarázók) =================
  const VIDS = [
    ['mitozis', '✂️', 'A mitózis', 'A számtartó sejtosztódás szakaszai, lépésről lépésre.', '#5f3dc4', '#9775fa'],
    ['sziv', '🫀', 'A szívciklus', 'Pitvarok, kamrák, billentyűk – így pumpál a szív.', '#c92a2a', '#ff8787'],
    ['feherje', '🧬', 'A fehérjeszintézis', 'Átírás a sejtmagban, fordítás a riboszómán.', '#0b7285', '#3bc9db'],
    ['ingerulet', '⚡', 'Az ingerület terjedése', 'Nyugalmi potenciál, akciós potenciál, szinapszis.', '#e67700', '#ffc078']
  ];
  const YT = [
    ['Sejtbiológia', 'sejt felépítése sejtalkotók biológia érettségi'], ['Fotoszintézis', 'fotoszintézis fényszakasz sötétszakasz érettségi'], ['Sejtlégzés', 'sejtlégzés glikolízis citromsavciklus terminális oxidáció'],
    ['Genetika', 'mendel öröklődés biológia érettségi'], ['Fehérjeszintézis', 'fehérjeszintézis transzkripció transzláció'], ['Keringés', 'szív működése vérkeringés biológia érettségi'],
    ['Idegrendszer', 'idegsejt akciós potenciál szinapszis'], ['Immunrendszer', 'immunrendszer működése ellenanyag védőoltás'], ['Evolúció', 'evolúció természetes szelekció darwin']
  ];
  function viewVideos(app, h, api) {
    app.innerHTML = '<h1 style="margin-bottom:6px">🎬 Videók</h1><p class="mut" style="margin-top:0">Animált magyarázó videók narrációval (a 🔊 gombbal felolvastathatod), fejezetekkel. Megnézésük pontot ér.</p>' +
      '<div class="labgrid">' + VIDS.map(m => '<a class="labcard" href="#videok-' + m[0] + '" style="background:linear-gradient(135deg,' + m[4] + ',' + m[5] + ')"><span class="gi">' + m[1] + '</span><b>' + m[2] + '</b><span>' + m[3] + '</span></a>').join('') + '</div>' +
      '<h2 class="sec">📺 További videók témakörönként</h2><div class="card"><p class="mut" style="margin-top:0">Ezek a gombok YouTube-keresést nyitnak meg az adott témára – válassz megbízható csatornát (pl. iskolai, egyetemi, ismeretterjesztő).</p><div class="parts">' +
      YT.map(y => '<a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=' + encodeURIComponent(y[1]) + '">▶ ' + y[0] + '</a>').join('') + '</div></div>';
  }
  // rajzoló segédek
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
  function arrow(ctx, x1, y1, x2, y2, c, wdt) { ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = wdt || 3; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 12 * Math.cos(a - .4), y2 - 12 * Math.sin(a - .4)); ctx.lineTo(x2 - 12 * Math.cos(a + .4), y2 - 12 * Math.sin(a + .4)); ctx.fill(); }
  const ease = p => p < 0 ? 0 : p > 1 ? 1 : p * p * (3 - 2 * p);
  const lerp = (a, b, p) => a + (b - a) * p;
  function label(ctx, txt, x, y, size, col) { ctx.fillStyle = col || '#1c2333'; ctx.font = '800 ' + (size || 14) + 'px Nunito, sans-serif'; ctx.fillText(txt, x, y); }

  const ANIM = {
    mitozis: {
      scenes: [
        [0, 6, 'Interfázis', 'Az osztódás előtt, a nyugalmi szakaszban a DNS megkettőződik. A kromoszómák még fellazult állapotban, kromatinállományként töltik ki a sejtmagot.'],
        [6, 12, 'Előszakasz (profázis)', 'A kromoszómák feltekerednek, rövidülnek, láthatóvá válnak: mindegyik két testvérkromatidából áll. A maghártya eltűnik, kialakul a húzófonal-rendszer.'],
        [12, 18, 'Középszakasz (metafázis)', 'A kromoszómák a sejt egyenlítői síkjába rendeződnek. A húzófonalak a befűződési helyükhöz kapcsolódnak.'],
        [18, 24, 'Utószakasz (anafázis)', 'A testvérkromatidák szétválnak, és a húzófonalak a két sejtsark felé húzzák őket.'],
        [24, 32, 'Végszakasz (telofázis) és sejtplazma-osztódás', 'A sarkoknál új maghártya alakul, a kromoszómák fellazulnak. A sejt kettéfűződik: két, az anyasejttel genetikailag azonos utódsejt keletkezik.']],
      draw(ctx, w, h, t) {
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * .36;
        const pinch = ease((t - 26) / 6);
        // sejt
        ctx.fillStyle = '#fff4e6'; ctx.strokeStyle = '#e8590c'; ctx.lineWidth = 3;
        if (pinch <= 0) { ctx.beginPath(); ctx.ellipse(cx, cy, R * 1.25, R, 0, 0, 7); ctx.fill(); ctx.stroke(); }
        else { const off = R * .62 * pinch; [-1, 1].forEach(s => { ctx.beginPath(); ctx.ellipse(cx + s * off, cy, R * (1.25 - .55 * pinch), R * (1 - .1 * pinch), 0, 0, 7); ctx.fill(); ctx.stroke(); }); }
        const env = t < 6 ? 1 : t < 10 ? 1 - (t - 6) / 4 : 0;
        if (env > 0) { ctx.globalAlpha = env; ctx.fillStyle = '#e5dbff'; ctx.strokeStyle = '#7048e8'; ctx.beginPath(); ctx.arc(cx, cy, R * .55, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; }
        const cols = ['#e03131', '#1c7ed6', '#e03131', '#1c7ed6'], lens = [26, 26, 18, 18];
        const home = [[-.25, -.18], [.2, -.22], [-.15, .2], [.22, .16]];
        if (t < 6) { ctx.strokeStyle = 'rgba(112,72,232,.7)'; ctx.lineWidth = 1.5; for (let i = 0; i < 4; i++) { ctx.strokeStyle = cols[i]; ctx.beginPath(); for (let k = 0; k < 30; k++) { const a = k * .7 + i; const x = cx + home[i][0] * R * 1.6 + Math.sin(a * 1.3) * 18, y = cy + home[i][1] * R * 1.6 + Math.cos(a) * 14; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } }
        // húzófonalak
        if (t > 8 && t < 27) { const sp = ease((t - 8) / 3); ctx.strokeStyle = 'rgba(73,80,87,' + (.45 * sp) + ')'; ctx.lineWidth = 1; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(cx - R * 1.1, cy); ctx.quadraticCurveTo(cx, cy + i * R * .18, cx + R * 1.1, cy); ctx.stroke(); } ctx.fillStyle = '#495057'; [-1, 1].forEach(s => { ctx.beginPath(); ctx.arc(cx + s * R * 1.1, cy, 6, 0, 7); ctx.fill(); }); }
        if (t >= 6) {
          const cond = ease((t - 6) / 3), meta = ease((t - 12) / 4), ana = ease((t - 18) / 5), telo = ease((t - 24) / 4);
          for (let i = 0; i < 4; i++) {
            const L = lens[i] * (.5 + .5 * cond);
            const hx = cx + home[i][0] * R * 1.6, hy = cy + home[i][1] * R * 1.6;
            const mx = cx, my = cy + (i - 1.5) * R * .3;
            const x = lerp(hx, mx, meta), y = lerp(hy, my, meta);
            const sep = ana * R * .95;
            ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = cols[i];
            ctx.globalAlpha = 1 - telo * .5;
            [-1, 1].forEach(s => { const ox = x + s * (4 + sep), tilt = s * (meta < 1 ? .3 : .15) * (1 - ana); ctx.beginPath(); ctx.moveTo(ox - L / 2 * Math.sin(tilt), y - L / 2); ctx.quadraticCurveTo(ox + s * ana * 10, y, ox + L / 2 * Math.sin(tilt), y + L / 2); ctx.stroke(); });
            ctx.globalAlpha = 1;
            if (ana < .1) { ctx.fillStyle = '#212529'; ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
          }
          if (telo > 0) { ctx.globalAlpha = telo; ctx.strokeStyle = '#7048e8'; ctx.lineWidth = 2.5; [-1, 1].forEach(s => { ctx.beginPath(); ctx.arc(cx + s * R * .95, cy, R * .38, 0, 7); ctx.stroke(); }); ctx.globalAlpha = 1; }
        }
        label(ctx, t < 6 ? '2n = 4 (2 pár) – a DNS megkettőződött' : t > 26 ? 'két utódsejt, mindkettő 2n = 4' : '', 14, h - 14, 13, '#495057');
      }
    },
    sziv: {
      scenes: [
        [0, 6, 'A szív felépítése', 'A szív négyüregű: két pitvar (fent) és két kamra (lent). A jobb oldalon oxigénszegény (kék), a bal oldalon oxigéndús (piros) vér áramlik. Ábránkon a test jobb oldala a kép bal oldalán van, mint amikor szemben állunk valakivel.'],
        [6, 12, 'Elernyedés (diasztolé)', 'A szívizom elernyed. A vér a nagy vénákból a pitvarokba, onnan a nyitott vitorlás billentyűkön át a kamrákba áramlik. A zsebes billentyűk zárva vannak.'],
        [12, 17, 'Pitvari összehúzódás', 'A pitvarok összehúzódnak, és a maradék vért is a kamrákba préselik.'],
        [17, 24, 'Kamrai összehúzódás (szisztolé)', 'A kamrák összehúzódnak: a vitorlás billentyűk bezáródnak (első szívhang), a zsebes billentyűk kinyílnak. A jobb kamra a tüdőartériába, a bal kamra az aortába pumpálja a vért.'],
        [24, 30, 'Újra elernyedés', 'A kamrák elernyednek, a zsebes billentyűk bezáródnak (második szívhang) – kezdődik az új ciklus. Nyugalomban percenként kb. 70 ilyen ciklus zajlik.']],
      draw(ctx, w, h, t) {
        const cx = w / 2, top = h * .24, s = Math.min(w / 640, h / 420);
        const cyc = t < 6 ? -1 : t < 12 ? 0 : t < 17 ? 1 : t < 24 ? 2 : 0;
        const atr = cyc === 1 ? .82 + .18 * Math.cos((t - 12) * 1.2) * 0 : 1, ven = cyc === 2 ? .8 : 1;
        const aw = 130 * s, ah = 90 * s * (cyc === 1 ? .8 : 1), vw = 140 * s, vh = 150 * s * ven;
        const gap = 18 * s;
        const RAx = cx - gap / 2 - aw, LAx = cx + gap / 2, ay = top, vy = top + 90 * s + 16 * s;
        const blue = '#4c6ef5', red = '#e03131';
        ctx.lineWidth = 3;
        // pitvarok
        [[RAx, blue, 'jobb pitvar'], [LAx, red, 'bal pitvar']].forEach(([x, c, n]) => { ctx.fillStyle = c; ctx.globalAlpha = .85; rr(ctx, x, ay + (90 * s - ah), aw, ah, 22 * s); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#7f1d1d'; ctx.stroke(); label(ctx, n, x + 10 * s, ay + 90 * s - ah / 2 + 5, 13 * s + 2, '#fff'); });
        [[cx - gap / 2 - vw, blue, 'jobb kamra'], [cx + gap / 2, red, 'bal kamra']].forEach(([x, c, n]) => { ctx.fillStyle = c; ctx.globalAlpha = .85; rr(ctx, x + (cyc === 2 ? 8 * s : 0), vy, vw - (cyc === 2 ? 16 * s : 0), vh, 30 * s); ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = '#7f1d1d'; ctx.stroke(); label(ctx, n, x + 16 * s, vy + vh / 2, 13 * s + 2, '#fff'); });
        // billentyűk
        const avOpen = cyc === 0 || cyc === 1 || cyc === -1, slOpen = cyc === 2;
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 5;
        [[RAx + aw / 2], [LAx + aw / 2]].forEach(([x]) => { ctx.beginPath(); if (avOpen) { ctx.moveTo(x - 26 * s, vy - 6 * s); ctx.lineTo(x - 18 * s, vy + 22 * s); ctx.moveTo(x + 26 * s, vy - 6 * s); ctx.lineTo(x + 18 * s, vy + 22 * s); } else { ctx.moveTo(x - 28 * s, vy - 6 * s); ctx.lineTo(x + 28 * s, vy - 6 * s); } ctx.stroke(); });
        label(ctx, avOpen ? 'vitorlás billentyűk: NYITVA' : 'vitorlás billentyűk: ZÁRVA', cx - 120 * s, vy + vh + 30 * s, 13 * s + 2, '#495057');
        label(ctx, slOpen ? 'zsebes billentyűk: NYITVA' : 'zsebes billentyűk: ZÁRVA', cx - 120 * s, vy + vh + 50 * s, 13 * s + 2, '#495057');
        // erek és nyilak
        const ph = (t * 1.5) % 1;
        if (cyc === 0 || cyc === -1) { arrow(ctx, RAx - 60 * s, ay + 30 * s + ph * 10, RAx - 6, ay + 45 * s, blue); label(ctx, 'üres visszerek', RAx - 120 * s, ay + 20 * s, 12 * s + 2, blue); arrow(ctx, LAx + aw + 60 * s, ay + 30 * s + ph * 10, LAx + aw + 6, ay + 45 * s, red); label(ctx, 'tüdővénák', LAx + aw + 20 * s, ay + 20 * s, 12 * s + 2, red); }
        if (cyc === 0 || cyc === 1) { arrow(ctx, RAx + aw / 2, ay + 70 * s, RAx + aw / 2, vy + 40 * s, '#fff'); arrow(ctx, LAx + aw / 2, ay + 70 * s, LAx + aw / 2, vy + 40 * s, '#fff'); }
        if (cyc === 2) { arrow(ctx, cx - gap / 2 - 14 * s, vy + 30 * s, cx - 26 * s, h * .07 + ph * 6, blue, 4); label(ctx, 'tüdőartéria (kisvérkör) ←', cx - 250 * s, h * .08, 13 * s + 2, blue); arrow(ctx, cx + gap / 2 + 14 * s, vy + 30 * s, cx + 26 * s, h * .07 + ph * 6, red, 4); label(ctx, '→ aorta (nagyvérkör)', cx + 40 * s, h * .08, 13 * s + 2, red); }
        if (cyc === 2 && t < 18) label(ctx, '🔊 „LUB” – 1. szívhang', w - 230 * s, h - 20, 14 * s + 2, '#c92a2a');
        if (t >= 24 && t < 25.5) label(ctx, '🔊 „DUB” – 2. szívhang', w - 230 * s, h - 20, 14 * s + 2, '#c92a2a');
      }
    },
    feherje: {
      scenes: [
        [0, 9, 'Átírás (transzkripció)', 'A sejtmagban az RNS-polimeráz szétnyitja a DNS kettős spirálját, és az egyik szál alapján, a bázispárosodás szabályai szerint hírvivő RNS-t (mRNS) készít. Az RNS-ben timin helyett uracil van.'],
        [9, 13, 'Az mRNS kijut a sejtmagból', 'Az elkészült mRNS a maghártya pórusain át a sejtplazmába jut, a riboszómához.'],
        [13, 27, 'Fordítás (transzláció)', 'A riboszóma bázishármasonként, kodononként olvassa az mRNS-t. A szállító RNS-ek (tRNS) antikodonjukkal a kodonhoz kapcsolódnak, és a megfelelő aminosavat hozzák. Az aminosavak peptidkötéssel lánccá kapcsolódnak. A start kodon az AUG.'],
        [27, 32, 'A kész fehérje', 'A stop kodonnál a fordítás véget ér, a polipeptidlánc leválik, és felveszi jellegzetes térszerkezetét – kész a fehérje!']],
      draw(ctx, w, h, t) {
        const codons = ['AUG', 'GCU', 'UUC', 'GGA', 'CAU', 'UAA'], aas = ['Met', 'Ala', 'Phe', 'Gly', 'His'], acol = ['#f59f00', '#2f9e44', '#e64980', '#1c7ed6', '#7048e8'];
        const bcol = { A: '#e03131', U: '#fab005', T: '#1c7ed6', G: '#2f9e44', C: '#f76707' };
        if (t < 13) {
          ctx.fillStyle = '#f3f0ff'; ctx.strokeStyle = '#7048e8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(w * .38, h * .5, w * .34, h * .4, 0, 0, 7); ctx.fill(); ctx.stroke(); label(ctx, 'sejtmag', w * .08, h * .16, 14, '#7048e8');
          ctx.fillStyle = '#fff'; ctx.fillRect(w * .71, h * .46, 12, 26);
          const dna = 'TACCGAAAGCCTGTAATT', n = dna.length, x0 = w * .1, dx = (w * .56) / n, y = h * .48;
          const prog = Math.min(1, t / 8.5), open0 = prog * n;
          for (let i = 0; i < n; i++) {
            const opened = Math.abs(i - open0) < 3 ? 1 : 0;
            const x = x0 + i * dx, b = dna[i], comp = { A: 'T', T: 'A', G: 'C', C: 'G' }[b];
            ctx.fillStyle = bcol[b]; ctx.fillRect(x, y + 8 + opened * 18, dx - 3, 14); ctx.fillStyle = bcol[comp]; ctx.fillRect(x, y - 22 - opened * 18, dx - 3, 14);
          }
          ctx.fillStyle = '#495057'; ctx.fillRect(x0, y + 22, n * dx, 4); ctx.fillRect(x0, y - 26, n * dx, 4);
          const done = Math.floor(Math.min(n, open0));
          if (t < 9) { for (let i = 0; i < done; i++) { const b = { A: 'U', T: 'A', G: 'C', C: 'G' }[dna[i]]; ctx.fillStyle = bcol[b]; ctx.fillRect(x0 + i * dx, y + 60, dx - 3, 14); ctx.fillStyle = '#fff'; ctx.font = '800 10px Nunito'; ctx.fillText(b, x0 + i * dx + dx / 2 - 4, y + 71); } ctx.fillStyle = '#868e96'; ctx.fillRect(x0, y + 76, done * dx, 3); ctx.fillStyle = 'rgba(12,166,120,.5)'; ctx.beginPath(); ctx.ellipse(x0 + open0 * dx, y + 20, 34, 46, 0, 0, 7); ctx.fill(); label(ctx, 'RNS-polimeráz', x0 + open0 * dx - 40, y + 98, 12, '#087f5b'); label(ctx, 'mRNS', x0 - 4, y + 110, 13, '#868e96'); }
          else { const p = ease((t - 9) / 4); const mx = lerp(x0, w * .74, p), my = lerp(y + 60, h * .52, p); for (let i = 0; i < 18; i++) { const b = { A: 'U', T: 'A', G: 'C', C: 'G' }[dna[i]]; ctx.fillStyle = bcol[b]; ctx.fillRect(mx + i * dx * .6, my, dx * .6 - 2, 12); } label(ctx, 'mRNS → a sejtplazmába', mx, my - 10, 13, '#495057'); }
          label(ctx, 'DNS', x0 - 4, y - 36, 13, '#495057');
        } else {
          const tt = t - 13, cw = Math.min(70, w / 8), y = h * .62, x0 = w * .12;
          const step = Math.min(5, Math.floor(tt / 2.6));
          for (let i = 0; i < codons.length; i++) { for (let k = 0; k < 3; k++) { const b = codons[i][k]; ctx.fillStyle = bcol[b]; ctx.fillRect(x0 + i * cw + k * cw / 3, y, cw / 3 - 2, 16); ctx.fillStyle = '#fff'; ctx.font = '800 11px Nunito'; ctx.fillText(b, x0 + i * cw + k * cw / 3 + cw / 6 - 4, y + 12); } label(ctx, codons[i], x0 + i * cw + cw / 2 - 14, y + 36, 12, '#495057'); }
          label(ctx, 'mRNS', x0 - 4, y - 8, 13, '#868e96');
          const rx = x0 + step * cw + cw / 2;
          ctx.fillStyle = 'rgba(134,142,150,.35)'; ctx.strokeStyle = '#495057'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(rx, y - 22, cw * 1.15, 32, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(rx, y + 34, cw * .95, 18, 0, 0, 7); ctx.fill(); ctx.stroke(); label(ctx, 'riboszóma', rx - 34, y + 70, 13, '#495057');
          const nAA = Math.min(5, step + (tt % 2.6 > 1.6 && step < 5 ? 1 : 0));
          for (let i = 0; i < nAA; i++) { const ax = rx - (nAA - 1 - i) * 30 - 10, ay = y - 70 - (i % 2) * 8; ctx.fillStyle = acol[i]; ctx.beginPath(); ctx.arc(ax, ay, 14, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = '800 10px Nunito'; ctx.fillText(aas[i], ax - 10, ay + 4); if (i) { ctx.strokeStyle = '#212529'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ax - 16, ay); ctx.lineTo(ax - 14, ay); ctx.stroke(); } }
          if (step < 5) { const ph = tt % 2.6, drop = ease(ph / 1.4); const tx = rx + cw * .2, ty = lerp(y - 160, y - 40, drop); ctx.strokeStyle = '#0ca678'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + 30); ctx.moveTo(tx - 16, ty + 30); ctx.lineTo(tx + 16, ty + 30); ctx.stroke(); ctx.fillStyle = acol[step]; ctx.beginPath(); ctx.arc(tx, ty - 10, 12, 0, 7); ctx.fill(); label(ctx, 'tRNS', tx + 18, ty + 20, 12, '#0ca678'); }
          else label(ctx, 'STOP kodon (UAA) – vége a fordításnak', w * .45, h * .2, 15, '#c92a2a');
          if (t > 27) { const p = ease((t - 27) / 4); ctx.strokeStyle = '#7048e8'; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k < 60; k++) { const a = k / 60 * Math.PI * 4; const x = w * .72 + Math.cos(a) * 30 * p + k * (1 - p) * 4, yy = h * .25 + Math.sin(a * 1.3) * 26 * p; k ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); label(ctx, 'kész fehérje', w * .68, h * .1, 14, '#7048e8'); }
        }
      }
    },
    ingerulet: {
      scenes: [
        [0, 6, 'Nyugalmi potenciál', 'Nyugalomban a sejthártya belső oldala negatív a külsőhöz képest (kb. −70 mV). Ezt az ionok egyenlőtlen eloszlása és a nátrium-kálium pumpa tartja fenn.'],
        [6, 12, 'Akciós potenciál', 'Inger hatására nátriumcsatornák nyílnak, Na⁺ áramlik be: a membrán belseje egy pillanatra pozitív lesz (kb. +30 mV). Utána K⁺ áramlik ki, és helyreáll a nyugalmi állapot.'],
        [12, 22, 'Ugráló ingerületvezetés', 'A velőshüvelyes rostokon az akciós potenciál csak a Ranvier-befűződéseknél keletkezik, így „ugrálva”, sokkal gyorsabban terjed – akár 100 m/s sebességgel.'],
        [22, 30, 'Szinapszis', 'Az axon végén az ingerület hatására az ingerületátvivő anyag a szinaptikus résbe ürül, és a következő sejt receptoraihoz kötődik – így adódik tovább a jel.']],
      draw(ctx, w, h, t) {
        const y = h * .42, x0 = w * .06, x1 = w * .78;
        ctx.fillStyle = '#fff9db'; ctx.fillRect(x0, y - 20, x1 - x0, 40);
        const segs = 6, sw = (x1 - x0) / segs;
        for (let i = 0; i < segs; i++) { ctx.fillStyle = '#e9ecef'; ctx.strokeStyle = '#adb5bd'; rr(ctx, x0 + i * sw + 10, y - 34, sw - 20, 68, 20); ctx.fill(); ctx.stroke(); }
        let pos = -1;
        if (t >= 6 && t < 12) pos = 0;
        if (t >= 12 && t < 22) pos = Math.min(segs, Math.floor((t - 12) / 1.5));
        for (let i = 0; i <= segs; i++) { const x = x0 + i * sw; const active = i === pos; ctx.fillStyle = active ? '#e03131' : '#fcc419'; ctx.beginPath(); ctx.arc(x, y, active ? 12 : 7, 0, 7); ctx.fill(); label(ctx, active ? '+ + +' : '− − −', x - 16, y + 54, 13, active ? '#e03131' : '#1c7ed6'); }
        label(ctx, 'velőshüvely', x0 + sw * .3, y - 42, 12, '#868e96'); label(ctx, 'Ranvier-befűződés', x0 + sw - 40, y + 80, 12, '#e67700');
        if (t >= 6 && t < 12) arrow(ctx, x0, y - 70, x0, y - 22, '#7048e8'); if (t >= 6 && t < 12) label(ctx, 'inger', x0 - 14, y - 76, 13, '#7048e8');
        // grafikon: membránpotenciál
        const gx = w * .06, gy = h * .7, gw = w * .4, gh = h * .25;
        ctx.strokeStyle = '#495057'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh); ctx.stroke();
        const V = s => { const k = (s - 6); if (k < 0 || k > 3) return -70; if (k < .6) return -70 + k / .6 * 100; if (k < 1.6) return 30 - (k - .6) * 110; if (k < 2.4) return -80 + (k - 1.6) * 12.5; return -70; };
        ctx.strokeStyle = '#e03131'; ctx.lineWidth = 2.5; ctx.beginPath(); const tm = Math.min(t, 12); for (let k = 0; k <= 100; k++) { const s = k / 100 * 12; if (s > tm) break; const X = gx + k / 100 * gw, Y = gy + gh - (V(s) + 90) / 130 * gh; k ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke();
        label(ctx, 'membránpotenciál (mV)', gx, gy - 6, 12, '#495057'); label(ctx, '−70', gx - 30, gy + gh - 20 / 130 * gh, 11, '#1c7ed6'); label(ctx, '+30', gx - 30, gy + gh - 120 / 130 * gh, 11, '#e03131');
        // szinapszis
        const sx = w * .84, sy = h * .42;
        ctx.fillStyle = '#ffe3e3'; ctx.strokeStyle = '#e64980'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(sx, sy, 34, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x1, sy + 20); ctx.lineTo(x1, sy - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e7f5ff'; ctx.strokeStyle = '#1c7ed6'; rr(ctx, sx + 46, sy - 46, w * .12, 92, 18); ctx.fill(); ctx.stroke();
        label(ctx, 'szinaptikus rés', sx + 8, sy + 70, 12, '#495057'); label(ctx, 'következő sejt', sx + 40, sy - 56, 12, '#1c7ed6');
        const rel = t >= 22 ? ease((t - 22) / 5) : 0;
        for (let i = 0; i < 8; i++) { const a = -1 + i * .28; const bx = sx + 10 + Math.cos(a) * 14, by = sy + Math.sin(a) * 22; const ox = bx + rel * (30 + (i % 3) * 6), oy = by + Math.sin(i) * rel * 10; ctx.fillStyle = '#7048e8'; ctx.beginPath(); ctx.arc(ox, oy, 4, 0, 7); ctx.fill(); }
        if (rel > .8) label(ctx, '✓ jel továbbítva', sx + 46, sy + 64, 13, '#2f9e44');
      }
    }
  };
  function viewVideo(app, id, api) {
    const V = VIDS.find(v => v[0] === id), A = ANIM[id]; if (!V || !A) { location.hash = '#videok'; return; }
    const D = A.scenes[A.scenes.length - 1][1];
    app.innerHTML = head(V[1] + ' ' + V[2], V[3], '#videok') + '<div class="player"><canvas class="cv" id="cv"></canvas><div class="pbar"><button class="btn pri" id="pp">⏸ Szünet</button><input type="range" id="sk" min="0" max="' + D + '" step="0.1" value="0" aria-label="Idővonal"><span id="tm" style="font-weight:800;min-width:90px">0:00</span><button class="btn" id="nar">🔊 Narráció: ki</button><select id="spd" class="btn" aria-label="Sebesség"><option value="0.5">0,5×</option><option value="1" selected>1×</option><option value="1.5">1,5×</option></select></div>' +
      '<div class="cap" id="cap"></div><div class="chap">' + A.scenes.map((s, i) => '<button data-i="' + i + '">' + (i + 1) + '. ' + api.esc(s[2]) + '</button>').join('') + '</div></div>';
    const cv = $('#cv'); let g = fitCanvas(cv, .56); const ro = new ResizeObserver(() => { g = fitCanvas(cv, .56); }); ro.observe(cv); CLEAN.push(() => ro.disconnect());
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
      const { ctx, w, h } = g; ctx.clearRect(0, 0, w, h); ctx.save(); try { A.draw(ctx, w, h, t); } catch (e) { } ctx.restore();
    });
  }

  // ---------------- útvonalak ----------------
  C.routes = {
    labor(app, h, api) {
      cleanup();
      if (h === 'labor') return viewLab(app, h, api);
      if (h === 'labor-test') return viewBody(app, api);
      const m = /^labor-3d-(\w+)/.exec(h); if (m) return view3D(app, m[1], api);
      const k = h.replace(/^labor-/, '');
      const f = { ozmozis: expOsmosis, enzim: expEnzyme, fotoszintezis: expPhoto, punnett: expPunnett, populacio: expPop, parologtatas: expTransp, idegrost: expNerve }[k]; if (f) f(app, api); else viewLab(app, 'labor', api);
    },
    videok(app, h, api) { cleanup(); if (h === 'videok') return viewVideos(app, h, api); viewVideo(app, h.replace(/^videok-/, ''), api); }
  };
})();
