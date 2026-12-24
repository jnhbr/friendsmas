// Firebase-Projekt «Meine Rezepte» (meine-r), Bereich friendsmas/<jahr>/antworten/<name>.
// Öffentlich ok: Gelesen werden nur Namen und Getränke, die Kahoot-Fragen sind verschlüsselt.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCHfZYxqHgmmssIg7gjyxZbL5tSijIF_IU",
  authDomain: "meine-r.firebaseapp.com",
  projectId: "meine-r",
  storageBucket: "meine-r.firebasestorage.app",
  messagingSenderId: "969268852046",
  appId: "1:969268852046:web:01a4ab4a267681f72f1a1f"
};

window.FM = {
  jahr: "2026",
  datum: "Dienstag, 29. Dezember",
  frist: "Sonntag, 27. Dezember",
  gaeste: ["Jan", "Jannic", "Leonie", "Linus", "Mers", "Michelle", "Noel", "Patricia", "Rachel", "Samuel", "Sven", "Toni", "Vanessa"],
  // Öffentlicher Schlüssel (RSA-OAEP, SHA-256). Der private liegt nur in ~/.friendsmas/privat.pem.
  schluessel: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoQH1uEUU2tWdDfUdCYUia+bQ3kF4nl5SAJzOdt+jtnDKiBIRIgzgFVlrOzOKEQjl65ajreM2kyfoWxSJrZHCjNGT9aeJOX1q7MFH6j9Nf5YLEMKWjYHgEdbGPYz0vIkkP7470XigD47eOXqCUlVhaKla07XFWFkgfpdb/8DbxNh8RnHB5upneoUbJZIH7lkI8qSuCVRpiK8Z8b3TBOkCUJhUbmmQ0PVhrmNXM5tmhy/uay+4M20dUlqxRw5oyA21mWg7O4YPeUOW/lVpwXGdzY7RfiDI8Aet1tSFuTof7h3S0rLTm5DZ4n3/heW9G1Swds/v/aAbYdlT97UPH6bgWwIDAQAB"
};

window.fmId = name => name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

window.fmFirebase = async function () {
  const lade = src => new Promise((ok, nein) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = nein; document.head.appendChild(s);
  });
  const u = f => `https://www.gstatic.com/firebasejs/10.12.0/firebase-${f}-compat.js`;
  if (!window.firebase) await lade(u("app"));
  if (!window.firebase.firestore) await lade(u("firestore"));
  if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
  return firebase.firestore();
};
