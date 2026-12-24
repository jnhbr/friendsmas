# Baut musik.js aus der Songliste (~/.friendsmas/songs.json, nicht im Repo).
# Titel und Jahre werden nur verschleiert (Base64), damit niemand sie auf einen Blick im Quelltext sieht.
import base64, json, os
q = os.path.expanduser("~/.friendsmas/songs.json")
d = json.load(open(q, encoding="utf-8"))
b = base64.b64encode(json.dumps(d, ensure_ascii=False).encode()).decode()
open(os.path.join(os.path.dirname(__file__), "musik.js"), "w").write(
  "// Jahrgang: Songliste, gebaut mit musik_bauen.py (bitte nicht von Hand ändern)\n"
  f'window.FM_MUSIK = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob("{b}"), c => c.charCodeAt(0))));\n')
print(len(d["songs"]), "Songs,", d["geplant"], "geplant")
