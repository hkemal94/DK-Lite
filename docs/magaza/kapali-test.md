# Google Play kapalı test · hazırlık adımları

## Teste gitmeden dört hazırlık (Kemal, 24 Aralık 2026; her oyunda aynı)

Dördü de hazır olmadan paket testçiye gitmez. Yeni sürümde 1 ve 4 yeniden yapılır. Paketten çıkışa bütün sıra: `surum-listesi.md` → "Yayın kuralları".

1. **AdMob test modu:** yüklenecek sürüm AdMob'un test listesine eklenir. Yapıldı: 1.0.1, 1.0.2, 1.0.3. Sıradaki sürüm **yüklenmeden** eklenir.
2. **Testçi listesi:** Google grubu Play'deki kanala bağlı. Yapıldı: 25 testçi. Adres buraya yazılmaz.
3. **Testers Community siparişi:** ücretli, ödemeyi yalnız Kemal yapar. Yapıldı: test sürüyor.
4. **Kemal'in telefonu:** aynı paket Play'in dahili uygulama paylaşımıyla açılır. Yapıldı: 1.0.3 (24 Aralık). 1.0.4'ü de Kemal telefonunda denedi, sorun yok.

Test sürerken en az üç güncelleme çıkar (1.0.3, 1.0.4, 1.0.5); üretim başvurusu ondan sonra.

## Durum

**TASLAK · Kemal onaylayacak.** **1.0.4 (5) incelemeden geçti, 28 Aralık 2026'dan beri kapalı testte** (Alpha kanalı, 178 ülke). Sıradaki 1.0.5 (6). 1.0.1 (2) ve 1.0.2 (3) açılışta çöküyordu (tasarım belgesi 1.21).
**Play 28 Aralık'ta 12 testçiyle kesintisiz 4 gün gösteriyordu; 14 gün 7 Ocak 2027 civarında dolar.**
Sıradaki paket aynı kanala yüklenir (`surum-listesi.md` → "Sıradaki paketi yüklemek"); kişiler yeniden katılmaz, gün sayımı sürer.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 10 Aralık 2026 (`ajans/magaza-kapali-test`); Kemal'in cevapları aynı gün işlendi
(`ajans/kemal-10-aralik`).

**14 Aralık 2026 güncellemesi** (`ajans/play-paketi`): Play hesabı **"Düzada Games"** (kişisel hesap). **15 Aralık 2026:
hesap onaylandı** (Play Console'da bekleyen kimlik, adres, telefon adımı yok; "Uygulama oluştur" etkin; Kemal, Kol kontrol
etti). Paketleme yöntemi
seçildi: **Capacitor** (`android-paketi.md`). Tacir (satıcı) beyanı yapıldı (aşağıda "Sağlayıcı hakkında"). Tam sıra:
aşağıda "Sıra (14 Aralık)".

Bilinen (Kemal): kapalı test çevreden **15 kişiyle**, davet **Google Grubu** ile. Play hesabı **yeni kişisel hesap**;
gizli deneme anahtarı kapalı test sürümünde **yok**; geri bildirim **destek e-postası ve Play'in özel geri bildirimi**
(10 Aralık 2026; aşağıda "Kemal'in cevapları").

## Google'ın kuralı (10 Aralık 2026'da Play Console Yardım'dan okundu)

Kaynak: https://support.google.com/googleplay/android-developer/answer/14151465

- **13 Kasım 2023'ten sonra açılmış kişisel geliştirici hesabı** oyunu herkese açmadan önce kapalı test yapmak zorunda.
- Herkese açma (production) başvurusu yapılırken **en az 12 test kullanıcısı**, **son 14 gün kesintisiz** teste kayıtlı olmalı.
- 14 günden önce testten çıkan kişi sayılmaz; çıkıp yeniden giren kişinin 14 günü baştan başlar.
- Başvuruda Play, test hakkında birkaç soru sorar (test nasıl geçti, ne düzeltildi, oyun hazır mı).
- Kurum (şirket) hesabında bu zorunluluk yok. Kemal'in hesabı **yeni kişisel hesap** (10 Aralık 2026): kural geçerli,
  en az 12 kişi 14 gün kesintisiz.

15 kişi 12'nin üstünde; birkaç kişi çıkarsa sayı yine tutar. Kural değişebilir: başlamadan aynı sayfaya yeniden bakılır.

## Önce bitmesi gerekenler (sırayla)

1. **Mağaza sürümü paketlenmeli.** Play bir uygulama paketi (`.aab`) ister. 14 Aralık'tan beri hazır: Capacitor,
   GitHub'daki "Android paketi" iş akışı paketi üretir (`android-paketi.md`); Play'e yüklemek için yükleme anahtarı
   bir kez GitHub Secrets'a konur (Kemal yapar).
2. **Gizli deneme anahtarı mağaza paketinde kapalı, kapalı test sürümü dahil** (Kemal, 10 Aralık 2026; 7 Aralık'ta
   "mağaza sürümünden önce kalkar" demişti). Play'e giden her paket (kapalı test, üretim) anahtarsız derlenir: Sürüm
   satırına 7 dokunuş kod penceresini açmaz, bütün bölümler kilitsiz olmaz. Web deneme sürümünde (GitHub Pages adresi)
   anahtar kalır; Kemal ve Kems ileri bölümleri orada dener. Android paketine `npm run build:magaza` çıktısı girer (14 Aralık, `android-paketi.md`); paket yüklenmeden önce
   telefonda denenir.
3. **Play Console'un "Uygulamanızı ayarlayın" listesi:** gizlilik politikası adresi, uygulama erişimi (giriş yok),
   reklam (A reklamsız: yok; B ödüllü reklamlı: var), reklam kimliği, yaş anketi, hedef kitle, veri güvenliği formu,
   haber, sağlık, devlet, finans, kategori. Taslak cevaplar iki hâl için hazır (11 Aralık 2026): sıra ve dosyalar
   `BENIOKU.md`'de; `play-console-beyanlari.md`, `magaza-ayarlari.md`, `veri-guvenligi.md`, `yas-derecelendirmesi.md`. Gizlilik metnindeki `[Kemal]` (veri sorumlusu) doldurulmadan
   gönderilmez.
4. **Mağaza girişi:** kısa ve uzun açıklama (`aciklama-taslak.md`), ikon (`gorseller/ikon-512.png`), ekran görüntüleri
   (`gorseller/google-play-1080x1920/`), öne çıkan görsel 1024 × 500 (taslağı ayrı onayda). Kapalı testin sayfasını
   yalnız test kullanıcıları görür; yine de Play bu alanları ister.

## Sıra (14 Aralık; yükleme anahtarını yalnız Kemal girer, ötekileri Kol ya da Kemal yapar)

1. **Play hesabı onayı:** yapıldı (15 Aralık 2026; bekleyen kimlik, adres, telefon adımı yok).
2. **Yükleme anahtarı ve imzalı paket:** yapıldı (23 Aralık 2026). Kemal dört sırrı girdi, "Android paketi" imzalı paketi üretti
   (`android-paketi.md` → "Ne denendi"). Yeni ikonla 1.0.1 (2) de üretildi.
3. **Uygulama oluştur:** yapıldı (23 Aralık 2026, Kemal ve Kol): ad "Dondurmacı Kızlar Lite", paket `company.kems.dklite`
   (Play "kullanılabilir" dedi), varsayılan dil Türkçe, oyun, ücretsiz; üç beyanı Kemal onayladı.
4. **Uygulama içeriği ve mağaza girişi:** yapıldı (23 Aralık 2026, Kol girdi). `BENIOKU.md` → 2–4 (B sütunu); metin ve görseller `magaza-girisi.md`.
5. **Kapalı test kanalı → Sürüm oluştur → Play App Signing:** yapıldı (23 Aralık 2026, 1.0.1 (2)); bugün Alpha kanalında
   1.0.4 (5) yayında (28 Aralık). "Google tarafından oluşturulan anahtar" seçilir, `.aab`
   yüklenir (`android-paketi.md` → "Play App Signing ve ilk yükleme").
6. **Google Grubu → 15 kişi → katılım bağlantısı → 14 gün:** başladı; 14 gün 7 Ocak 2027 civarında dolar (yukarıda "Durum"). Aşağıdaki "Adımlar" 1–8.
7. **Üretim erişimi başvurusu:** 14 günden sonra (aşağıda 9).

Not: ödüllü reklam kodu oyunda (14 Aralık, 0.81). Kapalı teste reklamlı sürüm girecek (0.79); reklamlı paket
23 Aralık'ta Kemal'in anahtarıyla GitHub'da üretildi ve yüklendi (`android-paketi.md`).

## Sağlayıcı hakkında (tacir beyanı)

Tacir beyanı yapıldığı için mağaza sayfasında **"Sağlayıcı hakkında"** bölümünde hesaptaki **ad, adres ve telefon**
herkese görünür (kapalı testte sayfayı yalnız test kullanıcıları görür; herkese açılınca herkes görür). Kemal ileride
**sanal ofis adresi ve ayrı bir telefon hattı** düşünüyor; değişiklik Play Console'un hesap ayarlarından yapılır,
Google yeniden doğrulama isteyebilir. Bu bilgiler depoya yazılmaz.

## Adımlar (Kemal yapar)

1. **Google Grubu aç** (groups.google.com → Grup oluştur). Ad: `[Kemal]`. Kimler katılabilir: "Yalnız davet edilenler"
   önerilir (yabancı biri katılamaz). Grubun e-posta adresini not et.
2. **15 kişiyi gruba davet et** (Üyeler → Üye davet et). Her kişinin bir Google hesabı (Gmail) olmalı; Play'e o hesapla
   girmiş olmalı. Android telefon gerekir (iPhone ile Play testi olmaz).
3. **Play Console → oyun → Test → Kapalı test → Kanal oluştur** (varsayılan "Alpha" kanalı da olur).
4. **Test kullanıcıları sekmesi → Google Grupları** → grubun e-posta adresini yaz, kaydet.
   Geri bildirim adresi: contact@kems.company (Hakkında'daki destek e-postası; hukuki metinlerdeki adresle aynı; 10 Aralık 2026, Kemal).
5. **Sürüm oluştur:** paketi (`.aab`) yükle, sürüm notu yaz (aşağıda taslak), "İncelemeye gönder".
   İlk incelemenin süresi Google'a bağlı; bilinmiyor.
6. İnceleme geçince **"Katılım bağlantısı"nı** (Test kullanıcıları sekmesinde) kopyala, gruba gönder.
7. Her kişi bağlantıyı açar → **"Test kullanıcısı ol"** → aynı sayfadan Play'e geçip oyunu indirir.
   Bu ana kadar kişi sayılmaz; sayıyı Play Console'da test kanalının sayfası gösterir.
8. **14 gün** bekle: kimse testten çıkmasın (çıkan sayılmaz); vakit buldukça oynasınlar.
   Bu arada gelen hata ve öneriler düzeltilir, gerekirse yeni sürüm aynı kanala yüklenir (kişiler yeniden katılmaz).
9. 14. günden sonra **Pano → Üretim erişimi için başvur**; Play'in sorularını cevapla.

## Geri bildirim nasıl gelir (Kemal, 10 Aralık 2026)

İki yol, ikisi de Kemal'e gelir; **Google Formu yok**:

- **Destek e-postası:** contact@kems.company (Hakkında'daki adres). Test kullanıcısı hatayı, ekran görüntüsüyle, buraya yazar.
- **Play'in özel geri bildirimi:** test kullanıcısı Play'de oyunun sayfasından "özel geri bildirim" yazar; herkese açık
  yorum olmaz, yalnız geliştirici görür; Play Console'da test geri bildirimleri arasında okunur (menünün yeri
  Play Console'a girilmediği için denenmedi).

## Kemal'in cevapları (10 Aralık 2026; açık soru kalmadı)

1. **Play hesabı:** yeni kişisel hesap. 12 kişi, 14 gün kesintisiz kapalı test kuralı geçerli; plan 15 kişiyle.
2. **Gizli deneme anahtarı kapalı test sürümünde:** olmasın. Mağaza paketinde (kapalı test dahil) kapalı; web deneme
   sürümünde kalır (yukarıda "Önce bitmesi gerekenler", 2. madde).
3. **Geri bildirim:** destek e-postası ve Play'in özel geri bildirimi; Google Formu yok.

## Davet mesajı taslağı (Türkçe; Kemal düzenler)

> Merhaba, `[Kemal]`. Üzerinde çalıştığım Dondurmacı Kızlar Lite oyununu Google Play'e koymadan önce birkaç arkadaşla denemem gerekiyor;
> sen de katılır mısın? Android telefon ve Gmail hesabı yeterli.
>
> 1. Gruba katıl: `[grup bağlantısı]`
> 2. Şu bağlantıyı aç, "Test kullanıcısı ol"a bas, oyunu Play'den indir: `[katılım bağlantısı]`
> 3. 14 gün testten çıkma; vakit buldukça oyna. Hata ya da önerini contact@kems.company adresine ya da Play'deki
>    oyun sayfasından "özel geri bildirim" ile yazabilirsin.
>
> Teşekkürler.

Sıradaki sürümün notu `surum-listesi.md`'de. İlk sürümün notu (kapalı test, en çok 500 harf): "Dondurmacı Kızlar Lite, ilk kapalı test sürümü. Gördüğün hata ve önerileri destek
e-postasına yazabilirsin." İngilizcesi: "First closed test build. Please send any bugs or suggestions to the support email." Portekizcesi (Brezilya; 15 Aralık 2026, taslak; 83 harf): "Primeira versão de teste fechado. Envie erros e sugestões para o e-mail de suporte."

## Ne denenmedi

Bugüne kadarki incelemeler geçti (sonuncusu 1.0.4). 1.0.1 ve 1.0.2 telefonda açılışta çöktü (Play Console, 24 Aralık); artık her paket yüklenmeden önce emülatörde açılır (`surum-listesi.md`). Sonraki adımlar Google'ın yardım sayfasından ve Play Console'un bilinen
menülerinden yazıldı. Menü adları Türkçe arayüzde biraz farklı görünebilir.
