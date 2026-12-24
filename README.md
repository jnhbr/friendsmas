# Friendsmas

App für Friendsmas 2026 (Di 29.12.2026 bei Jan und Rachel): Umfrage vorab, Menü, Live-Spiel am Abend, TV-Anzeige.
Repo `jnhbr/friendsmas` (GitHub Pages, Branch `main`).

| Seite | Für wen |
|---|---|
| https://jnhbr.github.io/friendsmas/ | Gäste (Handy): Name antippen, Umfrage, Menü, mitspielen. Jan und Rachel sehen zusätzlich die **Spielleitung** |
| `tv.html#<quiz-code>` | Fernseher (TV-App «Friendsmas»): Anzeige und Spiel-Logik |
| https://jnhbr.github.io/friendsmas/uebersicht.html | Jan/Rachel: wer hat geantwortet, Einkauf, wer bringt was |

## Ablauf in der App
1. Name antippen. Gibt es schon eine Antwort (auch aus einem anderen Browser), geht es direkt ins Menü.
2. Umfrage: Wein (Farbe), Bier, Espresso Martini, **was man mitbringt** (Plätze in `config.js` → `mitbringen`, volle Plätze sind gesperrt, Caquelon freiwillig), zwei Quiz-Fragen über sich (Auswahl oder Schätzfrage).
3. Menü: Programm, «Das bringst du mit» (Menge live aus allen Antworten, `fmMengen` in `config.js`), «Deine Spiele» (Bierpong-Partner, Gegner, Flipcup-Team), Chaos-Wichteln, Angaben ändern.
4. Am Abend springt das Handy selbst ins Spiel (Quizfragen, Team der Challenge, Schätzglas-Tipp).

## Spiel am Abend
Nur der TV schreibt `spiel/zustand`. Die Spielleitung schickt Befehle in `spiel/zustand/befehle`, der TV führt sie aus.
Ansichten: Start (QR-Code), Quiz, Challenge (Teams, Timer, Plätze 4/3/2/1), Schätzglas (3/2/1),
Nebenspiele (Bierpong-Paare fix in `config.js`, Gegner und Flipcup-Teams auf Knopfdruck, Sieg je +3; Bierdeckel-Flip: alle tragen den besten Versuch selbst ein, Auswertung 3/2/1), Rangliste (in 4 Schritten aufdecken), Wichteln (Wanderpokal, Würfel-Reihenfolge nach Rang, Joker `FM.joker`), Pause.
In der TV-App (`?app=1`) steuert die Fernbedienung nichts.
Unten zeigt der TV immer «Steht noch an» (nächster Programmpunkt, offene Bierpong-Partien, Flipcup, Schätzglas, Quiz).
Quiz: richtig = 2 P., Schätzfrage 3/2/1 für die nächsten Tipps, Tempo zählt nicht. Das Quiz zählt über die Platzierung (10/8/6/5/4/3/2/1) in die Rangliste. Am Mac testen: `tv.html#code`, Tasten 1–6, Leertaste.

## Daten
Firestore im Projekt **meine-r** unter `friendsmas/2026/…` (antworten, quiz/<code>, spiel/zustand + Unter-Sammlungen).
Regeln im gemeinsamen `~/Desktop/Claude/Projekte/pflanzis/firestore.rules` (Block «Friendsmas»).
Deploy: `firebase deploy --only firestore:rules --project meine-r` im Pflanzis-Ordner (alle Blöcke behalten).

## Quiz-Fragen geheim
Die Fragen werden im Browser verschlüsselt (AES-GCM + RSA-OAEP, öffentlicher Schlüssel in `config.js`).
Der private Schlüssel liegt **nur** in `~/.friendsmas/privat.pem`. Nach der Frist lädt Claude das Quiz hoch (gibt die Fragen nie aus):

    ~/.friendsmas/venv/bin/python quiz.py --pruefen   # nur zählen, wer fehlt
    ~/.friendsmas/venv/bin/python quiz.py             # mischen, hochladen unter quiz/<code>

Der Code steht in `~/.friendsmas/quiz-code.txt` und steckt in der TV-App. Neu hochladen ersetzt das Quiz, die App muss nicht neu gebaut werden.

## TV-App (Google-TV-Box am Wohnzimmer-TV)
Quellen in `tv-app/` (WebView, Vollbild, Bildschirm bleibt an, Banner für den Startbildschirm). Bauen und installieren:

    tv-app/build.sh                                  # -> ~/.friendsmas/Friendsmas.apk (Schlüssel in ~/.friendsmas)
    adb connect 192.168.1.24:5555 && adb install -r ~/.friendsmas/Friendsmas.apk
