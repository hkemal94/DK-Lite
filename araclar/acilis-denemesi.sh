#!/usr/bin/env bash
# Mağaza paketini (küçültülmüş, R8) çalışan emülatörde açar; çökerse ya da oyun çizilmezse hata verir
# (24 Aralık 2026; tasarım belgesi 1.21). Emülatörü .github/workflows/acilis-denemesi.yml açar.
#   bash araclar/acilis-denemesi.sh <paket.apks> <bundletool.jar> <çıktı klasörü>
# Üç açılış: ilk (yeni kurulum), kapatıp ikinci, uçak modunda. Her birinde: süreç yaşıyor mu, günlükte çökme var mı,
# ekranda oyunun yazısı var mı; ekran görüntüsü ve günlük çıktı klasörüne.
set -uo pipefail
APKS=$1; BUNDLETOOL=$2; CIKTI=$3
UYGULAMA=company.kems.dklite
mkdir -p "$CIKTI"
hata=0
sorun() { echo "::error::$1"; hata=1; }

# Yeni açılmış emülatör bir süre kendi işlerini yapar; o sırada her uygulama "yanıt vermiyor"a düşebilir. Yük inene kadar
# beklenir (en çok 5 dakika). Android'in ilk tam ekran uyarısı ("Viewing full screen") oyunun üstünü örter; okunmuş sayılır.
for i in $(seq 1 30); do
  yuk=$(adb shell cat /proc/loadavg | cut -d' ' -f1)
  echo "yük: $yuk"
  awk "BEGIN{exit !($yuk < 2)}" && break
  sleep 10
done
adb shell settings put secure immersive_mode_confirmations confirmed
adb root > /dev/null 2>&1; adb wait-for-device # yalnız "yanıt vermiyor" kaydını (/data/anr) okuyabilmek için
java -jar "$BUNDLETOOL" install-apks --apks="$APKS" || { sorun "paket kurulamadı"; exit 1; }
adb shell dumpsys package "$UYGULAMA" | grep -m2 -E "versionName|versionCode"
adb shell dumpsys webviewupdate | grep -m1 "Current WebView"

ac() { # ad, bekleme (sn)
  local ad=$1 sure=$2 ilk son
  echo "== $ad"
  adb shell am force-stop "$UYGULAMA"
  sleep 2
  adb logcat -b all -c || true
  adb shell am start -W -n "$UYGULAMA/.MainActivity"
  sleep 5
  ilk=$(adb shell pidof "$UYGULAMA" | tr -d '\r')
  sleep "$sure"
  son=$(adb shell pidof "$UYGULAMA" | tr -d '\r')
  adb exec-out screencap -p > "$CIKTI/$ad.png"
  adb logcat -b main,system,crash -d > "$CIKTI/$ad.log"
  if [ -z "$ilk" ] || [ "$ilk" != "$son" ]; then sorun "$ad: uygulama yaşamıyor (5. sn: '${ilk}', son: '${son}')"; fi
  if grep -E "FATAL EXCEPTION|Fatal signal|Process $UYGULAMA .*has died|ANR in $UYGULAMA" "$CIKTI/$ad.log" | grep -q .; then
    if grep -qE "Process: $UYGULAMA|Process $UYGULAMA .*has died|ANR in $UYGULAMA|pid: .*$UYGULAMA" "$CIKTI/$ad.log"; then
      sorun "$ad: günlükte çökme var"
      grep -A25 -E "FATAL EXCEPTION|Fatal signal" "$CIKTI/$ad.log" | head -60
    fi
  fi
  if grep -q "ANR in $UYGULAMA" "$CIKTI/$ad.log"; then
    adb shell 'cat $(ls -t /data/anr/* | head -1)' > "$CIKTI/$ad.anr.txt" 2>/dev/null
    grep -E "Reason: |Load: " "$CIKTI/$ad.log" | head -3
    awk '/^"main"/{p=1} p{print} p&&/^$/{exit}' "$CIKTI/$ad.anr.txt" | head -45
  fi
  # Oyunun yazısı ekranda mı (tarayıcının içindeki yazılar erişilebilirlik ağacında görünür).
  local yazi=""
  for _ in 1 2 3; do
    adb shell uiautomator dump /sdcard/ekran.xml > /dev/null 2>&1
    adb shell cat /sdcard/ekran.xml > "$CIKTI/$ad.xml" 2>/dev/null
    yazi=$(grep -oE 'text="(How to play|Play|Levels|Daily Level|Nasıl oynanır|Başla)"' "$CIKTI/$ad.xml" | head -3 | tr '\n' ' ')
    [ -n "$yazi" ] && break
    sleep 5
  done
  if [ -n "$yazi" ]; then echo "$ad: ekranda $yazi"; else sorun "$ad: oyunun yazısı ekranda yok"; fi
}

ac 1-ilk-acilis 45
ac 2-ikinci-acilis 40
adb shell cmd connectivity airplane-mode enable
sleep 3
ac 3-ucak-modu 40
adb shell cmd connectivity airplane-mode disable
[ "$hata" = 0 ] && echo "Üç açılış da temiz"
exit "$hata"
