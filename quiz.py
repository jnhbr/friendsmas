"""Friendsmas: Quiz-Fragen entschlüsseln, mischen und für die TV-App bereitstellen.

Aufruf (Umgebung mit cryptography liegt in ~/.friendsmas/venv):
    ~/.friendsmas/venv/bin/python quiz.py --pruefen   -> nur zählen (wer fehlt, wie viele Fragen)
    ~/.friendsmas/venv/bin/python quiz.py             -> Fragen hochladen, gibt den Quiz-Code aus

Die Fragen werden NIE im Terminal ausgegeben, damit Jan und Rachel sie nicht sehen.
Sie liegen danach im Klartext unter friendsmas/2026/quiz/<code> (Code mind. 20 Zeichen, nicht auflistbar).
Der Code steckt in der TV-App (Adresse tv.html#<code>).
"""
import base64, json, random, secrets, string, sys, time, urllib.request
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ORDNER = Path.home() / ".friendsmas"
API_KEY = "AIzaSyCHfZYxqHgmmssIg7gjyxZbL5tSijIF_IU"
BASIS = "https://firestore.googleapis.com/v1/projects/meine-r/databases/(default)/documents/friendsmas/2026"
GAESTE = ["Jan", "Jannic", "Leonie", "Linus", "Marcel", "Michelle", "Noel", "Patricia", "Rachel", "Samuel", "Sven", "Toni", "Vanessa"]


def antworten_laden():
    with urllib.request.urlopen(f"{BASIS}/antworten?pageSize=100&key={API_KEY}") as r:
        daten = json.load(r)
    for doc in daten.get("documents", []):
        yield {k: v.get("stringValue") for k, v in doc["fields"].items() if "stringValue" in v}


def entschluesseln(blob, privat):
    b = json.loads(blob)
    aes = privat.decrypt(base64.b64decode(b["k"]), padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
    return json.loads(AESGCM(aes).decrypt(base64.b64decode(b["iv"]), base64.b64decode(b["c"]), None))


def vorbereiten(f, von):
    f = dict(f, von=von)
    f.setdefault("typ", "auswahl")
    if f["typ"] == "auswahl":  # Antworten mischen, richtige mitführen
        richtig = f["antworten"][f["richtig"]]
        random.shuffle(f["antworten"])
        f["richtig"] = f["antworten"].index(richtig)
    return f


def mischen(fragen):
    """Zufällige Reihenfolge, zwei Fragen derselben Person nie direkt hintereinander."""
    for _ in range(2000):
        random.shuffle(fragen)
        if all(fragen[i]["von"] != fragen[i + 1]["von"] for i in range(len(fragen) - 1)):
            break
    return fragen


def quiz_code():
    datei = ORDNER / "quiz-code.txt"
    if datei.exists():
        return datei.read_text().strip()
    code = "".join(secrets.choice(string.ascii_letters + string.digits) for _ in range(24))
    datei.write_text(code)
    return code


def hochladen(code, fragen):
    body = json.dumps({"fields": {
        "fragen": {"stringValue": json.dumps(fragen, ensure_ascii=False)},
        "erstellt": {"integerValue": str(int(time.time() * 1000))},
    }}).encode()
    req = urllib.request.Request(f"{BASIS}/quiz/{code}?key={API_KEY}", data=body, method="PATCH",
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req) as r:
        r.read()


def main():
    privat = serialization.load_pem_private_key((ORDNER / "privat.pem").read_bytes(), password=None)
    fragen, leute, fehler = [], [], []
    for a in antworten_laden():
        try:
            for f in entschluesseln(a["fragen"], privat):
                fragen.append(vorbereiten(f, a["name"]))
            leute.append(a["name"])
        except Exception as e:  # noqa: BLE001
            fehler.append(f"{a.get('name')}: {type(e).__name__}")
    schaetz = sum(1 for f in fragen if f["typ"] == "schaetzen")
    print(f"{len(leute)} von {len(GAESTE)} Personen, {len(fragen)} Fragen ({schaetz} Schätzfragen).")
    fehlen = [g for g in GAESTE if g not in leute]
    if fehlen:
        print("Fehlen noch:", ", ".join(fehlen))
    for f in fehler:
        print("Nicht lesbar:", f)
    if "--pruefen" in sys.argv:
        return
    code = quiz_code()
    hochladen(code, mischen(fragen))
    print("Hochgeladen. TV-Adresse: https://jnhbr.github.io/friendsmas/tv.html#" + code)


if __name__ == "__main__":
    main()
