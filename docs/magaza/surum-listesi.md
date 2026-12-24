# DK Lite · Herkese açık sürümden önce

Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 23 Aralık 2026 (`ajans/surum-1-0-2-hazirlik`). Tek sayfa: herkese açık sürüm
çıkmadan ne değişecek, kim yapar, nasıl denetlenir. Test adımları `kapali-test.md`, paket `android-paketi.md`.

**Durum (23 Aralık 2026):** kapalı test Google'da onaylandı ve yayında: Alpha kanalı, 1.0.1 (2), 178 ülke. 25 testçi katıldı;
12 kişi şartı 23 Aralık'ta tamam, 14 gün **6 Ocak 2027**'de dolar. Lansman öncesi rapor henüz yok.

**Sürüm numarası:** Google Play aynı sürüm kodunu iki kez kabul etmez. **1.0.2 (3)** kapalı teste
gider (Kemal, 23 Aralık). Herkese açılan sürüm **1.0.3** olur: 1.0.1 ve 1.0.2 AdMob'da test modunda, gerçek reklam göstermez. Testte yeni
düzeltme gerekirse numara ona gider, herkese açılan bir sonrakini alır.

## 1.0.2'yi yüklemek (Kol; öneri PR'ı birleşince, bu sırayla)

1. **AdMob → test modu: 1.0.2'yi EKLE** (1.0.1 listede kalır). Paket yüklenmeden önce yapılır; yoksa testçiler gerçek reklam görür.
2. GitHub → Actions → **"Android paketi"** → Run workflow → `main`. Özette "İmzalı" yazmalı; Artifacts → `dk-lite-play` indir.
3. Play Console → **Kapalı test → Alpha → Yeni sürüm oluştur** → `app-release.aab`'ı yükle. Ekranda **1.0.2 (3)** yazmalı.
4. Sürüm notunu yapıştır (aşağıda, üç dil).
5. Kaydet, **incelemeye gönder**.

**Kanalı DURAKLATMA, testçi listesine dokunma:** 14 günün kesintisiz sayımı bozulabilir.

Sürüm notu ("yenilikler" alanı; dil başına en çok 500 harf):

```
<tr-TR>
Düzeltmeler:
• Reklam ya da reklam sorusu ekrandayken oyun bekler.
• İnternet sonradan gelince ödül düğmeleri görünür.
• Telefonun yazı boyutu büyükken pencereler taşmaz.
• Geniş ekranda pencere başlığı düğmenin üstüne binmez.
</tr-TR>
<en-US>
Fixes:
• The game waits while an ad or the ad question is on screen.
• Reward buttons appear when the internet comes back.
• Windows no longer overflow when the phone uses large text.
• On wide screens, window titles no longer cover the corner button.
</en-US>
<pt-BR>
Correções:
• O jogo espera enquanto um anúncio ou a pergunta sobre anúncios está na tela.
• Os botões de prêmio aparecem quando a internet volta.
• As janelas não passam mais da tela quando o texto do celular está grande.
• Em telas largas, o título da janela não cobre mais o botão do canto.
</pt-BR>
```

## Herkese açık sürüme kadar

| # | Ne değişecek | Kim yapar | Nasıl denetlenir | Durum |
|---|---|---|---|---|
| 1 | Kapalı test: 12 kişi, 14 gün kesintisiz; sonra üretim erişimi başvurusu | Kemal (davet, başvuru) | Play Console'da testçi sayısı ve üretim erişimi | 25 kişi katıldı; 14 gün 6 Ocak 2027'de dolar |
| 2 | Testte bulunan hatalar | Oyun Geliştiricisi (öneri PR'ı), Kemal birleştirir | `npm run build`, ekran ve telefon denetimi; testçi yeni paketi açar | Bekliyor |
| 3 | Gerçek telefonda deneme: ilk açılış, reklam sorusu, dört ödül, ses, geri tuşu, uzun telefonda kamera deliği | Kemal ya da testçiler | Aşağıdaki "Telefonda bakılacaklar" | Bekliyor |
| 4 | Hukuki metinlerin son hâli; başlarındaki "TASLAK" yazısı kalkar | Hukukçu; sonra Oyun Geliştiricisi (oyun), Kems (kems.company'deki gizlilik sayfaları) | `docs/hukuki-kontrol.md`'de soru kalmaz; oyunda ve sayfada "TASLAK" yok; iki yerde metin aynı | Bekliyor (hukukçu) |
| 5 | Ödül sınırları ve mağaza fiyatları | Kemal onayladı (24 Aralık) | `src/veri/oyun-ayarlari.json` → `reklam`, `magaza` | Öneri (`ajans/kemal-24-aralik`); 1.0.2'de yok, sıradaki pakette |
| 5d | Kişiselleştirilmiş reklam hiçbir ülkede istenmez; Türkiye penceresi yok (tasarım belgesi 1.19) | Oyun Geliştiricisi (öneri PR'ı); Kems (kems.company'deki gizlilik sayfaları) | `araclar/reklam-kurali-denetimi.mjs` | Öneri (`ajans/kemal-24-aralik`); 1.0.2'de yok, sıradaki pakette |
| 5e | Play'deki kısa ve uzun açıklama (sayısız, onaylı) ve Mağaza ekran görüntüsü (eski fiyat) | Kol girer; görüntüyü Oyun Geliştiricisi çeker | `magaza-girisi.md` | Bekliyor |
| 5b | Reklamdan önce açık soru: yardımcıda pencere, öbür ödül düğmelerinde "Reklam izle" yazısı (tasarım belgesi 1.17) | Oyun Geliştiricisi (öneri PR'ı) | `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 2. madde | Öneri (`ajans/reklam-izle-sorusu`); 1.0.2'de yok, sıradaki pakette |
| 5c | Küçük sağlamlık işleri: eski telefonda uyarı, kaybolan reklam haberi, iç notlar, "oyun" işareti (tasarım belgesi 1.18) | Oyun Geliştiricisi (öneri PR'ı); uyarı yazısını Kemal onaylar | `npm run build:magaza` (`araclar/paket-denetimi.mjs`), `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 8. ve 9. madde | Öneri (`ajans/kucuk-saglamlik`); 1.0.2'de yok, sıradaki pakette |
| 5f | Yeni kar tanesi çizimi (tasarım belgesi 1.20) | Oyun Geliştiricisi (öneri PR'ı) | Etkinlik düğmesi, Mağaza → Kış | Öneri (`ajans/kar-tanesi`); sıradaki pakette. Play'deki giriş ekranı görüntüsü eski simgeyi gösteriyor, yeniden çekilir |
| 6 | Sürüm adı ve kodu: `versionName`, `versionCode` | Oyun Geliştiricisi (öneri PR'ı) | `android/app/build.gradle`; kod son yüklenenden büyük | 1.0.2 (3) yapıldı; 1.0.3 herkese açık paketten hemen önce |
| 7 | Hakkında'da yazan sürüm mağazadakiyle aynı (Kemal, 23 Aralık) | Kendiliğinden: tek yerden, `versionName`'den okunur | Ayarlar → Hakkında → Sürüm | Yapıldı |
| 8 | İmzalı paket: GitHub → Actions → "Android paketi" | Kol | Çalıştırma özetinde "İmzalı"; sürüm adı ve kodu Play'de doğru | 6'dan sonra |
| 9 | AdMob test modu: 1.0.1'de açık, 1.0.2 eklenecek; herkese açılan sürümde (1.0.3) kapalı olmalı | Kol (AdMob) | AdMob'daki listede herkese açılan sürüm yok | Yayından hemen önce |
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

Bilgisayarda sahte Android ile bakıldı (`araclar/telefon-denetimi.cjs`); gerçek telefonda hiçbiri denenmedi.

1. İlk açılış: Nasıl oynanır; Avrupa'da Google'ın formu da çıkar, form ekrandayken oyun durur. Türkiye'de reklam sorusu çıkmaz (1.0.2'de çıkar).
2. Ödül düğmesinde "Reklam izle" yazar; sayısı 0 olan yardımcı önce sorar, Vazgeç ve geri tuşu oyunu sürdürür (1.0.2'den sonraki pakette). Reklam "Test Ad" yazar; kapanınca ödül gelir, müzik ancak o zaman başlar.
3. Uçak modunda aç: oyun oynanır, ödül düğmesi yok. İnterneti aç: en çok bir iki dakika sonra ödül düğmesi gelir.
4. Oyundan çık, bir dakika sonra dön: süre kaldığı yerden, ses geri gelir.
5. Geri tuşu: duraklatma kapanır; bölümde giriş ekranına döner; girişte "Çıkmak istiyor musun?".
6. Telefonun yazı boyutu en büyükken: oyunun yazıları taşmaz.
7. Kamera deliği olan telefonda üst şerit deliğin altında kalmaz.
8. Reklam açıkken telefonun ana ekranına çık, oyunun simgesine bas: oyun duraklı kalmamalı (en çok birkaç saniye bekler).
9. Tablette oyun dik durur (1.0.2'den sonraki pakette).
