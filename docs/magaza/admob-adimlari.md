# AdMob · Kemal için adım adım rehber (ödüllü reklam)

**TASLAK · Kemal onaylayacak.** AdMob'da hiçbir şey açılmadı; hesabı ve her adımı Kemal kendi Google hesabından yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/admob-hazirlik`). Oyunda reklam kodu **yok**; bu
belge yalnız hazırlık. Reklamı oyuna koyan iş ayrı bir PR olacak (paketleme yöntemi seçildikten sonra).

## Kemal'in kararları (14 Aralık 2026; bu belge bunlara göre yazıldı)

| Konu | Karar |
|---|---|
| Para modeli | Oyun ücretsiz; **yalnız isteğe bağlı ödüllü reklam**. Zorunlu (kendiliğinden açılan) reklam yok. |
| Reklamın üç yeri | 1) ek ipucu / geri al, 2) günlük ödülü ikiye katla, 3) bölümde ikinci şans |
| Reklam ağı | **AdMob** (Google). Hesabı Kemal açar. |
| Yaş | **13 yaş ve üstü** |
| Web sürümü | Web'de reklam yok; ödül reklamsız. |
| Kapalı test | Ödüllü reklamlı sürüm girer (`BENIOKU.md`'deki **B**). |
| Play kategorisi | **Bulmaca** (`magaza-ayarlari.md` → 2a) |

İşaretlerin anlamı:
- **[Ekrandan doğrulanacak]**: Google'ın ekranı ya da kuralı bilgiden yazıldı; Kemal hesabı açınca ekranda görür,
  farklıysa ekrandaki geçerlidir. AdMob'a girilmedi, hiçbir adım denenmedi.
- `[Kemal]`: Kemal'in kararı ya da bilgisi.

## Kemal'e iki soru (cevap gelince kod PR'ı ona göre yazılır)

1. **"Ek ipucu / geri al" DK Lite'ta neye denk gelir?** Oyunda ipucu ya da geri al düğmesi yok (0. bölümdeki el
   işareti dışında). En yakın karşılığı alttaki **yardımcılar** (Bandı boşalt, Sütunları karıştır, Sabrı durdur,
   Fazla bant yeri, +1 sütun). Seçenekler: (a) reklam izleyince 1 yardımcı (önerilen; oyunda zaten var),
   (b) gerçekten yeni bir "geri al" düğmesi yapılır (oyuna yeni özellik, tasarım işi), (c) bu yer DK Lite'ta yok.
2. **"Bölümde ikinci şans" ne zaman sunulsun?** Oyunda hamle bitince "+5 hamle" yardımcısı zaten sunuluyor. Seçenekler:
   (a) hamle bitince "+5 hamle" yardımcısı yoksa reklamla verilir (önerilen), (b) bölüm kaybedilince (müşteriler
   gitti ya da top kalmadı) bir kez devam, (c) ikisi de. Kaç hamle, kaç kez: sayı Kemal'in; ajans uydurmaz.

"Günlük ödülü ikiye katla" Günlük Ödül penceresine oturur ("Al"ın yanında ikinci bir düğme); sorusu yok. Bir ödül
günü "sandık" ya da "30 dakika sınırsız can" olduğunda "ikiye katla"nın ne vereceği kod PR'ında Kemal'e sorulur.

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

## 3. Üç ödüllü reklam birimi oluştur

Her biri için: AdMob → uygulama → **Reklam birimleri → Reklam birimi ekle → Ödüllü** (Rewarded).
"Ödüllü geçiş" (Rewarded interstitial) **seçilmez**: o tür reklam oyuncu istemeden açılır; karar "zorunlu reklam yok".

| # | Yer | Reklam birimi adı (yalnız sen görürsün; öneri) |
|---|---|---|
| 1 | Ek ipucu / geri al (yukarıdaki 1. soru) | `odul-yardimci` |
| 2 | Günlük ödülü ikiye katla | `odul-gunluk-iki-kat` |
| 3 | Bölümde ikinci şans (yukarıdaki 2. soru) | `odul-ikinci-sans` |

- **Ödül ayarı** (miktar ve ödül adı) sorulursa: AdMob'a yazılan değer yalnız bilgi olur, ödülü oyunun kendisi verir.
  Öneri: oyunun o yerde verdiği ödül yazılır (ödülün miktarı Kemal onaylayınca belli olur). Bunun oyunu etkileyip etkilemediği kod PR'ında denenir. **[Ekrandan doğrulanacak]**
- Her birim bir **reklam birimi kimliği** verir. Biçimi: `ca-app-pub-` + rakamlar + `/` + rakamlar.
- Gelişmiş ayarlarda "sıklık sınırı" gibi bir seçenek varsa şimdilik boş bırak; sayı Kemal onaylayınca girer.

## 4. Reklam içeriğini 13 yaş ve üstüne göre ayarla

1. AdMob → **Engelleme kontrolleri** → içerik ayarlarında **en yüksek reklam içerik sınıfı**. Seçenekler genelde
   G (her yaş), PG (ebeveyn rehberliği), T (gençler), MA (yetişkin). **[Ekrandan doğrulanacak]**
   - Önerilen: **PG** (marka tonu sakin; 13 yaş ve üstüne uyar, temkinli). Seçenek: **T** (13+ için izin verilen en
     üst sınıf olabilir, reklam havuzu daha geniş). **MA seçilmez.** Karar `[Kemal]`.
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
   - Seçenekler: (a) **kems.company** (önerilen; kurumsal adres zaten bu alan adında; site kurulu mu `[Kemal]`),
     (b) `hkemal94.github.io`: oyunun web sürümü `hkemal94.github.io/DK-Lite/` altında, kök değil; kök için ayrı bir
     `hkemal94.github.io` deposu açılması gerekir (doğrulanmadı).
   - Dosyayı siteye ajans koyar (ayrı PR), sen sitenin yerini söylersin. AdMob dosyayı kendisi tarar; süresi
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
2. Senin gerçek kimliklerin yalnız mağaza paketine girer. Kapalı testte 15 kişi gerçek reklam görür; hepsi çevren
   olduğu için onlara "reklama dokunmak zorunda değilsiniz, ödül için izlemek yeter" denmesi önerilir.
3. Kendi telefonunu **test cihazı** olarak eklemek: AdMob → **Ayarlar → Test cihazları → Test cihazı ekle**
   (telefonun reklam kimliği istenir: Android Ayarlar → Gizlilik ya da Google → Reklamlar; yeri telefona göre değişir).
   Test cihazında gerçek kimlikle bile test reklamı çıkar. **[Ekrandan doğrulanacak]**
4. Denenecekler (kod PR'ında yazılır): üç düğme yalnız reklam hazırsa görünür; reklam yarıda kapatılırsa ödül
   verilmez; internet yokken oyun takılmaz, düğme görünmez; web sürümünde reklam yok.

## 9. Bize neyi, nasıl iletirsin

İletilecekler (Kems'e KKM'den not ya da sohbetten):

| Bilgi | Biçimi | Gizli mi |
|---|---|---|
| AdMob uygulama kimliği | `ca-app-pub-…~…` | Gizli anahtar değil; oyunun paketinde zaten görünür |
| 3 reklam birimi kimliği (hangisi hangi yer) | `ca-app-pub-…/…` | Aynı |
| app-ads.txt satırı (ya da yayıncı kimliği `pub-…`) | Tek satır | Aynı |
| Seçtiğin en yüksek reklam içerik sınıfı | PG / T | Hayır |
| Onay mesajı yayınlandı mı (AB; Türkiye kararı) | Evet / Hayır | Hayır |
| app-ads.txt hangi sitede duracak | kems.company ya da başka | Hayır |

**Asla iletme, sohbete ve KKM'ye yazma:** Google hesap şifresi, iki adımlı doğrulama kodu, posta ile gelen PIN, banka
hesabı ve kart bilgisi, vergi kimlik numarası. Ajans AdMob'a girmez; hesaba kimseyi ekleme gereği yok.

## 10. Sonra ne olur (ajans tarafı, sırayla)

1. Paketleme yöntemi seçilir (`kapali-test.md`; ajansın önerisi Capacitor, doğrulanmadı). AdMob yalnız telefon
   uygulamasında çalışır; web'de reklam olmadığı için bu kararla uyumlu.
2. Kod PR'ı: AdMob kütüphanesi, onay penceresi, "Gizlilik seçenekleri" düğmesi, üç ödül düğmesi; önce test
   kimlikleriyle; web sürümünde reklamsız ödül. Kemal'in yukarıdaki iki sorusu cevaplanmış olmalı.
3. Hukuki metinlerin reklamlı hâli oyuna ve herkese açık sayfalara girer (bugün yalnız belge:
   `gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`).
4. app-ads.txt siteye konur.
5. Veri güvenliği formu, AdMob'un sayfası ve paketin gerçek izinleriyle son kez karşılaştırılır.

## Ne denenmedi

AdMob'a ve Play Console'a girilmedi; hesap yok, reklam kodu yok. Ekran adları, menü yolları ve kurallar bilgiden
yazıldı; Google bunları değiştirebilir. **[Ekrandan doğrulanacak]** yazan her yerde ekrandaki geçerlidir.
