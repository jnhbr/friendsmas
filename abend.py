"""Friendsmas: Bereitschafts-Check und Neustart des Spielstands vor dem Fest.

    ~/.friendsmas/venv/bin/python abend.py                  -> nur prüfen, ändert nichts
    ~/.friendsmas/venv/bin/python abend.py --neustart       -> zeigt, was gelöscht würde
    ~/.friendsmas/venv/bin/python abend.py --neustart --ja  -> Sicherung, dann Spielstand leeren

Der Neustart betrifft nur spiel/zustand (Punkte, Tipps, Antworten, Anwesenheit). Umfrage und Quiz bleiben.
Gibt nie Quizfragen aus.
"""
import json, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

from quiz import API_KEY, BASIS, GAESTE, ORDNER, antworten_laden, quiz_code

SAMMLUNGEN = ["dabei", "antworten", "tipps", "log", "befehle"]
HIER = Path(__file__).parent
LIVE = "https://jnhbr.github.io/friendsmas/"


def ruf(pfad, methode="GET", daten=None, zusatz=""):
    req = urllib.request.Request(f"{BASIS}/{pfad}?key={API_KEY}{zusatz}", method=methode,
                                 data=None if daten is None else json.dumps(daten).encode(),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=15) as r:
        return json.loads(r.read() or b"{}")


def spielstand():
    s = {"zustand": ruf("spiel/zustand")}
    for c in SAMMLUNGEN:
        s[c], seite = [], ""
        while True:   # Firestore liefert grosse Sammlungen seitenweise
            d = ruf(f"spiel/zustand/{c}", zusatz="&pageSize=300" + (f"&pageToken={seite}" if seite else ""))
            s[c] += d.get("documents", [])
            seite = urllib.parse.quote(d.get("nextPageToken", ""))
            if not seite:
                break
    return s


def wert(feld):
    return next(iter(feld.values())) if feld else None


def regel_erlaubt(bringt):
    """Schreibt nie: «jan» existiert, exists=false kann nicht zutreffen. 403 = Regel lehnt ab, 409 = erlaubt."""
    f = dict(name="Jan", wein="rot", bier="ja", em="ja", fragen="x", zeit="x", bringt=bringt)
    try:
        ruf("antworten/jan", "PATCH", {"fields": {k: {"stringValue": v} for k, v in f.items()}}, "&currentDocument.exists=false")
    except urllib.error.HTTPError as e:
        return e.code == 409
    return True


def pruefen():
    alles_gut = True

    def zeile(ok, text):
        nonlocal alles_gut
        alles_gut &= ok
        print("OK    " if ok else "OFFEN ", text)

    config = (HIER / "config.js").read_text()
    version = lambda t: (re.search(r'version: "(\d+)"', t) or [None, "?"])[1]
    with urllib.request.urlopen(f"{LIVE}config.js?t={time.time()}", timeout=15) as r:
        live = version(r.read().decode())
    zeile(live == version(config), f"App live: Version {live} (lokal {version(config)})")

    leute = list(antworten_laden())
    namen = {a["name"] for a in leute}
    fehlen = [g for g in GAESTE if g not in namen]
    zeile(not fehlen, f"Umfrage: {len(namen)} von {len(GAESTE)}" + (f", fehlt: {', '.join(fehlen)}" if fehlen else ""))

    plaetze = re.findall(r'\["(\w+)", "([^"]+)", (\d+)\]', config[config.index("mitbringen: ["):config.index("caquelons:")])
    frei = [f"{t} ({int(n) - b})" for k, t, n in plaetze if (b := sum(a.get("bringt") == k for a in leute)) < int(n)]
    zeile(not frei, "Mitbringen: alles vergeben" if not frei else "Mitbringen noch frei: " + ", ".join(frei))
    gesperrt = [t for k, t, _ in plaetze if not regel_erlaubt(k)]
    zeile(not gesperrt, "Umfrage lässt sich mit jeder Auswahl speichern" if not gesperrt else "Speichern scheitert bei: " + ", ".join(gesperrt))

    try:
        quiz = json.loads(ruf(f"quiz/{quiz_code()}")["fields"]["fragen"]["stringValue"])
        von = {f["von"] for f in quiz}
        zeile(von == namen and not fehlen, f"Quiz geladen: {len(quiz)} Fragen von {len(von)} Personen")
    except urllib.error.HTTPError:
        zeile(False, "Quiz noch nicht geladen (quiz.py)")

    s = spielstand()
    f = s["zustand"].get("fields", {})
    reste = {c: len(s[c]) for c in ("antworten", "tipps", "log", "befehle") if s[c]}
    spiel = [k for k in ("nr", "mnr", "bp", "fc", "deckel", "glasErgebnis", "geheim", "enthuellt") if wert(f.get(k))]
    zeile(not reste and not spiel, "Spielstand leer" if not reste and not spiel else f"Testdaten im Spielstand: {reste} {spiel} (Neustart nötig)")
    tv = next((d for d in s["dabei"] if d["name"].endswith("/_tv")), None)
    alt = time.time() - int(wert(tv["fields"]["at"])) / 1000 if tv else None
    zeile(bool(tv) and alt < 60, "TV-App läuft" if tv and alt < 60 else "TV-App meldet sich nicht (auf dem Fernseher öffnen)")
    da = [wert(d["fields"]["name"]) for d in s["dabei"] if not d["name"].endswith("/_tv")]
    print("INFO  ", f"Als dabei gezählt: {len(da)} ({', '.join(da)})")
    print("\nAlles bereit." if alles_gut else "\nNoch nicht alles bereit.")


def neustart(ja):
    s = spielstand()
    weg = [d["name"].split("/documents/friendsmas/2026/")[1] for c in SAMMLUNGEN for d in s[c] if not d["name"].endswith("/_tv")]
    print(f"Spielstand: {len(weg)} Einträge " + str({c: len(s[c]) for c in SAMMLUNGEN}))
    if not ja:
        print("Nichts gelöscht. Mit --ja ausführen.")
        return
    datei = ORDNER / f"spielstand-{time.strftime('%Y%m%d-%H%M%S')}.json"
    datei.write_text(json.dumps(s, ensure_ascii=False))
    print("Sicherung:", datei)
    for p in weg:
        ruf(p, "DELETE")
    anzahl = s["zustand"].get("fields", {}).get("anzahl", {"integerValue": "0"})
    ruf("spiel/zustand", "PATCH", {"fields": {"ansicht": {"stringValue": "lobby"}, "phase": {"stringValue": "lobby"}, "anzahl": anzahl}})
    rest = {c: len(n) for c, n in spielstand().items() if c in ("antworten", "tipps", "log", "befehle") and n}
    if rest:
        print("ACHTUNG, noch vorhanden:", rest)
        return
    print("Spielstand geleert. Jetzt die TV-App und die Handys neu öffnen, dann nochmals prüfen.")


if __name__ == "__main__":
    neustart("--ja" in sys.argv) if "--neustart" in sys.argv else pruefen()
