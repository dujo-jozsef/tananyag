/*
 * Jelszavas zár: az oldal tartalma titkosítva (AES-GCM) van a tartalom.bin fájlban,
 * és csak a helyes jelszóval fejthető vissza, a böngészőben.
 * Szerkezet: 16 bájt só, 12 bájt IV, titkosított gzip (JSON: {head, body, scripts}).
 */
(function () {
  "use strict";
  var TA = window.__TA;
  if (!TA || TA.mode !== "live") return;   // előbb a sync.js belépteti a felhasználót, aztán újratölt
  var KORSZAM = 2000000;
  var TAR = "ta_ready:zar-allamvizsga";    // a "ta_ready:" kulcsokat a kilépés törli
  var fajl = fetch("tartalom.bin", { cache: "no-cache" }).then(function (r) {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.arrayBuffer();
  }).then(function (b) { return new Uint8Array(b); });
  fajl.catch(function () { });

  function b64(u) { return btoa(String.fromCharCode.apply(null, u)); }
  function b64be(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }

  async function kulcsSzamol(jelszo, so) {
    var alap = await crypto.subtle.importKey("raw", new TextEncoder().encode(jelszo), "PBKDF2", false, ["deriveBits"]);
    return new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: so, iterations: KORSZAM }, alap, 256));
  }
  async function visszafejt(nyers, adat) {
    var k = await crypto.subtle.importKey("raw", nyers, "AES-GCM", false, ["decrypt"]);
    return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: adat.subarray(16, 28) }, k, adat.subarray(28)));
  }
  async function megjelenit(gz) {
    var folyam = new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip"));
    var o = JSON.parse(await new Response(folyam).text());
    document.getElementById("zar").remove();
    document.getElementById("zar-stilus").remove();
    document.head.insertAdjacentHTML("beforeend", o.head);
    // telefonon a szinkronjelző ne takarja a „Tételek” gombot
    document.head.insertAdjacentHTML("beforeend", "<style>@media (max-width:700px){#ta-badge .em{display:none}}</style>");
    document.body.insertAdjacentHTML("afterbegin", o.body);
    o.scripts.forEach(function (kod) {
      var s = document.createElement("script"); s.textContent = kod; document.body.appendChild(s);
    });
    window.dispatchEvent(new Event("DOMContentLoaded"));   // az oldal saját indulása erre vár
  }

  document.addEventListener("DOMContentLoaded", async function () {
    var urlap = document.getElementById("zar-urlap"), mezo = document.getElementById("zar-jelszo");
    var gomb = document.getElementById("zar-gomb"), uzenet = document.getElementById("zar-uzenet");
    var mentett = null;
    try { mentett = sessionStorage.getItem(TAR); } catch (e) { }
    if (mentett) {
      try {
        var gz = await visszafejt(b64be(mentett), await fajl);
        return await megjelenit(gz);
      } catch (e) { try { sessionStorage.removeItem(TAR); } catch (x) { } }
    }
    urlap.hidden = false; mezo.focus();
    urlap.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      if (!mezo.value) return;
      gomb.disabled = true; uzenet.textContent = "Megnyitás…";
      var adat, nyers, tiszta;
      try { adat = await fajl; } catch (e) {
        gomb.disabled = false; uzenet.textContent = "A tananyag nem töltődött le. Frissítsd az oldalt."; return;
      }
      try {
        nyers = await kulcsSzamol(mezo.value, adat.subarray(0, 16));
        tiszta = await visszafejt(nyers, adat);
      } catch (e) {
        gomb.disabled = false; mezo.value = ""; mezo.focus(); uzenet.textContent = "Hibás jelszó."; return;
      }
      try { sessionStorage.setItem(TAR, b64(nyers)); } catch (e) { }
      await megjelenit(tiszta);
    });
  });
})();
