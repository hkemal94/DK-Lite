# Google Play kapalı test · hazırlık adımları

**TASLAK · Kemal onaylayacak.** Play Console'da henüz hiçbir şey açılmadı; adımları Kemal (geliştirici hesabından) yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 10 Aralık 2026 (`ajans/magaza-kapali-test`); Kemal'in cevapları aynı gün işlendi
(`ajans/kemal-10-aralik`).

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

1. **Mağaza sürümü paketlenmeli.** Oyun bugün yalnız web'de çalışıyor; Play bir uygulama paketi (`.aab`) ister.
   Paketleme yöntemi henüz seçilmedi (yol haritası, "Yayından önce"). Bu adım bitmeden kapalı test açılamaz.
2. **Gizli deneme anahtarı mağaza paketinde kapalı, kapalı test sürümü dahil** (Kemal, 10 Aralık 2026; 7 Aralık'ta
   "mağaza sürümünden önce kalkar" demişti). Play'e giden her paket (kapalı test, üretim) anahtarsız derlenir: Sürüm
   satırına 7 dokunuş kod penceresini açmaz, bütün bölümler kilitsiz olmaz. Web deneme sürümünde (GitHub Pages adresi)
   anahtar kalır; Kemal ve Kems ileri bölümleri orada dener. Bugün kodda paketleme yok, oyun değişmedi; paketleme
   yöntemi seçilince bu ayrım o işle birlikte yapılır ve paket yüklenmeden önce denenir.
3. **Play Console'un "Uygulamanızı ayarlayın" listesi:** gizlilik politikası adresi, uygulama erişimi (giriş yok),
   reklam (A reklamsız: yok; B ödüllü reklamlı: var), reklam kimliği, yaş anketi, hedef kitle, veri güvenliği formu,
   haber, sağlık, devlet, finans, kategori. Taslak cevaplar iki hâl için hazır (11 Aralık 2026): sıra ve dosyalar
   `BENIOKU.md`'de; `play-console-beyanlari.md`, `magaza-ayarlari.md`, `veri-guvenligi.md`, `yas-derecelendirmesi.md`. Gizlilik metnindeki `[Kemal]` (veri sorumlusu) doldurulmadan
   gönderilmez.
4. **Mağaza girişi:** kısa ve uzun açıklama (`aciklama-taslak.md`), ikon (`public/ikon/` 512), ekran görüntüleri
   (`gorseller/google-play-1080x1920/`), öne çıkan görsel 1024 × 500 (taslağı ayrı onayda). Kapalı testin sayfasını
   yalnız test kullanıcıları görür; yine de Play bu alanları ister.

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

> Merhaba, `[Kemal]`. Üzerinde çalıştığım DK Lite oyununu Google Play'e koymadan önce birkaç arkadaşla denemem gerekiyor;
> sen de katılır mısın? Android telefon ve Gmail hesabı yeterli.
>
> 1. Gruba katıl: `[grup bağlantısı]`
> 2. Şu bağlantıyı aç, "Test kullanıcısı ol"a bas, oyunu Play'den indir: `[katılım bağlantısı]`
> 3. 14 gün testten çıkma; vakit buldukça oyna. Hata ya da önerini contact@kems.company adresine ya da Play'deki
>    oyun sayfasından "özel geri bildirim" ile yazabilirsin.
>
> Teşekkürler.

Sürüm notu taslağı (kapalı test, en çok 500 harf): "İlk kapalı test sürümü. Gördüğün hata ve önerileri destek
e-postasına yazabilirsin." İngilizcesi: "First closed test build. Please send any bugs or suggestions to the support email."

## Ne denenmedi

Play Console'a girilmedi, grup açılmadı, paket yok; adımlar Google'ın yardım sayfasından ve Play Console'un bilinen
menülerinden yazıldı. Menü adları Türkçe arayüzde biraz farklı görünebilir.
