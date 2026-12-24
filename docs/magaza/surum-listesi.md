# DK Lite · Herkese açık sürümden önce

Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 23 Aralık 2026 (`ajans/surum-1-0-2-hazirlik`). Tek sayfa: herkese açık sürüm
çıkmadan ne değişecek, kim yapar, nasıl denetlenir. Test adımları `kapali-test.md`, paket `android-paketi.md`.

**Durum (24 Aralık 2026): 1.0.1 (2) ve 1.0.2 (3) açılışta çöküyor** (Play Console → Kilitlenmeler; neden ve düzeltme tasarım belgesi 1.21).
İkisi de kapalı testte: Alpha kanalı, 178 ülke, 25 testçi. Düzeltilmiş paket **1.0.3 (4)**, hemen yüklenir. 12 kişi şartı 23 Aralık'ta tamam,
14 gün **6 Ocak 2027**'de dolar; testçiler oyunu açabilsin diye 1.0.3 beklemez.

**1.0.3'te:** açılış düzeltmesi, reklamdan önce soru (#162), eski telefon uyarısı ve küçük sağlamlık (#163), günde 5 ödül, iki kat fiyat ve
kişiselleştirilmemiş reklam (#164), yeni kar tanesi (#165). **Play'e girilecek:** yeni mağaza yazısı (#164), yeni Mağaza ve giriş ekranı
görüntüleri (henüz çekilmedi).

**Sürüm numarası:** Google Play aynı sürüm kodunu iki kez kabul etmez. 1.0.3 (4) testçilere gider ve AdMob'da test modunda olur. Herkese
açılan sürüm **1.0.4** olur: testteki sürümler gerçek reklam göstermez. Testte yeni düzeltme gerekirse numara ona gider, herkese
açılan bir sonrakini alır.

## Sıradaki paketi yüklemek (Kol; sürüm numarası yükselten PR birleşince, bu sırayla)

Aşağıda **YENİ** = sıradaki sürüm; şimdi **1.0.3 (4)**.

1. **AdMob → test modu: YENİ sürümü EKLE** (öncekiler listede kalır). Paket yüklenmeden önce yapılır; yoksa testçiler gerçek reklam görür.
2. GitHub → Actions → **"Android paketi"** → Run workflow → `main`. Önce paketi Android 13, 14, 15 ve 16 emülatöründe dener (açılış, geri tuşu, uçak modu,
   reklam ve ödül; kırk dakika kadar), hepsi yeşilse imzalar. Kırmızıysa `dk-lite-play` hiç çıkmaz; yüklenecek paket yoktur. "Google reklam
   vermedi" yazıyorsa bir süre sonra yeniden çalıştırılır. Artifacts → `dk-lite-play` indir (`deneme-paketi` DEĞİL; o imzasızdır).
3. Play Console → **Kapalı test → Alpha → Yeni sürüm oluştur** → `app-release.aab`'ı yükle. Ekranda **YENİ** sürüm yazmalı.
4. Sürüm notunu yapıştır (üç dil; aşağıda).
5. Kaydet, **incelemeye gönder**.
6. Yüklemeden birkaç saat sonra: Play Console → **Lansman öncesi rapor** (gerçek cihazlar) ve **Kilitlenmeler ve ANR'ler**'e bak.

**Kanalı DURAKLATMA, testçi listesine dokunma:** 14 günün kesintisiz sayımı bozulabilir.

1.0.3'ün sürüm notu ("yenilikler" alanı; dil başına en çok 500 harf):

```
<tr-TR>
Oyunun açılışta kapanması düzeldi.

Ayrıca:
• Yardımcı için reklamdan önce oyun sorar; ödül düğmelerinde "Reklam izle" yazar.
• Reklamla yardımcı, para ve can günde 5'er kez alınır.
• Mağaza fiyatları değişti.
• Kar tanesi yeniden çizildi.
</tr-TR>
<en-US>
Fixed: the game closed right after opening.

Also:
• The game asks before showing an ad for a helper; reward buttons now say "Watch an ad".
• Helpers, coins and lives can each be earned with ads 5 times a day.
• Shop prices have changed.
• The snowflake has been redrawn.
</en-US>
<pt-BR>
Corrigido: o jogo fechava logo ao abrir.

Também:
• O jogo pergunta antes de exibir um anúncio por uma ajuda; os botões de prêmio dizem "Ver anúncio".
• Ajudas, moedas e vidas podem ser ganhas com anúncios até 5 vezes por dia cada.
• Os preços da loja mudaram.
• O floco de neve foi redesenhado.
</pt-BR>
```

## Herkese açık sürüme kadar

| # | Ne değişecek | Kim yapar | Nasıl denetlenir | Durum |
|---|---|---|---|---|
| 1 | Kapalı test: 12 kişi, 14 gün kesintisiz; sonra üretim erişimi başvurusu | Kemal (davet, başvuru) | Play Console'da testçi sayısı ve üretim erişimi | 25 kişi katıldı; 14 gün 6 Ocak 2027'de dolar |
| 2 | Testte bulunan hatalar | Oyun Geliştiricisi (öneri PR'ı), Kemal birleştirir | `npm run build`, ekran ve telefon denetimi; testçi yeni paketi açar | Bekliyor |
| 3 | Gerçek telefonda deneme: ilk açılış, reklam sorusu, dört ödül, ses, geri tuşu, uzun telefonda kamera deliği | Kemal ya da testçiler | Aşağıdaki "Telefonda bakılacaklar" | Bekliyor |
| 4 | Hukuki metinlerin son hâli; başlarındaki "TASLAK" yazısı kalkar | Hukukçu; sonra Oyun Geliştiricisi (oyun), Kems (kems.company'deki gizlilik sayfaları) | `docs/hukuki-kontrol.md`'de soru kalmaz; oyunda ve sayfada "TASLAK" yok; iki yerde metin aynı | Bekliyor (hukukçu) |
| 5 | Ödül sınırları ve mağaza fiyatları | Kemal onayladı (24 Aralık) | `src/veri/oyun-ayarlari.json` → `reklam`, `magaza` | Birleşti (#164); 1.0.3'te |
| 5d | Kişiselleştirilmiş reklam hiçbir ülkede istenmez; Türkiye penceresi yok (tasarım belgesi 1.19) | Oyun Geliştiricisi (öneri PR'ı); Kems (kems.company'deki gizlilik sayfaları) | `araclar/reklam-kurali-denetimi.mjs` | Birleşti (#164); 1.0.3'te |
| 5e | Play'deki kısa ve uzun açıklama (sayısız, onaylı) ve Mağaza ekran görüntüsü (eski fiyat) | Kol girer; görüntüyü Oyun Geliştiricisi çeker | `magaza-girisi.md` | Bekliyor |
| 5b | Reklamdan önce açık soru: yardımcıda pencere, öbür ödül düğmelerinde "Reklam izle" yazısı (tasarım belgesi 1.17) | Oyun Geliştiricisi (öneri PR'ı) | `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 2. madde | Birleşti (#162); 1.0.3'te |
| 5c | Küçük sağlamlık işleri: eski telefonda uyarı, kaybolan reklam haberi, iç notlar, "oyun" işareti (tasarım belgesi 1.18) | Oyun Geliştiricisi (öneri PR'ı); uyarı yazısını Kemal onaylar | `npm run build:magaza` (`araclar/paket-denetimi.mjs`), `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 8. ve 9. madde | Birleşti (#163); 1.0.3'te |
| 5f | Yeni kar tanesi çizimi (tasarım belgesi 1.20) | Oyun Geliştiricisi (öneri PR'ı) | Etkinlik düğmesi, Mağaza → Kış | Birleşti (#165); 1.0.3'te. Play'deki giriş ekranı görüntüsü eski simgeyi gösteriyor, yeniden çekilir |
| 6 | Sürüm adı ve kodu: `versionName`, `versionCode` | Oyun Geliştiricisi (öneri PR'ı) | `android/app/build.gradle`; kod son yüklenenden büyük | 1.0.3 (4) testçiler için; herkese açılan 1.0.4 (5) o paketten önce |
| 7 | Hakkında'da yazan sürüm mağazadakiyle aynı (Kemal, 23 Aralık) | Kendiliğinden: tek yerden, `versionName`'den okunur | Ayarlar → Hakkında → Sürüm | Yapıldı |
| 7b | **Emülatör denemesi** (Android 13–16; Kemal'in kalıcı kuralı, 24 Aralık) | Kendiliğinden, "Android paketi"nin içinde; PR'da da çalışır | Dört sürüm yeşil, ekran görüntülerinde oyunun girişi | Her pakette zorunlu; geçmeden imza yok |
| 8 | İmzalı paket: GitHub → Actions → "Android paketi" | Kol | Çalıştırma özetinde "İmzalı"; sürüm adı ve kodu Play'de doğru | 6'dan sonra |
| 9 | AdMob test modu: 1.0.1 ve 1.0.2 test modunda (24 Aralık, Kol), **1.0.3 yüklenmeden eklenir**; herkese açılan sürümde (1.0.4) kapalı olmalı | Kol (AdMob) | AdMob'daki listede herkese açılan sürüm yok | Yayından hemen önce |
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
| 13 Kasım 2023 sonrası kişisel hesap: 12 testçi, 14 gün kesintisiz ([kaynak](https://support.google.com/googleplay/android-developer/answer/14151465)) | 25 testçi, 23 Aralık'tan beri | 6 Ocak 2027'de dolar |

## Telefonda bakılacaklar

Bilgisayarda sahte Android ile bakıldı (`araclar/telefon-denetimi.cjs`); paketin açıldığına emülatörde bakılır ("Android paketi" iş akışı). Gerçek telefonda hiçbiri denenmedi.

1. **Oyun açılıyor mu, kapanmadan kalıyor mu** (1.0.1 ve 1.0.2 çöktü). İlk açılış: Nasıl oynanır; Avrupa'da Google'ın formu da çıkar, form ekrandayken oyun durur. Türkiye'de reklam sorusu çıkmaz.
2. Ödül düğmesinde "Reklam izle" yazar; sayısı 0 olan yardımcı önce sorar, Vazgeç ve geri tuşu oyunu sürdürür (1.0.3'ten beri). Reklam "Test Ad" yazar; kapanınca ödül gelir, müzik ancak o zaman başlar.
3. Uçak modunda aç: oyun oynanır, ödül düğmesi yok. İnterneti aç: en çok bir iki dakika sonra ödül düğmesi gelir.
4. Oyundan çık, bir dakika sonra dön: süre kaldığı yerden, ses geri gelir.
5. Geri tuşu: duraklatma kapanır; bölümde giriş ekranına döner; girişte "Çıkmak istiyor musun?".
6. Telefonun yazı boyutu en büyükken: oyunun yazıları taşmaz.
7. Kamera deliği olan telefonda üst şerit deliğin altında kalmaz.
8. Reklam açıkken telefonun ana ekranına çık, oyunun simgesine bas: oyun duraklı kalmamalı (en çok birkaç saniye bekler).
9. Tablette oyun dik durur (1.0.3'ten beri).
