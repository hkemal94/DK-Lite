# DK Lite · Android paketi (Google Play)

**TASLAK · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/play-paketi`).
Play Console'da uygulama oluşturuldu (23 Aralık 2026) ve imzalı 1.0.4 (5) kapalı testte (28 Aralık). Sıradaki 1.1.0 (7) hazırlanıyor (1.0.5'in düzeltmeleri içinde), imzalı paketi henüz yok; hedef ve yükleme sırası `surum-listesi.md`'de. **Paket emülatör denemesinden geçmeden imzalanmaz** (Kemal, 24 Aralık 2026; tasarım belgesi 1.21). Yükleme anahtarını yalnız Kemal hazırlar ve girer; öbür adımları Kemal ya da Kol yapar.
**23 Aralık 2026:** paket bugünkü kodla yeniden üretildi ve denetlendi (en altta "Ne denendi").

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
| Sürüm | Testte `1.0.4` (versionCode 5); sıradaki `1.0.5` (versionCode 6). Hakkında ekranı aynı sürümü buradan okur; ayrıca elle yazılmaz | `android/app/build.gradle` |
| Telefondaki ad (ikonun altı) | **DK Lite** (kısa ad; uzun ad ikonun altında kesilir). Oyunun Türkçe adı ve mağaza adı "Dondurmacı Kızlar Lite" (Kemal, 23 Aralık 2026) | `android/app/src/main/res/values/strings.xml` |
| Ekran yönü | Dikey (web bildirgesi `portrait` ile aynı) | `AndroidManifest.xml` |
| Tam ekran | Üstteki durum çubuğu ve alttaki gezinme çubuğu gizli; kenardan kaydırınca kısa süre görünür | `MainActivity.java` |
| İkon | Göz kırpan Ada, sarı zemin (`#FCC566`; Kemal, 23 Aralık 2026). `araclar/ikon-uret.py` tek kaynaktan üretir; uyarlanabilir ikonda görselin tamamı görünen alana oturur | `android/app/src/main/res/mipmap-*` |
| Açılış ekranı | Mor zemin (`#4E2470`, web bildirgesindeki renk) ve ortada külahlı logo (uygulama ikonundan ayrı; 23 Aralık'ta değişmedi) | `res/values/styles.xml`, `res/drawable-*/acilis_simgesi.png`, `res/drawable*/splash.png` |
| En düşük Android | 8.0 (API 26; Capacitor 9'un alt sınırı) | `android/variables.gradle` |
| Hedef Android | API 37 | `android/variables.gradle` |
| İzin | İnternet ve titreşim (`VIBRATE`; 22 Aralık 2026). İkisi de oyuncuya sormadan verilir. Reklam eklentisi kendi izinlerini ayrıca ekler (reklam kimliği gibi; tam liste `veri-guvenligi-reklamli.md`) | `AndroidManifest.xml` |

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

## Paketi üretmek (sırlar girilince Kol yapar)

1. GitHub'da depo → **Actions** → solda **"Android paketi"** → sağda **"Run workflow"** → dal: `main` → çalıştır.
2. Bitince (birkaç dakika) iş akışının sayfasında **Summary**: boyut ve **imzalı mı** yazar.
3. Aynı sayfanın altında **Artifacts → dk-lite-play**: indirilen zip'in içinde `app-release.aab`. Play'e bu yüklenir.

Paket önce emülatörde denenir, hepsi yeşilse aynı dosya imzalanır. Yükleme anahtarı sırları eksikse imza işi kırmızı olur ve paket çıkmaz (24 Aralık 2026).

## Yükleme anahtarı (bir kez; Kemal yapar)

**Yapıldı (23 Aralık 2026):** Kemal dört sırrı girdi. Aşağıdaki adımlar anahtar yenilenirse diye durur.

Play App Signing ile iki anahtar olur: **uygulama imza anahtarı** Google'da durur (telefonlara giden paketi Google
imzalar); **yükleme anahtarı** bizde durur, yalnız Play'e yüklenen paketi imzalar. Yükleme anahtarı kaybolursa Play
Console'dan sıfırlama istenir (oyun kaybolmaz).

**Anahtar ve parola asla depoya, belgeye, sohbete yazılmaz; ajansa ve Kol'a verilmez.** Parolayı Kemal kendisi seçer
ve yalnız GitHub'a girer. Anahtar dosyasının bir kopyası Kemal'in kendi güvenli yerinde (ör. parola yöneticisi) durur.

1. KKM'deki sayfayı aç (tercihen bilgisayarda; KKM #470 birleşip yayına çıkınca açılır):
   https://kemskomutamerkezi.cloud.run/yukleme-anahtari.html. Program ya da Java gerekmez; anahtar tarayıcıda oluşur, sayfa hiçbir
   yere göndermez.
2. Parolayı yaz, parola yöneticine kaydet; yedek dosyayı (`.p12`) indirip güvenli yere koy.
3. GitHub → depo **Settings → Secrets and variables → Actions → New repository secret**; dört satırı sayfadan kopyala:

   | Sırrın adı | Değeri |
   |---|---|
   | `UPLOAD_KEYSTORE_BASE64` | sayfanın verdiği uzun yazı |
   | `UPLOAD_KEYSTORE_PASSWORD` | parola |
   | `UPLOAD_KEY_ALIAS` | `dklite-yukleme` |
   | `UPLOAD_KEY_PASSWORD` | aynı parola (`.p12`'de iki parola aynıdır) |
4. Sayfada "Bitti, değerleri sil"e bas. Sırlar girilince Kol "Android paketi" iş akışını çalıştırır; özette "İmzalı" yazmalı.

**Yedek yol (yalnız sayfa çalışmazsa; Java ister):**
`keytool -genkeypair -v -keystore dklite-yukleme.jks -alias dklite-yukleme -keyalg RSA -keysize 2048 -validity 10000`; dosya
`base64 -w0` (Mac'te `base64 -i`) ile tek satıra çevrilir, aynı dört sır girilir. `.jks` de `.p12` de ayar değiştirmeden çalışır
(23 Aralık'ta ikisiyle de imza denendi).

## Play App Signing ve ilk yükleme (Kemal ya da Kol yapar)

1. **Uygulama oluştur: yapıldı** (23 Aralık 2026; `magaza-ayarlari.md` → 4).
2. **Test ve sürüm → Kapalı test** → kanal → **Sürüm oluştur**.
3. İlk sürümde Play **uygulama imza anahtarını** sorar: **"Google tarafından oluşturulan anahtarı kullan"** (önerilen;
   Play App Signing). Bizim anahtarımız yükleme anahtarı olarak kaydolur (ilk yüklenen paketin imzasından).
4. `app-release.aab`'ı yükle. Play paket adını (`company.kems.dklite`) bu ilk yüklemede kilitler; sonra değişmez.
5. Sürüm adı: sürüm ve numarası, ör. `1.0.1 (2)`; sürüm notu `surum-listesi.md`'de.
6. Yüklemede Play'in olası uyarıları: "hata ayıklama sembolü yok" (pakette reklam eklentisinden gelen küçük bir
   yerel kitaplık var; uyarı yok sayılabilir), "kod karartma eşleme dosyası yok" (isteğe bağlı). Bunlar engel değil. Denenmedi.

Herkese açık sürümden önceki liste: `surum-listesi.md`. Sonraki her sürümde `versionCode` bir artar (`android/app/build.gradle`); aynı numara iki kez yüklenemez.

## AdMob kimliği (14 Aralık 2026; `ajans/odullu-reklam-kod`, tasarım belgesi 0.81)

1. Eklenti `@capacitor-community/admob` 9.x `package.json`'da. "Android paketi" iş akışı `npx cap sync android` ile
   eklentiyi Android projesine bağlar (`capacitor.settings.gradle`, `capacitor.build.gradle` o adımda yeniden yazılır;
   depodaki kopyaları 23 Aralık'ta güncellendi).
2. Manifestte `com.google.android.gms.ads.APPLICATION_ID` var; değeri `android/app/build.gradle`'dan gelir:
   **mağaza paketi (`bundleRelease`) gerçek kimlik** (AdMob → Uygulamalar ekranında görünür), geliştirme (debug)
   Google'ın test uygulama kimliği. Kimlik gizli değildir.
3. Reklam birimleri oyunun kendi kodunda: mağaza derlemesi (`npm run build:magaza`, `.env.magaza`) gerçek dört birim,
   öbür her derleme Google'ın test birimi; `araclar/reklam-denetimi.mjs` denetler. İş akışı mağaza derlemesini
   paketlediği için Play'e giden pakette gerçek kimlikler olur. Kendi telefonunda gerçek kimlikle denerken AdMob'da
   telefonu test cihazı olarak ekle (`admob-adimlari.md` → 8).
4. Play'deki "Reklam içeriyor" ve "Reklam kimliği" beyanları ve veri güvenliği formu reklamlı hâle göre
   (`veri-guvenligi-reklamli.md`). Reklam kimliği izni (`AD_ID`) eklentiyle gelir; 23 Aralık'ta pakette görüldü.
5. Reklamlı paket üretildi (23 Aralık). **Denenmedi:** telefonda reklam ve onay formu açılmadı.

## Ne denendi, ne denenmedi

**23 Aralık 2026** (`ajans/android-paket-denemesi`), iş akışındaki adımların aynısı yerelde: Node 24, `npm ci`, `npm run build:magaza`,
`npx cap sync android`, `./gradlew bundleRelease`. Reklam eklentisi, sesler ve müzik girdikten sonraki ilk paket.

| Bakılan | Sonuç |
|---|---|
| Derleme | Hatasız |
| Paket boyu | **15,1 MB** (15.141.714 bayt; 14 Aralık'taki reklamsız paket 6,96 MB). Telefona inen, hesapla **8,8–9,2 MB** |
| İmza | Tek kullanımlık deneme anahtarıyla, `.p12` ve `.jks` ayrı ayrı: ikisi de doğrulandı. Anahtarlar silindi |
| Google'ın paket aracı (bundletool) | Paketi geçerli buldu, içinden telefon kurulum dosyası üretildi |
| Hedef Android / en düşük | API 37 / API 26 |
| 16 KB bellek sayfası (Play'in yeni telefon şartı) | Uyumlu |
| İzinler | `veri-guvenligi-reklamli.md` → "Paketin gerçek izinleri"; konum, kamera, mikrofon, rehber, bildirim yok |
| Gizli deneme girişi, `?denetim` kapısı | Yok |
| Reklam birimleri | Dört gerçek birim ve gerçek uygulama kimliği var. Oyunun kendi dosyalarında test kimliği yok; eklentinin içinde Google'ın örnek test kimlikleri sabit yazı olarak durur, oyun kullanmaz |
| Reklam komutları | Paket küçültülürken silinmemiş (oyunun çağırdığı altı komut pakette var) |

**GitHub'da imzalı paket çıktı (23 Aralık 2026).** İlk çalıştırma Android kurulum adımında durmuştu; adım düzeltildi. 3. çalıştırma
Kemal'in yükleme anahtarıyla imzalı paketi (1.0.0, eski simge) üretti: https://github.com/hkemal94/DK-Lite/actions/runs/51303152704
(Artifacts → `dk-lite-play`; GitHub 23 Mart 2027'ye kadar saklar).

**Yeni simgeli sürüm (1.0.1, versionCode 2):** paket yerelde hatasız derlendi (imzasız); GitHub'da
4. çalıştırma imzalısını üretti: https://github.com/hkemal94/DK-Lite/actions/runs/51327313059

**1.0.2 (versionCode 3):** 5. çalıştırma üretti (23 Aralık 2026): https://github.com/hkemal94/DK-Lite/actions/runs/51425271213 ;
24 Aralık'ta kapalı testte yayındaydı.

**1.0.4 (versionCode 5):** 25 Aralık 2026'da emülatör denemesinden geçip imzalandı: https://github.com/hkemal94/DK-Lite/actions/runs/51742751656 ;
28 Aralık'tan beri kapalı testte. Kemal telefonunda denedi, sorun yok.

**Kapalı test için bakılanlar (23 Aralık 2026, `ajans/surum-1-0-2-hazirlik`):** imzalı 1.0.1 (2) paketinin içi Google'ın bugünkü şartlarıyla
karşılaştırıldı, hepsi uygun (`surum-listesi.md`). Android taklidiyle bulunan hatalar düzeldi (tasarım belgesi 1.15); düzeltmeler
1.0.2'de. Denetim: `araclar/telefon-denetimi.cjs`.

**Denendi (24 Aralık'tan beri):** her paket imzalanmadan önce GitHub'da sanal telefonda (Android 13–16) açılır; açılış, geri tuşu, uçak modu, reklam ve ödül.

**Denenmedi:**
- Avrupa'nın onay formu gerçek telefonda; tablette dikey kilit.
- Yükleme adımlarının ekran adları bilgiden yazıldı.
