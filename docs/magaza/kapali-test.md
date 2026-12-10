# Google Play kapalı test · hazırlık adımları

**TASLAK · Kemal onaylayacak.** Play Console'da henüz hiçbir şey açılmadı; adımları Kemal (geliştirici hesabından) yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 10 Aralık 2026 (`ajans/magaza-kapali-test`).

Bilinen (Kemal): kapalı test çevreden **15 kişiyle**, davet **Google Grubu** ile.

## Google'ın kuralı (10 Aralık 2026'da Play Console Yardım'dan okundu)

Kaynak: https://support.google.com/googleplay/android-developer/answer/14151465

- **13 Kasım 2023'ten sonra açılmış kişisel geliştirici hesabı** oyunu herkese açmadan önce kapalı test yapmak zorunda.
- Herkese açma (production) başvurusu yapılırken **en az 12 test kullanıcısı**, **son 14 gün kesintisiz** teste kayıtlı olmalı.
- 14 günden önce testten çıkan kişi sayılmaz; çıkıp yeniden giren kişinin 14 günü baştan başlar.
- Başvuruda Play, test hakkında birkaç soru sorar (test nasıl geçti, ne düzeltildi, oyun hazır mı).
- Kurum (şirket) hesabında bu zorunluluk yok. Kemal'in hesabı hangisi: aşağıda 1. soru.

15 kişi 12'nin üstünde; birkaç kişi çıkarsa sayı yine tutar. Kural değişebilir: başlamadan aynı sayfaya yeniden bakılır.

## Önce bitmesi gerekenler (sırayla)

1. **Mağaza sürümü paketlenmeli.** Oyun bugün yalnız web'de çalışıyor; Play bir uygulama paketi (`.aab`) ister.
   Paketleme yöntemi henüz seçilmedi (yol haritası, "Yayından önce"). Bu adım bitmeden kapalı test açılamaz.
2. **Gizli deneme anahtarı:** mağaza sürümünden önce kalkacaktı (7 Aralık, Kemal). Kapalı test sürümünde kalsın mı:
   aşağıda 2. soru.
3. **Play Console'un "Uygulamanızı ayarlayın" listesi:** gizlilik politikası adresi, uygulama erişimi (giriş yok),
   reklam (yok), yaş anketi, hedef kitle, veri güvenliği formu, kategori. Taslak cevaplar hazır:
   `veri-guvenligi.md`, `yas-derecelendirmesi.md`. Gizlilik metnindeki `[Kemal]` (veri sorumlusu) doldurulmadan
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
   Geri bildirim adresi: Hakkında'daki destek e-postası.
5. **Sürüm oluştur:** paketi (`.aab`) yükle, sürüm notu yaz (aşağıda taslak), "İncelemeye gönder".
   İlk incelemenin süresi Google'a bağlı; bilinmiyor.
6. İnceleme geçince **"Katılım bağlantısı"nı** (Test kullanıcıları sekmesinde) kopyala, gruba gönder.
7. Her kişi bağlantıyı açar → **"Test kullanıcısı ol"** → aynı sayfadan Play'e geçip oyunu indirir.
   Bu ana kadar kişi sayılmaz; sayıyı Play Console'da test kanalının sayfası gösterir.
8. **14 gün** bekle: kimse testten çıkmasın (çıkan sayılmaz); vakit buldukça oynasınlar.
   Bu arada gelen hata ve öneriler düzeltilir, gerekirse yeni sürüm aynı kanala yüklenir (kişiler yeniden katılmaz).
9. 14. günden sonra **Pano → Üretim erişimi için başvur**; Play'in sorularını cevapla.

## Davet mesajı taslağı (Türkçe; Kemal düzenler)

> Merhaba, `[Kemal]`. Üzerinde çalıştığım DK Lite oyununu Google Play'e koymadan önce birkaç arkadaşla denemem gerekiyor;
> sen de katılır mısın? Android telefon ve Gmail hesabı yeterli.
>
> 1. Gruba katıl: `[grup bağlantısı]`
> 2. Şu bağlantıyı aç, "Test kullanıcısı ol"a bas, oyunu Play'den indir: `[katılım bağlantısı]`
> 3. 14 gün testten çıkma; vakit buldukça oyna. Hata ya da önerini `[destek e-postası]` adresine ya da Play'deki
>    oyun sayfasından "özel geri bildirim" ile yazabilirsin.
>
> Teşekkürler.

Sürüm notu taslağı (kapalı test, en çok 500 harf): "İlk kapalı test sürümü. Gördüğün hata ve önerileri destek
e-postasına yazabilirsin." İngilizcesi: "First closed test build. Please send any bugs or suggestions to the support email."

## Ne denenmedi

Play Console'a girilmedi, grup açılmadı, paket yok; adımlar Google'ın yardım sayfasından ve Play Console'un bilinen
menülerinden yazıldı. Menü adları Türkçe arayüzde biraz farklı görünebilir.
