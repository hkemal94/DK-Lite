# DK Lite · Herkese açık sürümden önce

Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 23 Aralık 2026 (`ajans/surum-1-0-2-hazirlik`). Tek sayfa: herkese açık sürüm
çıkmadan ne değişecek, kim yapar, nasıl denetlenir. Test adımları `kapali-test.md`, paket `android-paketi.md`.

**Durum (30 Aralık 2026):** kapalı testte **1.0.4 (5)** var; Google'ın incelemesinden geçti, 28 Aralık'tan beri testçilerde (Alpha kanalı, 178 ülke).
Kemal telefonunda denedi, sorun yok. Play 28 Aralık'ta 12 testçiyle kesintisiz 4 gün gösteriyordu; 14 gün **7 Ocak 2027 civarında** dolar.
1.0.4'ün lansman öncesi raporu 28 Aralık'ta henüz çıkmamıştı, Kol yeniden bakıyor. 1.0.1 ve 1.0.2 açılışta çöktüğü için ilk günlerin
kullanımı az görünebilir, başvuru kayabilir.

**Sıradaki: 1.1.0 (7), hazırlanıyor, hedef 2 Ocak 2027** (1.0.5'in üç düzeltmesi içinde). İmzalı paket henüz yok. Üç dilde yeni giriş, oyun ve Mağaza görüntüleri Play'de taslakta;
1.0.5 ile birlikte incelemeye gider.

**Sürüm numarası:** Google Play aynı sürüm kodunu iki kez kabul etmez. Test sürerken en az üç güncelleme çıkar (Kemal, 24 Aralık): 1.0.3 ve
1.0.4 çıktı, üçüncüsü 1.0.5. Üçü de AdMob'da test modunda olur, gerçek reklam göstermez. Herkese açılan sürüm bu yüzden
**testçilere giden son sürümden bir sonraki numara** olur.

**Hata ayıklama sembolleri:** Play "yerel kodun sembol dosyası yok" diye uyarır; uyarı oyunu etkilemez. Paketteki tek yerel
dosya reklam eklentisinden sembolsüz geliyor; ayar açılınca da sembol çıkmadı (tasarım belgesi 1.22).

## Yayın kuralları (Kemal, 28 Aralık 2026)

Her sürümde bu sırayla. Adımın ayrıntısı bağlantıda; burada yeniden yazılmaz. Yanında durum yazmayan madde için durum yazılmadı.

**A · Paketten önce**

1. Mağaza adları ve uygulama kimliği kesin, Kemal onaylı (`magaza-girisi.md`).
2. Yükleme anahtarı (`android-paketi.md` → "Yükleme anahtarı").
3. Reklam kararı: yalnız isteğe bağlı ödüllü; kişiselleştirme kapalı, PG, kumar kapalı (`admob-adimlari.md`).
4. Gizlilik metni yayında; sayfa, Play beyanı ve paket aynı şeyi söylüyor.
5. Sürüm numarası tek yerden (`android/app/build.gradle`; aşağıdaki tablo, 6 ve 7).

**B · Play'den önce**

6. Android 13–16 denemesi yeşil (aşağıda "Sıradaki paketi yüklemek" → 2).
7. DK Lite'ın dört hatası denendi: geri tuşu, hızlı kaydırınca satın alma, saat geri alma, takılan reklam (tasarım belgesi 1.22–1.24).
8. AdMob test modu (aşağıda "Sıradaki paketi yüklemek" → 1).
9. Kemal'in telefonunda denendi (aşağıda "Telefonda bakılacaklar").

**C · Kapalı testten önce**

10. Testçi listesi (`kapali-test.md`).
11. Testçi siparişi (`kapali-test.md`).
12. Play beyanları (`play-console-beyanlari.md`).
13. Mağaza yazı ve görselleri (`magaza-girisi.md`).
14. İncelemeye gönderme: Kemal'in açık onayı.

**D · Testte**

15. Mağaza arama kelimesi ilk gün seçilir, erişimi yüksek olan. *Yapıldı.*
16. 12 testçi, 14 gün. *Sürüyor (yukarıda "Durum").*
17. Her yüklemeden sonra lansman öncesi rapora ve çökme sayfasına bakılır. *Açık.*
18. Test raporları okundu; testte en az üç güncelleme. *Açık.*

**E · Çıkış**

19. Üretim başvurusu (`kapali-test.md` → "Adımlar", 9). *Açık.*
20. Ön kayıt açıldı, profil bağlantıları oraya döndü. *Açık.*
21. Tanıtım: çıkmamış oyunun gönderisi atılmaz; yazı ve oyun ekranı aynı dilde. *Açık.*

## Sıradaki paketi yüklemek (Kol; sürüm numarası yükselten PR birleşince, bu sırayla)

Aşağıda **YENİ** = sıradaki sürüm; şimdi **1.1.0 (7)** (1.0.5'in üç düzeltmesi de içinde). Kemal "yükle" demeden başlanmaz.

1. **AdMob → test modu: YENİ sürümü EKLE** (öncekiler listede kalır). Paket yüklenmeden önce yapılır; yoksa testçiler gerçek reklam görür.
2. GitHub → Actions → **"Android paketi"** → Run workflow → `main`. Önce paketi Android 13, 14, 15 ve 16 emülatöründe dener (açılış, geri tuşu, uçak modu,
   reklam ve ödül; kırk dakika kadar), hepsi yeşilse imzalar. Kırmızıysa `dk-lite-play` hiç çıkmaz; yüklenecek paket yoktur. "Google reklam
   vermedi" yazıyorsa bir süre sonra yeniden çalıştırılır. Artifacts → `dk-lite-play` indir (`deneme-paketi` DEĞİL; o imzasızdır).
3. Aynı paket Play'in **dahili uygulama paylaşımıyla** Kemal'in telefonunda açılır; açılmadan testçiye gitmez.
4. Play Console → **Kapalı test → Alpha → Yeni sürüm oluştur** → `app-release.aab`'ı yükle. Ekranda **YENİ** sürüm yazmalı.
5. Sürüm notunu yapıştır (üç dil; aşağıda).
6. Kaydet; Kemal açıkça onaylayınca **incelemeye gönder**. 1.0.5'te yeni ekran görüntüleri de aynı incelemeye girer.
7. Yüklemeden birkaç saat sonra: Play Console → **Lansman öncesi rapor** (gerçek cihazlar) ve **Kilitlenmeler ve ANR'ler**'e bak.

**Kanalı DURAKLATMA, testçi listesine dokunma:** 14 günün kesintisiz sayımı bozulabilir.

**1.1.0'ın sürüm notu: TASLAK, Kemal onaylamadı** ("yenilikler" alanı; üç dil, dil başına en çok 500 harf). 1.0.5 ayrı yüklenmediyse
altındaki 1.0.5 notunun üç satırı da buna eklenir.

```
<tr-TR>
• Bölüm sayısı 1200 oldu: 601–1200 yeni.
• 10 yeni ürün hediye olarak geliyor.
• Yıldız kilidi kalktı: bölümü geçen ilerler.
• Hazır görünen reklamın bazen açılmaması düzeldi.
</tr-TR>
<en-US>
• Now 1200 levels: 601–1200 are new.
• 10 new products arrive as gifts.
• The star lock is gone: clear a level and move on.
• Fixed: an ad that looked ready sometimes did not open.
</en-US>
<pt-BR>
• Agora são 1200 fases: 601–1200 são novas.
• 10 novos produtos chegam como presente.
• A trava de estrelas acabou: passou de fase, avançou.
• Corrigido: um anúncio que parecia pronto às vezes não abria.
</pt-BR>
```

**1.0.5'in sürüm notu** ("yenilikler" alanı; üç dil, dil başına en çok 500 harf):

```
<tr-TR>
• Oyun açılırken menüden önce oyun ekranı artık görünmüyor.
• "Baştan Başla" artık önce soruyor; vazgeçersen can gitmez.
• Günlük Ödül günde bir kez açılıyor. Kapatırsan Günlük Bölüm'de seni bekler.
</tr-TR>
<en-US>
• The game screen no longer flashes before the menu when the game opens.
• "Restart" now asks first; cancel and you keep your life.
• Daily Reward opens once a day. If you close it, it waits for you in Daily Level.
</en-US>
<pt-BR>
• A tela do jogo não aparece mais antes do menu ao abrir.
• "Recomeçar" agora pergunta antes; se cancelar, você não perde vida.
• O Prêmio Diário abre uma vez por dia. Se você fechar, ele espera em Fase Diária.
</pt-BR>
```

**Geçmiş, 1.0.4 (5), 28 Aralık:** geri tuşu her açılışta çalışır; hızlı kaydırma bölüm açmaz, para harcatmaz; saat değişince sayaçlar takılmaz; cevap
vermeyen reklamdan sonra ödül düğmesi geri gelir; tablette başlık ve balonda ürün sayısı düzeldi (tasarım belgesi 1.22–1.24).

## Herkese açık sürüme kadar

| # | Ne değişecek | Kim yapar | Nasıl denetlenir | Durum |
|---|---|---|---|---|
| 1 | Kapalı test: 12 kişi, 14 gün kesintisiz; sonra üretim erişimi başvurusu | Kemal (davet, başvuru) | Play Console'da testçi sayısı ve üretim erişimi | Sürüyor; 14 gün 7 Ocak 2027 civarında dolar |
| 2 | Testte bulunan hatalar | Oyun Geliştiricisi (öneri PR'ı) | `npm run build`, ekran, telefon ve hata denetimi; testçi yeni paketi açar | Altı hata ve reklam beklemesi 1.0.4'te (#169, #170), testçilerde. Sıradakiler 1.0.5'te |
| 3 | Gerçek telefonda deneme: ilk açılış, reklam sorusu, dört ödül, ses, geri tuşu, uzun telefonda kamera deliği | Kemal ya da testçiler | Aşağıdaki "Telefonda bakılacaklar" | Kemal 1.0.4'ü telefonunda denedi, sorun yok; her sürümde yeniden bakılır |
| 4 | Hukuki metinlerin son hâli; başlarındaki "TASLAK" yazısı kalkar | Hukukçu; sonra Oyun Geliştiricisi (oyun), Kems (kems.company'deki gizlilik sayfaları) | `docs/hukuki-kontrol.md`'de soru kalmaz; oyunda ve sayfada "TASLAK" yok; iki yerde metin aynı | Bekliyor (hukukçu) |
| 5 | Ödül sınırları ve mağaza fiyatları | Kemal onayladı (24 Aralık) | `src/veri/oyun-ayarlari.json` → `reklam`, `magaza` | Birleşti (#164); 1.0.3'te |
| 5d | Kişiselleştirilmiş reklam hiçbir ülkede istenmez; Türkiye penceresi yok (tasarım belgesi 1.19) | Oyun Geliştiricisi (öneri PR'ı); Kems (kems.company'deki gizlilik sayfaları) | `araclar/reklam-kurali-denetimi.mjs` | Birleşti (#164); 1.0.3'te |
| 5e | Play'deki kısa ve uzun açıklama (sayısız, onaylı) ve Mağaza ekran görüntüsü (eski fiyat) | Kol girer; görüntüyü Oyun Geliştiricisi çeker | `magaza-girisi.md` | Yazı üç dilde yayında (24 Aralık, Kol); yeni görüntüler Play'de taslakta, 1.0.5 ile incelemeye gider |
| 5b | Reklamdan önce açık soru: yardımcıda pencere, öbür ödül düğmelerinde "Reklam izle" yazısı (tasarım belgesi 1.17) | Oyun Geliştiricisi (öneri PR'ı) | `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 2. madde | Birleşti (#162); 1.0.3'te |
| 5c | Küçük sağlamlık işleri: eski telefonda uyarı, kaybolan reklam haberi, iç notlar, "oyun" işareti (tasarım belgesi 1.18) | Oyun Geliştiricisi (öneri PR'ı); uyarı yazısını Kemal onaylar | `npm run build:magaza` (`araclar/paket-denetimi.mjs`), `araclar/telefon-denetimi.cjs`; telefonda aşağıdaki 8. ve 9. madde | Birleşti (#163); 1.0.3'te |
| 5f | Yeni kar tanesi çizimi (tasarım belgesi 1.20) | Oyun Geliştiricisi (öneri PR'ı) | Etkinlik düğmesi, Mağaza → Kış | Birleşti (#165); 1.0.3'te. Play'deki giriş görüntüsü eski simgeyi gösteriyor; yenisi Play'de taslakta |
| 6 | Sürüm adı ve kodu: `versionName`, `versionCode` | Oyun Geliştiricisi (öneri PR'ı) | `android/app/build.gradle`; kod son yüklenenden büyük | 1.0.4 (5) testçilerde, sıradaki 1.0.5 (6); herkese açılan sürüm son test sürümünden bir sonraki numara |
| 7 | Hakkında'da yazan sürüm mağazadakiyle aynı (Kemal, 23 Aralık) | Kendiliğinden: tek yerden, `versionName`'den okunur | Ayarlar → Hakkında → Sürüm | Yapıldı |
| 7b | **Emülatör denemesi** (Android 13–16; Kemal'in kalıcı kuralı, 24 Aralık) | Kendiliğinden, "Android paketi"nin içinde; PR'da da çalışır | Dört sürüm yeşil, ekran görüntülerinde oyunun girişi | Her pakette zorunlu; geçmeden imza yok |
| 8 | İmzalı paket: GitHub → Actions → "Android paketi" | Kol | Çalıştırma özetinde "İmzalı"; sürüm adı ve kodu Play'de doğru | 1.0.4 imzalandı ([çalıştırma](https://github.com/hkemal94/DK-Lite/actions/runs/51742751656)); 1.0.5'in imzalı paketi henüz yok |
| 9 | AdMob test modu: 1.0.1, 1.0.2 ve 1.0.3 test modunda (24 Aralık, Kol); **yeni sürüm yüklenmeden eklenir**. Herkese açılan sürüm listede olmaz | Kol (AdMob) | AdMob'daki listede herkese açılan sürüm yok | 1.0.5 için bekliyor |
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
| 13 Kasım 2023 sonrası kişisel hesap: 12 testçi, 14 gün kesintisiz ([kaynak](https://support.google.com/googleplay/android-developer/answer/14151465)) | 28 Aralık'ta Play 12 testçiyle kesintisiz 4 gün gösteriyordu | 7 Ocak 2027 civarında dolar |

## Telefonda bakılacaklar

Bilgisayarda sahte Android ile bakıldı (`araclar/telefon-denetimi.cjs`); paketin açıldığına emülatörde bakılır ("Android paketi" iş akışı). Kemal 1.0.4'ü kendi telefonunda denedi, sorun yok; maddelerin tek tek sonucu yazılı değil.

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
