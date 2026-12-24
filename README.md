# Friendsmas

Anmeldeformular für Friendsmas 2026 (Di 29.12.2026 bei Jan und Rachel).
Live: https://jnhbr.github.io/friendsmas/ · Übersicht: https://jnhbr.github.io/friendsmas/uebersicht.html · Repo `jnhbr/friendsmas` (GitHub Pages, Branch `main`)

## Was die Gäste angeben
- Name (aus der Gästeliste in `config.js`)
- Wein: Rot / Weiss / Beides / Kein Wein · Bier ja/nein · Espresso Martini ja/nein
- Zwei Kahoot-Fragen **über sich selbst** (aus Ich-Sicht, z. B. «Wie viele Fussballshirts habe ich?») mit 2–4 Antworten und markierter richtiger Antwort. Frage max. 105 Zeichen, weil `kahoot.py` den Namen davorsetzt («Jan: …», Kahoot-Grenze 120); Antwort max. 75

Nochmals senden ersetzt die eigenen Angaben (Dokument-ID = Name).

## Daten
Firestore im Projekt **meine-r** unter `friendsmas/2026/antworten/<name>`. Regeln im gemeinsamen
`~/Desktop/Claude/Projekte/pflanzis/firestore.rules` (Block «Friendsmas»: nur Gästeliste, nur bekannte Felder, kein Löschen).
Deploy: `firebase deploy --only firestore:rules --project meine-r` im Pflanzis-Ordner.

## Kahoot-Fragen geheim
Die Fragen werden im Browser verschlüsselt (AES-GCM, Schlüssel mit RSA-OAEP des öffentlichen Schlüssels in `config.js`).
Der private Schlüssel liegt **nur** in `~/.friendsmas/privat.pem` (nie ins Repo). Die Übersicht zeigt nur Getränke.

Kahoot-Datei bauen (gibt die Fragen nie im Terminal aus):

    ~/.friendsmas/venv/bin/python kahoot.py --pruefen   # nur zählen
    ~/.friendsmas/venv/bin/python kahoot.py             # -> ~/.friendsmas/Friendsmas_Kahoot.xlsx

Reihenfolge gemischt, zwei Fragen derselben Person nie hintereinander, 20 s pro Frage.
Aufbau wie die Kahoot-Vorlage (Kopf Zeile 8, Fragen ab Zeile 9, Spalten B–H); Import in Kahoot noch nicht getestet.
Kahoot gratis = max. 10 Spielende, für 13 braucht es Kahoot!+.
