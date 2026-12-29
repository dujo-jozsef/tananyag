/*
 * Tananyag-szinkron: a tananyag-oldal helyi mentését (localStorage)
 * a diák fiókjához köti, és felhőbe (Firebase) tükrözi.
 *
 * Beépítés: a <head> LEGELEJÉRE, minden más script elé:
 *   <script src="../assets/sync.js" data-course="python"></script>
 *
 * Működés:
 *  1. Ha ebben a böngészőfülben még nem töltöttük be a diák felhős
 *     haladását, az oldal rejtve marad, a sync-core.js belépteti a diákot,
 *     a felhőből visszaírja a helyi tárolóba a haladását, majd újratölti az oldalt.
 *  2. Ha már betöltöttük, az oldal normálisan fut; minden mentését
 *     (localStorage.setItem/removeItem) pár másodpercen belül a felhőbe is felküldjük.
 */
(function () {
  var me = document.currentScript;
  var course = me.getAttribute("data-course");
  var coreUrl = new URL("sync-core.js", me.src).href;
  var loginUrl = new URL("../index.html", me.src).href;

  var proto = Storage.prototype;
  var orig = {
    getItem: proto.getItem, setItem: proto.setItem,
    removeItem: proto.removeItem, clear: proto.clear, key: proto.key
  };

  var ss = null;
  try { ss = window.sessionStorage; orig.getItem.call(ss, "x"); } catch (e) { ss = null; }
  var readyUid = ss ? orig.getItem.call(ss, "ta_ready:" + course) : null;

  window.__TA = {
    course: course, orig: orig, loginUrl: loginUrl,
    readyUid: readyUid, dirty: false, touched: {}
  };

  if (!readyUid) {
    // Még nincs betöltve a felhős haladás: az oldal ne lássa és ne írja felül a régi helyi adatot.
    document.documentElement.style.visibility = "hidden";
    proto.setItem = function (k, v) { if (this !== window.localStorage) return orig.setItem.call(this, k, v); };
    proto.removeItem = function (k) { if (this !== window.localStorage) return orig.removeItem.call(this, k); };
    proto.clear = function () { if (this !== window.localStorage) return orig.clear.call(this); };
    window.__TA.mode = "restore";
  } else {
    // Betöltve: minden helyi mentést megjegyzünk, és a felhőbe is küldünk.
    var mark = function (k) {
      window.__TA.touched[k] = true;
      window.__TA.dirty = true;
      if (window.__TA.schedule) window.__TA.schedule();
    };
    proto.setItem = function (k, v) {
      var r = orig.setItem.call(this, k, v);
      if (this === window.localStorage) mark(String(k));
      return r;
    };
    proto.removeItem = function (k) {
      var r = orig.removeItem.call(this, k);
      if (this === window.localStorage) mark(String(k));
      return r;
    };
    proto.clear = function () {
      if (this === window.localStorage) {
        for (var i = this.length - 1; i >= 0; i--) {
          var k = orig.key.call(this, i);
          if (k && k.indexOf("ta_") !== 0) { orig.removeItem.call(this, k); mark(k); }
        }
        return;
      }
      return orig.clear.call(this);
    };
    window.__TA.mode = "live";
  }

  import(coreUrl).catch(function (e) {
    console.error("A szinkron modul nem töltődött be:", e);
    document.documentElement.style.visibility = "";
  });
})();
