# DK Lite · Herkese açık sürümden önce

Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 23 Aralık 2026 (`ajans/surum-1-0-2-hazirlik`). Tek sayfa: herkese açık sürüm
çıkmadan ne değişecek, kim yapar, nasıl denetlenir. Test adımları `kapali-test.md`, paket `android-paketi.md`.

**Durum (24 Aralık 2026): kapalı testte 1.0.3 (4) var, açılıyor. 1.0.4 (5) sürümü ana dalda; imzalı paket henüz yok, Kemal gün seçince üretilir.** Alpha kanalı, 178 ülke, 25 testçi. 14 gün
**6 Ocak 2027**'de dolar. 1.0.1 ve 1.0.2 açılışta çöktüğü için ilk günlerin kullanımı az görünebilir, başvuru kayabilir. **1.0.4'ün ne zaman
yükleneceğine Kemal karar verir;** o zamana kadar paket üretilmez.

**1.0.4'te (tasarım belgesi 1.22–1.24):** geri tuşu her açılışta çalışır; hızlı kaydırma bölüm açmaz, satın aldırmaz; can 0 iken bekleyen
bölüm oynanmaz; telefonun saati geri alınınca can ve ödül sayaçları takılmaz; tablette başlık, balonda rakam (#170); cevap vermeyen reklam
isteği yeniden denenir (#169). **Play'e girilecek:** yeni giriş, oyun ve Mağaza görüntüleri (çekildi, taslak;
Kemal onaylayınca Kol girer: `gorseller/README.md` → "Play'de değiştirmek").

**Sürüm numarası:** Google Play aynı sürüm kodunu iki kez kabul etmez. Test sürerken en az üç güncelleme çıkar (Kemal, 24 Aralık): 1.0.3,
1.0.4 ve testçi raporlarıyla 1.0.5 (2 Ocak civarı). Üçü de AdMob'da test modunda olur, gerçek reklam göstermez. Herkese açılan sürüm bu yüzden
**testçilere giden son sürümden bir sonraki numara** olur.

**Hata ayıklama sembolleri:** Play "yerel kodun sembol dosyası yok" diye uyarır; uyarı 1.0.4'te de kalır, oyunu etkilemez. Paketteki tek yerel
dosya reklam eklentisinden sembolsüz geliyor; ayar açılınca da sembol çıkmadı (tasarım belgesi 1.22).

## Sıradaki paketi yüklemek (Kol; sürüm numarası yükselten PR birleşince, bu sırayla)

Aşağıda **YENİ** = sıradaki sürüm; şimdi **1.0.4 (5)**. Kemal "yükle" demeden başlanmaz.

1. **AdMob → test modu: YENİ sürümü EKLE** (öncekiler listede kalır). Paket yüklenmeden önce yapılır; yoksa testçiler gerçek reklam görür.
2. GitHub → Actions → **"Android paketi"** → Run workflow → `main`. Önce paketi Android 13, 14, 15 ve 16 emülatöründe dener (açılış, geri tuşu, uçak modu,
   reklam ve ödül; kırk dakika kadar), hepsi yeşilse imzalar. Kırmızıysa `dk-lite-play` hiç çıkmaz; yüklenecek paket yoktur. "Google reklam
   vermedi" yazıyorsa bir süre sonra yeniden çalıştırılır. Artifacts → `dk-lite-play` indir (`deneme-paketi` DEĞİL; o imzasızdır).
3. Aynı paket Play'in **dahili uygulama paylaşımıyla** Kemal'in telefonunda açılır; açılmadan testçiye gitmez.
4. Play Console → **Kapalı test → Alpha → Yeni sürüm oluştur** → `app-release.aab`'ı yükle. Ekranda **YENİ** sürüm yazmalı.
5. Sürüm notunu yapıştır (üç dil; aşağıda).
6. Kaydet, **incelemeye gönder**.
7. Yüklemeden birkaç saat sonra: Play Console → **Lansman öncesi rapor** (gerçek cihazlar) ve **Kilitlenmeler ve ANR'ler**'e bak.

**Kanalı DURAKLATMA, testçi listesine dokunma:** 14 günün kesintisiz sayımı bozulabilir.

1.0.4'ün sürüm notu ("yenilikler" alanı; dil başına en çok 500 harf):

```
<tr-TR>
Düzeltmeler:
• Telefonun geri tuşu bazı açılışlarda çalışmıyordu.
• Bölümler'de hızlı kaydırınca bölüm açılıyor, Mağaza'da istemeden oyun parası harcanabiliyordu.
• Telefonun saati değişince can ve ödül sayaçları takılıyordu.
• Reklam cevap vermezse ödül düğmesi artık yeniden gelir.
• Tablette pencere başlığı düğmeye biniyordu.
• Müşterinin istediği ürün sayısı artık tam görünür.
</tr-TR>
<en-US>
Fixes:
• The phone's back button did not work after some launches.
• Fast scrolling could open a level, or spend coins in the Shop by accident.
• Life and reward timers got stuck when the phone's clock changed.
• If an ad does not respond, the reward button now comes back.
• On tablets, window titles overlapped a button.
• The number of items a customer wants is now fully visible.
</en-US>
<pt-BR>
Correções:
• O botão voltar do celular não funcionava em algumas aberturas.
• Rolar rápido podia abrir uma fase ou gastar moedas na Loja sem querer.
• Os contadores de vidas e prêmios travavam quando o relógio do celular mudava.
• Se um anúncio não responder, o botão de prêmio volta a aparecer.
• Em tablets, o título das janelas cobria um botão.
• A quantidade que o cliente pede agora aparece inteira.
</pt-BR>
```

## Herkese açık sürüme kadar

| # | Ne değişecek | Kim yapar | Nasıl denetlenir | Durum |
|---|---|---|---|---|
| 1 | Kapalı test: 12 kişi, 14 gün kesintisiz; sonra üretim erişimi başvurusu | Kemal (davet, başvuru) | Play Console'da testçi sayısı ve üretim erişimi | 25 kişi katıldı; 14 gün 6 Ocak 2027'de dolar |
| 2 | Testte bulunan hatalar | Oyun Geliştiricisi (öneri PR'ı) | `npm run build`, ekran, telefon ve hata denetimi; testçi yeni paketi açar | Altı hata ve reklam beklemesi 1.0.4'te (#169, #170); testçi raporları 1.0.5'te |
| 3 | Gerçek telefonda deneme: ilk açılış, reklam sorusu, dört ödül, ses, geri tuşu, uzun telefonda kamera deliği | Kemal ya da testçiler | Aşağıdaki "Telefonda bakılacaklar" | Bekliyor |
| 4 | Hukuki metinlerin son hâli; başlarındaki "TASLAK" yazısı kalkar | Hukukçu; sonra Oyun Geliştiricisi (oyun), Kems (kems.company'deki gizlilik sayfaları) | `docs/hukuki-kontrol.md`'de soru kalmaz; oyunda ve sayfada "TASLAK" yok; iki yerde metin aynı | Bekliyor (hukukçu) |
| 5 | Ödül sınırları ve mağaza fiyatları | Kemal onayladı (24 Aralık) | `src/veri/oyun-ayarlari.json` → `reklam`, `magaza` | Birleşti (#164); 1.0.3'te |
| 5d | Kişiselleştirilmiş reklam hiçbir ülkede istenmez; Türkiye penceresi yok (tasarım belgesi 1.19) | Oyun Geliştiricisi (öneri PR'ı); Kems (kems.company'deki gizlilik sayfaları) | `araclar/reklam-kurali-denetimi.mjs` | Birleşti (#164); 1.0.3'te |
| 5e | Play'deki kısa ve uzun açıklama (sayısız, onaylı) ve Mağaza ekran görüntüsü (eski fiyat) | Kol girer; görüntüyü Oyun Geliştiricisi çeker | `magaza-girisi.md` | Yazı üç dilde yayında (24 Aralık, Kol); görüntü çekildi (taslak), Play'e girilmedi |
| 5b | Reklamdan önce açık soru: yardımcıda pencere, öbür ödül düğmelerinde "Reklam izle" yazısı (tasarım belgesi 1.17) | Oyun Geliştiricisi (öneri PR'ı) | `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 2. madde | Birleşti (#162); 1.0.3'te |
| 5c | Küçük sağlamlık işleri: eski telefonda uyarı, kaybolan reklam haberi, iç notlar, "oyun" işareti (tasarım belgesi 1.18) | Oyun Geliştiricisi (öneri PR'ı); uyarı yazısını Kemal onaylar | `npm run build:magaza` (`araclar/paket-denetimi.mjs`), `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 8. ve 9. madde | Birleşti (#163); 1.0.3'te |
| 5f | Yeni kar tanesi çizimi (tasarım belgesi 1.20) | Oyun Geliştiricisi (öneri PR'ı) | Etkinlik düğmesi, Mağaza → Kış | Birleşti (#165); 1.0.3'te. Play'deki giriş görüntüsü eski simgeyi gösteriyor; yenisi çekildi (taslak) |
| 6 | Sürüm adı ve kodu: `versionName`, `versionCode` | Oyun Geliştiricisi (öneri PR'ı) | `android/app/build.gradle`; kod son yüklenenden büyük | 1.0.4 (5) testçiler için; herkese açılan sürüm son test sürümünden bir sonraki numara |
| 7 | Hakkında'da yazan sürüm mağazadakiyle aynı (Kemal, 23 Aralık) | Kendiliğinden: tek yerden, `versionName`'den okunur | Ayarlar → Hakkında → Sürüm | Yapıldı |
| 7b | **Emülatör denemesi** (Android 13–16; Kemal'in kalıcı kuralı, 24 Aralık) | Kendiliğinden, "Android paketi"nin içinde; PR'da da çalışır | Dört sürüm yeşil, ekran görüntülerinde oyunun girişi | Her pakette zorunlu; geçmeden imza yok |
| 8 | İmzalı paket: GitHub → Actions → "Android paketi" | Kol | Çalıştırma özetinde "İmzalı"; sürüm adı ve kodu Play'de doğru | 6'dan sonra |
| 9 | AdMob test modu: 1.0.1, 1.0.2 ve 1.0.3 test modunda (24 Aralık, Kol); **1.0.4 yüklenmeden eklenir**. Herkese açılan sürüm listede olmaz | Kol (AdMob) | AdMob'daki listede herkese açılan sürüm yok | 1.0.4 için bekliyor |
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
5. Geri tuşu (oyunu birkaç kez kapatıp açarak; 1.0.3'te Android 13'te bazen çalışmıyordu): duraklatma kapanır; bölümde giriş ekranına döner; girişte "Çıkmak istiyor musun?".
6. Telefonun yazı boyutu en büyükken: oyunun yazıları taşmaz.
7. Kamera deliği olan telefonda üst şerit deliğin altında kalmaz.
8. Reklam açıkken telefonun ana ekranına çık, oyunun simgesine bas: oyun duraklı kalmamalı (en çok birkaç saniye bekler).
9. Tablette oyun dik durur (1.0.3'ten beri); pencere başlıkları köşe düğmesine binmez.
10. Bölümler'de ve Mağaza'da hızlı hızlı kaydır: bölüm açılmaz, para azalmaz.
