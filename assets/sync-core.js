// A sync.js párja: belépés-ellenőrzés, a haladás visszatöltése és felküldése.
import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from
  "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from
  "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const TA = window.__TA;
const { course, orig, loginUrl } = TA;
const LS = window.localStorage;
let SS = null;
try { SS = window.sessionStorage; } catch (e) { /* nincs */ }

const lsGet = (k) => orig.getItem.call(LS, k);
const lsSet = (k, v) => orig.setItem.call(LS, k, v);
const lsDel = (k) => orig.removeItem.call(LS, k);
const lsKeys = () => { const a = []; for (let i = 0; i < LS.length; i++) a.push(orig.key.call(LS, i)); return a; };
const ssSet = (k, v) => { if (SS) orig.setItem.call(SS, k, v); };
const ssDel = (k) => { if (SS) orig.removeItem.call(SS, k); };

const OWN_KEY = "ta_keys:" + course;   // mely helyi kulcsok tartoznak ehhez a kurzushoz
const READY_KEY = "ta_ready:" + course;
const REV_KEY = "ta_rev:" + course;     // a felhős mentés melyik változatát látjuk
const newRev = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

function readOwned() {
  try { return new Set(JSON.parse(lsGet(OWN_KEY) || "[]")); } catch (e) { return new Set(); }
}
function writeOwned(set) { lsSet(OWN_KEY, JSON.stringify([...set])); }

function currentUser() {
  return new Promise((resolve) => {
    const stop = onAuthStateChanged(auth, (u) => { stop(); resolve(u); });
  });
}

function goLogin() {
  const url = new URL(loginUrl);
  url.searchParams.set("next", location.pathname + location.search + location.hash);
  location.replace(url.href);
}

// ---------- kis állapotjelző a bal alsó sarokban ----------
let statusEl = null;
function badge(user) {
  const st = document.createElement("style");
  st.textContent = `
  #ta-badge{position:fixed;left:10px;bottom:10px;z-index:2147483000;display:flex;gap:8px;align-items:center;
    font:12.5px system-ui,-apple-system,"Segoe UI",sans-serif;background:rgba(15,23,42,.88);color:#e2e8f0;
    padding:5px 8px 5px 10px;border-radius:999px;box-shadow:0 2px 10px rgba(0,0,0,.25);max-width:calc(100vw - 20px)}
  #ta-badge a{color:#93c5fd;text-decoration:none}
  #ta-badge .em{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;opacity:.85}
  #ta-badge button{font:inherit;border:1px solid #64748b;background:transparent;color:inherit;border-radius:999px;padding:2px 9px;cursor:pointer}
  #ta-badge button:hover{background:#334155}
  #ta-badge.min .em,#ta-badge.min .st,#ta-badge.min button.out{display:none}`;
  document.head.appendChild(st);
  const b = document.createElement("div");
  b.id = "ta-badge";
  const home = document.createElement("a"); home.href = new URL("./", loginUrl).href; home.textContent = "🏠"; home.title = "Tananyagok";
  const em = document.createElement("span"); em.className = "em"; em.textContent = user.email;
  statusEl = document.createElement("span"); statusEl.className = "st"; statusEl.textContent = "✓ Szinkronban";
  const out = document.createElement("button"); out.className = "out"; out.textContent = "Kilépés"; out.onclick = logout;
  const tog = document.createElement("button"); tog.textContent = "–"; tog.title = "Kicsinyítés";
  tog.onclick = () => { b.classList.toggle("min"); tog.textContent = b.classList.contains("min") ? "+" : "–"; };
  b.append(home, em, statusEl, out, tog);
  document.body.appendChild(b);
}
const setStatus = (t) => { if (statusEl) statusEl.textContent = t; };

// ---------- 1. visszatöltés a felhőből ----------
async function restore(user) {
  const ref = doc(db, "users", user.uid, "progress", course);
  let data = null;
  try {
    const snap = await getDoc(ref);
    data = snap.exists() ? snap.data() : null;
  } catch (e) {
    console.error(e);
    showError("Nem sikerült betölteni a haladásodat. Ellenőrizd az internetkapcsolatot.");
    return;
  }
  // az előző (akár más diák) helyi adatait töröljük ennél a kurzusnál
  const owned = readOwned();
  const cloud = (data && data.ls) || {};
  for (const k of owned) lsDel(k);
  for (const k of Object.keys(cloud)) lsDel(k);
  for (const [k, v] of Object.entries(cloud)) {
    try { lsSet(k, v); } catch (e) { console.error("Helyi mentés hiba:", k, e); }
  }
  writeOwned(new Set(Object.keys(cloud)));
  lsSet(REV_KEY, (data && data.rev) || "");
  ssSet(READY_KEY, user.uid);
  if (!SS) { showError("A böngésző tiltja a munkamenet-tárolót, ezért a szinkron nem működik."); return; }
  location.reload();
}

function showError(msg) {
  document.documentElement.style.visibility = "";
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;inset:0;z-index:2147483001;display:grid;place-items:center;background:#0f172a;color:#fff;font:16px system-ui,sans-serif;padding:20px;text-align:center";
  const inner = document.createElement("div");
  const p = document.createElement("p"); p.textContent = msg;
  const btn = document.createElement("button"); btn.textContent = "Újrapróbálom";
  btn.style.cssText = "font:inherit;padding:8px 18px;border-radius:8px;border:0;background:#3b82f6;color:#fff;cursor:pointer";
  btn.onclick = () => location.reload();
  inner.append(p, btn); box.append(inner);
  (document.body || document.documentElement).appendChild(box);
}

// ---------- 2. felküldés a felhőbe ----------
let user = null, timer = null, pushing = null;

async function push() {
  if (!TA.dirty || !user) return;
  TA.dirty = false;
  const owned = readOwned();
  for (const k of Object.keys(TA.touched)) owned.add(k);
  TA.touched = {};
  const ls = {};
  for (const k of owned) {
    const v = lsGet(k);
    if (v === null) owned.delete(k); else ls[k] = v;
  }
  writeOwned(owned);
  const size = JSON.stringify(ls).length;
  if (size > 900000) { setStatus("⚠ Túl sok adat, nem menthető"); console.warn("Túl nagy mentés:", size); return; }
  setStatus("Mentés…");
  const rev = newRev();
  try {
    await setDoc(doc(db, "users", user.uid, "progress", course), { ls, rev, updatedAt: serverTimestamp() });
    lsSet(REV_KEY, rev);
    setStatus(TA.dirty ? "Mentés…" : "✓ Mentve");
  } catch (e) {
    console.error("Felhős mentés hiba:", e);
    TA.dirty = true;
    setStatus("⚠ Nincs mentve (offline?)");
  }
}
function flush() {
  clearTimeout(timer);
  pushing = (pushing || Promise.resolve()).then(push);
  return pushing;
}
TA.schedule = () => { setStatus("…"); clearTimeout(timer); timer = setTimeout(flush, 1500); };

async function logout() {
  await flush();
  // minden kurzus helyi másolatát töröljük erről a gépről
  for (const k of lsKeys()) {
    if (k && k.startsWith("ta_rev:")) lsDel(k);
    if (k && k.startsWith("ta_keys:")) {
      try { for (const x of JSON.parse(lsGet(k) || "[]")) lsDel(x); } catch (e) { }
      lsDel(k);
    }
  }
  if (SS) for (let i = SS.length - 1; i >= 0; i--) { const k = orig.key.call(SS, i); if (k && k.startsWith("ta_ready:")) ssDel(k); }
  await signOut(auth);
  location.replace(new URL("./", loginUrl).href);
}

// ---------- indulás ----------
const u = await currentUser();
if (!u) {
  ssDel(READY_KEY);
  goLogin();
} else if (TA.mode === "restore") {
  await restore(u);
} else if (u.uid !== TA.readyUid) {
  // közben más lépett be ebben a böngészőben
  ssDel(READY_KEY);
  location.reload();
} else {
  user = u;
  if (document.readyState === "loading") await new Promise((r) => document.addEventListener("DOMContentLoaded", r, { once: true }));
  badge(u);
  if (TA.dirty) TA.schedule();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);
  // Ha közben másik eszközön haladt tovább, töltsük be az újabb állapotot.
  const checkNewer = async () => {
    if (TA.dirty || pushing && (await pushing, TA.dirty)) return;
    try {
      const snap = await getDoc(doc(db, "users", u.uid, "progress", course));
      const cloudRev = snap.exists() ? (snap.data().rev || "") : "";
      if (cloudRev && cloudRev !== (lsGet(REV_KEY) || "")) {
        setStatus("Frissítés másik eszközről…");
        ssDel(READY_KEY);
        location.reload();
      }
    } catch (e) { /* offline: maradunk a helyi állapotnál */ }
  };
  checkNewer();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkNewer(); });
}
