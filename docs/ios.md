# DK Lite · iPhone

25 Aralık 2026 (Kemal: "Oyunu iOS'a da çıkarmamız lazım"; önce DK Lite, sonra öbür oyunlar aynı kalıpla). Bu belge projenin nasıl
derlendiğini, denendiğini ve öbür oyunlara nasıl taşınacağını anlatır.

**Durum:** oyun iPhone simülatöründe çalışıyor. Apple hesabı, imza ve gerçek reklam kimliği yok; mağaza paketi üretilmez.

## Nasıl derlenir

Bizim bilgisayarda değil, GitHub'ın Mac'inde: `.github/workflows/ios-denemesi.yml` ("iPhone denemesi"). İlgili dosya değişince
kendiliğinden, istenince elle (Actions → iPhone denemesi → Run workflow). Mac'i olan biri için sıra:

1. `npm ci`
2. `npm run build:ios`: oyunun web dosyaları, iPhone ayarıyla (`.env.ios`)
3. `npm run ios:hazirla`: dosyaları projeye koyar, sürüm ve kimlikleri yazar
4. Xcode'da `ios/App/App.xcodeproj`

Xcode **26.3** (iOS 26.2 SDK) kullanılıyor; App Store yükleme için Xcode 26 ve iOS 26 SDK istiyor
(https://developer.apple.com/news/upcoming-requirements/). En düşük iOS **16** (Capacitor 9'un sınırı). CocoaPods yok;
eklentiler Swift Package Manager ile gelir, sürümleri `Package.resolved` sabitler.

## Tek kaynak

| Ne | Nereden |
|---|---|
| Paket kimliği | `capacitor.config.json` (Android'le aynı olmazsa durur) |
| Sürüm, yapı numarası | `android/app/build.gradle` |
| Telefondaki ad | `android/app/src/main/res/values/strings.xml` |
| Simge | `araclar/ikon-kaynak/` → `araclar/ikon-uret.py` (1024, saydamsız) |
| Açılış ekranı | Android'in `acilis_simgesi.png`'si, aynı mor |
| Reklam uygulama kimliği | `.env.ios` |

Ekran yalnız dik, yalnız iPhone (iPad hedefi yok).

## Android'den farklar

- **Geri tuşu** iPhone'da yok; kod sessizce atlar. "Çıkmak istiyor musun?" sorusu iPhone'da hiç çıkmaz.
- **Başka müzik:** `MuzikBilgisiPlugin.swift`. Oyunun sesi "ambient": sessiz anahtarına uyar, çalan müziği kesmez. Reklam
  kütüphanesinin ses ayarını değiştirmesi de kapalı.
- **Titreşim:** iPhone'un tarayıcısında yok; `TitresimPlugin.swift` Android'dekiyle aynı deseni çalar. Gücü `DENEME`.
- **Dokunuş:** iPhone'un tarayıcısı ilk dokunuşu bazen boşa götürüyordu (iki simülatörde 32 açılışın 5'i); iPhone paketinde
  düğmenin tıklamasını oyun kendisi verir (`src/main.ts`).
- **Dil:** `Info.plist`'teki dil listesi olmasa Türkçe iPhone'da oyun İngilizce açılırdı.

## Reklam ve izin

- Bütün kimlikler Google'ın herkese açık **deneme** kimliği (`DENEME`). `araclar/ios/magaza-kapisi.sh`, deneme kimliği varken
  mağaza paketini (Archive) durdurur; iş akışı bunu her seferinde sınar.
- Gerçek kimlikler gelince: `.env.ios`'ta `IOS_ADMOB_UYGULAMA` ve `.env.magaza`'daki gibi `VITE_REKLAM=gercek` ile dört
  `VITE_ADMOB_ODUL_…`; kodda değişen yok. `package.json` → `build:ios` ve `reklam-denetimi.mjs` buna göre güncellenir.
- **ATT penceresi yok**, `NSUserTrackingUsageDescription` eklenmez. Pencereyi ancak şunlar açar: kodun
  `requestTrackingAuthorization` çağırması (çağırmıyor) ya da AdMob'da "IDFA açıklama mesajı" yayımlanması (yayımlanmamalı).
  O yazı olmadan pencere istenirse iOS uygulamayı kapatır. Google'ın yayıncı birinci taraf kimliği kapalı (`AppDelegate.swift`;
  AdMob eklentisinde bu ayar yok).
- Avrupa onayı (UMP) Android'deki gibi çalışır.

## Deneme

Her pakette, Android'deki kural gibi: yeşil olmadan paket yok. İki simülatör: küçük ekranlı iPhone SE (iOS 18.6) ve iPhone 17
(iOS 26.2). Sıra: ilk açılış ve dokunuş; Türkçe telefon; internetsiz açılış; art arda 10 açılışta ilk
dokunuş; bir bölüm baştan sona, arada arka plan ve yan
çevirme; ödüllü reklam (Android'le aynı akış); en son oyun bilerek çökertilip denemenin çökmeyi gördüğü sınanır.

Dokunuşları Apple'ın kendi deneme aracı yapar (`Deneme/Surucu.swift`). Oyunun sayfası yalnız simülatör derlemesinde bulunan bir
kapıdan okunur (`DenemeKapisi.swift`); telefon paketine girmediği denetlenir.

Simülatörde denenemeyenler, gerçek iPhone ister: titreşim, duyulan ses, sessiz anahtarı, başka uygulamanın müziği, gerçek hız.

## Para

Yalnız standart GitHub makineleri. Herkese açık depoda ücretsiz:
https://docs.github.com/en/billing/concepts/product-billing/github-actions. Adında "large" geçen makineler herkese açık depoda da
ücretlidir, kullanılmaz.

## Başka oyuna taşırken

1. `@capacitor/ios` eklenir, `npx cap add ios --packagemanager SPM`.
2. Olduğu gibi kopyalanır: `ios/` (simge ve açılış resmi oyunun kendisinden), `araclar/ios/` (iki dosya hariç),
   `ios-denemesi.yml`, `src/platform.ts`.
3. Oyuna göre değişir: `araclar/ios/deneme-ayari.mjs`, `araclar/ios/oyun-akisi.mjs`, `.env.ios`, `capacitor.config.json` → `ios`,
   `package.json`'daki iki komut, `LaunchScreen.storyboard`'daki zemin rengi, `Info.plist`'teki diller. Yatay oyunda ekran yönü.
4. Reklamsız oyunda `Info.plist`'teki reklam alanları, `AppDelegate`'teki iki reklam satırı ve mağaza kapısı çıkar.
