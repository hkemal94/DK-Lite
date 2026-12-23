# DK Lite · Herkese açık sürümden önce

Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 23 Aralık 2026 (`ajans/surum-1-0-2-hazirlik`). Tek sayfa: herkese açık sürüm
çıkmadan ne değişecek, kim yapar, nasıl denetlenir. Test adımları `kapali-test.md`, paket `android-paketi.md`.

**Durum (23 Aralık 2026):** kapalı test Google'da onaylandı ve yayında: Alpha kanalı, 1.0.1 (2), 178 ülke. Testçi sayısı henüz 0;
12 kişi katılınca 14 gün başlar.

**Sürüm numarası:** Google Play aynı sürüm kodunu iki kez kabul etmez. Sıradaki paket **1.0.2 (3)** olur. Kapalı testte düzeltme
gerekirse 1.0.2 o düzeltmeye gider, herkese açık sürüm bir sonraki numarayı alır. Numara, paket üretilmeden hemen önce
yükseltilir; bugün yükseltilmedi. **1.0.1 olduğu gibi herkese açılmaz:** AdMob'da test modunda, gerçek reklam göstermez.

| # | Ne değişecek | Kim yapar | Nasıl denetlenir | Durum |
|---|---|---|---|---|
| 1 | Kapalı test: 12 kişi, 14 gün kesintisiz; sonra üretim erişimi başvurusu | Kemal (davet, başvuru) | Play Console'da testçi sayısı ve üretim erişimi | Bekliyor (0 kişi) |
| 2 | Testte bulunan hatalar | Oyun Geliştiricisi (öneri PR'ı), Kemal birleştirir | `npm run build`, ekran ve telefon denetimi; testçi yeni paketi açar | Bekliyor |
| 3 | Gerçek telefonda deneme: ilk açılış, reklam sorusu, dört ödül, ses, geri tuşu, uzun telefonda kamera deliği | Kemal ya da testçiler | Aşağıdaki "Telefonda bakılacaklar" | Bekliyor |
| 4 | Hukuki metinlerin son hâli; başlarındaki "TASLAK" yazısı kalkar | Hukukçu; sonra Oyun Geliştiricisi (oyun), Kems (kems.company'deki gizlilik sayfaları) | `docs/hukuki-kontrol.md`'de soru kalmaz; oyunda ve sayfada "TASLAK" yok; iki yerde metin aynı | Bekliyor (hukukçu) |
| 5 | Ödül sınırları (günde kaç, kaç dakikada bir): bugün DENEME | Kemal onaylar | `src/veri/oyun-ayarlari.json` → `reklam` | Bekliyor |
| 6 | Sürüm adı ve kodu: `versionName`, `versionCode` | Oyun Geliştiricisi (öneri PR'ı) | `android/app/build.gradle`; kod son yüklenenden büyük | Paketten hemen önce |
| 7 | Hakkında'da yazan sürüm: bugün "1.0", mağazada 1.0.1 | Kemal seçer: "1.0" kalsın ya da mağazayla aynı olsun | Ayarlar → Hakkında → Sürüm | Karar bekliyor |
| 8 | İmzalı paket: GitHub → Actions → "Android paketi" | Kol | Çalıştırma özetinde "İmzalı"; sürüm adı ve kodu Play'de doğru | 6'dan sonra |
| 9 | AdMob test modu: yalnız 1.0.1 için açık; herkese açılan sürümde kapalı olmalı | Kol (AdMob) | AdMob'daki listede herkese açılan sürüm yok | Yayından hemen önce |
| 10 | Google'ın şartları yeniden okunur (aşağıdaki tablo) | Oyun Geliştiricisi | Kaynak sayfalar | 23 Aralık'ta tuttu |
| 11 | Play Console → Üretim → sürümü yükle, ülkeleri seç, incelemeye gönder | Kol hazırlar, Kemal onaylar | Play Console'da "yayında" | En son |
| 12 | AdMob mağaza bağlantısı; ardından app-ads.txt doğrulaması | Kol | AdMob'da uygulama Play sayfasına bağlı, app-ads.txt doğrulandı | Uygulama yayınlanınca |

Kapalı teste yeni paket yüklenirse AdMob test moduna o sürüm de eklenir (testçiler gerçek reklam görmesin); herkese açılacak
paket o listeden çıkarılır.

## Google'ın şartları (23 Aralık 2026'da okundu; imzalı 1.0.1 (2) paketinin içine bakıldı)

| Şart | Pakette | Sonuç |
|---|---|---|
| Yeni uygulama ve güncelleme API 36 ve üstünü hedefler ([kaynak](https://support.google.com/googleplay/android-developer/answer/11926878)) | Hedef 37, en düşük 26 | Uygun |
| API 35 ve üstünü hedefleyen uygulama 16 KB bellek sayfasını destekler ([kaynak](https://developer.android.com/guide/practices/page-sizes)) | Tek yerel kitaplık (`libnative_ui_png.so`, reklam eklentisinden): bütün bölümler 16 KB hizalı, paket ayarı 16 KB | Uygun |
| Reklam kimliği kullanan uygulama `AD_ID` iznini taşır ve Play'de beyan eder ([kaynak](https://support.google.com/googleplay/android-developer/answer/6048248)) | İzin var; beyan "Evet" girildi (23 Aralık) | Uygun |
| Gereksiz ya da hassas izin yok | Oyuncuya soru çıkaran izin yok: internet, titreşim, ağ durumu, reklam kimliği, reklam kütüphanesinin izinleri (`veri-guvenligi-reklamli.md`) | Uygun |
| Uygulama içi satın alma yoksa fatura kütüphanesi gerekmez | Fatura kütüphanesi ve izni yok; Play'de "satın alma yok" | Uygun |
| 13 Kasım 2023 sonrası kişisel hesap: 12 testçi, 14 gün kesintisiz ([kaynak](https://support.google.com/googleplay/android-developer/answer/14151465)) | Testçi 0 | Bekliyor |

## Telefonda bakılacaklar

Bilgisayarda sahte Android ile bakıldı (`araclar/telefon-denetimi.cjs`); gerçek telefonda hiçbiri denenmedi.

1. İlk açılış: Nasıl oynanır, sonra "Reklam tercihin" sorusu (Türkiye) ya da Google'ın formu (Avrupa). Soru ekrandayken oyun durur.
2. Ödül düğmesi: reklam "Test Ad" yazar; kapanınca ödül gelir, müzik ancak o zaman başlar.
3. Uçak modunda aç: oyun oynanır, ödül düğmesi yok. İnterneti aç: en çok bir iki dakika sonra ödül düğmesi gelir.
4. Oyundan çık, bir dakika sonra dön: süre kaldığı yerden, ses geri gelir.
5. Geri tuşu: duraklatma kapanır; bölümde giriş ekranına döner; girişte "Çıkmak istiyor musun?".
6. Telefonun yazı boyutu en büyükken: oyunun yazıları taşmaz.
7. Kamera deliği olan telefonda üst şerit deliğin altında kalmaz.
