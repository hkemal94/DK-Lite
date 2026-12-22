# Veri güvenliği formu ve gizlilik etiketi · cevap taslağı

**TASLAK · Kemal onaylayacak.** Mağazaya henüz girilmedi; formu Kemal (geliştirici hesabından) doldurur.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 8 Aralık 2026 (`ajans/magaza-hazirligi`).

**Play formu bu belgeden doldurulmaz** (22 Aralık 2026). Kemal 14 Aralık'ta ödüllü reklamlı sürümü (B, AdMob) seçti; girilecek
cevaplar `veri-guvenligi-reklamli.md`'de. Bu belge **A = reklamsız sürümü** (bugün yalnız web) anlatır. Öbür beyanlar: `play-console-beyanlari.md`.

A'nın cevapları web sürümüne göredir (sürüm 1.0). Kaynak: `docs/cikis-hazirlik.json` → "veriler"
ve kodun kendisi (`src/kayit.ts`, `can.ts`, `koleksiyon.ts`, `yardim.ts`, `dil.ts`, `deneme.ts`, `tarih.ts`).
Kısaca: **web sürümü hiçbir veriyi telefondan dışarı göndermez.** Kayıtlar yalnız telefonun kendi
belleğinde (tarayıcının yerel kaydı) durur; hesap, analitik, reklam, ödeme, dış istek yok.

> **Önemli uyarı:** Buradaki "veri toplanmaz" cevapları mağaza paketi için **geçerli değil**: pakette AdMob var.

## Oyunun gerçekte tuttuğu ve okuduğu bilgiler

| Ne | Nerede | Telefondan çıkıyor mu |
|---|---|---|
| Açık bölüm, yıldızlar, can, Sürekli Mod, albüm, mağaza (oyun içi para), Günlük Bölüm, etkinlik, yardımcılar, öğretici, pul açılışları | Telefonda yerel kayıt (`dk-lite-*`) | Hayır |
| Ayarlar (bozulma, titreşim, müzik, efekt, ses seviyesi, yazı boyu, animasyon) ve dil seçimi | Telefonda yerel kayıt | Hayır |
| Gizli deneme anahtarı ve deneme tarihi (yalnız kodu bilen için) | Telefonda yerel kayıt | Hayır |
| Telefonun dili (ilk açılışta dil seçmek için), titreşim özelliği, telefonun tarihi (günlük bölüm, aylık tema) | Yalnız okunur, saklanmaz (tarih ve dil sonucu dışında) | Hayır |
| Ad, e-posta, telefon, konum, kişiler, fotoğraf, kamera, mikrofon, reklam kimliği, cihaz kimliği | Yok | — |

Dolaylı: web sürümü GitHub Pages'te duruyor; sayfayı veren sunucu her ziyarette IP adresi ve tarayıcı
bilgisini kendi günlüğüne yazar. Bunu oyun yapmaz, barındırma yapar (gizlilik politikasında yazıyor).
Mağaza sürümünde oyun dosyaları uygulamanın içinde gelirse bu not kalkar; paketlemede bakılır.

## A · Google Play · "Data safety" (Veri güvenliği) bölümü

| Soru | Önerilen cevap | Gerekçe |
|---|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Hayır** | Google'ın tanımında "toplamak" veriyi cihazdan dışarı göndermektir. Oyun yerel kayıt dışında hiçbir şey göndermez. Yalnız cihazda işlenen veri "toplanmış" sayılmaz. |
| (Hayır denince) Veri türleri, amaç, paylaşım soruları | Sorulmaz | — |
| Veriler aktarım sırasında şifreleniyor mu? | Sorulmaz (veri toplanmıyor) | Web sürümü HTTPS ile açılıyor; bilgi olarak. |
| Kullanıcı verilerinin silinmesini isteyebilir mi? | Sorulmaz (veri toplanmıyor) | Kayıtlar telefonda; uygulama silinince ya da uygulamanın verisi temizlenince gider. |
| Gizlilik politikası adresi (zorunlu) | `https://kems.company/dk-lite/gizlilik/` (İngilizcesi `https://kems.company/en/dk-lite/privacy/`) | Taslak hâliyle yayında (sayfadaki metin Google Play'in ödüllü reklamlı sürümünü anlatır). Hukuki kontrol bitmeden mağazaya gönderilmemeli (veri sorumlusu doldu: H. Kemal Gündoğdu (Kems Company) · contact@kems.company, 14 Aralık 2026). |
| Hesap oluşturma var mı? | **Hayır** | Hesap yok. |
| Reklam içeriyor mu? (Uygulama içeriği → Reklamlar) | **Hayır** | Web sürümünde reklam yok. Mağaza sürümünde (B) **Evet**. |
| Uygulama içi satın alma | **Yok** | Mağaza ve para oyun içi, yalnız oynayarak kazanılır; gerçek ödeme yok. Gerçek parayla can satışı ileride düşünülüyor (tasarım belgesi 7. bölüm); gelirse bu cevap değişir. |

Play Console'da ayrıca doldurulacak, **Kemal'in kararı** olan yerler (bu belge seçmez):
- **Hedef kitle ve içerik** (hangi yaş grupları): önerilen **13 yaş ve üstü** (Kemal, 9 Aralık 2026: ödüllü reklam
  raporu önerildiği gibi onaylandı; ayrıntı `play-console-beyanlari.md` → 6). 13 yaş altı seçilirse Aileler politikası
  devreye girer (ek kurallar); beyanı Kemal yapar.
- **Veri sorumlusu / geliştirici adı, adresi, iletişim e-postası:** H. Kemal Gündoğdu (Kems Company) · contact@kems.company (Kemal, 14 Aralık 2026).

## A · App Store · "App Privacy" (Gizlilik etiketi)

| Soru | Önerilen cevap | Gerekçe |
|---|---|---|
| Siz ya da üçüncü taraf ortaklarınız bu uygulamadan veri topluyor mu? | **Hayır, bu uygulamadan veri toplamıyoruz** | Apple'ın tanımında "toplamak" veriyi cihazdan, uygulamanın gerçek zamanlı isteğine hizmet etmenin ötesinde bir süre erişilebilecek biçimde dışarı aktarmaktır. Oyun hiçbir veriyi dışarı aktarmaz. |
| Sonuç etiketi | **"Data Not Collected" (Veri Toplanmaz)** | — |
| Takip (App Tracking Transparency) | **Yok**; izin penceresi gerekmez | Reklam ve reklam kimliği yok. |
| Gizlilik politikası adresi (zorunlu) | `https://kems.company/dk-lite/gizlilik/` (İngilizcesi `https://kems.company/en/dk-lite/privacy/`) | Yukarıdaki not geçerli. |
| Destek adresi (zorunlu) | contact@kems.company | Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal; 8 Aralık'taki kişisel adresin yerine). |

## Kemal'den beklenen

1. Reklamlı paket üretilince `veri-guvenligi-reklamli.md`'nin paketteki izinlerle karşılaştırılması.
2. "Çocuklar için" kategorisi (App Store) kararı. Play'de hedef yaş 13 ve üstü (Kemal, 9 Aralık).
3. Hukuki metinlerin kontrolü (veri sorumlusu ve destek e-postası 14 Aralık'ta doldu).
4. Formu kendi hesabından doldurmak (ajans mağaza hesabına girmez, göndermez).

---

## B · ödüllü reklamlı sürüm

Kemal 14 Aralık 2026'da B'yi ve AdMob'u seçti; reklam kodu oyunda (0.81). Forma girilecek cevaplar ayrı belgede:
**`veri-guvenligi-reklamli.md`**. Buradaki eski B taslağı ağ seçilmeden önceydi, 22 Aralık'ta kalktı (git geçmişinde).

- Reklamlı gizlilik, koşullar ve KVKK metinleri oyunda ve herkese açık sayfalarda (15 Aralık, 0.87); hukuki kontrol bekliyor.
- Uygulama içi satın alma B'de de **yok** (yalnız reklam).
- App Store şimdilik sırada değil. Reklamlı sürüm oraya giderse "Data Not Collected" geçersiz olur ve takip izni (App Tracking
  Transparency) sorusu yeniden cevaplanır.
