// Közös Firebase-beállítás – minden oldal ezt használja.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBS5EUvvBS9A5K24njg9f6ExWn1Il9g3n8",
  authDomain: "tananyagok-d2dbe.firebaseapp.com",
  projectId: "tananyagok-d2dbe",
  storageBucket: "tananyagok-d2dbe.firebasestorage.app",
  messagingSenderId: "902303406318",
  appId: "1:902303406318:web:31b82a368182e923fafbff"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
