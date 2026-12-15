/* Hangteszt: csak akkor fut, ha az oldal címe végén ott van: ?hangteszt
   Megmutatja, mi történik a felolvasással (hibák, hangok, események). */
(function () {
  if (!/[?&]hangteszt/.test(location.search)) return;
  var log = [], box = null;
  function add(t) {
    var d = new Date(), ts = ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2);
    log.push(ts + '  ' + t);
    if (box) { box.textContent = log.join('\n'); box.scrollTop = box.scrollHeight; }
  }
  window.addEventListener('error', function (e) { add('JS-HIBA: ' + e.message + ' (' + (e.lineno || '?') + '. sor)'); });
  window.addEventListener('unhandledrejection', function (e) { add('PROMISE-HIBA: ' + (e.reason && e.reason.message || e.reason)); });

  var ss = window.speechSynthesis;
  add('Böngésző: ' + navigator.userAgent);
  add('speechSynthesis: ' + (ss ? 'van' : 'NINCS') + ', SpeechSynthesisUtterance: ' + (window.SpeechSynthesisUtterance ? 'van' : 'NINCS'));
  function attach(u, src) {
    var v = u.voice;
    add(src + ' speak("' + String(u.text).slice(0, 30) + '") lang=' + u.lang + ' hang=' + (v ? v.name + ' [' + v.lang + (v.localService ? ', helyi' : ', online') + ']' : 'alapértelmezett') + ' hangerő=' + u.volume);
    u.addEventListener('start', function () { add('  → start (szól)'); });
    u.addEventListener('end', function () { add('  → end'); });
    u.addEventListener('error', function (e) { add('  → HIBA: ' + (e.error || 'ismeretlen')); });
  }
  if (ss) {
    var orig = ss.speak.bind(ss);
    try { ss.speak = function (u) { attach(u, 'oldal:'); add('  állapot előtte: speaking=' + ss.speaking + ' pending=' + ss.pending + ' paused=' + ss.paused); return orig(u); }; }
    catch (e) { add('speak figyelése nem sikerült: ' + e.message); }
  }
  function voices() {
    if (!ss) return;
    var vs = ss.getVoices(), en = vs.filter(function (v) { return /^(en|de)/i.test(v.lang); });
    add('Hangok: ' + vs.length + ' db, ebből angol/német: ' + en.length + (en.length ? ' (' + en.slice(0, 6).map(function (v) { return v.name + '/' + v.lang; }).join(', ') + (en.length > 6 ? ', …' : '') + ')' : ''));
  }
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('[data-say]') : null;
    if (b) add('Koppintás 🔊 gombra: "' + String(b.dataset.say).slice(0, 30) + '"');
  }, true);

  function direct(withVoice) {
    try {
      ss.cancel();
      var lang = /deutsch/.test(location.pathname) ? 'de-DE' : 'en-GB';
      var u = new SpeechSynthesisUtterance(lang === 'de-DE' ? 'Hallo, das ist ein Test.' : 'Hello, this is a test.');
      u.lang = lang;
      if (withVoice) { var v = ss.getVoices().filter(function (x) { return x.lang.replace('_', '-').indexOf(lang.slice(0, 2)) === 0; })[0]; if (v) u.voice = v; }
      attach(u, withVoice ? 'TESZT (hanggal):' : 'TESZT (alap):');
      orig(u);
    } catch (e) { add('TESZT HIBA: ' + e.message); }
  }

  function build() {
    var p = document.createElement('div');
    p.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;background:#111;color:#0f0;font:12px/1.4 monospace;border-radius:10px;padding:8px;box-shadow:0 4px 20px rgba(0,0,0,.5)';
    p.innerHTML = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
      '<button id="ht1" style="font:14px sans-serif;padding:8px 10px">1. teszt (alap hang)</button>' +
      '<button id="ht2" style="font:14px sans-serif;padding:8px 10px">2. teszt (választott hang)</button>' +
      '<button id="ht3" style="font:14px sans-serif;padding:8px 10px">Hangok listája</button>' +
      '<button id="ht4" style="font:14px sans-serif;padding:8px 10px">Elrejt</button></div>' +
      '<pre id="htlog" style="margin:0;max-height:38vh;overflow:auto;white-space:pre-wrap;word-break:break-word"></pre>';
    document.body.appendChild(p);
    box = p.querySelector('#htlog'); box.textContent = log.join('\n');
    p.querySelector('#ht1').onclick = function () { direct(false); };
    p.querySelector('#ht2').onclick = function () { direct(true); };
    p.querySelector('#ht3').onclick = voices;
    p.querySelector('#ht4').onclick = function () { p.style.display = 'none'; };
    voices();
    if (ss) ss.addEventListener && ss.addEventListener('voiceschanged', function () { add('voiceschanged esemény'); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
