// Belépés-ellenőrzés és haladásmentés a tananyag-oldalakhoz.
//
// Használat egy tananyag-oldalon (pl. python/index.html):
//
//   <script type="module">
//     import { startCourse } from "../assets/auth.js";
//     const progress = await startCourse("python");   // a kurzus azonosítója
//     progress.isDone("lecke-1");          // true / false
//     await progress.setDone("lecke-1");   // lecke kész
//     await progress.setLast("lecke-2");   // hol tart a diák
//     progress.last                        // utoljára megnyitott lecke
//   </script>

import { auth, db } from "./firebase.js";
import { onAuthStateChanged, signOut } from
  "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from
  "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const LOGIN_PAGE = new URL("../index.html", import.meta.url);

// Megvárja, amíg a Firebase eldönti, be van-e lépve valaki.
export function currentUser() {
  return new Promise((resolve) => {
    const stop = onAuthStateChanged(auth, (user) => { stop(); resolve(user); });
  });
}

// Ha nincs belépve, átirányít a belépőoldalra, majd vissza ide.
export async function requireLogin() {
  const user = await currentUser();
  if (!user) {
    const url = new URL(LOGIN_PAGE);
    url.searchParams.set("next", location.pathname + location.search + location.hash);
    location.replace(url);
    return new Promise(() => {});   // az átirányításig nem megy tovább
  }
  return user;
}

export async function logout() {
  await signOut(auth);
  location.replace(LOGIN_PAGE);
}

// Felső sáv: ki van belépve + Kilépés gomb.
function addUserBar(user) {
  if (document.getElementById("ta-userbar")) return;
  const style = document.createElement("style");
  style.textContent = `
    #ta-userbar{position:sticky;top:0;z-index:9999;display:flex;gap:12px;
      align-items:center;justify-content:flex-end;padding:6px 14px;
      font:14px system-ui,sans-serif;background:#1e293b;color:#e2e8f0}
    #ta-userbar a{color:#93c5fd;text-decoration:none;margin-right:auto}
    #ta-userbar button{font:inherit;padding:3px 10px;border-radius:6px;
      border:1px solid #64748b;background:transparent;color:inherit;cursor:pointer}
    #ta-userbar button:hover{background:#334155}
    #ta-save{opacity:.7;font-size:12px}`;
  document.head.appendChild(style);

  const bar = document.createElement("div");
  bar.id = "ta-userbar";
  const home = document.createElement("a");
  home.href = LOGIN_PAGE.href;
  home.textContent = "← Tananyagok";
  const saved = document.createElement("span");
  saved.id = "ta-save";
  const who = document.createElement("span");
  who.textContent = user.email;
  const btn = document.createElement("button");
  btn.textContent = "Kilépés";
  btn.onclick = logout;
  bar.append(home, saved, who, btn);
  document.body.prepend(bar);
}

function showSaveState(text) {
  const el = document.getElementById("ta-save");
  if (el) el.textContent = text;
}

// Belépteti a diákot, betölti a haladását, és visszaad egy kezelőt.
export async function startCourse(courseId) {
  const user = await requireLogin();
  if (document.readyState === "loading") {
    await new Promise((r) => document.addEventListener("DOMContentLoaded", r, { once: true }));
  }
  addUserBar(user);

  const ref = doc(db, "users", user.uid, "progress", courseId);
  let data = { done: {}, last: null };
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const d = snap.data();
      data = { done: { ...(d.done || {}) }, last: d.last ?? null };
    }
  } catch (e) {
    console.error("Nem sikerült betölteni a haladást:", e);
    showSaveState("⚠ Haladás nem tölthető be");
  }

  async function save(patch) {
    showSaveState("Mentés…");
    try {
      await setDoc(ref, { ...patch, updatedAt: serverTimestamp() }, { merge: true });
      showSaveState("✓ Mentve");
    } catch (e) {
      console.error("Mentési hiba:", e);
      showSaveState("⚠ Mentés sikertelen");
    }
  }

  return {
    user,
    get last() { return data.last; },
    get doneList() { return Object.keys(data.done).filter((k) => data.done[k]); },
    isDone: (id) => !!data.done[id],
    async setDone(id, value = true) {
      if (!!data.done[id] === value) return;
      data.done[id] = value;
      await save({ done: { [id]: value } });
    },
    async setLast(id) {
      if (data.last === id) return;
      data.last = id;
      await save({ last: id });
    },
  };
}
