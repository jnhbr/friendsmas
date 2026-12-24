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
  gaeste: ["Jan", "Jannic", "Leonie", "Linus", "Marcel", "Michelle", "Noel", "Patricia", "Rachel", "Samuel", "Sven", "Toni", "Vanessa"],
  // Menü «So geht es weiter»
  programm: [
    ["18:30", "Ankommen, Apéro, Tipp fürs Schätzglas"],
    ["19:00", "Vorspeise"],
    ["20:00", "Fondue"],
    ["21:00", "Jahrgang: Song hören, Jahr tippen"],
    ["21:30", "Dessert und Quiz über uns"],
    ["22:30", "Rangliste, Wanderpokal für den Champion"],
    ["danach", "Chaos-Wichteln: Wer vorne liegt, würfelt zuerst, die Besten bekommen Joker"],
    ["nebenbei", "Challenges in neuen Teams, Bierpong (jedes Paar eine Partie), einmal Flipcup, Bierdeckel-Flip"]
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
  // Rangliste -> Chaos-Wichteln: Reihenfolge nach Rang, Joker
  joker: [
    ["Tresor", "Platz 1", "Am Schluss das eigene Geschenk schützen: Es darf nicht mehr geklaut werden."],
    ["Extra-Wurf", "Platz 2 und 3", "Einmal zusätzlich würfeln, wann du willst."],
    ["Klau-Joker", "Letzter Platz", "Einmal ein Geschenk klauen, ohne zu würfeln."]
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
  leitung: ["Jan", "Rachel"],   // sehen im Handy die Spielleitung
  // Mitbringen: wählen die Gäste in der Umfrage (Schlüssel, Text, Plätze).
  // Jan und Rachel machen Fondue, Vorspeise und Dessert. Sind alle Plätze vergeben, bringt man nichts («nichts»).
  mitbringen: [
    ["apero", "Apéro mit Dip", 2],
    ["vorspeise", "Vorspeise", 1],
    ["dessert", "Dessert", 1],
    ["rotwein", "Rotwein", 2],
    ["weisswein", "Weisswein", 2],
    ["bier", "Bier", 2],
    ["em", "Espresso-Martini-Zutaten", 1]
  ],
  caquelons: 2,   // zusätzlich, freiwillig
  // Bierpong-Paare: jedes Paar spielt eine Partie, die zählt. Gegner werden am Abend ausgelost.
  bierpong: [["Jan", "Rachel"], ["Linus", "Leonie"], ["Noel", "Vanessa"], ["Michelle", "Jannic"], ["Sven", "Toni", "Samuel"], ["Marcel", "Patricia"]],
  punkte: { bierpong: 3, flipcup: 3 },
  // Bierdeckel-Flip in 3 Stufen: jede Person trägt die höchste geschaffte Stufe selbst ein, Punkte = Stufe (sofort)
  bierdeckel: "Bierdeckel über die Tischkante schieben, mit dem Handrücken hochschnippen und mit derselben Hand in der Luft fangen. Stufe 1: ein Deckel, Stufe 2: zwei übereinander, Stufe 3: drei übereinander. Pro Stufe 3 Versuche. Höchste geschaffte Stufe = Punkte (0 bis 3).",
  // Öffentlicher Schlüssel (RSA-OAEP, SHA-256). Der private liegt nur in ~/.friendsmas/privat.pem.
  schluessel: "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAoQH1uEUU2tWdDfUdCYUia+bQ3kF4nl5SAJzOdt+jtnDKiBIRIgzgFVlrOzOKEQjl65ajreM2kyfoWxSJrZHCjNGT9aeJOX1q7MFH6j9Nf5YLEMKWjYHgEdbGPYz0vIkkP7470XigD47eOXqCUlVhaKla07XFWFkgfpdb/8DbxNh8RnHB5upneoUbJZIH7lkI8qSuCVRpiK8Z8b3TBOkCUJhUbmmQ0PVhrmNXM5tmhy/uay+4M20dUlqxRw5oyA21mWg7O4YPeUOW/lVpwXGdzY7RfiDI8Aet1tSFuTof7h3S0rLTm5DZ4n3/heW9G1Swds/v/aAbYdlT97UPH6bgWwIDAQAB"
};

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
    dessert: `Ein Dessert für ${FM.gaeste.length} Personen (Rachel macht auch eines)`,
    nichts: "Nichts, es ist schon alles verteilt. Komm einfach mit deinem Wichtelgeschenk.",
    rotwein: fl(teilen(Math.ceil(rot * 2 / 3), "rotwein")) + " Rotwein",
    weisswein: fl(teilen(Math.ceil(weiss * 2 / 3), "weisswein")) + " Weisswein",
    bier: (n => `${n} Bier (z. B. ${Math.ceil(n / 6)} Sixpack${Math.ceil(n / 6) === 1 ? "" : "s"})`)(teilen(bier * 4, "bier")),
    em: `Zutaten für ${drinks} Espresso Martini: ${fl(Math.max(1, Math.ceil(drinks * 5 / 70)))} Vodka, ${fl(Math.max(1, Math.ceil(drinks * 3 / 70)))} Kaffeelikör (Kahlúa) und Zuckersirup`
  };
  return { wer, gesamt, proPerson, plaetze, caquelons: liste.filter(a => a.caquelon === "ja").map(a => a.name) };
};

// Wer welchen Joker hat (aus der fertigen Rangliste [{name, platz}])
// Essen: wer bringt was genau (Rachel: Vorspeise und Dessert, dazu die Apéro-Leute)
window.fmEssen = function (liste) {
  const r = liste.find(a => a.name === "Rachel") || {};
  const z = [["Vorspeise", "Rachel", r.vorspeise || ""], ["Dessert", "Rachel", r.dessert || ""]];
  for (const [k, t] of [["vorspeise", "Vorspeise"], ["dessert", "Dessert"], ["apero", "Apéro"]]) for (const a of liste.filter(a => a.bringt === k)) z.push([t, a.name, a.was || ""]);
  return z;
};

window.fmJoker = function (liste) {
  // Klau-Joker nur für die letzte Person der Würfel-Reihenfolge (bei Gleichstand: alphabetisch die letzte)
  const j = {}, letzte = liste[liste.length - 1];
  for (const e of liste) {
    if (e.platz === 1) j[e.name] = 0;
    else if (e.platz <= 3) j[e.name] = 1;
  }
  if (letzte && letzte.platz > 3) j[letzte.name] = 2;
  return j;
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
