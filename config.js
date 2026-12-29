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
  version: "72",   // bei jeder Änderung erhöhen: der TV lädt neu, sobald nichts läuft
  jahr: "2026",
  datum: "Dienstag, 29. Dezember",
  isoDatum: "2026-12-29",
  frist: "Sonntag, 27. Dezember",
  gaeste: ["Jan", "Jannic", "Leonie", "Linus", "Marcel", "Michelle", "Noel", "Patricia", "Rachel", "Samuel", "Sven", "Toni", "Vanessa"],
  // Menü «So geht es weiter»
  programm: [
    ["17:00", "Ankommen, Apéro, Tipp fürs Schätzglas"],
    ["18:30", "Vorspeise"],
    ["19:00", "Fondue"],
    ["21:00", "Musikquiz: Song hören, Interpret, Titel und Jahr tippen"],
    ["21:30", "Dessert und Quiz über uns"],
    ["22:30", "Rangliste, Wanderpokal für den Champion"],
    ["danach", "Chaos-Wichteln: Wer vorne liegt, würfelt zuerst"],
    ["nebenbei", "Bierpong (jedes Paar eine Partie), einmal Flipcup, Bierdeckel-Flip"]
  ],
  // Würfelregeln kurz für den TV (gleiche Reihenfolge wie wichteln)
  wichtelnKurz: ["Alle nach rechts", "Auspacken", "Tausch rechts", "Klauen", "Tausch links", "Auspacken"],
  wichteln: [
    "Alle geben ihr Geschenk eine Person nach rechts weiter.",
    "Das Geschenk vor dir auspacken.",
    "Geschenk mit der Person rechts tauschen.",
    "Ein Geschenk von einer beliebigen Person klauen.",
    "Geschenk mit der Person links tauschen.",
    "Das Geschenk vor dir auspacken."
  ],
  // Challenges für den TV (Titel, Kurzregel, Sekunden)
  challenges: [
    ["Ofenhandschuh-Einpacken", "Ein Geschenk einpacken, eine Person trägt Ofenhandschuhe und macht alles.", 120],
    ["Guetzli-Gesicht", "Guetzli auf die Stirn, nur mit dem Gesicht in den Mund. Stafette: alle nacheinander.", 60],
    ["Spaghetti-Turm", "Höchster Turm aus Spaghetti und Marshmallows. Muss 5 Sekunden stehen.", 180],
    ["Pingpong-Pusten", "Ball über eine Becherreihe pusten, jeder Becher einmal. Stafette.", 60]
  ],
  app: "https://jnhbr.github.io/friendsmas/",
  // Spotify-App (developer.spotify.com, Personal): Client-ID ist öffentlich, kein Secret nötig (PKCE)
  spotifyId: "119cfde280c644daa19276385c2a1177",
  leitung: ["Rachel", "Jan"],   // sehen im Handy die Spielleitung
  // Mitbringen: wählen die Gäste in der Umfrage (Schlüssel, Text, Plätze).
  // Rachel und Jan machen Fondue, Vorspeise und Dessert. Sind alle Plätze vergeben, bringt man nichts («nichts»).
  mitbringen: [
    ["apero", "Apéro mit Dip", 2],
    ["vorspeise", "Vorspeise", 1],
    ["salat", "Salat", 2],
    ["dessert", "Dessert", 1],
    ["rotwein", "Rotwein", 1],
    ["weisswein", "Weisswein", 1],
    ["bier", "Bier", 2],
    ["em", "Espresso-Martini-Zutaten", 1]
  ],
  caquelons: 2,   // zusätzlich, freiwillig
  bierdeckelMit: 1,   // eine Person bringt 10 Bierdeckel
  // Bierpong-Paare: jedes Paar spielt eine Partie, die zählt. Gegner werden am Abend ausgelost.
  bierpong: [["Rachel", "Jan"], ["Leonie", "Linus"], ["Vanessa", "Noel"], ["Michelle", "Jannic"], ["Sven", "Toni", "Samuel"], ["Patricia", "Marcel"]],
  punkte: { bierpong: 3, flipcup: 3 },
  // Bierdeckel-Flip in 6 Stufen (1 bis 6 Deckel), 6 Leben: jede Person trägt die höchste geschaffte Stufe ein
  bierdeckel: "Deckel über die Tischkante schieben, mit dem Handrücken hochschnippen und mit derselben Hand fangen. Pro Stufe liegt ein Deckel mehr aufeinander: Stufe 1 einer, Stufe 6 sechs. Du hast insgesamt 6 Leben.",
  glasFrage: "Wie viele M&Ms sind in der Schale?",   // Schätzglas (Spielleitung kann sie am Abend ändern)
  bierdeckelKurz: "1 bis 6 Deckel, 6 Leben",
  // Punkte pro Spiel, überall als Zeilen untereinander gezeigt (TV-Kacheln, Handy)
  regeln: {
    glas: [["Am nächsten", 3], ["Zweiter Platz", 2], ["Dritter Platz", 1]],
    musik: [["Interpret", 1], ["Titel", 1], ["Jahr genau", 2], ["Jahr bis 5 daneben", 1], ["Jahr über 20 daneben", "−1"]],
    quiz: [["Richtige Antwort", 2], ["Schätzfrage: 1. Platz", 3], ["Schätzfrage: 2. Platz", 2], ["Schätzfrage: 3. Platz", 1]],
    sieg: [["Sieg, pro Person", 3]],
    deckel: [["Ab Stufe 2", 1], ["Ab Stufe 4", 2], ["Stufe 6", 3]],
    platz: [["1. Platz", 5], ["2. und 3. Platz", 4], ["4. und 5. Platz", 3], ["6. und 7. Platz", 2], ["8. und 9. Platz", 1]]
  },
  // Öffentlicher Schlüssel (RSA-OAEP, SHA-256). Der private liegt nur in ~/.friendsmas/privat.pem.
  schluessel: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoQH1uEUU2tWdDfUdCYUia+bQ3kF4nl5SAJzOdt+jtnDKiBIRIgzgFVlrOzOKEQjl65ajreM2kyfoWxSJrZHCjNGT9aeJOX1q7MFH6j9Nf5YLEMKWjYHgEdbGPYz0vIkkP7470XigD47eOXqCUlVhaKla07XFWFkgfpdb/8DbxNh8RnHB5upneoUbJZIH7lkI8qSuCVRpiK8Z8b3TBOkCUJhUbmmQ0PVhrmNXM5tmhy/uay+4M20dUlqxRw5oyA21mWg7O4YPeUOW/lVpwXGdzY7RfiDI8Aet1tSFuTof7h3S0rLTm5DZ4n3/heW9G1Swds/v/aAbYdlT97UPH6bgWwIDAQAB"
};

// Frage fürs Schätzglas (der alte Standardtext aus früheren Tests zählt nicht)
window.fmGlasFrage = z => z && z.glasFrage && z.glasFrage !== "Wie viele sind im Glas?" ? z.glasFrage : FM.glasFrage;

// Mengen fürs Mitbringen aus allen Umfrage-Antworten (Annahmen: ⅔ Flasche Wein, 4 Bier, 2 Espresso Martini pro Person)
window.fmMengen = function (liste) {
  let rot = 0, weiss = 0, bier = 0, em = 0;
  for (const a of liste) {
    if (a.wein === "rot") rot += 1;
    if (a.wein === "weiss") weiss += 1;
    if (a.wein === "beides") { rot += .5; weiss += .5; }
    if (a.bier === "ja") bier++;
    if (a.em === "ja") em++;
  }
  const fl = n => n + (n === 1 ? " Flasche" : " Flaschen");
  const wer = k => liste.filter(a => a.bringt === k).map(a => a.name);
  const plaetze = Object.fromEntries(FM.mitbringen.map(([k, , n]) => [k, n]).concat([["nichts", 1]]));
  const teilen = (total, k) => Math.ceil(total / plaetze[k]);   // immer durch die Anzahl Plätze
  const drinks = em * 2;
  const gesamt = {
    rotwein: fl(Math.ceil(rot * 2 / 3)) + " Rotwein",
    weisswein: fl(Math.ceil(weiss * 2 / 3)) + " Weisswein",
    bier: bier * 4 + " Bier",
    em: drinks + " Espresso Martini"
  };
  const proPerson = {
    apero: `Apéro mit Dip für ca. ${teilen(FM.gaeste.length, "apero")} Personen`,
    vorspeise: `Eine Vorspeise für ${FM.gaeste.length} Personen (Rachel macht auch eine)`,
    salat: `Ein Salat für ca. ${teilen(FM.gaeste.length, "salat")} Personen`,
    dessert: `Ein Dessert für ${FM.gaeste.length} Personen (Rachel macht auch eines)`,
    nichts: "Nichts, es ist schon alles verteilt. Komm einfach mit deinem eingepackten Wichtelgeschenk.",
    rotwein: fl(teilen(Math.ceil(rot * 2 / 3), "rotwein")) + " Rotwein",
    weisswein: fl(teilen(Math.ceil(weiss * 2 / 3), "weisswein")) + " Weisswein",
    bier: (n => `${n} Bier (z. B. ${Math.ceil(n / 6)} Sixpack${Math.ceil(n / 6) === 1 ? "" : "s"})`)(teilen(bier * 4, "bier")),
    em: `Zutaten für ${drinks} Espresso Martini: ${fl(Math.max(1, Math.ceil(drinks * 5 / 70)))} Vodka, ${fl(Math.max(1, Math.ceil(drinks * 3 / 70)))} Kaffeelikör (Kahlúa) und Zuckersirup`
  };
  const n = f => liste.filter(f).length, beides = n(a => a.wein === "beides");
  const wollen = (x, was) => `${x} ${x === 1 ? "Person will" : "Personen wollen"} ${was}`;
  const halb = beides ? `, dazu ${beides} mit «beides» (zählen halb)` : "";
  const stimmen = {
    rotwein: wollen(n(a => a.wein === "rot"), "Rotwein") + halb + ".",
    weisswein: wollen(n(a => a.wein === "weiss"), "Weisswein") + halb + ".",
    bier: wollen(bier, "Bier") + " (4 pro Person).",
    em: wollen(em, "Espresso Martini") + " (2 pro Person)."
  };
  return { wer, gesamt, proPerson, plaetze, stimmen, caquelons: liste.filter(a => a.caquelon === "ja").map(a => a.name), bierdeckel: liste.filter(a => a.bierdeckel === "ja").map(a => a.name) };
};


// Essen: wer bringt was genau (Rachel: Vorspeise und Dessert, dazu die Gäste mit Essen)
window.fmEssen = function (liste) {
  const r = liste.find(a => a.name === "Rachel") || {};
  const z = [["Vorspeise", "Rachel", r.vorspeise || ""], ["Dessert", "Rachel", r.dessert || ""]];
  for (const [k, t] of [["vorspeise", "Vorspeise"], ["salat", "Salat"], ["dessert", "Dessert"], ["apero", "Apéro"]]) for (const a of liste.filter(a => a.bringt === k)) z.push([t, a.name, a.was || ""]);
  return z;
};

// Musikquiz: Interpret/Titel grosszügig vergleichen (Gross/Klein, Akzente, «The», Klammern, kleine Tippfehler)
window.fmNorm = t => String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/\(.*?\)|\[.*?\]/g, " ").replace(/\b(feat|ft|featuring)\b.*$/, "").replace(/&/g, " ")
  .replace(/[^a-z0-9 ]/g, " ").replace(/\b(the|and|und|die|der|das)\b/g, " ").replace(/\s+/g, " ").trim();
window.fmTextOk = function (tipp, richtig, alternativen = []) {
  const g = fmNorm(tipp).replace(/ /g, ""); if (g.length < 2) return false;
  const lev = (a, b) => { let v = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const w = [i]; for (let j = 1; j <= b.length; j++) w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = w; } return v[b.length]; };
  return [richtig, ...alternativen].some(r => {
    const n = fmNorm(r).replace(/ /g, ""); if (!n) return false;
    if (g === n) return true;
    if (n.includes(g) && g.length >= Math.max(4, n.length * 0.6)) return true;
    if (g.includes(n) && n.length >= 4) return true;
    return lev(g, n) <= Math.max(1, Math.floor(n.length * 0.2));
  });
};
// Jahr: genau 2, bis 5 Jahre daneben 1, mehr als 20 Jahre daneben −1
// Antwort-Schlüssel eines Musikquiz-Songs: Testsongs getrennt, sonst gälten Testantworten beim echten Song
window.fmMusikKey = z => (z.mTest ? "t" : "m") + z.mnr;
window.fmDeckelPunkte = st => st >= 6 ? 3 : st >= 4 ? 2 : st >= 2 ? 1 : 0;
window.fmJahrPunkte = d => d === 0 ? 2 : d <= 5 ? 1 : d > 20 ? -1 : 0;
window.fmMusikRegel = "Jahr genau: 2 P. · bis 5 Jahre daneben: 1 · über 20 Jahre daneben: −1 · Interpret: 1 · Titel: 1";

window.fmId = name => name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");

window.fmFirebase = async function () {
  const lade = src => new Promise((ok, nein) => {
    const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = nein; document.head.appendChild(s);
  });
  const u = f => `https://www.gstatic.com/firebasejs/10.12.0/firebase-${f}-compat.js`;
  if (!window.firebase) await lade(u("app"));
  if (!window.firebase.firestore) await lade(u("firestore"));
  if (!firebase.apps.length) {
    firebase.initializeApp(window.FIREBASE_CONFIG);
    // Long-Polling statt Streaming: auf iPhones und in manchen WLANs bleibt die Live-Verbindung sonst stecken
    firebase.firestore().settings({ experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false, merge: true });
  }
  return firebase.firestore();
};

// Regelzeilen untereinander: links wofür, rechts die Punkte
window.fmRegeln = art => `<div class="regeln">${FM.regeln[art].map(([was, p]) => `<div><span>${was}</span><b>${p} P.</b></div>`).join("")}</div>`;
