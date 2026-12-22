# DK Lite · Android paketi (Google Play)

**TASLAK · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/play-paketi`).
Play Console'a hiçbir şey yüklenmedi. "Kol yapar" yazan adımları Kol (ya da Kemal) kendi hesabından yapar.

## Yöntem: Capacitor (seçildi)

Play bir uygulama paketi (`.aab`) ister; oyun bugün yalnız web'de çalışıyor. İki yol vardı:

| | **Capacitor** (seçilen) | TWA (Bubblewrap) |
|---|---|---|
| Nasıl çalışır | Oyunun web dosyaları paketin **içine** girer; telefonda internetsiz açılır | Paket, Chrome'da oyunun **web adresini** açar; adres yayında olmalı |
| AdMob ödüllü reklam | **Olur**: yerel reklam kütüphanesi eklenir (`@capacitor-community/admob`) | **Olmaz**: AdMob'un ödüllü reklamı yerel kütüphane ister, TWA'da yok |
| Mağaza derlemesi (deneme girişi yok) | Pakete doğrudan `npm run build:magaza` çıktısı girer | Ayrı bir mağaza adresi yayınlamak gerekirdi |
| Ek dosya | Yok | `assetlinks.json` (sitenin kökünde, alan adı doğrulaması) |

Gerekçe: Kemal'in 14 Aralık kararı ödüllü reklam, ağ AdMob (tasarım belgesi 0.79). TWA'da AdMob ödüllü reklamı
çalışmaz; Capacitor'da çalışır. Ayrıca mağaza paketi web deneme sürümünden tamamen ayrı kalır (gizli deneme girişi
ve `?denetim` kapısı pakete hiç girmez). Capacitor'da `assetlinks.json` gerekmez.

Sürüm: **Capacitor 9.2** (Node 24 ister). Reklam eklentisi `@capacitor-community/admob` 9.x, Capacitor 9 ve üstünü
istiyor; bu yüzden 9 seçildi (8'de kalınsaydı eklentinin eski 8.x sürümü gerekirdi).

## Paketin özellikleri

| Alan | Değer | Nerede |
|---|---|---|
| Paket adı (applicationId) | `company.kems.dklite` | `capacitor.config.json`, `android/app/build.gradle` |
| Sürüm | `1.0.0` (versionCode 1) | `android/app/build.gradle` |
| Telefondaki ad (ikonun altı) | **DK Lite** (oyunun adı, 0.64; web bildirgesiyle aynı). Mağaza adı ayrıdır: "Dondurmacı Kızlar Lite" | `android/app/src/main/res/values/strings.xml` |
| Ekran yönü | Dikey (web bildirgesi `portrait` ile aynı) | `AndroidManifest.xml` |
| Tam ekran | Üstteki durum çubuğu ve alttaki gezinme çubuğu gizli; kenardan kaydırınca kısa süre görünür | `MainActivity.java` |
| İkon | `public/ikon/ikon-1024.png`'den; uyarlanabilir ikon (mor zemin + ikon), yuvarlak ikon | `android/app/src/main/res/mipmap-*` |
| Açılış ekranı | Mor zemin (`#4E2470`, web bildirgesindeki renk) ve ortada ikon | `res/values/styles.xml`, `res/drawable*/splash.png` |
| En düşük Android | 8.0 (API 26; Capacitor 9'un alt sınırı) | `android/variables.gradle` |
| Hedef Android | API 37 | `android/variables.gradle` |
| İzin | İnternet ve titreşim (`VIBRATE`; 22 Aralık 2026). İkisi de oyuncuya sormadan verilir. Reklam eklentisi kendi izinlerini ayrıca ekler (reklam kimliği gibi) | `AndroidManifest.xml` |

Not: oyunun sayfası `viewport-fit=cover` kullanıyor; çentikli (kameralı) telefonlarda üst şeridin bir kısmı çentiğin
altına gelebilir. Telefonda denenince bakılır; gerekirse ayrı küçük iş.

Not: Android 16 ve sonrasında büyük ekranlı cihazlarda (tablet, katlanır) sistem dikey kilidi yok sayabilir; oyun
o cihazlarda yatay da açılabilir. Telefonda dikey kalır. Tablette denenmedi.

## Dosyalar

- `capacitor.config.json`: paket adı, ad, web klasörü (`dist`, `npm run build:magaza` çıktısı).
- `android/`: Android projesi. `android/app/src/main/assets/public` (kopyalanan oyun) depoya girmez, her derlemede
  yeniden kopyalanır.
- `.github/workflows/android-paketi.yml`: paketi GitHub'da üreten iş akışı (elle çalışır).
- `package.json`: `@capacitor/core`, `@capacitor/android`, `@capacitor/cli` eklendi. Web derlemesi ve GitHub Pages
  yayını değişmedi (`npm run build` aynı).

## Paketi üretmek (Kol yapar)

1. GitHub'da depo → **Actions** → solda **"Android paketi"** → sağda **"Run workflow"** → dal: `main` → çalıştır.
2. Bitince (birkaç dakika) iş akışının sayfasında **Summary**: boyut ve **imzalı mı** yazar.
3. Aynı sayfanın altında **Artifacts → dk-lite-play**: indirilen zip'in içinde `app-release.aab`. Play'e bu yüklenir.

Yükleme anahtarı sırları yoksa paket **imzasız** çıkar ve özet bunu söyler; imzasız paket Play'e yüklenemez.

## Yükleme anahtarı (bir kez; Kol yapar)

Play App Signing ile iki anahtar olur: **uygulama imza anahtarı** Google'da durur (telefonlara giden paketi Google
imzalar); **yükleme anahtarı** bizde durur, yalnız Play'e yüklenen paketi imzalar. Yükleme anahtarı kaybolursa Play
Console'dan sıfırlama istenir (oyun kaybolmaz).

**Anahtar ve parola asla depoya, belgeye, sohbete yazılmaz; ajansa verilmez.** Parolayı Kol ya da Kemal kendisi seçer
ve yalnız GitHub'a girer. Anahtar dosyasının bir kopyası Kemal'in kendi güvenli yerinde (ör. parola yöneticisi) durur.

1. Java yüklü bir bilgisayarda (ya da Android Studio'nun terminalinde) bir kez:

   ```
   keytool -genkeypair -v -keystore dklite-yukleme.jks -alias dklite-yukleme -keyalg RSA -keysize 2048 -validity 10000
   ```

   Parola ister (anahtar deposu ve anahtar için; ikisi aynı olabilir). Ad, kurum gibi sorular: istenirse boş geçilir.
2. Dosyayı tek satırlık yazıya çevir (GitHub sırrı yazı ister):

   ```
   base64 -w0 dklite-yukleme.jks > dklite-yukleme.txt        (Linux)
   base64 -i dklite-yukleme.jks -o dklite-yukleme.txt        (Mac)
   ```
3. GitHub → depo **Settings → Secrets and variables → Actions → New repository secret**; dört sır:

   | Sırrın adı | Değeri |
   |---|---|
   | `UPLOAD_KEYSTORE_BASE64` | `dklite-yukleme.txt`'nin içeriği |
   | `UPLOAD_KEYSTORE_PASSWORD` | anahtar deposunun parolası |
   | `UPLOAD_KEY_ALIAS` | `dklite-yukleme` |
   | `UPLOAD_KEY_PASSWORD` | anahtarın parolası |
4. `dklite-yukleme.txt`'yi sil; `.jks` dosyasını güvenli yerde sakla (depoya koyma; `android/.gitignore` zaten
   `*.jks`'yi dışarıda tutar).
5. "Android paketi" iş akışını yeniden çalıştır; özette "İmzalı" yazmalı.

## Play App Signing ve ilk yükleme (Kol yapar; Play hesabı onaylanınca)

1. Play Console → **Uygulama oluştur** (bilgiler `magaza-ayarlari.md` → 4).
2. **Test ve sürüm → Kapalı test** → kanal → **Sürüm oluştur**.
3. İlk sürümde Play **uygulama imza anahtarını** sorar: **"Google tarafından oluşturulan anahtarı kullan"** (önerilen;
   Play App Signing). Bizim anahtarımız yükleme anahtarı olarak kaydolur (ilk yüklenen paketin imzasından).
4. `app-release.aab`'ı yükle. Play paket adını (`company.kems.dklite`) bu ilk yüklemede kilitler; sonra değişmez.
5. Sürüm adı: `1.0.0 (1)`; sürüm notu `kapali-test.md`'de.
6. Yüklemede Play'in olası uyarıları: "hata ayıklama sembolü yok" (yerel kod yok, yok sayılabilir), "kod
   karartma eşleme dosyası yok" (isteğe bağlı). Bunlar engel değil. Denenmedi.

Sonraki her sürümde `versionCode` bir artar (`android/app/build.gradle`); aynı numara iki kez yüklenemez.

## AdMob kimliği (14 Aralık 2026; `ajans/odullu-reklam-kod`, tasarım belgesi 0.81)

1. Eklenti `@capacitor-community/admob` 9.x `package.json`'da. "Android paketi" iş akışı `npx cap sync android` ile
   eklentiyi Android projesine bağlar (`capacitor.settings.gradle`, `capacitor.build.gradle` o adımda yeniden yazılır;
   depodaki kopyaları bu PR'da güncellenmedi, çünkü Capacitor aracı Node 24 istiyor, ajansın bilgisayarında Node 22 var).
2. Manifestte `com.google.android.gms.ads.APPLICATION_ID` var; değeri `android/app/build.gradle`'dan gelir:
   **mağaza paketi (`bundleRelease`) gerçek kimlik** `ca-app-pub-7268362769237824~9717517305`, geliştirme (debug)
   Google'ın test uygulama kimliği. Kimlik gizli değildir.
3. Reklam birimleri oyunun kendi kodunda: mağaza derlemesi (`npm run build:magaza`, `.env.magaza`) gerçek dört birim,
   öbür her derleme Google'ın test birimi; `araclar/reklam-denetimi.mjs` denetler. İş akışı mağaza derlemesini
   paketlediği için Play'e giden pakette gerçek kimlikler olur. Kendi telefonunda gerçek kimlikle denerken AdMob'da
   telefonu test cihazı olarak ekle (`admob-adimlari.md` → 8).
4. Play'deki "Reklam içeriyor" ve "Reklam kimliği" beyanları ve veri güvenliği formu reklamlı hâle göre
   (`veri-guvenligi-reklamli.md`). Reklam kimliği izni (`AD_ID`) eklentiyle gelir; paketlemede bakılır.
5. **Denenmedi:** bu dalla Android paketi üretilmedi, telefonda reklam ve onay formu açılmadı.

## Ne denendi, ne denenmedi

- Yerelde paket üretimi **denendi** (14 Aralık, Android SDK ve Gradle bilgisayara indirildi): `./gradlew bundleRelease`
  temiz geçti, `app-release.aab` **6,96 MB** (6.956.569 bayt). Paketin içinde deneme girişi ve `?denetim` kapısı yok
  (paketteki oyun dosyalarında arandı). İmza yolu bir kerelik deneme anahtarıyla denendi (paket imzalandı, imza
  doğrulandı; deneme anahtarı silindi, gerçek yükleme anahtarı değildir).
- GitHub'daki iş akışı **çalıştırılmadı** (ana dala girmeden elle çalıştırılamaz).
- Paket hiçbir telefonda açılmadı; ikon, açılış ekranı, tam ekran ve dikey kilit telefonda **denenmedi**.
- Play Console'a girilmedi; ekran adları bilgiden.
