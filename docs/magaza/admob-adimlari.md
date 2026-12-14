# AdMob · Kemal için adım adım rehber (ödüllü reklam)

**TASLAK · Kemal onaylayacak.** **AdMob kuruldu (Kemal, 14 Aralık 2026):** bireysel hesap, uygulama ve dört ödüllü reklam
birimi açıldı; kimlikler aşağıda ("AdMob kimlikleri"). Kalan tek adım Kemal'in: **ödeme profilini girmek**; sonra Google
hesabı inceler (Kemal'in aktardığına göre yaklaşık 24 saat). Ajans AdMob'a girmedi; adımları Kemal kendi Google hesabından yaptı.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/admob-hazirlik`). Oyunda reklam kodu **yok**; bu
belge yalnız hazırlık. Reklamı oyuna koyan iş ayrı bir PR olacak (paketleme yöntemi seçildikten sonra).

## Kemal'in kararları (14 Aralık 2026; bu belge bunlara göre yazıldı)

İki tur: ilk turda para modeli, ağ ve yaş; ikinci turda ajansın soruları (ödüller, ikinci şans, app-ads.txt, reklam
içerik sınıfı) ve veri sorumlusu. Bu belgede açık soru kalmadı; hukuki metinlerin hukuki kontrolü ve Türkiye'de reklam
onayı (5. adım) hukuki kontrolde.

| Konu | Karar |
|---|---|
| Para modeli | Oyun ücretsiz; **yalnız isteğe bağlı ödüllü reklam**. Zorunlu (kendiliğinden açılan) reklam yok. |
| Ödüllü reklamın dört yeri | 1) **1 yardımcı**, 2) **para**, 3) **1 can**, 4) **ikinci şans: hamle bitince +5 hamle**. Kemal: "hepsini kazanabilsin, hepsi için izleyebilsin": oyuncu dördünü de ayrı ayrı reklamla alabilir; her biri ayrı reklam birimi. "+5 hamle" onaylı (5). "Günlük ödülü ikiye katla" ve "ek ipucu / geri al" bu dört ödülle değişti. |
| Reklam içerik sınıfı | **PG** (en yüksek sınıf; 4. adım) |
| app-ads.txt | **kems.company** sitesinin kökünde (`https://kems.company/app-ads.txt`; 6. adım) |
| Reklam ağı | **AdMob** (Google). Hesap açıldı (14 Aralık; bireysel hesap, Kemal). |
| Yaş | **13 yaş ve üstü** |
| Web sürümü | Web'de reklam yok; ödül reklamsız. |
| Veri sorumlusu | **H. Kemal Gündoğdu (Kems Company) · contact@kems.company** (destek e-postası da contact@kems.company); hukuki metinlere işlendi |
| Kapalı test | Ödüllü reklamlı sürüm girer (`BENIOKU.md`'deki **B**). |
| Play kategorisi | **Bulmaca** (`magaza-ayarlari.md` → 2a) |

## AdMob kimlikleri (Kemal kurdu, 14 Aralık 2026)

Bunlar gizli değil (oyunun paketinde zaten görünür). Uygulama AdMob'da **"Dondurmacı Kızlar Lite"** adıyla, **Android**,
"mağazada henüz yok" olarak eklendi.

| Ne | AdMob'daki adı | Bizdeki adı | Ödül (AdMob'a yazılan) | Kimlik |
|---|---|---|---|---|
| Uygulama | Dondurmacı Kızlar Lite | | | `ca-app-pub-7268362769237824~9717517305` |
| Ödüllü reklam birimi 1 | Ödüllü - Yardımcı | `odul-yardimci` | 1 Yardimci | `ca-app-pub-7268362769237824/7331027113` |
| Ödüllü reklam birimi 2 | Ödüllü - Para | `odul-para` | 1 Para (miktarı oyun kodu belirler; DENEME 25) | `ca-app-pub-7268362769237824/5990200293` |
| Ödüllü reklam birimi 3 | Ödüllü - Can | `odul-can` | 1 Can | `ca-app-pub-7268362769237824/7115258909` |
| Ödüllü reklam birimi 4 | Ödüllü - İkinci şans | `odul-ek-hamle` | 5 Hamle | `ca-app-pub-7268362769237824/1879244099` |
| Yayıncı kimliği | | | | `pub-7268362769237824` |

**app-ads.txt satırı:** `google.com, pub-7268362769237824, DIRECT, f08c47fec0942fa0`. `https://kems.company/app-ads.txt`
olarak kems.company'nin köküne girer (Kems-Ajans deposunda `site/kems-company/app-ads.txt`; ayrı PR'ı Kems açıyor).

**Kural:** geliştirmede ve web'de **Google'ın test reklam birimleri** kullanılır (8. adım); yukarıdaki gerçek kimlikler
yalnız **mağaza paketine** girer (ileride `.env.magaza` ya da mağaza derleme ayarı; reklam kodu ayrı PR). Bu PR'da kod yok.

İşaretlerin anlamı:
- **[Ekrandan doğrulanacak]**: Google'ın ekranı ya da kuralı bilgiden yazıldı; Kemal hesabı açınca ekranda görür,
  farklıysa ekrandaki geçerlidir. AdMob'a girilmedi, hiçbir adım denenmedi.
- `[Kemal]`: Kemal'in kararı ya da bilgisi.

## Ödüller: dört nokta ve önerilen sınırlar (DENEME)

Adlar oyunun kendi adları (`src/ayarlar.ts`, tasarım belgesi 0.34, 0.39): **yardımcı** (alttaki şeritteki beş
yardımcı: Bandı boşalt, Sütunları karıştır, Sabrı durdur, Fazla bant yeri, +1 sütun), **para** (oyunun parası; adı
`[Kemal]`, ekranda ad yok), **can**, **+5 hamle** (altıncı yardımcı; yalnız hamle bitince sunulur).

Sınırlar ve para miktarı **DENEME**: ajansın önerisi, Kemal onaylayınca kesinleşir. Kod PR'ında öbür sayılar gibi ayar
dosyasına (`src/veri/oyun-ayarlari.json`) tek yerde girer.

| # | Ödül (reklam başına) | Nerede (öneri) | Günde en çok (DENEME) | İki reklam arası en az (DENEME) | Gerekçe |
|---|---|---|---|---|---|
| 1 | **1 yardımcı** (oyuncunun seçtiği; şeritteki beşten biri) | Sayısı 0 olan yardımcı düğmesinde küçük reklam işareti | **3** | **5 dakika** | Yardımcı mağazada 100 para; günde 3 bedava yardımcı oyunu kolaylaştırır ama bölüm başına "her yardımcıdan en çok 1" kuralı (onaylı) yine geçerli. 5 dakika, aynı bölümün içinde art arda izleyip zorluğu kırmayı yavaşlatır. |
| 2 | **Para: 25** (DENEME) | Mağaza'da, paranın yanında | **3** | **5 dakika** | 25, günlük ödülün her günkü parasıyla aynı (onaylı 25) ve sandığın 20–50'sinin ortasında. Günde en çok 75 para: bir yardımcı (100) ya da bir can (90) için birkaç gün; tema (500) ve kostüm (800) reklamla değil oynayarak gelir. |
| 3 | **1 can** | "Can yok" penceresi ve can göstergesi; yalnız can 5'in altındayken | **3** | **15 dakika** | Can kendiliğinden 15 dakikada bir doluyor (onaylı); reklam bu süreyi bir kez kısaltır, daha sık olursa can sistemi anlamını yitirir. Reklamla gelen can zamanla dolan gibi en çok 5'e çıkar (hediye can 6'ya çıkar; reklam hediye sayılmaz). |
| 4 | **+5 hamle** (onaylı 5) | "Hamle bitti" penceresi: elinde "+5 hamle" yoksa "Reklam izle, +5 hamle" | **5** | **yok** (bölüm başına **1 kez**) | Ödül bölümün içinde ve tek seferlik; arada bekleme kaybedilen bölümü boşa çıkarır. Bölüm başına 1 kez, oyuncu elindeki "+5 hamle"yi kullandıktan sonra ikinci kez reklamla uzatmasın diye. Günde 5, zor bölümlerde ikinci şansı kısmadan sınırsız uzatmayı keser. |

Ortak kurallar (öneri): reklam yalnız oyuncu düğmeye basınca açılır; reklam hazır değilse ya da internet yoksa düğme
görünmez; reklam yarıda kapanırsa ödül yok; günlük sınır telefonun gününe göre gece yarısı yenilenir; sınır dolunca
düğme o gün görünmez (uyarı ya da baskı dili yok). Web sürümünde reklam yok, ödül reklamsız (Kemal'in kararı): web'de
aynı dört düğme reklam açmadan ödülü verir; günlük sınır ve bekleme süresi web'de de aynı (öneri).

"Günlük ödülü ikiye katla" kalktı: Günlük Ödül penceresi bugünkü gibi yalnız "Al".

---

## 1. AdMob hesabını aç

1. Bilgisayarda **admob.google.com** adresine git, **Play Console'u açtığın Google hesabıyla** gir (iki hesap
   karışmasın; ödeme ve adres bilgisi aynı kişide olur). İki adımlı doğrulama açık olsun.
2. Ülke, saat dilimi ve ödeme para birimi sorulur. Ülke: Türkiye. **[Ekrandan doğrulanacak]**: bunlardan bazıları
   sonradan değiştirilemeyebilir; seçmeden önce ekrandaki notu oku.
3. AdMob'un şartlarını oku, kabul et. Hesap açılınca Google hesabı inceler; inceleme bitene kadar reklam gösterilmeyebilir.
   Süre Google'a bağlı; bilinmiyor.
4. **Ödeme bilgileri** (AdMob → Ödemeler): ad, adres, banka hesabı, vergi bilgisi (ABD dışındaki kişi için
   genelde W-8BEN). Bunu reklam gerçekten gelir getirmeye başlayınca yapmak da olur. Ödeme eşiği, Google'ın posta ile
   adres doğrulama kodu (PIN) gönderip göndermediği ve tutarlar: **[Ekrandan doğrulanacak]**; belgeye sayı yazılmadı.
   Not: Play'de reklamlı uygulama yayınlanınca yasal adın ve adresin mağazada görünür
   (`play-console-beyanlari.md` → "Kemal için ek not").

## 2. Uygulamayı AdMob'a ekle

1. AdMob → **Uygulamalar → Uygulama ekle**.
2. Platform: **Android**.
3. "Uygulama desteklenen bir mağazada yayında mı?" → **Hayır** (henüz Play'de değil). Play'e çıkınca uygulama
   AdMob'da mağaza sayfasına bağlanır (aşağıda 6. adım). **[Ekrandan doğrulanacak]**
4. Uygulama adı: AdMob'un iç adı; yalnız sen görürsün. Mağazadaki adla aynı olması önerilir (`[Kemal]`).
5. "Kullanıcı metrikleri" gibi bir seçenek sorulursa: **kapalı** önerilir (ek veri toplamasın; veri güvenliği formu
   sade kalır). **[Ekrandan doğrulanacak]**
6. Ekle'ye bas. AdMob bir **uygulama kimliği** verir. Biçimi: `ca-app-pub-` + rakamlar + `~` + rakamlar.

## 3. Dört ödüllü reklam birimi oluştur

Her biri için: AdMob → uygulama → **Reklam birimleri → Reklam birimi ekle → Ödüllü** (Rewarded).
"Ödüllü geçiş" (Rewarded interstitial) **seçilmez**: o tür reklam oyuncu istemeden açılır; karar "zorunlu reklam yok".

**Yapıldı (Kemal, 14 Aralık).** Bizdeki ad ile AdMob'daki ad eşleşmesi:

| # | Yer | Bizdeki ad (kodda) | AdMob'daki adı | Kimlik |
|---|---|---|---|---|
| 1 | 1 yardımcı | `odul-yardimci` | Ödüllü - Yardımcı | `ca-app-pub-7268362769237824/7331027113` |
| 2 | Para | `odul-para` | Ödüllü - Para | `ca-app-pub-7268362769237824/5990200293` |
| 3 | 1 can | `odul-can` | Ödüllü - Can | `ca-app-pub-7268362769237824/7115258909` |
| 4 | İkinci şans: +5 hamle | `odul-ek-hamle` | Ödüllü - İkinci şans | `ca-app-pub-7268362769237824/1879244099` |

Dört ayrı birim, her ödülün izlenme sayısı AdMob'da ayrı görünsün diye (Kemal: "hepsi için izleyebilsin").

- **Ödül ayarı** (miktar ve ödül adı) sorulursa: AdMob'a yazılan değer yalnız bilgi olur, ödülü oyunun kendisi verir.
  Öneri: yardımcı 1, para 25 (DENEME), can 1, hamle 5; ödül adı `yardimci`, `para`, `can`, `hamle`. Bunun oyunu etkileyip etkilemediği kod PR'ında denenir. **[Ekrandan doğrulanacak]**
- Her birim bir **reklam birimi kimliği** verir. Biçimi: `ca-app-pub-` + rakamlar + `/` + rakamlar.
- Gelişmiş ayarlarda "sıklık sınırı" gibi bir seçenek varsa boş bırak: günlük sınırı ve bekleme süresini oyun
  kendisi sayar (yukarıdaki DENEME tablosu); AdMob'a ikinci bir sınır yazılırsa ikisi karışır.

## 4. Reklam içeriğini 13 yaş ve üstüne göre ayarla

1. AdMob → **Engelleme kontrolleri** → içerik ayarlarında **en yüksek reklam içerik sınıfı**. Seçenekler genelde
   G (her yaş), PG (ebeveyn rehberliği), T (gençler), MA (yetişkin). **[Ekrandan doğrulanacak]**
   - **Kemal'in kararı (14 Aralık): PG.** En yüksek sınıf PG seçilir (G ve PG reklamlar gelir; T ve MA gelmez).
2. Aynı ekranda hassas kategoriler (ör. kumar, alkol, flört) kapatılabiliyorsa kapatılması önerilir: oyun dondurma
   dükkânı, yaş anketinde bu konular yok. Hangilerinin varsayılan kapalı olduğu: **[Ekrandan doğrulanacak]**.
3. **Çocuklara yönelik değil.** 13 yaş ve üstü seçildiği için uygulama "çocuklara yönelik" işaretlenmez; Google'ın
   Aileler politikası ve "Families" onaylı reklam ağı kuralı bu durumda gerekmez. Play Console'daki hedef kitle
   beyanı (`play-console-beyanlari.md` → 6: 13–15, 16–17, 18 ve üstü; 12 ve altı işaretlenmez) ile AdMob ayarı aynı
   şeyi söylemeli. Play "mağaza girişi çocukların ilgisini çekebilir" derse reklam ayarı da değişir; o zaman yeniden
   bakılır.

## 5. Onay formu (AB, Birleşik Krallık; Türkiye)

1. AdMob → **Gizlilik ve mesajlaşma** (Privacy & messaging). Burada Google'ın kendi onay aracı (UMP) için mesaj
   hazırlanır; oyun ilk açılışta bu pencereyi gösterir (kod PR'ı).
2. **Avrupa düzenlemeleri (GDPR) mesajı oluştur.** Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'deki
   oyuncuya kişiselleştirilmiş reklam için onay sorulur. Google bu bölgelerde reklam göstermek için onaylı bir onay
   aracı ister; Google'ın kendi aracı bunu karşılar. **[Ekrandan doğrulanacak]**
   - Mesajda gizlilik politikası adresi: `https://hkemal94.github.io/DK-Lite/gizlilik.html` (reklamlı metin
     yayına girince; `gizlilik-politikasi-reklamli.md`).
   - Dil: Türkçe ve İngilizce.
   - "Reddet" düğmesi olsun mu, mesajın görünüşü: ekranın seçenekleri; öneri "Kabul et" ile aynı belirginlikte
     "Reddet". `[Kemal]`
3. **Türkiye (KVKK):** AdMob'da Türkiye'ye özel bir mesaj türü olup olmadığı **doğrulanmadı**. Türkiye'deki oyuncu
   için onay penceresi gerekip gerekmediği ve kişiselleştirilmiş reklamın varsayılanı (açık mı kapalı mı) **hukuki
   kontrolde** karar verilir (`kvkk-aydinlatma-reklamli.md`'deki `[hukuki kontrol]` yerleri). Karar gelene kadar
   temkinli seçenek: Türkiye'de de onay sorulur ya da yalnız kişiselleştirilmemiş reklam gösterilir. `[Kemal]`
4. ABD eyaletleri için ayrı mesaj türü varsa: oyun ABD'de de satılırsa bakılır; şimdilik öneri yok.
5. Oyunda **"Gizlilik seçenekleri"** düğmesi olur (Ayarlar → Hakkında altında; kod PR'ı): oyuncu verdiği onayı
   sonradan değiştirebilir. Google bunu ister. **[Ekrandan doğrulanacak]**

## 6. Play'e çıkınca: mağaza bağlantısı ve app-ads.txt

1. Oyun Play'de (kapalı test dahil mi, yalnız herkese açık mı: **[Ekrandan doğrulanacak]**) görününce AdMob →
   uygulama → **Uygulama ayarları → Mağaza bilgisi ekle** ile Play sayfasına bağlanır. Google uygulamayı inceler;
   inceleme bitmeden reklam sınırlı gelebilir.
2. **app-ads.txt:** reklam alıcılarına "bu oyunun reklam yerini yalnız bu hesap satar" diyen küçük bir yazı dosyası.
   - AdMob → uygulama → **app-ads.txt** sekmesi tek satırlık metni verir. Biçimi:
     `google.com, pub-…, DIRECT, …` (rakamlar senin yayıncı kimliğin). Bu satırı bize iletirsin.
   - Dosya, Play sayfasındaki **"Web sitesi"** alanında yazan sitenin **kök adresinde** durmalı:
     `<web sitesi>/app-ads.txt`. Bu yüzden Play'deki web sitesi alanı boş kalamaz (`magaza-ayarlari.md` → 3; bugün
     "`[Kemal]`").
   - **Kemal'in kararı (14 Aralık): kems.company.** Dosyanın adresi `https://kems.company/app-ads.txt` olur; Play'deki
     "Web sitesi" alanına `https://kems.company` yazılır (`magaza-ayarlari.md` → 3).
   - **Satır geldi (14 Aralık):** `google.com, pub-7268362769237824, DIRECT, f08c47fec0942fa0`. Kems-Ajans deposunda
     `site/kems-company/app-ads.txt` olarak eklenir (ayrı öneri PR'ı Kems açıyor, Kemal birleştirir). Sitenin o dosyayı kök adreste gerçekten gösterdiği yayından sonra tarayıcıda açılarak denenir.
   - AdMob dosyayı kendisi tarar; süresi
     **[Ekrandan doğrulanacak]**.
   - app-ads.txt olmadan da reklam çıkabilir, ama Google gelirin düşebileceğini söyler. **[Ekrandan doğrulanacak]**

## 7. Play Console'da reklamla ilgili beyanlar

Hepsi `BENIOKU.md` → "Play Console'da sırayla" listesinde; reklamlı sürüm için:

| Play Console ekranı | Cevap | Nereden |
|---|---|---|
| Reklamlar | **Evet, uygulamam reklam içeriyor** (ödüllü reklam da reklamdır). Mağazada "Reklam içerir" etiketi çıkar. | `play-console-beyanlari.md` → 3 (B) |
| Reklam kimliği | **Evet.** Amaç: Reklam veya pazarlama, Analiz, Dolandırıcılığı önleme ve güvenlik (AdMob'un beyanına göre işaretlenir). Reklam kütüphanesi pakete reklam kimliği iznini kendisi ekler; paketlemede bakılır. | `play-console-beyanlari.md` → 4 (B) |
| Veri güvenliği | AdMob'a göre doldurulmuş taslak | `veri-guvenligi-reklamli.md` |
| Hedef kitle | 13–15, 16–17, 18 ve üstü | `play-console-beyanlari.md` → 6 |
| Gizlilik politikası | Reklamlı metin | `gizlilik-politikasi-reklamli.md` |
| Kategori | Bulmaca | `magaza-ayarlari.md` → 2a |

Google'ın AdMob için yazdığı veri güvenliği sayfası ("Google Mobile Ads SDK" Play veri açıklaması):
https://developers.google.com/admob/android/privacy/play-data-disclosure. Formu doldururken o sayfa açık tutulur,
satır satır karşılaştırılır. **[Ekrandan doğrulanacak]**

## 8. Test reklamlarıyla deneme (gerçek reklama dokunma)

**Kendi gerçek reklamına dokunmak ya da çevrene dokundurmak yasak**; Google hesabı kapatabilir. Bu yüzden:

1. Kod PR'ı ilk önce **Google'ın herkese açık test kimlikleriyle** gelir; ekranda "Test Ad" yazan reklam çıkar, gelir
   yazılmaz, hesaba zarar gelmez. Google'ın Android test kimlikleri (Google'ın belgesinden; kod PR'ında yeniden bakılır):
   - Test uygulama kimliği: `ca-app-pub-3940256099942544~3347511713`
   - Test ödüllü reklam birimi: `ca-app-pub-3940256099942544/5224354917`
2. Senin gerçek kimliklerin (yukarıda "AdMob kimlikleri") yalnız mağaza paketine girer (ileride `.env.magaza` ya da
   mağaza derleme ayarı); geliştirmede ve web'de hep test kimlikleri. Kapalı testte 15 kişi gerçek reklam görür; hepsi çevren
   olduğu için onlara "reklama dokunmak zorunda değilsiniz, ödül için izlemek yeter" denmesi önerilir.
3. Kendi telefonunu **test cihazı** olarak eklemek: AdMob → **Ayarlar → Test cihazları → Test cihazı ekle**
   (telefonun reklam kimliği istenir: Android Ayarlar → Gizlilik ya da Google → Reklamlar; yeri telefona göre değişir).
   Test cihazında gerçek kimlikle bile test reklamı çıkar. **[Ekrandan doğrulanacak]**
4. Denenecekler (kod PR'ında yazılır): dört düğme yalnız reklam hazırsa görünür; reklam yarıda kapatılırsa ödül
   verilmez; günlük sınır ve bekleme süresi doğru sayılır; "+5 hamle" bölümde bir kez; internet yokken oyun takılmaz, düğme görünmez; web sürümünde reklam yok.

## 9. Kemal'den beklenen

- **Ödeme profilini gir** (AdMob → Ödemeler; 1. adım, 4). Sonra Google hesabı inceler.

İletilenler (14 Aralık, tamam): uygulama kimliği, dört reklam birimi kimliği, yayıncı kimliği ve app-ads.txt satırı
(yukarıda "AdMob kimlikleri").

**Asla iletme, sohbete ve KKM'ye yazma:** Google hesap şifresi, iki adımlı doğrulama kodu, posta ile gelen PIN, banka
hesabı ve kart bilgisi, vergi kimlik numarası. Ajans AdMob'a girmez; hesaba kimseyi ekleme gereği yok.

## 10. Sonra ne olur (ajans tarafı, sırayla)

1. Paketleme yöntemi seçilir (`kapali-test.md`; ajansın önerisi Capacitor, doğrulanmadı). AdMob yalnız telefon
   uygulamasında çalışır; web'de reklam olmadığı için bu kararla uyumlu.
2. Kod PR'ı: AdMob kütüphanesi, onay penceresi, "Gizlilik seçenekleri" düğmesi, dört ödül düğmesi (1 yardımcı, para,
   1 can, +5 hamle) ve DENEME sınırlar; önce test kimlikleriyle; web sürümünde reklamsız ödül.
3. Hukuki metinlerin reklamlı hâli oyuna ve herkese açık sayfalara girer (bugün yalnız belge:
   `gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`).
4. app-ads.txt: satır geldi (14 Aralık); Kems-Ajans deposunda `site/kems-company/app-ads.txt` olarak eklenir (öneri PR'ı Kems açıyor).
5. Veri güvenliği formu, AdMob'un sayfası ve paketin gerçek izinleriyle son kez karşılaştırılır.

## Ne denenmedi

Ajans AdMob'a ve Play Console'a girmedi; AdMob hesabını ve birimleri Kemal kurdu (14 Aralık), kimlikleri Kemal iletti.
Reklam kodu yok. Ekran adları, menü yolları ve kurallar bilgiden
yazıldı; Google bunları değiştirebilir. **[Ekrandan doğrulanacak]** yazan her yerde ekrandaki geçerlidir.
