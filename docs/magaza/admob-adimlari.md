# AdMob · Kemal için adım adım rehber (ödüllü reklam)

**TASLAK · Kemal onaylayacak.** **AdMob kuruldu (Kemal, 14 Aralık 2026):** bireysel hesap, uygulama ve dört ödüllü reklam
birimi açıldı; kimlikler aşağıda ("AdMob kimlikleri"). **15 Aralık 2026:** ödeme profili
tamamlandı; hesap onaylandı, reklam sunumu etkin (Kemal, Kol kontrol etti). Kalan: uygulama Play'de yayınlanınca AdMob'da
mağaza bağlantısı. Ajans AdMob'a girmedi; adımları Kemal kendi Google hesabından yaptı.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/admob-hazirlik`). **Reklam kodu oyuna girdi**
(14 Aralık 2026, öneri PR'ı `ajans/odullu-reklam-kod`; tasarım belgesi 0.81): dört ödül düğmesi, onay formu (5B),
"Gizlilik seçenekleri", sınırlar ayar dosyasında (`src/veri/oyun-ayarlari.json` → `reklam`, DENEME), kimlik kuralı (8. adım)
`araclar/reklam-denetimi.mjs` ile denetleniyor. Gerçek telefonda denenmedi; 5D ve 8.4'teki kontrol listesi telefonda yapılacak.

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

Kimliklerin kendisi belgelere yazılmaz (Kemal, 22 Aralık); AdMob'da nerede göründükleri aşağıda. Şifre değiller:
oyunun paketinde zaten görünürler. Menü adları bilgiden yazıldı. **[Ekrandan doğrulanacak]** Uygulama AdMob'da **"Dondurmacı Kızlar Lite"** adıyla, **Android**,
"mağazada henüz yok" olarak eklendi.

| Ne | AdMob'daki adı | Bizdeki adı | Ödül (AdMob'a yazılan) | Kimlik nerede görünür |
|---|---|---|---|---|
| Uygulama | Dondurmacı Kızlar Lite | | | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Uygulama ayarları |
| Ödüllü reklam birimi 1 | Ödüllü - Yardımcı | `odul-yardimci` | 1 Yardimci | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| Ödüllü reklam birimi 2 | Ödüllü - Para | `odul-para` | 1 Para (miktarı oyun kodu belirler; DENEME 25) | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| Ödüllü reklam birimi 3 | Ödüllü - Can | `odul-can` | 1 Can | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| Ödüllü reklam birimi 4 | Ödüllü - İkinci şans | `odul-ek-hamle` | 5 Hamle | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| Yayıncı kimliği | | | | AdMob → Ayarlar |

**app-ads.txt satırı:** AdMob → Uygulamalar ekranındaki app-ads.txt sekmesinde. `https://kems.company/app-ads.txt`
olarak kems.company'nin köküne girer (Kems-Ajans deposunda `site/kems-company/app-ads.txt`; ayrı PR'ı Kems açıyor).

**Kural:** geliştirmede ve web'de **Google'ın test reklam birimleri** kullanılır (8. adım); gerçek kimlikler
yalnız **mağaza paketine** girer (`.env.magaza` ve `android/app/build.gradle`; `araclar/reklam-denetimi.mjs` denetler).

İşaretlerin anlamı:
- **[Ekrandan doğrulanacak]**: Google'ın ekranı ya da kuralı bilgiden yazıldı; Kemal hesabı açınca ekranda görür,
  farklıysa ekrandaki geçerlidir. AdMob'a girilmedi, hiçbir adım denenmedi.
- `[Kemal]`: Kemal'in kararı ya da bilgisi.

## Ödüller: dört nokta ve önerilen sınırlar (DENEME)

Adlar oyunun kendi adları (`src/ayarlar.ts`, tasarım belgesi 0.34, 0.39): **yardımcı** (alttaki şeritteki beş
yardımcı: Bandı boşalt, Sütunları karıştır, Sabrı durdur, Fazla bant yeri, +1 sütun), **para** (oyunun parası; adı
`[Kemal]`, ekranda ad yok), **can**, **+5 hamle** (altıncı yardımcı; yalnız hamle bitince sunulur).

Sınırlar ve para miktarı **onaylı** (Kemal, 24 Aralık 2026; yardımcı, para ve can 3'ten 5'e çıktı). Kod PR'ında öbür sayılar gibi ayar
dosyasına (`src/veri/oyun-ayarlari.json`) tek yerde girer.

| # | Ödül (reklam başına) | Nerede (öneri) | Günde en çok | İki reklam arası en az | Gerekçe |
|---|---|---|---|---|---|
| 1 | **1 yardımcı** (oyuncunun seçtiği; şeritteki beşten biri) | Sayısı 0 olan yardımcı düğmesinde küçük reklam işareti | **5** | **5 dakika** | Yardımcı mağazada 200 para; günde 5 bedava yardımcı oyunu kolaylaştırır ama bölüm başına "her yardımcıdan en çok 1" kuralı (onaylı) yine geçerli. 5 dakika, aynı bölümün içinde art arda izleyip zorluğu kırmayı yavaşlatır. |
| 2 | **Para: 25** | Mağaza'da, paranın yanında | **5** | **5 dakika** | 25, günlük ödülün her günkü parasıyla aynı (onaylı 25) ve sandığın 20–50'sinin ortasında. Günde en çok 125 para: bir yardımcı (200) ya da bir can (180) için iki gün; tema (1000) ve kostüm (1600) daha çok oynayarak gelir. |
| 3 | **1 can** | "Can yok" penceresi ve can göstergesi; yalnız can 5'in altındayken | **5** | **15 dakika** | Can kendiliğinden 15 dakikada bir doluyor (onaylı); reklam bu süreyi bir kez kısaltır, daha sık olursa can sistemi anlamını yitirir. Reklamla gelen can zamanla dolan gibi en çok 5'e çıkar (hediye can 6'ya çıkar; reklam hediye sayılmaz). |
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

| # | Yer | Bizdeki ad (kodda) | AdMob'daki adı | Kimlik nerede görünür |
|---|---|---|---|---|
| 1 | 1 yardımcı | `odul-yardimci` | Ödüllü - Yardımcı | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| 2 | Para | `odul-para` | Ödüllü - Para | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| 3 | 1 can | `odul-can` | Ödüllü - Can | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |
| 4 | İkinci şans: +5 hamle | `odul-ek-hamle` | Ödüllü - İkinci şans | AdMob → Uygulamalar → Dondurmacı Kızlar Lite → Reklam birimleri |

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

## 5. Google UMP SDK ile onay formu (AB, Birleşik Krallık; Türkiye)

Bu bölüm geliştirici için (14 Aralık 2026, Kol'un isteğiyle eklendi). Google'ın onay aracı **UMP** (User Messaging
Platform): AdMob'da hazırlanan onay mesajını oyunun içinde gösterir ve oyuncunun cevabını saklar. İki parçası var:
mesajı AdMob'da **Kol** kurar (A); oyunun mesajı gösteren kısmı **reklam kodu PR'ında** yazılır (B). Bu PR'da kod yok.

### A. AdMob tarafı (Kol yapar)

1. AdMob → **Gizlilik ve mesajlaşma** (Privacy & messaging) → **Avrupa düzenlemeleri** (European regulations) →
   yeni mesaj oluştur. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'deki oyuncuya kişiselleştirilmiş reklam için
   onay sorulur. Google bu bölgelerde reklam göstermek için onaylı bir onay aracı ister; Google'ın kendi aracı (UMP) bunu
   karşılar. **[Ekrandan doğrulanacak]**
2. Mesajın ayarları:
   - **Gizlilik politikası adresi:** `https://kems.company/dk-lite/gizlilik/` (İngilizcesi
     `https://kems.company/en/dk-lite/privacy/`). Mesaj başına tek adres soruluyorsa Türkçesi yazılır; dile göre ayrı
     adres verilebiliyorsa İngilizce mesaja İngilizcesi. **[Ekrandan doğrulanacak]** Sayfalar Kems-Ajans'ta ayrı PR'la
     yayına giriyor; mesaj yayınlanmadan önce iki adres tarayıcıda açılıp reklamlı metnin
     (`gizlilik-politikasi-reklamli.md`) göründüğü denetlenir.
   - **Dil:** Türkçe ve İngilizce.
   - **"Reddet" düğmesi** ve mesajın görünüşü: ekranın seçenekleri; öneri "Kabul et" ile aynı belirginlikte "Reddet". `[Kemal]`
   - **Uygulamaya bağla:** mesajın hedef uygulaması "Dondurmacı Kızlar Lite" (Android; kimlik yukarıda "AdMob kimlikleri").
3. **Yayınla** (Publish). Yayınlanmamış mesaj oyunda görünmez; oyundaki onay formu "yok" der. **[Ekrandan doğrulanacak]**
4. **ABD eyaletleri** (US state regulations) için ayrı mesaj türü varsa: isteğe bağlı. Oyun ABD'de de dağıtılırsa
   bakılır; şimdilik öneri yok. Kurulursa oyun tarafında ek kod gerekmez (aynı akış o mesajı da gösterir), ama Ayarlar'daki
   "Gizlilik seçenekleri" girişi ABD'deki oyuncuya da görünebilir. **[Ekrandan doğrulanacak]**
5. **24 Aralık 2026 (tasarım belgesi 1.19): Türkiye penceresi kalktı**, çünkü kişiselleştirilmiş reklam hiçbir yerde istenmiyor. Aşağısı geçmiş.
   **Türkiye (KVKK; Kemal, 15 Aralık 2026: "Türkiye'de de reklam onayı sorulsun", seçenek A):** AdMob'da Türkiye'ye
   özel mesaj türü **yok**. Google'ın "Available user message types" sayfasında (15 Aralık'ta okundu) yalnız üç tür var:
   European regulations (AEA, Birleşik Krallık, İsviçre), US state regulations, IDFA explainer (iOS). Bu yüzden
   **Google tarafında Türkiye için ayrı mesaj kurulmaz**; Türkiye'deki oyuncuya oyunun kendi penceresi çıkar (tasarım
   belgesi 0.86, `src/reklamOnayiTr.ts`): izin verirse kişiselleştirilmiş, vermezse kişiselleştirilmemiş reklam ("npa").
   AB mesajı olduğu gibi kalır; hedefi **"Everywhere" (her yerde) seçilmemeli**: seçilirse Türkiye'deki oyuncuya Google'ın
   AB formu çıkar ve oyunun kendi penceresi devreden çıkar. **[Ekrandan doğrulanacak]**

### B. Oyun tarafı (reklam kodu PR'ında yapılır)

Paketleme Capacitor (Android). Reklam ve onay için topluluk eklentisi **`@capacitor-community/admob`**: Google Mobile
Ads SDK'sını ve UMP'yi birlikte içerir; ayrı bir UMP kütüphanesi eklenmez. İşlev adları eklentinin resmî belgesinden
(GitHub README ve `docs/consent.md`, `docs/testing.md`; https://docs.rdlabo.dev/projects/capacitor-admob) 14 Aralık 2026'da
okundu; o gün npm'deki son sürüm 9.0.1, `@capacitor/core` 9 ve üstünü istiyor. Kod PR'ında kurulan sürümün belgesiyle
yeniden karşılaştırılır.

1. **Her açılışta onay bilgisini güncelle:** `AdMob.requestConsentInfo()`. Dönen bilgide `status`
   (`AdmobConsentStatus`: `REQUIRED`, `OBTAINED`, `NOT_REQUIRED`, `UNKNOWN`), `isConsentFormAvailable`, `canRequestAds`
   ve `privacyOptionsRequirementStatus` var.
2. **Gerekiyorsa formu göster:** `isConsentFormAvailable` doğru ve `status === AdmobConsentStatus.REQUIRED` ise
   `AdMob.showConsentForm()` (yeni onay bilgisini döndürür). Eklentide Google'ın "loadAndShowConsentFormIfRequired"
   işlevinin karşılığı tek işlev değil; bu iki koşul o işi görür (eklentinin önerdiği sıra). Form oyunun ilk ekranı
   hazır olunca açılır; açılış görüntüsünün üstünde takılı kalmaz.
3. **Onay olmadan reklam isteği yok:** karar noktası `canRequestAds`. Doğruysa `AdMob.initialize()` bir kez çağrılır,
   sonra ödüllü reklamlar yüklenir. Yanlışsa reklam kütüphanesi başlatılmaz, reklam yüklenmez; dört ödül düğmesi
   "kontrol listesi"ndeki öneriye göre davranır.
4. **Ayarlar'a "Gizlilik seçenekleri" girişi:** `privacyOptionsRequirementStatus === 'REQUIRED'` ise Ayarlar → Hakkında
   altında bir satır görünür, basınca `AdMob.showPrivacyOptionsForm()`. AB'deki oyuncu verdiği onayı sonradan buradan
   değiştirebilir; Google bunu şart koşar. Gerekmeyen oyuncuda (ör. AB dışı) satır görünmez. Formdan dönünce
   `requestConsentInfo()` yeniden çağrılıp `canRequestAds` güncellenir (onayı geri çeken oyuncuda reklam istenmez).
   - **Ekran yazısı:** satırın Türkçe adı (`t('Gizlilik seçenekleri')` gibi) kodda `t()` ile, İngilizcesi
     `src/dil.ts`'teki çeviri listesine girer (bu depoda `tr.json` / `en.json` yok; çeviri denetimi
     `araclar/ceviri-denetimi.mjs` eksik İngilizcede derlemeyi durdurur). Satırın adı ajansın önerisi; Kemal görür.
5. **Test (yalnız geliştirme derlemesi; kodda: `.env.development.local` gibi bir yerel dosyaya `VITE_UMP_DENEME=ab` ve
   `VITE_UMP_TEST_CIHAZI=<kimlik>` yazılır, mağaza derlemesinde okunmaz):** `requestConsentInfo({ debugGeography: AdmobConsentDebugGeography.EEA,
   testDeviceIdentifiers: ['<telefonun test kimliği>'] })` telefonu AB'deymiş gibi gösterir. Telefonun test kimliği,
   eklentinin test belgesine göre ilk reklam isteğinden sonra Android'in kayıt çıktısında (Logcat, genelde `Ads`
   etiketi; `Use RequestConfiguration.Builder.setTestDeviceIds(...)` satırı) görünür. UMP aynı kimliği mi istiyor:
   **[Test cihazında doğrulanacak]**. Mağaza paketinde `debugGeography` ve test
   kimliği **olmaz**.
6. **Onayı sıfırlama (yalnız test):** `AdMob.resetConsentInfo()`, sonra yeniden `requestConsentInfo()`; form baştan
   çıkar. Eklenti belgesi: "üretimde oyuncunun seçimini silmek için kullanılmaz". Geliştirme derlemesinde gizli bir
   test düğmesine bağlanabilir; mağaza paketinde yok.
7. **Reklam isteği ayarları:** `tagForUnderAgeOfConsent` (AB'de onay yaşının altındaki kullanıcı işareti) eklentide
   var. Oyun 13 yaş ve üstü; AB'de onay yaşı ülkeye göre değiştiği için bu işaretin açılıp açılmayacağı **hukuki
   kontrolde** `[Kemal]`. Karar gelmeden kodda açılmaz, kapalı da sabitlenmez: kod PR'ında soru olarak durur.

8. **24 Aralık 2026 (Kemal; tasarım belgesi 1.19): her istek `npa`**, Avrupa'da formda izin verilse de. Google, istekteki `npa` ile formdan en
   kısıtlayıcı olanı uygular (support.google.com/admob/answer/9760862). Aşağısı geçmiş.
   **Kişiselleştirme kuralı (Kemal, 22 Aralık 2026; tasarım belgesi 1.04):** reklam isteği baştan `npa` (kişiselleştirilmemiş).
   Yalnız iki hâlde `npa` kalkar: Avrupa formu cevaplanınca (reddedenin seçimine Google'ın kütüphanesi uyar) ve Türkiye'deki
   oyuncu oyunun penceresinde izin verince. Türkiye ölçüsü telefonun saat dilimi. Başka her ülkede, Brezilya ve Hindistan dahil, ve
   ülke anlaşılamazsa `npa`. ABD eyaletleri mesajı ileride kurulursa bu kural yeniden bakılır.
9. **Yalnız ödüllü reklam, yalnız oyuncu basınca.** Banner, araya giren ya da açılışta çıkan reklam birimi açılmaz.
   8 ve 9'u `araclar/reklam-kurali-denetimi.mjs` her derlemede denetler.

### C. Web sürümü

Web'de reklam yok, UMP yok (Kemal'in kararı: ödül reklamsız). Eklenti yalnız telefon paketinde çağrılır
(`Capacitor.isNativePlatform()` gibi bir denetimle); web'de onay formu, "Gizlilik seçenekleri" satırı ve reklam isteği
olmaz.

### D. Kontrol listesi (reklam kodu PR'ında denenir)

- [ ] AB'den (debug geography EEA + test cihazı) ilk açılışta onay formu çıkıyor; Türkçe telefonda Türkçe, İngilizcede İngilizce.
- [ ] Formdaki gizlilik politikası bağlantısı `https://kems.company/dk-lite/gizlilik/` (ya da İngilizcesi) açılıyor.
- [ ] Kabul edince ödüllü test reklamı geliyor; `NOT_EEA` ile form çıkmıyor, reklam geliyor.
- [ ] Reddedince ödüllü reklam düğmesi ne yapar: **ÖNERİ (karar Kemal'in):** ödül reklamsız verilmez; düğme "reklam
      şu an yok" der (yazı `t()` ve `src/dil.ts`'e girer). Not: reddeden AB oyuncusuna Google kişiselleştirilmemiş ya da
      sınırlı reklam gösterebilir (`canRequestAds` reddedince de doğru olabilir); düğme o zaman normal çalışır. Eklentinin test belgesi: test formunda
      reddedince reklam yüklenmeyebilir, bu gerçek kullanımı göstermez. Hangi durumda ne döndüğü test cihazında görülür. **[Test cihazında doğrulanacak]** `[Kemal]`
- [ ] Ayarlar → Hakkında → "Gizlilik seçenekleri" AB'de görünüyor, formu açıyor; onay değiştirilince sonraki reklam isteği ona uyuyor.
- [ ] AB dışında satır görünmüyor.
- [ ] `resetConsentInfo()` sonrası form yeniden çıkıyor.
- [ ] İnternet yokken açılış takılmıyor; onay bilgisi gelmezse reklam istenmiyor, oyun oynanıyor.
- [ ] Web sürümünde form, satır ve reklam yok.
- [ ] Mağaza paketinde `debugGeography`, test cihazı kimliği ve sıfırlama düğmesi yok.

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
   - **Satır geldi (14 Aralık):** AdMob → Uygulamalar ekranındaki app-ads.txt sekmesinde görünür. Kems-Ajans deposunda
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
   mağaza derleme ayarı); geliştirmede ve web'de hep test kimlikleri. Kapalı teste giden sürümler AdMob'da test modunda olur (1.0.1, 1.0.2 ve 1.0.3 eklendi; 24 Aralık 2026, Kol):
   testçiler test reklamı görür. Başka sürüm yüklenirse o da eklenir (`surum-listesi.md`); eklenmezse onlara "reklama dokunmak zorunda değilsiniz, ödül için izlemek yeter" denmesi önerilir.
3. Kendi telefonunu **test cihazı** olarak eklemek: AdMob → **Ayarlar → Test cihazları → Test cihazı ekle**
   (telefonun reklam kimliği istenir: Android Ayarlar → Gizlilik ya da Google → Reklamlar; yeri telefona göre değişir).
   Test cihazında gerçek kimlikle bile test reklamı çıkar. **[Ekrandan doğrulanacak]**
4. Denenecekler (kod PR'ında yazılır): dört düğme yalnız reklam hazırsa görünür; reklam yarıda kapatılırsa ödül
   verilmez; günlük sınır ve bekleme süresi doğru sayılır; "+5 hamle" bölümde bir kez; internet yokken oyun takılmaz, düğme görünmez; web sürümünde reklam yok.

## 9. Kemal'den beklenen / Kol'un yapacakları

- **Ödeme profilini gir** (AdMob → Ödemeler; 1. adım, 4). Sonra Google hesabı inceler.
- **AB onay mesajı** (Kol; 5. adım → A): AdMob → Gizlilik ve mesajlaşma → Avrupa düzenlemeleri'nde mesajı oluştur,
  gizlilik politikası adresi `https://kems.company/dk-lite/gizlilik/`, uygulamaya bağla, yayınla. ABD eyalet mesajı isteğe bağlı.

İletilenler (14 Aralık, tamam): uygulama kimliği, dört reklam birimi kimliği, yayıncı kimliği ve app-ads.txt satırı
(yukarıda "AdMob kimlikleri").

**Asla iletme, sohbete ve KKM'ye yazma:** Google hesap şifresi, iki adımlı doğrulama kodu, posta ile gelen PIN, banka
hesabı ve kart bilgisi, vergi kimlik numarası. Ajans AdMob'a girmez; hesaba kimseyi ekleme gereği yok.

## 10. Sonra ne olur (ajans tarafı, sırayla)

1. Paketleme yöntemi seçilir (`kapali-test.md`; ajansın önerisi Capacitor, doğrulanmadı). AdMob yalnız telefon
   uygulamasında çalışır; web'de reklam olmadığı için bu kararla uyumlu.
2. Kod PR'ı: AdMob kütüphanesi (`@capacitor-community/admob`), onay penceresi (5. adım → B, C, D), "Gizlilik seçenekleri" düğmesi, dört ödül düğmesi (1 yardımcı, para,
   1 can, +5 hamle) ve DENEME sınırlar; önce test kimlikleriyle; web sürümünde reklamsız ödül.
3. Hukuki metinlerin reklamlı hâli oyuna ve herkese açık sayfalara girer (bugün yalnız belge:
   `gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`).
4. app-ads.txt: satır geldi (14 Aralık); Kems-Ajans deposunda `site/kems-company/app-ads.txt` olarak eklenir (öneri PR'ı Kems açıyor).
5. Veri güvenliği formu, AdMob'un sayfası ve paketin gerçek izinleriyle son kez karşılaştırılır.

## Ne denenmedi

Ajans AdMob'a ve Play Console'a girmedi; AdMob hesabını ve birimleri Kemal kurdu (14 Aralık), kimlikleri Kemal iletti.
Reklam kodu oyunda (0.81); gerçek telefonda denenmedi. Ekran adları, menü yolları ve kurallar bilgiden
yazıldı; Google bunları değiştirebilir. **[Ekrandan doğrulanacak]** yazan her yerde ekrandaki geçerlidir.
