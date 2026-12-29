/* Föci-Pálya – 🗺️ Térkép: vaktérképes topográfiai gyakorló (Magyarország, Európa, világ)
   d3-geo + topojson + Natural Earth (world-atlas) – minden helyben, a ../assets/vendor mappából. */
(function () {
  'use strict';
  const C = window.COURSE;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---------- stílus ----------
  const css = document.createElement('style');
  css.textContent = `
  .mapwrap{position:relative;border-radius:18px;overflow:hidden;background:#cfe6fb;box-shadow:var(--sh);touch-action:none;user-select:none;-webkit-user-select:none}
  .mapwrap svg{display:block;width:100%;height:auto;cursor:crosshair}
  .mapwrap .zb{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:6px}
  .mapwrap .zb button{width:40px;height:40px;border-radius:12px;border:0;background:rgba(255,255,255,.95);font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.15)}
  .mapwrap .ld{position:absolute;inset:0;display:grid;place-items:center;font-weight:800;color:#1c2333}
  .m-land{fill:#f3efe3;stroke:none}.m-hu{fill:#fff7d6}.m-bord{fill:none;stroke:#9a8f78;stroke-width:.7;vector-effect:non-scaling-stroke}
  .m-cty{cursor:pointer}.m-cty.hl{fill:#ffd8a8}.m-cty.ok{fill:#b2f2bb}.m-cty.no{fill:#ffc9c9}
  .m-riv{fill:none;stroke:#3b82c4;stroke-linecap:round;stroke-linejoin:round}.m-riv.hl{stroke:#f76707}.m-riv.ok{stroke:#2f9e44}
  .m-lake{fill:#8ec5f0;stroke:#3b82c4;stroke-width:.8;vector-effect:non-scaling-stroke}.m-lake.hl{fill:#ffa94d}.m-lake.ok{fill:#69db7c}
  .m-lbl{font-family:Nunito,sans-serif;font-weight:800;fill:#1c2333;paint-order:stroke;stroke:#fff;stroke-linejoin:round;pointer-events:none}
  .m-ring{fill:none;stroke-width:3;vector-effect:non-scaling-stroke;animation:mpulse 1s ease-in-out infinite alternate}
  @keyframes mpulse{from{opacity:1}to{opacity:.35}}
  .mapbar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
  .mapbar button{border:2px solid var(--line);background:#fff;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer;min-height:40px;font-size:14px}
  .mapbar button.on{border-color:var(--acc);background:var(--soft);color:var(--acc)}
  .mq{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:#1f2937;color:#fff;border-radius:16px;padding:12px 16px;margin-bottom:10px;font-weight:800;font-size:18px}
  .mq small{font-weight:700;opacity:.8;font-size:14px}
  .minfo{margin-top:10px;background:#fff;border-radius:16px;padding:12px 16px;box-shadow:var(--sh);min-height:54px}
  .mopts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
  @media(max-width:520px){.mopts{grid-template-columns:1fr}}
  `;
  document.head.appendChild(css);

  // ---------- könyvtárak és adatok ----------
  const LIBS = ['../assets/vendor/d3-array-3.min.js', '../assets/vendor/d3-geo-3.min.js', '../assets/vendor/topojson-client-3.min.js'];
  let WORLD = null, waiting = null;
  function loadScript(src) { return new Promise((ok, no) => { if ($$('script').some(s => s.getAttribute('src') === src)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function loadMap() {
    if (WORLD) return Promise.resolve(WORLD);
    if (waiting) return waiting;
    waiting = LIBS.reduce((p, s) => p.then(() => window.d3 && window.d3.geoPath && s.includes('d3-') ? 0 : loadScript(s)), Promise.resolve())
      .then(() => fetch('../assets/vendor/world-atlas/countries-50m.json')).then(r => { if (!r.ok) throw new Error('map'); return r.json(); })
      .then(t => { const f = topojson.feature(t, t.objects.countries).features; WORLD = { t, countries: f, byName: Object.fromEntries(f.map(x => [x.properties.name, x])), land: topojson.feature(t, t.objects.land) }; return WORLD; })
      .catch(e => { waiting = null; throw e; });
    return waiting;
  }

  // k: varos, hegy, viz, taj, orszag
  const CAT = { varos: ['🏙️', 'Városok'], hegy: ['⛰️', 'Hegységek, csúcsok'], viz: ['🌊', 'Vizek'], taj: ['🏞️', 'Tájak'], orszag: ['🏳️', 'Országok'] };
  const F = [];
  const P = (r, k, n, lon, lat, d) => F.push({ r, k, n, ll: [lon, lat], d: d || '' });
  const L = (r, k, n, line, d) => F.push({ r, k, n, line, d: d || '' });
  const POLY = (r, k, n, poly, d) => F.push({ r, k, n, poly, d: d || '' });
  const CT = (r, n, iso, d) => F.push({ r, k: 'orszag', n, iso, d: d || '' });

  // --- Magyarország ---
  [['Budapest', 19.04, 47.5, 'A főváros, a Duna két partján.'], ['Debrecen', 21.63, 47.53, 'Az Alföld legnagyobb városa.'], ['Szeged', 20.15, 46.25, 'A Tisza partján, egyetemi város.'], ['Miskolc', 20.78, 48.1, 'A Bükk keleti lábánál, egykori nehézipari központ.'],
   ['Pécs', 18.23, 46.07, 'A Mecsek déli lábánál.'], ['Győr', 17.63, 47.69, 'A Kisalföld központja, járműipar.'], ['Nyíregyháza', 21.72, 47.96, 'A Nyírség központja.'], ['Kecskemét', 19.69, 46.91, 'A Duna–Tisza közén, járműipar.'],
   ['Székesfehérvár', 18.41, 47.19, 'A Mezőföld északi szélén.'], ['Szombathely', 16.62, 47.23, 'Vas vármegye székhelye.'], ['Szolnok', 20.18, 47.17, 'A Tisza és a Zagyva összefolyásánál.'], ['Eger', 20.38, 47.9, 'A Bükk délnyugati lábánál, borvidék.'],
   ['Veszprém', 17.91, 47.09, 'A Bakony keleti szélén.'], ['Sopron', 16.58, 47.68, 'A nyugati határon, a Soproni-hegység lábánál.'], ['Kaposvár', 17.8, 46.36, 'Somogy központja.'], ['Zalaegerszeg', 16.84, 46.84, 'Zala vármegye székhelye.'],
   ['Paks', 18.86, 46.62, 'Az atomerőmű városa a Duna mellett.'], ['Tokaj', 21.41, 48.12, 'A Bodrog és a Tisza összefolyásánál, híres borvidék.'], ['Hévíz', 17.19, 46.79, 'Gyógyfürdőváros a termáltó mellett.'], ['Siófok', 18.05, 46.9, 'A Balaton déli partján, a Sió kiindulásánál.'],
   ['Esztergom', 18.74, 47.79, 'A Duna partján, Suzuki-gyár.'], ['Salgótarján', 19.8, 48.1, 'Nógrád központja.'], ['Tatabánya', 18.4, 47.58, 'A Gerecse és a Vértes között.'], ['Békéscsaba', 21.09, 46.68, 'Békés vármegye székhelye.'],
   ['Szekszárd', 18.7, 46.35, 'Tolna székhelye, borvidék.'], ['Hajdúszoboszló', 21.39, 47.44, 'Gyógyfürdőváros.'], ['Százhalombatta', 18.91, 47.32, 'Kőolaj-finomító.'], ['Kalocsa', 18.98, 46.53, 'A fűszerpaprika városa.']]
    .forEach(x => P('hu', 'varos', x[0], x[1], x[2], x[3]));
  [['Kékes', 20.01, 47.87, 'Az ország legmagasabb pontja (1014 m).'], ['Mátra', 19.85, 47.86, 'Vulkáni (andezit) hegység.'], ['Bükk', 20.5, 48.06, 'Mészkőhegység, karsztjelenségek.'], ['Börzsöny', 18.93, 47.93, 'Vulkáni hegység a Duna-kanyar felett.'],
   ['Zempléni-hegység', 21.45, 48.35, 'Vulkáni hegység északkeleten.'], ['Cserhát', 19.5, 47.92, 'Az Északi-középhegység alacsony tagja.'], ['Visegrádi-hegység', 18.97, 47.73, 'Vulkáni hegység a Duna-kanyarban.'], ['Bakony', 17.75, 47.22, 'A Dunántúli-középhegység legnagyobb tagja.'],
   ['Vértes', 18.35, 47.4, 'Dolomit- és mészkőhegység.'], ['Gerecse', 18.5, 47.66, 'Mészkőhegység a Duna mellett.'], ['Budai-hegység', 18.9, 47.55, 'Barlangokban gazdag mészkőhegység.'], ['Keszthelyi-hegység', 17.3, 46.86, 'A Balaton nyugati csücske felett.'],
   ['Mecsek', 18.2, 46.17, 'A Dunántúli-dombság hegysége.'], ['Villányi-hegység', 18.42, 45.87, 'Az ország legdélebbi hegysége, borvidék.'], ['Soproni-hegység', 16.5, 47.64, 'Átalakult kőzetekből (gneisz, csillámpala).'], ['Kőszegi-hegység', 16.47, 47.37, 'Itt van az Írott-kő (882 m).'],
   ['Aggteleki-karszt', 20.5, 48.47, 'Baradla-barlang – világörökség.']]
    .forEach(x => P('hu', 'hegy', x[0], x[1], x[2], x[3]));
  [['Hortobágy', 21.15, 47.58, 'Szikes puszta, nemzeti park, világörökség.'], ['Nyírség', 21.95, 47.82, 'Homokvidék, almatermesztés.'], ['Mezőföld', 18.6, 46.92, 'Löszös síkság, gabona.'], ['Duna–Tisza köze', 19.6, 46.55, 'Homokhátság, futóhomok.'],
   ['Kisalföld', 17.35, 47.62, 'Az északnyugati síkság.'], ['Tapolcai-medence', 17.48, 46.88, 'Bazalt tanúhegyek.'], ['Tihanyi-félsziget', 17.89, 46.92, 'Gejzírkúpok a Balaton partján.'], ['Hanság', 17.2, 47.72, 'Lecsapolt lápvidék.'],
   ['Cserehát', 20.95, 48.4, 'Dombság Borsodban.'], ['Zselic', 17.75, 46.22, 'Erdős dombság Somogyban.']]
    .forEach(x => P('hu', 'taj', x[0], x[1], x[2], x[3]));
  [['Velencei-tó', 18.6, 47.21, 'Sekély tó Székesfehérvár mellett.'], ['Fertő-tó', 16.75, 47.68, 'Ausztriával közös, sekély, szikes tó.'], ['Tisza-tó', 20.62, 47.62, 'Mesterséges víztározó (Kisköre).'], ['Hévízi-tó', 17.19, 46.79, 'Termálvizű tó.']]
    .forEach(x => P('hu', 'viz', x[0], x[1], x[2], x[3]));
  // Balaton (egyszerűsített körvonal)
  POLY('hu', 'viz', 'Balaton', [[17.24, 46.71], [17.32, 46.72], [17.45, 46.73], [17.58, 46.76], [17.7, 46.8], [17.82, 46.85], [17.88, 46.88], [17.93, 46.89], [18.02, 46.9], [18.1, 46.95], [18.16, 47.02], [18.12, 47.04], [18.02, 47.0], [17.95, 46.98], [17.9, 46.95], [17.87, 46.94], [17.82, 46.92], [17.7, 46.88], [17.6, 46.84], [17.48, 46.8], [17.36, 46.78], [17.27, 46.77], [17.22, 46.74]], 'Közép-Európa legnagyobb tava.');
  L('hu', 'viz', 'Duna', [[16.95, 48.12], [17.2, 47.99], [17.45, 47.88], [17.65, 47.75], [17.9, 47.75], [18.12, 47.74], [18.45, 47.77], [18.74, 47.8], [18.87, 47.83], [18.97, 47.79], [19.08, 47.73], [19.13, 47.65], [19.06, 47.5], [18.98, 47.3], [18.94, 46.96], [18.88, 46.75], [18.86, 46.62], [18.9, 46.4], [18.95, 46.18], [18.69, 45.99], [18.82, 45.86], [18.88, 45.7]], 'Európa második leghosszabb folyója.');
  L('hu', 'viz', 'Tisza', [[23.0, 48.02], [22.82, 48.1], [22.55, 48.15], [22.32, 48.13], [22.0, 48.25], [21.7, 48.25], [21.41, 48.12], [21.2, 48.0], [21.08, 47.93], [20.85, 47.7], [20.6, 47.6], [20.5, 47.5], [20.38, 47.35], [20.19, 47.17], [20.1, 46.95], [20.14, 46.71], [20.18, 46.5], [20.15, 46.25], [20.1, 46.15], [20.15, 45.8]], 'A Kárpát-medence leghosszabb folyója.');
  L('hu', 'viz', 'Dráva', [[16.3, 46.55], [16.6, 46.45], [16.9, 46.3], [17.2, 46.1], [17.46, 45.96], [17.8, 45.85], [18.2, 45.78], [18.6, 45.65]], 'Déli határfolyónk.');
  L('hu', 'viz', 'Rába', [[16.27, 46.95], [16.6, 47.01], [16.93, 47.25], [17.2, 47.45], [17.45, 47.62], [17.63, 47.69]], 'A Kisalföld folyója, Győrnél ömlik a Mosoni-Dunába.');
  L('hu', 'viz', 'Maros', [[21.4, 46.12], [21.0, 46.17], [20.7, 46.17], [20.48, 46.21], [20.17, 46.25]], 'Szegednél ömlik a Tiszába.');
  L('hu', 'viz', 'Sajó', [[20.3, 48.42], [20.44, 48.29], [20.63, 48.25], [20.82, 48.1], [20.97, 48.0], [21.06, 47.93]], 'Miskolc mellett folyik, a Tiszába ömlik.');
  L('hu', 'viz', 'Zagyva', [[19.8, 48.1], [19.75, 47.9], [19.67, 47.67], [19.91, 47.5], [20.1, 47.3], [20.19, 47.17]], 'Szolnoknál ömlik a Tiszába.');
  L('hu', 'viz', 'Körösök', [[21.65, 46.75], [21.3, 46.78], [21.1, 46.8], [20.83, 46.93], [20.5, 46.8], [20.14, 46.71]], 'A Hármas-Körös Csongrádnál ömlik a Tiszába.');
  L('hu', 'viz', 'Sió', [[18.05, 46.91], [18.3, 46.83], [18.55, 46.75], [18.7, 46.55], [18.85, 46.4]], 'A Balaton lefolyása.');
  L('hu', 'viz', 'Zala', [[16.5, 46.88], [16.84, 46.84], [17.05, 46.78], [17.16, 46.68], [17.24, 46.71]], 'A Balaton legfontosabb befolyója.');
  L('hu', 'viz', 'Bodrog', [[21.75, 48.45], [21.6, 48.3], [21.41, 48.12]], 'Tokajnál ömlik a Tiszába.');
  [['Ausztria', 'Austria'], ['Szlovákia', 'Slovakia'], ['Ukrajna', 'Ukraine'], ['Románia', 'Romania'], ['Szerbia', 'Serbia'], ['Horvátország', 'Croatia'], ['Szlovénia', 'Slovenia']].forEach(x => CT('hu', x[0], x[1], 'Szomszédos ország.'));

  // --- Európa ---
  [['Ausztria', 'Austria'], ['Belgium', 'Belgium'], ['Bulgária', 'Bulgaria'], ['Csehország', 'Czechia'], ['Dánia', 'Denmark'], ['Egyesült Királyság', 'United Kingdom'], ['Észtország', 'Estonia'], ['Finnország', 'Finland'],
   ['Franciaország', 'France'], ['Görögország', 'Greece'], ['Hollandia', 'Netherlands'], ['Horvátország', 'Croatia'], ['Írország', 'Ireland'], ['Izland', 'Iceland'], ['Lengyelország', 'Poland'], ['Lettország', 'Latvia'],
   ['Litvánia', 'Lithuania'], ['Magyarország', 'Hungary'], ['Németország', 'Germany'], ['Norvégia', 'Norway'], ['Olaszország', 'Italy'], ['Portugália', 'Portugal'], ['Románia', 'Romania'], ['Spanyolország', 'Spain'],
   ['Svájc', 'Switzerland'], ['Svédország', 'Sweden'], ['Szerbia', 'Serbia'], ['Szlovákia', 'Slovakia'], ['Szlovénia', 'Slovenia'], ['Ukrajna', 'Ukraine'], ['Fehéroroszország', 'Belarus'], ['Moldova', 'Moldova'],
   ['Bosznia-Hercegovina', 'Bosnia and Herz.'], ['Albánia', 'Albania'], ['Észak-Macedónia', 'Macedonia'], ['Törökország', 'Turkey'], ['Oroszország', 'Russia']].forEach(x => CT('eu', x[0], x[1]));
  [['London', -0.12, 51.5], ['Párizs', 2.35, 48.86], ['Berlin', 13.4, 52.52], ['Madrid', -3.7, 40.42], ['Róma', 12.5, 41.9], ['Bécs', 16.37, 48.21], ['Varsó', 21.01, 52.23], ['Prága', 14.42, 50.08], ['Moszkva', 37.62, 55.75],
   ['Stockholm', 18.07, 59.33], ['Oslo', 10.75, 59.91], ['Helsinki', 24.94, 60.17], ['Athén', 23.73, 37.98], ['Lisszabon', -9.14, 38.72], ['Brüsszel', 4.35, 50.85], ['Amszterdam', 4.9, 52.37], ['Bukarest', 26.1, 44.43],
   ['Kijev', 30.52, 50.45], ['Koppenhága', 12.57, 55.68], ['Dublin', -6.26, 53.35], ['Rotterdam', 4.48, 51.92, 'Európa legnagyobb kikötője.'], ['Frankfurt', 8.68, 50.11, 'Pénzügyi központ, EKB.'], ['Milánó', 9.19, 45.46, 'Észak-Olaszország ipari központja.'],
   ['Barcelona', 2.17, 41.39], ['Hamburg', 9.99, 53.55], ['Marseille', 5.37, 43.3], ['Isztambul', 28.98, 41.01, 'A Boszporusz két partján.'], ['Strasbourg', 7.75, 48.57, 'Az Európai Parlament egyik székhelye.']]
    .forEach(x => P('eu', 'varos', x[0], x[1], x[2], x[3]));
  [['Alpok', 10, 46.6, 'Fiatal lánchegység, Mont Blanc 4808 m.'], ['Pireneusok', 0.5, 42.7, 'Spanyolország és Franciaország határán.'], ['Kárpátok', 24.8, 47.8, 'Ív alakú lánchegység, a Kárpát-medence kerete.'], ['Kaukázus', 43.5, 43.0, 'Itt az Elbrusz (5642 m).'],
   ['Dinári-hegység', 17.5, 44.0, 'Karsztos hegység a Balkánon.'], ['Mont Blanc', 6.87, 45.83, 'Az Alpok legmagasabb csúcsa.'], ['Etna', 15.0, 37.75, 'Európa legaktívabb vulkánja, Szicíliában.'], ['Vezúv', 14.43, 40.82, 'Rétegvulkán Nápoly mellett.']]
    .forEach(x => P('eu', 'hegy', x[0], x[1], x[2], x[3]));
  [['Ibériai-félsziget', -4.5, 40.0], ['Appennini-félsziget', 15.5, 41.0], ['Balkán-félsziget', 22.0, 42.2], ['Skandináv-félsziget', 15.5, 64.5], ['Jütland', 9.2, 56.2], ['Krím-félsziget', 34.2, 45.2], ['Kola-félsziget', 36.0, 67.6],
   ['Szicília', 14.1, 37.5], ['Szardínia', 9.0, 40.05], ['Korzika', 9.1, 42.15], ['Kréta', 24.9, 35.25], ['Kelet-európai-síkság', 38.0, 53.5], ['Német-alföld', 10.0, 52.8]]
    .forEach(x => P('eu', 'taj', x[0], x[1], x[2]));
  [['Földközi-tenger', 18.0, 34.8], ['Balti-tenger', 19.5, 57.3], ['Északi-tenger', 3.5, 56.0], ['Fekete-tenger', 34.0, 43.3], ['Adriai-tenger', 15.3, 43.2], ['Atlanti-óceán', -13.0, 46.0], ['Norvég-tenger', 3.0, 67.0], ['Kaszpi-tenger', 50.5, 42.0], ['Genfi-tó', 6.55, 46.43], ['Ladoga-tó', 31.5, 61.0]]
    .forEach(x => P('eu', 'viz', x[0], x[1], x[2]));
  L('eu', 'viz', 'Duna', [[8.5, 47.95], [10.0, 48.4], [12.1, 49.0], [13.45, 48.57], [14.3, 48.3], [16.37, 48.2], [17.1, 48.14], [17.6, 47.75], [18.75, 47.8], [19.05, 47.5], [18.95, 46.2], [18.7, 46.0], [19.0, 45.35], [20.45, 44.8], [21.5, 44.75], [22.5, 44.65], [22.9, 44.0], [24.0, 43.75], [25.95, 43.85], [27.3, 44.1], [28.0, 44.3], [28.05, 45.45], [28.8, 45.2], [29.65, 45.15]]);
  L('eu', 'viz', 'Rajna', [[9.4, 47.6], [8.6, 47.6], [7.6, 47.56], [7.8, 48.58], [8.45, 49.5], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [6.75, 51.43], [5.9, 51.85], [4.5, 51.9], [4.1, 51.98]]);
  L('eu', 'viz', 'Volga', [[35.9, 56.86], [37.9, 57.4], [39.9, 57.6], [44.0, 56.3], [49.1, 55.8], [49.4, 54.3], [50.1, 53.2], [48.0, 52.0], [46.0, 51.5], [44.5, 48.7], [46.5, 47.4], [48.0, 46.35], [49.3, 45.8]]);
  L('eu', 'viz', 'Elba', [[15.5, 50.6], [14.4, 50.35], [13.74, 51.05], [12.3, 51.7], [11.63, 52.13], [11.0, 53.0], [9.99, 53.55], [8.7, 53.87]]);
  L('eu', 'viz', 'Visztula', [[19.0, 49.8], [19.94, 50.06], [21.5, 50.6], [21.85, 51.4], [21.01, 52.23], [19.5, 52.6], [18.6, 53.0], [18.8, 53.9], [18.95, 54.35]]);
  L('eu', 'viz', 'Temze', [[-1.95, 51.7], [-1.26, 51.75], [-0.6, 51.5], [-0.12, 51.5], [0.5, 51.5], [0.9, 51.5]]);
  L('eu', 'viz', 'Szajna', [[4.7, 47.8], [4.0, 48.3], [2.9, 48.45], [2.35, 48.85], [1.6, 49.1], [1.1, 49.44], [0.1, 49.48]]);
  L('eu', 'viz', 'Loire', [[4.0, 45.2], [4.0, 46.5], [3.0, 47.0], [1.9, 47.9], [0.7, 47.4], [-0.5, 47.4], [-1.55, 47.2], [-2.2, 47.27]]);
  L('eu', 'viz', 'Rhône', [[8.2, 46.5], [6.9, 46.35], [6.15, 46.2], [5.5, 45.95], [4.83, 45.76], [4.8, 45.0], [4.8, 43.95], [4.75, 43.35]]);
  L('eu', 'viz', 'Pó', [[7.2, 44.7], [7.7, 45.07], [8.6, 45.1], [9.7, 45.05], [10.8, 45.0], [11.6, 45.0], [12.4, 44.95]]);
  L('eu', 'viz', 'Dnyeper', [[32.0, 54.78], [30.5, 53.0], [30.52, 50.45], [32.0, 49.5], [33.4, 49.07], [35.0, 48.4], [35.14, 47.84], [34.0, 47.4], [32.6, 46.6], [31.9, 46.6]]);

  // --- Világ ---
  [['USA', 'United States of America'], ['Kanada', 'Canada'], ['Mexikó', 'Mexico'], ['Brazília', 'Brazil'], ['Argentína', 'Argentina'], ['Chile', 'Chile'], ['Peru', 'Peru'], ['Kolumbia', 'Colombia'], ['Venezuela', 'Venezuela'],
   ['Kína', 'China'], ['India', 'India'], ['Japán', 'Japan'], ['Oroszország', 'Russia'], ['Indonézia', 'Indonesia'], ['Ausztrália', 'Australia'], ['Új-Zéland', 'New Zealand'], ['Egyiptom', 'Egypt'], ['Nigéria', 'Nigeria'],
   ['Dél-afrikai Köztársaság', 'South Africa'], ['Kongói Demokratikus Köztársaság', 'Dem. Rep. Congo'], ['Etiópia', 'Ethiopia'], ['Kenya', 'Kenya'], ['Algéria', 'Algeria'], ['Marokkó', 'Morocco'], ['Szaúd-Arábia', 'Saudi Arabia'],
   ['Irán', 'Iran'], ['Irak', 'Iraq'], ['Törökország', 'Turkey'], ['Pakisztán', 'Pakistan'], ['Banglades', 'Bangladesh'], ['Vietnam', 'Vietnam'], ['Thaiföld', 'Thailand'], ['Fülöp-szigetek', 'Philippines'], ['Dél-Korea', 'South Korea'],
   ['Mongólia', 'Mongolia'], ['Kazahsztán', 'Kazakhstan'], ['Grönland', 'Greenland'], ['Madagaszkár', 'Madagascar'], ['Németország', 'Germany'], ['Franciaország', 'France'], ['Egyesült Királyság', 'United Kingdom'],
   ['Spanyolország', 'Spain'], ['Olaszország', 'Italy'], ['Norvégia', 'Norway'], ['Ukrajna', 'Ukraine'], ['Kuba', 'Cuba'], ['Antarktisz', 'Antarctica'], ['Líbia', 'Libya'], ['Szudán', 'Sudan'], ['Bolívia', 'Bolivia']]
    .forEach(x => CT('world', x[0], x[1]));
  [['New York', -74.0, 40.7, 'Világváros, Wall Street.'], ['Los Angeles', -118.25, 34.05], ['Mexikóváros', -99.13, 19.43, 'Megaváros.'], ['São Paulo', -46.63, -23.55, 'Dél-Amerika legnagyobb városa.'], ['Rio de Janeiro', -43.2, -22.9],
   ['Buenos Aires', -58.4, -34.6], ['Kairó', 31.24, 30.04, 'Afrika egyik legnagyobb városa, a Nílus mellett.'], ['Lagos', 3.4, 6.45, 'Nigéria legnagyobb városa.'], ['Johannesburg', 28.05, -26.2], ['Mumbai', 72.88, 19.08],
   ['Delhi', 77.2, 28.6], ['Peking', 116.4, 39.9], ['Sanghaj', 121.47, 31.23], ['Tokió', 139.7, 35.7], ['Szingapúr', 103.85, 1.29], ['Sydney', 151.2, -33.87], ['Houston', -95.37, 29.76], ['Chicago', -87.63, 41.88],
   ['San Francisco', -122.42, 37.77, 'A Szilícium-völgy közelében.'], ['Dubaj', 55.27, 25.2], ['Moszkva', 37.62, 55.75], ['London', -0.12, 51.5]]
    .forEach(x => P('world', 'varos', x[0], x[1], x[2], x[3]));
  [['Himalája', 80.5, 31.0, 'A Föld legmagasabb hegysége.'], ['Mount Everest', 86.93, 27.99, 'A Föld legmagasabb csúcsa (8849 m).'], ['Andok', -69.0, -21.0, 'A Föld leghosszabb hegyvonulata.'], ['Sziklás-hegység', -111.0, 45.0],
   ['Urál', 59.5, 60.0, 'Európa és Ázsia határa.'], ['Atlasz', -5.0, 32.0], ['Alpok', 10.0, 46.5], ['Appalache-hegység', -80.0, 38.0, 'Idős, lepusztult hegység.'], ['Kilimandzsáró', 37.35, -3.07, 'Afrika legmagasabb csúcsa (5895 m).'],
   ['Mariana-árok', 142.2, 11.35, 'A Föld legmélyebb pontja.']]
    .forEach(x => P('world', 'hegy', x[0], x[1], x[2], x[3]));
  [['Szahara', 10.0, 23.0, 'A legnagyobb forró sivatag.'], ['Góbi', 105.0, 43.0], ['Amazonas-medence', -62.0, -6.5, 'A legnagyobb esőerdő.'], ['Atacama', -69.5, -24.5, 'Parti sivatag a Humboldt-áramlás mentén.'], ['Kalahári', 22.0, -23.0],
   ['Namib', 15.0, -23.0], ['Szibéria', 100.0, 63.0], ['Préri', -100.0, 42.0], ['Pampa', -64.0, -36.0], ['Száhel-öv', 5.0, 15.0], ['Arab-félsziget', 46.0, 23.0], ['Tibeti-fennsík', 88.0, 33.5]]
    .forEach(x => P('world', 'taj', x[0], x[1], x[2], x[3]));
  [['Csendes-óceán', -150.0, 0.0], ['Atlanti-óceán', -35.0, 20.0], ['Indiai-óceán', 78.0, -20.0], ['Jeges-tenger', 0.0, 84.0], ['Déli-óceán', 60.0, -60.0], ['Földközi-tenger', 18.0, 35.0], ['Karib-tenger', -75.0, 15.0],
   ['Mexikói-öböl', -90.0, 25.0], ['Perzsa-öböl', 51.5, 27.0], ['Vörös-tenger', 38.0, 21.0], ['Kaszpi-tenger', 51.0, 42.0], ['Bajkál-tó', 108.0, 53.5], ['Nagy-tavak', -84.0, 45.5], ['Viktória-tó', 33.0, -1.0]]
    .forEach(x => P('world', 'viz', x[0], x[1], x[2]));
  L('world', 'viz', 'Nílus', [[33.0, 0.4], [32.5, 4.0], [31.6, 9.5], [32.5, 15.6], [33.5, 18.0], [31.0, 22.0], [32.9, 24.1], [31.2, 30.1], [31.0, 31.5]], 'A Föld egyik leghosszabb folyója.');
  L('world', 'viz', 'Amazonas', [[-73.5, -4.5], [-70.0, -3.5], [-65.0, -3.0], [-60.0, -3.1], [-55.0, -2.2], [-51.0, -0.5], [-49.5, 0.0]], 'A legnagyobb vízhozamú folyó.');
  L('world', 'viz', 'Mississippi', [[-95.2, 47.2], [-93.2, 44.9], [-91.0, 40.8], [-90.2, 38.6], [-89.5, 35.0], [-91.0, 32.0], [-90.1, 29.95], [-89.3, 29.2]]);
  L('world', 'viz', 'Jangce', [[91.0, 33.0], [98.0, 31.0], [101.0, 27.0], [104.6, 28.8], [106.5, 29.5], [111.3, 30.7], [114.3, 30.6], [118.8, 32.0], [121.8, 31.4]], 'Rajta épült a Három-szurdok-gát.');
  L('world', 'viz', 'Gangesz', [[78.2, 30.0], [80.3, 26.4], [83.0, 25.3], [85.1, 25.6], [88.0, 24.5], [89.0, 22.5]]);
  L('world', 'viz', 'Kongó', [[27.0, -9.0], [26.5, -5.0], [25.2, 0.5], [22.0, 2.0], [19.0, 1.5], [18.3, 0.05], [16.5, -2.5], [15.3, -4.3], [12.3, -6.0]]);
  L('world', 'viz', 'Volga', [[35.9, 56.86], [39.9, 57.6], [44.0, 56.3], [49.1, 55.8], [50.1, 53.2], [46.0, 51.5], [44.5, 48.7], [48.0, 46.35], [49.3, 45.8]]);

  const HUANCH = { 'Ausztria': [16.35, 48.15], 'Szlovákia': [19.0, 48.45], 'Ukrajna': [22.62, 48.33], 'Románia': [22.4, 46.6], 'Szerbia': [20.0, 45.85], 'Horvátország': [17.6, 45.75], 'Szlovénia': [16.22, 46.68] };
  // ---------- régiók ----------
  const REG = {
    hu: { n: 'Magyarország', ic: '🇭🇺', W: 1000, H: 590, proj: () => d3.geoMercator(), fit: { type: 'MultiPoint', coordinates: [[16.1, 45.72], [22.9, 45.72], [16.1, 48.6], [22.9, 48.6]] }, lw: 3.2, pr: 6.5, fs: 17, box: [[12, 43], [27, 51]] },
    eu: { n: 'Európa', ic: '🇪🇺', W: 1000, H: 820, proj: () => d3.geoConicConformal().rotate([-15, 0]).parallels([40, 65]), fit: { type: 'MultiPoint', coordinates: [[-11, 34.5], [48, 34.5], [-11, 70.5], [48, 70.5], [15, 71.5], [15, 34]] }, lw: 2.2, pr: 5.5, fs: 15, box: [[-35, 25], [75, 85]] },
    world: { n: 'A világ', ic: '🌍', W: 1000, H: 520, proj: () => d3.geoNaturalEarth1(), fit: { type: 'Sphere' }, lw: 1.8, pr: 4.5, fs: 13 }
  };
  const feats = r => F.filter(f => f.r === r);

  // ---------- térkép rajzolása ----------
  function Map(el, rid, W0, opts) {
    const R = REG[rid], W = R.W, H = R.H;
    opts = opts || {};
    const pj = R.proj().fitExtent([[12, 12], [W - 12, H - 12]], R.fit);
    const path = d3.geoPath(pj);
    const FS = feats(rid);
    FS.forEach(f => {
      if (f.ll) f.xy = pj(f.ll);
      if (f.line) f.pts = f.line.map(c => pj(c));
      if (f.poly) f.pts = f.poly.map(c => pj(c));
      if (f.iso) f.geo = W0.byName[f.iso];
    });
    const sphere = { type: 'Sphere' };
    let h = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Vaktérkép: ' + R.n + '"><defs><clipPath id="clp-' + rid + '"><rect width="' + W + '" height="' + H + '"/></clipPath></defs>';
    h += '<rect width="' + W + '" height="' + H + '" fill="#cfe6fb"/><g id="zg" clip-path="url(#clp-' + rid + ')"><g id="zz">';
    if (rid === 'world') h += '<path d="' + path(sphere) + '" fill="#cfe6fb" stroke="#9fc3e6"/>';
    const ctyFeat = Object.fromEntries(FS.filter(f => f.iso).map(f => [f.iso, f]));
    W0.countries.forEach(c => {
      if (R.box) { const b = c._b || (c._b = d3.geoBounds(c)); const [[x0, y0], [x1, y1]] = R.box; if (b[0][1] > y1 || b[1][1] < y0 || (b[0][0] <= b[1][0] && (b[0][0] > x1 || b[1][0] < x0))) return; if (b[0][1] < 0) return; }
      const nm = c.properties.name; const d = path(c); if (!d || d.includes('NaN')) return;
      const fq = ctyFeat[nm];
      h += '<path class="m-land' + (nm === 'Hungary' && rid !== 'world' ? ' m-hu' : '') + (fq ? ' m-cty' : '') + '" ' + (fq ? 'data-f="' + FS.indexOf(fq) + '"' : '') + ' d="' + d + '"/>';
    });
    h += '<path class="m-bord" d="' + path(topojson.mesh(W0.t, W0.t.objects.countries, (a, b) => a !== b)) + '"/>';
    h += '<path d="' + path(topojson.mesh(W0.t, W0.t.objects.countries, (a, b) => a === b)) + '" fill="none" stroke="#7aa6cf" stroke-width=".8" vector-effect="non-scaling-stroke"/>';
    FS.forEach((f, i) => { if (f.poly) h += '<path class="m-lake" data-f="' + i + '" d="M' + f.pts.map(p => p.join(',')).join('L') + 'Z"/>'; });
    FS.forEach((f, i) => { if (f.line) h += '<path class="m-riv" data-f="' + i + '" stroke-width="' + R.lw + '" d="M' + f.pts.map(p => p.map(v => v.toFixed(1)).join(',')).join('L') + '"/>'; });
    FS.forEach((f, i) => {
      if (!f.xy) return; const [x, y] = f.xy; const r = R.pr;
      if (f.k === 'varos') h += '<circle class="m-pt" data-f="' + i + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#e03131" stroke="#fff" stroke-width="1.6"/>';
      else if (f.k === 'hegy') h += '<path class="m-pt" data-f="' + i + '" data-x="' + x + '" data-y="' + y + '" d="M' + x + ',' + (y - r * 1.3) + 'l' + r * 1.2 + ',' + r * 2.1 + 'h' + (-r * 2.4) + 'z" fill="#8d5524" stroke="#fff" stroke-width="1.4"/>';
      else if (f.k === 'viz') h += '<circle class="m-pt" data-f="' + i + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#1c7ed6" stroke="#fff" stroke-width="1.6"/>';
      else h += '<rect class="m-pt" data-f="' + i + '" x="' + (x - r) + '" y="' + (y - r) + '" width="' + r * 2 + '" height="' + r * 2 + '" fill="#2f9e44" stroke="#fff" stroke-width="1.4" transform="rotate(45 ' + x + ' ' + y + ')"/>';
    });
    h += '<g id="lbl"></g><g id="mk"></g></g></g></svg><div class="zb"><button data-z="1.5" aria-label="Nagyítás">+</button><button data-z="0.667" aria-label="Kicsinyítés">−</button><button data-z="0" aria-label="Alaphelyzet">⟲</button></div>';
    el.innerHTML = h;
    const svg = $('svg', el), zz = $('#zz', el);
    let k = 1, tx = 0, ty = 0;
    const apply = () => {
      tx = Math.min(0, Math.max(W - W * k, tx)); ty = Math.min(0, Math.max(H - H * k, ty));
      zz.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + k + ')');
      const s = 1 / Math.sqrt(k);
      $$('.m-pt', el).forEach(p => { const f = FS[p.dataset.f]; const [x, y] = f.xy; p.setAttribute('transform', 'translate(' + x + ',' + y + ') scale(' + s + ') translate(' + (-x) + ',' + (-y) + ')' + (p.tagName === 'rect' ? ' rotate(45 ' + x + ' ' + y + ')' : '')); });
      $$('.m-riv', el).forEach(p => p.setAttribute('stroke-width', R.lw / Math.sqrt(k)));
      $$('#lbl text,#mk *', el).forEach(t => { if (t.dataset.fs) t.setAttribute('font-size', t.dataset.fs / k); if (t.dataset.sw) t.setAttribute('stroke-width', t.dataset.sw / k); if (t.dataset.rr) t.setAttribute('r', t.dataset.rr / Math.sqrt(k)); });
    };
    const zoomAt = (f, cx, cy) => { const nk = Math.max(1, Math.min(10, k * f)); tx = cx - (cx - tx) * nk / k; ty = cy - (cy - ty) * nk / k; k = nk; apply(); };
    const toSvg = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
    const pxPerUnit = () => svg.getBoundingClientRect().width / W * k;
    $$('.zb button', el).forEach(b => b.onclick = ev => { ev.stopPropagation(); const z = +b.dataset.z; if (!z) { k = 1; tx = ty = 0; apply(); } else zoomAt(z, W / 2, H / 2); });
    const ptrs = new globalThis.Map(); let moved = 0, pinch = 0;
    svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, toSvg(e)); moved = 0; if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch = Math.hypot(a[0] - b[0], a[1] - b[1]); } });
    svg.addEventListener('pointermove', e => {
      const p = ptrs.get(e.pointerId); if (!p) return; const q = toSvg(e);
      if (ptrs.size === 1) { tx += q[0] - p[0]; ty += q[1] - p[1]; moved += Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]); apply(); }
      ptrs.set(e.pointerId, q);
      if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) { zoomAt(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } pinch = d; moved = 99; }
    });
    const up = e => {
      const was = ptrs.has(e.pointerId); ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = 0;
      if (was && ptrs.size === 0 && moved < 10 * W / svg.getBoundingClientRect().width && opts.onTap) { const [sx, sy] = toSvg(e); opts.onTap([(sx - tx) / k, (sy - ty) / k]); }
    };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', e => { ptrs.delete(e.pointerId); pinch = 0; });
    svg.addEventListener('wheel', e => { e.preventDefault(); const [sx, sy] = toSvg(e); zoomAt(e.deltaY < 0 ? 1.25 : .8, sx, sy); }, { passive: false });

    // találat
    function segDist(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1]; const l = dx * dx + dy * dy; let t = l ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
    function distTo(f, m) {
      if (f.xy) return Math.hypot(m[0] - f.xy[0], m[1] - f.xy[1]);
      if (f.line) { let d = 1e9; for (let i = 1; i < f.pts.length; i++) d = Math.min(d, segDist(m, f.pts[i - 1], f.pts[i])); return d; }
      if (f.poly) { if (inPoly(m, f.pts)) return 0; let d = 1e9; for (let i = 0; i < f.pts.length; i++) d = Math.min(d, segDist(m, f.pts[i], f.pts[(i + 1) % f.pts.length])); return d; }
      if (f.geo) { const ll = pj.invert(m); return ll && d3.geoContains(f.geo, ll) ? 0 : 1e9; }
      return 1e9;
    }
    function inPoly(p, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
    function hit(m, list, tolPx) {
      const u = pxPerUnit(); let best = null, bd = 1e9;
      (list || FS).forEach(f => { let d = distTo(f, m) * u; if (f.geo && d === 0) d = tolPx * .9; if (f.poly && d === 0) d = tolPx * .5; if (d < bd) { bd = d; best = f; } });
      return bd <= tolPx ? best : null;
    }
    function clearMarks() { $('#mk', el).innerHTML = ''; $$('.hl,.ok,.no', el).forEach(n => n.classList.remove('hl', 'ok', 'no')); }
    function mark(f, cls) {
      const i = FS.indexOf(f); const mk = $('#mk', el); const col = cls === 'no' ? '#e03131' : cls === 'ok' ? '#2f9e44' : '#f76707';
      $$('[data-f="' + i + '"]', el).forEach(n => { if (!n.classList.contains('m-pt')) n.classList.add(cls); });
      let c = null;
      if (f.xy) c = f.xy; else if (f.pts) { const m = f.pts[Math.floor(f.pts.length / 2)]; c = f.poly ? [f.pts.reduce((a, p) => a + p[0], 0) / f.pts.length, f.pts.reduce((a, p) => a + p[1], 0) / f.pts.length] : m; }
      if (c && (f.xy || f.poly)) mk.insertAdjacentHTML('beforeend', '<circle class="m-ring" cx="' + c[0] + '" cy="' + c[1] + '" data-rr="' + (R.pr * 3.2) + '" r="' + R.pr * 3.2 / Math.sqrt(k) + '" stroke="' + col + '"/>');
      if (f.line) mk.insertAdjacentHTML('beforeend', '<path d="M' + f.pts.map(p => p.join(',')).join('L') + '" fill="none" stroke="' + col + '" stroke-opacity=".55" stroke-linecap="round" stroke-width="' + R.lw * 3.4 / Math.sqrt(k) + '"/>');
    }
    function tapMark(m) { $('#mk', el).insertAdjacentHTML('beforeend', '<circle cx="' + m[0] + '" cy="' + m[1] + '" data-rr="5" r="' + 5 / Math.sqrt(k) + '" fill="#e03131" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'); }
    function labels(list) {
      const g = $('#lbl', el); g.innerHTML = '';
      list.forEach(f => {
        let c; if (f.xy) c = [f.xy[0] + R.pr * 1.6, f.xy[1] + R.fs * .35]; else if (f.pts) { const m = f.pts[Math.floor(f.pts.length * .55)]; c = f.poly ? [f.pts[0][0] - 10, f.pts[0][1] + R.fs * 1.4] : [m[0] + 4, m[1] - 4]; }
        else if (f.geo) { const ct = path.centroid(f.geo); if (rid === 'hu' && HUANCH[f.n]) c = pj(HUANCH[f.n]); else if (f.iso === 'France') c = pj([2.5, 46.6]); else if (f.iso === 'Russia') c = pj(rid === 'eu' ? [40, 58] : [95, 62]); else if (f.iso === 'Norway') c = pj([9, 61.5]); else if (f.iso === 'United States of America') c = pj([-99, 39]); else if (f.iso === 'Canada') c = pj([-105, 58]); else c = ct; if (!c || isNaN(c[0])) return; c = [c[0], c[1]]; }
        if (!c) return;
        const fs = f.geo ? R.fs * .85 : R.fs;
        g.insertAdjacentHTML('beforeend', '<text class="m-lbl" x="' + c[0] + '" y="' + c[1] + '" data-fs="' + fs + '" font-size="' + fs / k + '" data-sw="3" stroke-width="' + 3 / k + '"' + (f.geo ? ' text-anchor="middle"' : '') + '>' + esc(f.n) + '</text>');
      });
    }
    function focus(f) {
      let c = f.xy || (f.pts && f.pts[Math.floor(f.pts.length / 2)]) || (f.geo && path.centroid(f.geo)); if (!c) return;
      if (k < 2.2 && (rid === 'hu' || f.xy)) { k = rid === 'world' ? 1.6 : 2.2; }
      tx = W / 2 - c[0] * k; ty = H / 2 - c[1] * k; apply();
    }
    apply();
    return { FS, hit, mark, tapMark, clearMarks, labels, focus, reset: () => { k = 1; tx = ty = 0; apply(); }, el, R };
  }

  // ---------- kérdéssor ----------
  function pool(regions, cats) {
    let out = [];
    regions.forEach(r => feats(r).forEach(f => { if (!cats || cats.includes(f.k)) out.push(f); }));
    return out;
  }
  function pickQuestions(regions, cats, n) {
    const per = {}; regions.forEach(r => per[r] = shuf(pool([r], cats)));
    const qs = []; let i = 0;
    while (qs.length < n && Object.values(per).some(a => a.length)) { const r = regions[i++ % regions.length]; const f = per[r].shift(); if (f && !qs.some(q => q.f.n === f.n && q.r === r)) qs.push({ r, f, mode: Math.random() < .5 ? 'find' : 'what' }); }
    return qs;
  }
  // Egy kvízfutam egy (vagy több) térképen. done({pct, wrong:[{it:{q}, msg}]})
  function runQuiz(host, qs, api, done, title) {
    let qi = 0, good = 0; const wrong = []; let map = null, curReg = null;
    host.innerHTML = '<div class="mq" id="mqq"></div><div class="mapwrap" id="mw"><div class="ld">Térkép betöltése…</div></div><div id="mopt"></div><div class="minfo" id="minf"></div>';
    const show = () => {
      const q = qs[qi]; if (!q) { const pct = Math.round(good / qs.length * 100); return done({ pct, good, n: qs.length, wrong }); }
      if (curReg !== q.r) { curReg = q.r; map = Map($('#mw'), q.r, WORLD, { onTap: m => tap(m) }); }
      map.clearMarks(); map.labels([]); map.reset();
      const cat = CAT[q.f.k][0];
      const head = '<span>' + (q.mode === 'find' ? '👆 Keresd meg a térképen: <b>' + esc(q.f.n) + '</b> ' + cat : '❓ Mi a kiemelt hely neve? ' + cat) + '</span><small>' + (title ? esc(title) + ' · ' : '') + REG[q.r].ic + ' ' + (qi + 1) + ' / ' + qs.length + ' · ✔ ' + good + '</small>';
      $('#mqq').innerHTML = head; $('#minf').innerHTML = q.mode === 'find' ? '<span class="mut">Koppints a térképre! Nagyíthatsz a + gombbal vagy két ujjal.</span>' : '<span class="mut">Válaszd ki a helyes nevet!</span>'; $('#mopt').innerHTML = '';
      q.done = false;
      if (q.mode === 'what') {
        map.mark(q.f, 'hl'); if (q.r === 'hu' || q.f.xy) map.focus(q.f);
        const others = shuf(pool([q.r], [q.f.k]).filter(f => f.n !== q.f.n)).slice(0, 3);
        const opts = shuf([q.f].concat(others));
        $('#mopt').innerHTML = '<div class="mopts">' + opts.map(o => '<button class="opt" data-n="' + esc(o.n) + '">' + esc(o.n) + '</button>').join('') + '</div>';
        $$('#mopt .opt').forEach(b => b.onclick = () => { if (q.done) return; q.done = true; const ok = b.dataset.n === q.f.n; b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $$('#mopt .opt').find(x => x.dataset.n === q.f.n).classList.add('right'); result(q, ok, ok ? '' : 'Ez: ' + q.f.n); });
      }
    };
    const tap = m => {
      const q = qs[qi]; if (!q || q.mode !== 'find' || q.done) return;
      const tol = q.f.geo ? 4 : q.f.line ? 18 : 24;
      const tgt = map.hit(m, [q.f], tol); q.done = true;
      const ok = !!tgt;
      if (!ok) { map.tapMark(m); const other = map.hit(m, map.FS.filter(f => f.k === q.f.k), 26); q.miss = other ? other.n : ''; }
      map.mark(q.f, ok ? 'ok' : 'no'); if (!ok) map.focus(q.f);
      result(q, ok, ok ? '' : (q.miss ? 'Ahová koppintottál, az: ' + q.miss + '. ' : '') + 'A helyes hely pirossal/zölddel kiemelve.');
    };
    const result = (q, ok, msg) => {
      if (ok) good++; else wrong.push({ it: { q: (q.mode === 'find' ? 'Keresd meg: ' : 'Mi ez? → ') + '**' + q.f.n + '**' }, msg: q.f.d || '' });
      $('#minf').innerHTML = (ok ? '<b style="color:var(--ok)">✔ Helyes!</b> ' : '<b style="color:var(--bad)">✘ Nem talált.</b> ' + esc(msg) + ' ') + '<b>' + esc(q.f.n) + '</b>' + (q.f.d ? ' – ' + esc(q.f.d) : '') + '<div style="margin-top:10px"><button class="btn pri" id="mnx">' + (qi + 1 < qs.length ? 'Következő ➜' : 'Eredmény ➜') + '</button></div>';
      $('#mnx').onclick = () => { qi++; show(); }; $('#mnx').focus({ preventScroll: true });
    };
    loadMap().then(() => show()).catch(() => { $('#mw').innerHTML = '<div class="ld" style="position:static;padding:30px">A térkép nem tölthető be. Ellenőrizd az internetkapcsolatot!</div>'; });
  }

  // ---------- 🗺️ Térkép nézet ----------
  let ST = { r: 'hu', mode: 'explore', cats: ['varos', 'hegy', 'viz', 'taj', 'orszag'], names: true };
  try { Object.assign(ST, JSON.parse(localStorage.getItem('foldrajz-terkep') || '{}')); } catch (e) { }
  const saveST = () => { try { localStorage.setItem('foldrajz-terkep', JSON.stringify(ST)); } catch (e) { } };
  function viewMap(app, h, api) {
    const bar = (id, items, cur, multi) => '<div class="mapbar" id="' + id + '">' + items.map(([k, l]) => '<button data-k="' + k + '" class="' + ((multi ? cur.includes(k) : cur === k) ? 'on' : '') + '">' + l + '</button>').join('') + '</div>';
    const regionCats = Object.keys(CAT).filter(c => feats(ST.r).some(f => f.k === c));
    app.innerHTML = '<h1 style="margin-bottom:6px">🗺️ Térkép – topográfia</h1><p class="mut" style="margin-top:0">A középszintű érettségi I. feladatlapja topográfia, segédeszköz nélkül – itt gyakorolhatod. <b>Felfedezés</b>: koppints bármire. <b>Keresd meg</b>: mutasd meg a kért helyet. <b>Mi ez?</b>: nevezd meg a kiemelt helyet.</p>' +
      bar('br', Object.entries(REG).map(([k, v]) => [k, v.ic + ' ' + v.n]), ST.r) +
      bar('bm', [['explore', '🔍 Felfedezés'], ['find', '👆 Keresd meg'], ['what', '❓ Mi ez?']], ST.mode) +
      bar('bc', regionCats.map(c => [c, CAT[c][0] + ' ' + CAT[c][1]]), ST.cats, true) +
      '<div id="mhost"></div>';
    $$('#br button').forEach(b => b.onclick = () => { ST.r = b.dataset.k; saveST(); viewMap(app, h, api); });
    $$('#bm button').forEach(b => b.onclick = () => { ST.mode = b.dataset.k; saveST(); viewMap(app, h, api); });
    $$('#bc button').forEach(b => b.onclick = () => { const k = b.dataset.k; ST.cats = ST.cats.includes(k) ? ST.cats.filter(x => x !== k) : ST.cats.concat(k); if (!ST.cats.length) ST.cats = [k]; saveST(); viewMap(app, h, api); });
    const host = $('#mhost');
    const cats = ST.cats.filter(c => regionCats.includes(c)); if (!cats.length) cats.push(...regionCats);
    if (ST.mode === 'explore') {
      host.innerHTML = '<div class="mapbar"><button id="nm" class="' + (ST.names ? 'on' : '') + '">🏷️ Nevek</button></div><div class="mapwrap" id="mw"><div class="ld">Térkép betöltése…</div></div><div class="minfo" id="minf"><span class="mut">Koppints egy helyre a térképen!</span></div>';
      $('#nm').onclick = () => { ST.names = !ST.names; saveST(); viewMap(app, h, api); };
      const seen = new Set();
      loadMap().then(W0 => {
        const m = Map($('#mw'), ST.r, W0, {
          onTap: p => {
            const f = m.hit(p, m.FS.filter(x => cats.includes(x.k)), 22); m.clearMarks();
            if (!f) { $('#minf').innerHTML = '<span class="mut">Itt nincs megjelölt hely – koppints egy jelre, folyóra vagy országra!</span>'; return; }
            m.mark(f, 'hl');
            $('#minf').innerHTML = '<b>' + CAT[f.k][0] + ' ' + esc(f.n) + '</b>' + (f.d ? ' – ' + esc(f.d) : '') + ' <button class="btn sm" id="say" aria-label="Felolvasás">🔊</button>';
            $('#say').onclick = () => api.TTS.say(f.n + '. ' + (f.d || ''));
            seen.add(f.n); if (seen.size === 8) { api.addXP(5); api.toast('🗺️ +5 XP – szorgalmas felfedező!'); }
          }
        });
        $$('.m-pt', m.el).forEach(p => { if (!cats.includes(m.FS[p.dataset.f].k)) p.style.display = 'none'; });
        if (!cats.includes('viz')) $$('.m-riv,.m-lake', m.el).forEach(p => p.style.display = 'none');
        if (ST.names) m.labels(m.FS.filter(f => cats.includes(f.k)));
      }).catch(() => { $('#mw').innerHTML = '<div class="ld" style="position:static;padding:30px">A térkép nem tölthető be.</div>'; });
    } else {
      const start = () => {
        const qs = pickQuestions([ST.r], cats, 10).map(q => Object.assign(q, { mode: ST.mode }));
        runQuiz(host, qs, api, r => {
          const xp = r.good * 2; api.addXP(xp);
          host.innerHTML = '<div class="card res" style="text-align:center"><div class="big" style="font-size:52px">' + (r.pct >= 80 ? '🏆' : r.pct >= 50 ? '👍' : '🧭') + '</div><h2>' + r.good + ' / ' + r.n + ' helyes (' + r.pct + '%)</h2><p class="mut">+' + xp + ' XP</p>' +
            (r.wrong.length ? '<div class="wronglist" style="text-align:left"><b>Gyakorold még:</b>' + r.wrong.map(w => '<div>' + api.inl(w.it.q) + (w.msg ? '<br><small>' + esc(w.msg) + '</small>' : '') + '</div>').join('') + '</div>' : '') +
            '<div class="acts" style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px"><button class="btn pri big" id="again">↺ Új kör</button></div></div>';
          $('#again').onclick = start;
        });
      };
      start();
    }
  }

  // ---------- vizsgarész: topográfia ----------
  C.parts = C.parts || {};
  C.parts.topo = function (app, p, api, done) {
    app.innerHTML = '<div class="run" style="max-width:1000px"><div class="card"><div class="qk">' + esc(p.t) + ' · ' + p.pts + ' pont</div><h2 style="margin:4px 0 10px">Vaktérképes feladatok – atlasz nélkül!</h2><div id="th"></div></div></div>';
    const qs = pickQuestions(p.regions || ['hu'], null, p.n || 10);
    runQuiz($('#th'), qs, api, r => done({ pct: r.pct, wrong: r.wrong }), p.short || 'topográfia');
  };

  window.FMAP = { loadMap, Map, REG, F, feats };
  C.routes = C.routes || {};
  C.routes.terkep = function (app, h, api) { if (C.onLeave) try { C.onLeave(); } catch (e) { } viewMap(app, h, api); };
})();
