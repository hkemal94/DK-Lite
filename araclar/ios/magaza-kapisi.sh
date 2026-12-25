#!/bin/sh
# Mağaza paketi deneme kimliğiyle çıkamaz (docs/ios.md). Xcode bunu her derlemenin başında çalıştırır; yalnız telefon için
# paket çıkarılırken (Archive) bakar, simülatörü ve düz derlemeyi durdurmaz.
[ "$ACTION" = install ] && [ "$PLATFORM_NAME" = iphoneos ] || exit 0
DENEME=3940256099942544 # Google'ın deneme yayıncısı
if echo "$ADMOB_UYGULAMA_KIMLIGI" | grep -q "$DENEME" || grep -rqs "$DENEME" "$SRCROOT/App/public"; then
  echo "error: MAGAZA KAPISI: pakette Google'ın DENEME reklam kimliği var. Gerçek iPhone AdMob kimlikleri girilmeden mağaza paketi çıkmaz (docs/ios.md)."
  exit 1
fi
echo "$ADMOB_UYGULAMA_KIMLIGI" | grep -Eq '^ca-app-pub-[0-9]+~[0-9]+$' || { echo "error: MAGAZA KAPISI: AdMob uygulama kimliği yok"; exit 1; }
