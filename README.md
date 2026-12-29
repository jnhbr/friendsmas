# Friendsmas

App für Friendsmas 2026 (Di 29.12.2026 bei Rachel und Jan): Umfrage vorab, Menü, Live-Spiel am Abend, TV-Anzeige.
Repo `jnhbr/friendsmas` (GitHub Pages, Branch `main`).

| Seite | Für wen |
|---|---|
| https://jnhbr.github.io/friendsmas/ | Gäste (Handy): Name antippen, Umfrage, Menü, mitspielen. Rachel und Jan sehen zusätzlich die **Spielleitung** |
| `tv.html#<quiz-code>` | Fernseher (TV-App «Friendsmas»): Anzeige und Spiel-Logik |
| https://jnhbr.github.io/friendsmas/uebersicht.html | Jan/Rachel: wer hat geantwortet, Einkauf, wer bringt was |

## Ablauf in der App
1. Name antippen. Gibt es schon eine Antwort (auch aus einem anderen Browser), geht es direkt ins Menü.
2. Umfrage: Wein (Farbe), Bier, Espresso Martini, **was man mitbringt** (Plätze in `config.js` → `mitbringen`, volle Plätze sind gesperrt, Caquelon freiwillig), zwei Quiz-Fragen über sich (Auswahl oder Schätzfrage).
3. Menü: Programm, «Das bringst du mit» (Menge live aus allen Antworten, `fmMengen` in `config.js`; Apéro-Leute tragen ein, was genau sie bringen, Rachel ihre Vorspeise und ihr Dessert, alle sehen die Liste «Essen: wer bringt was», `fmEssen`), «Deine Spiele» (Bierpong-Partner, Gegner, Flipcup-Team), Chaos-Wichteln, Angaben ändern.
4. Am Abend springt das Handy selbst ins Spiel (Musikquiz, Quizfragen, Schätzglas-Tipp).

## Spiel am Abend
Nur der TV schreibt `spiel/zustand`. Die Spielleitung schickt Befehle in `spiel/zustand/befehle`, der TV führt sie aus.
Ansichten: Start, Musikquiz (Musik), Quiz, Schätzglas (3/2/1),
Nebenspiele (Bierpong-Paare fix in `config.js`, Gegner und Flipcup-Teams auf Knopfdruck, Sieg je +3; Bierdeckel-Flip in 6 Stufen (1 bis 6 Deckel), 6 Leben insgesamt, jede Person tippt die höchste geschaffte Stufe 0–6, Punkte `fmDeckelPunkte`: ab Stufe 2 = 1, ab 4 = 2, 6 = 3), Rangliste (in 4 Schritten aufdecken), Wichteln (Wanderpokal für den Champion, Würfel-Reihenfolge nach Rang, keine Joker), Pause.
Handy-Menü: oben der nächste Programmpunkt, darunter Pulldowns (Das bringst du mit, Spiele mit allen Spielen des Abends, Programm, Chaos-Wichteln, Deine Angaben, Spielleitung); beim Öffnen der App (oder nach über 30 s im Hintergrund) sind alle Pulldowns zu.

Startseite (Start/Pause): Kopf mit Datum und nächstem Programmpunkt, QR-Code immer oben rechts, daneben ein gezeichneter Weihnachtsbaum (`BAUM`), rundherum eine Lichterkette (`lichterBauen`, Inhalt dafür eingerückt), darunter Kacheln (Gesamtwertung, Musikquiz, Quiz, Programm, Bierpong, Flipcup, Bierdeckel, Schätzglas, Chaos-Wichteln mit Würfelregeln kurz).
Fernbedienung: Pfeiltasten springen von Kachel zu Kachel. OK öffnet das Spiel der Kachel (Ansicht wechseln), bei Gesamtwertung und Programm die grosse Übersicht. Zurück führt zur Startseite, aber nie während einer laufenden Frage oder eines Songs. Fragen und Songs startet weiter die Spielleitung am Handy.
Der TV lädt neue Versionen selbst (prüft jede Minute `FM.version` in `config.js`, bei Änderungen hochzählen).
In anderen Ansichten zeigt der TV unten «Steht noch an» (nächster Programmpunkt, offene Partien, Bierdeckel, Musikquiz, Quiz).
Challenges sind gestrichen (24.12.); der alte Code dafür ist noch drin, aber nicht mehr erreichbar.
Quiz: richtig = 2 P., Schätzfrage 3/2/1 für die nächsten Tipps, Tempo zählt nicht. Das Quiz zählt über die Platzierung (10/8/6/5/4/3/2/1) in die Rangliste. Am Mac testen: `tv.html#code` im Browser, Pfeiltasten/Enter/Escape.

## Musikquiz (Musikspiel, eigenes Spiel)
Ein Song läuft höchstens 30 Sekunden (die Spielleitung pausiert ihn), alle tippen am Handy Interpret, Titel und Jahr: Jahr genau 2 P., bis 5 Jahre 1, über 20 Jahre daneben −1, Interpret 1, Titel 1 (`fmJahrPunkte`, `fmTextOk` grosszügig: Gross/Klein, Akzente, «The», Klammern, kleine Tippfehler, Alternativen `ka`/`ta` in der Songliste). Nach dem Auflösen kann die Spielleitung ✓/✗ pro Person umschalten, der Song läuft weiter (Pause/Weiterspielen/Weiter zu Song …). Testmodus mit 5 eigenen Songs (`test` in der Songliste). Log `musik_<nr>_<id>`.

Eingetipptes zählt auch ohne OK/Abgeben (Quiz und Musikquiz): Das Handy speichert es laufend mit `entwurf: true`. Der TV wertet Entwürfe, zählt sie aber nicht als «hat geantwortet», damit die Runde nicht mitten im Tippen schliesst.

Zeit um (Quiz: `zu`, Musikquiz: `mZu`): Die Antworten schliessen, aufgelöst wird erst, wenn die Spielleitung «Auflösen» drückt. Bei Störungen kann sie die Frage «nochmals öffnen (ohne Zeitlimit)» (`frageOeffnen`/`musikOeffnen`, `dauer: 0` bzw. `mOhneZeit`).

Ab dem ersten Quizstart ist der Gesamtstand verdeckt (`geheim`): Kachel Gesamtwertung und Quiz-Stand zeigen nichts, der Quiz-Zwischenstand wird übersprungen, nach der letzten Frage geht es direkt zur Rangverkündigung. Diese deckt Schritt für Schritt auf (`rlSchritte`): Plätze ab 4, dann 3, 2 und 1, jeweils mit Trommelwirbel (WebAudio, ohne Dateien); beim Champion kommen Pokal, Tusch und Konfetti. Ganz aufgedeckt ist der Stand wieder sichtbar; die Spielleitung kann ihn auch von Hand verdecken oder zeigen.

Spotify-Mini-Player: Oben auf der TV-Startseite (zwischen Titel und Baum) zeigt ein Player Cover, Titel und Interpret, dazu ⏮ ⏯ ⏭ für die Fernbedienung.
- **Ab TV-App 1.3 direkt auf der Box, ohne Handy:** `FMApp.musikStand()` (alle 2 s) liest die Spotify-Sitzung der Box, `FMApp.musikTaste()` steuert sie. Für Titel und Cover braucht die App den Benachrichtigungszugriff (Dienst `MusikZugriff`), einmalig nach dem Installieren: `adb shell cmd notification allow_listener ch.friendsmas.tv/ch.friendsmas.tv.MusikZugriff`. Ohne diesen Zugriff funktionieren die Knöpfe als Medientasten, es steht nur «Musik auf der TV-Box».
- **Reserve über das Handy** (ältere TV-App oder Musik auf einem anderen Gerät): Das Handy der Spielleitung fragt alle 15 s `/me/player` ab und schickt `spJetzt` (nie während eines Musikquiz-Songs), aber nur, solange Friendsmas dort offen ist. Die Knöpfe schreiben `spWunsch`, dieses Handy führt ihn aus. Mit TV-App 1.3 gilt eine Handymeldung höchstens 60 s (das Handy meldet sich alle 40 s); reagiert kein Handy innert 4 s, wird sie verworfen und ⏯ öffnet Spotify auf der Box.
- Läuft nichts, öffnet ⏯ die Spotify-App (`FMApp.spotifyOeffnen()`). In der Spielleitung gibt es einen Mini-Player (zurück, Play/Pause, weiter, «Auf TV-Box spielen»).

Gesamtwertung (`abendpunkte`, `punkteNachArt` in tv.html): Quiz und Musikquiz zählen nach Platz (`QUIZ_PLATZ` 5/4/4/3/3/2/2/1/1, danach 0), alles andere mit den Rohpunkten (Glas 3/2/1, Bierpong und Flipcup 3 pro Sieg, Bierdeckel 0–3).
Songliste: `~/.friendsmas/songs.json` (30 Songs, 20 geplant, nicht im Repo) → `python3 musik_bauen.py` → `musik.js` (Titel/Jahre nur verschleiert).
Spotify: Spielleitung verbindet sich per PKCE (ohne Secret) mit Jans Konto (Premium nötig). Client-ID in `config.js` → `spotifyId` oder einmal im Panel eintragen.
Redirect-URI in der Spotify-App genau `https://jnhbr.github.io/friendsmas/`. Abspielen auf dem gewählten Spotify-Connect-Gerät (am besten Lautsprecher, nicht die TV-Box: Spotify würde sich dort in den Vordergrund schieben).
Ohne Spotify: Notfallknöpfe «Titel zeigen» und «ohne Spotify starten».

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

## Vor dem Fest: Check und Neustart (macht Claude, kein Knopf in der App)

    ~/.friendsmas/venv/bin/python abend.py                  # nur prüfen
    ~/.friendsmas/venv/bin/python abend.py --neustart       # zeigt, was gelöscht würde
    ~/.friendsmas/venv/bin/python abend.py --neustart --ja  # Sicherung nach ~/.friendsmas, dann Spielstand leeren

Ab Mo 28.12. (nach der Umfragefrist): `quiz.py` lädt alle Fragen. Di 29.12. vor 17 Uhr, wenn Jan es sagt: Neustart, TV-App und Handys neu öffnen (sie merken sich Antworten, solange sie offen sind), nochmals prüfen.
Anwesenheit: `spiel/zustand/dabei` füllt sich, sobald jemand die App öffnet; daraus lost der TV die Flipcup-Teams. Alle 13 sollten kommen, Abweichungen ändert Claude dort.

## TV-App (Google-TV-Box am Wohnzimmer-TV)
Quellen in `tv-app/` (WebView, Vollbild, Bildschirm bleibt an, Banner für den Startbildschirm). Bauen und installieren:

    tv-app/build.sh                                  # -> ~/.friendsmas/Friendsmas.apk (Schlüssel in ~/.friendsmas)
    adb connect 192.168.1.24:5555 && adb install -r ~/.friendsmas/Friendsmas.apk
