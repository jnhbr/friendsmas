#!/bin/bash
# Baut Friendsmas.apk für die Google-TV-Box. Ergebnis: ~/.friendsmas/Friendsmas.apk
# Installieren: adb connect 192.168.1.24:5555 && adb install -r ~/.friendsmas/Friendsmas.apk
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
export PATH="$JAVA_HOME/bin:$PATH"
SDK=~/Library/Android/sdk; BT=$SDK/build-tools/34.0.0; JAR=$SDK/platforms/android-34/android.jar
G=~/.friendsmas; B=$G/tv-build
rm -rf "$B"; mkdir -p "$B/gen/ch/friendsmas/tv" "$B/classes"
CODE=$(cat "$G/quiz-code.txt")
printf 'package ch.friendsmas.tv;\nfinal class Adresse { static final String URL = "https://jnhbr.github.io/friendsmas/tv.html?app=1#%s"; }\n' "$CODE" > "$B/gen/ch/friendsmas/tv/Adresse.java"
"$BT/aapt2" compile --dir res -o "$B/res.zip"
"$BT/aapt2" link -o "$B/basis.apk" -I "$JAR" --manifest AndroidManifest.xml "$B/res.zip" --java "$B/gen"
javac -nowarn -source 8 -target 8 -bootclasspath "$JAR" -d "$B/classes" $(find src "$B/gen" -name '*.java') 2>&1 | grep -v "^warning\|^Note\|^1 warning" || true
"$BT/d8" --lib "$JAR" --min-api 21 --output "$B" $(find "$B/classes" -name '*.class')
cp "$B/basis.apk" "$B/roh.apk"; (cd "$B" && zip -qj roh.apk classes.dex)
"$BT/zipalign" -f 4 "$B/roh.apk" "$B/ausgerichtet.apk"
if [ ! -f "$G/tv.keystore" ]; then
  head -c 24 /dev/urandom | base64 | tr -dc 'A-Za-z0-9' > "$G/tv-keystore-pass.txt"; chmod 600 "$G/tv-keystore-pass.txt"
  keytool -genkeypair -keystore "$G/tv.keystore" -alias friendsmas -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$(cat "$G/tv-keystore-pass.txt")" -dname "CN=Friendsmas" >/dev/null 2>&1
fi
"$BT/apksigner" sign --ks "$G/tv.keystore" --ks-pass "file:$G/tv-keystore-pass.txt" --out "$G/Friendsmas.apk" "$B/ausgerichtet.apk"
echo "Fertig: $G/Friendsmas.apk"
