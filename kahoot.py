"""Friendsmas: Kahoot-Fragen entschlüsseln und als Kahoot-Importdatei (.xlsx) speichern.

Aufruf (Umgebung mit openpyxl + cryptography liegt in ~/.friendsmas/venv):
    ~/.friendsmas/venv/bin/python kahoot.py            -> ~/.friendsmas/Friendsmas_Kahoot.xlsx
    ~/.friendsmas/venv/bin/python kahoot.py --pruefen  -> nur zählen, nichts schreiben

Die Fragen werden NIE im Terminal ausgegeben, damit Jan und Rachel sie nicht sehen.
"""
import base64, json, random, sys, urllib.request
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ORDNER = Path.home() / ".friendsmas"
API_KEY = "AIzaSyCHfZYxqHgmmssIg7gjyxZbL5tSijIF_IU"
URL = ("https://firestore.googleapis.com/v1/projects/meine-r/databases/(default)/documents/"
       "friendsmas/2026/antworten?pageSize=100&key=" + API_KEY)
ZEIT = 20  # Sekunden pro Frage


def antworten_laden():
    with urllib.request.urlopen(URL) as r:
        daten = json.load(r)
    for doc in daten.get("documents", []):
        f = doc["fields"]
        yield {k: v.get("stringValue") for k, v in f.items() if "stringValue" in v}


def entschluesseln(blob, privat):
    b = json.loads(blob)
    aes = privat.decrypt(base64.b64decode(b["k"]), padding.OAEP(
        mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
    roh = AESGCM(aes).decrypt(base64.b64decode(b["iv"]), base64.b64decode(b["c"]), None)
    return json.loads(roh)


def mischen(fragen):
    """Zufällige Reihenfolge, zwei Fragen derselben Person nie direkt hintereinander."""
    for _ in range(500):
        random.shuffle(fragen)
        if all(fragen[i]["von"] != fragen[i + 1]["von"] for i in range(len(fragen) - 1)):
            return fragen
    return fragen


def xlsx_schreiben(fragen, ziel):
    from openpyxl import Workbook
    from openpyxl.styles import Font
    wb = Workbook()
    ws = wb.active
    ws.title = "Sheet1"
    # Aufbau wie die offizielle Kahoot-Vorlage: Kopf in Zeile 8, Fragen ab Zeile 9, Spalten B–H
    ws["B2"] = "Friendsmas 2026 – Kahoot"
    ws["B2"].font = Font(bold=True, size=14)
    kopf = ["Question - max 120 characters", "Answer 1 - max 75 characters", "Answer 2 - max 75 characters",
            "Answer 3 - max 75 characters", "Answer 4 - max 75 characters",
            "Time limit (sec) – 5, 10, 20, 30, 60, 90, 120, or 240 secs", "Correct answer(s) - choose at least one"]
    for j, t in enumerate(kopf):
        ws.cell(row=8, column=2 + j, value=t).font = Font(bold=True)
    for i, f in enumerate(fragen):
        z = 9 + i
        ws.cell(row=z, column=1, value=i + 1)
        ws.cell(row=z, column=2, value=(f["von"] + ": " + f["frage"])[:120])
        for j in range(4):
            a = f["antworten"][j] if j < len(f["antworten"]) else None
            ws.cell(row=z, column=3 + j, value=a[:75] if a else None)
        ws.cell(row=z, column=7, value=ZEIT)
        ws.cell(row=z, column=8, value=str(f["richtig"] + 1))
    wb.save(ziel)


def main():
    privat = serialization.load_pem_private_key((ORDNER / "privat.pem").read_bytes(), password=None)
    fragen, leute, fehler = [], [], []
    for a in antworten_laden():
        try:
            for f in entschluesseln(a["fragen"], privat):
                f["von"] = a["name"]
                fragen.append(f)
            leute.append(a["name"])
        except Exception as e:  # noqa: BLE001
            fehler.append(f"{a.get('name')}: {type(e).__name__}")
    print(f"{len(leute)} Personen, {len(fragen)} Fragen entschlüsselt.")
    for f in fehler:
        print("Nicht lesbar:", f)
    if "--pruefen" in sys.argv:
        return
    ziel = ORDNER / "Friendsmas_Kahoot.xlsx"
    xlsx_schreiben(mischen(fragen), ziel)
    print("Gespeichert:", ziel)


if __name__ == "__main__":
    main()
