/*
 * Közös védelem minden tananyag-oldalhoz:
 *  1. a tananyag szövegének másolását nehezíti (a beviteli mezőkben marad a másolás és a beillesztés),
 *  2. törli a régi, böngészőben maradt tanári jelszavakat,
 *  3. megtisztítja a másik gépről behozott haladási kódok tartalmát.
 */
(function () {
  'use strict';
  // ---------- 1. másolás ----------
  var MEZO = 'input,textarea,select,[contenteditable]:not([contenteditable="false"])';
  var st = document.createElement('style');
  st.textContent = 'html{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[contenteditable]:not([contenteditable="false"]) *{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}' +
    'img,svg,canvas{-webkit-user-drag:none}';
  (document.head || document.documentElement).appendChild(st);
  function mezoben(t) {
    if (t && t.nodeType === 3) t = t.parentElement;
    return !!(t && t.closest && t.closest(MEZO)) || !!(document.activeElement && document.activeElement.matches && document.activeElement.matches(MEZO));
  }
  ['copy', 'cut'].forEach(function (n) {
    document.addEventListener(n, function (e) { if (!mezoben(e.target)) e.preventDefault(); }, true);
  });
  document.addEventListener('contextmenu', function (e) {
    var t = e.target; if (!(t && t.closest && t.closest(MEZO))) e.preventDefault();
  }, true);
  document.addEventListener('dragstart', function (e) {
    var t = e.target; if (t && (t.nodeName === 'IMG' || t.nodeName === 'A' || t.nodeType === 3) && !mezoben(t)) e.preventDefault();
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && /^[su]$/i.test(e.key)) e.preventDefault();   // oldal mentése, forrás
  }, true);

  // ---------- régi, böngészőben tárolt tanári jelszavak és saját próbaregisztrációk törlése ----------
  // (a „__helyi” haladás megmarad; ahol még nincs ilyen, ott az oldal előbb átveszi a régit)
  (function takarit() {
    var NEV = /dud[aá]s[\s._-]*j[oó]zsef|j[oó]zsef[\s._-]*dud[aá]s|dujo/i;
    function be(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
    function sajat(k, u) { return k !== '__helyi' && (NEV.test(k) || NEV.test((u && u.name) || '')); }
    function lista(k, tarto, elotag) {
      var d = be(k), t = d && (tarto ? d[tarto] : d), v = false; if (!t) return;
      if (tarto && d.teacher) { delete d.teacher; v = true; }
      if (t.__helyi) {
        if (t.__helyi.pin || t.__helyi.salt) { delete t.__helyi.pin; delete t.__helyi.salt; v = true; }
        Object.keys(t).forEach(function (u) { if (sajat(u, t[u])) { delete t[u]; if (elotag) localStorage.removeItem(elotag + u); v = true; } });
      }
      if (v) localStorage.setItem(k, JSON.stringify(d));
    }
    try {
      // minden oldal csak a saját adatait tisztítja, hogy a felhős mentések ne keveredjenek
      var c = window.__TA && window.__TA.mode === 'live' ? window.__TA.course : '';
      var torol = function (k) { if (localStorage.getItem(k) !== null) localStorage.removeItem(k); };
      if (/^(csharp|web|english|deutsch)$/.test(c)) lista(c + '-palya-felhasznalok', 'users', c + '-palya-v1:');
      if (c === 'javascript') { lista('jsk.users', '', 'jsk.p.'); torol('jsk.teacher'); }
      if (c === 'python') { lista('pypalya_users_v1', '', 'pypalya_v1_u_'); torol('pypalya_teacher_v1'); }
      if (c === 'excel') lista('excelpalya.v1', 'profiles', '');
      if (c === 'sql') {
        torol('sqlk:cfg');
        if (localStorage.getItem('sqlk:u:__helyi') !== null) Object.keys(localStorage).forEach(function (k) {
          if (/^sqlk:(u|imp):/.test(k) && sajat(k.replace(/^sqlk:(u|imp):/, ''), be(k))) localStorage.removeItem(k);
        });
      }
    } catch (e) { /* nincs tároló */ }
  })();

  // ---------- haladási kódok ----------
  window.Vedelem = {
    tisztit: function tisztit(x) {
      if (typeof x === 'string') return x.replace(/[<>"'&`]/g, function (c) { return { '<': '‹', '>': '›', '"': '”', "'": '’', '&': '+', '`': '’' }[c]; });
      if (Array.isArray(x)) return x.map(tisztit);
      if (x && typeof x === 'object') { var r = {}; Object.keys(x).forEach(function (k) { if (k !== '__proto__') r[tisztit(k)] = tisztit(x[k]); }); return r; }
      return x;
    }
  };
})();
