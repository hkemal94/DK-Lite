# Veri güvenliği formu ve gizlilik etiketi · cevap taslağı

**TASLAK · Kemal onaylayacak.** Mağazaya henüz girilmedi; formu Kemal (geliştirici hesabından) doldurur.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 8 Aralık 2026 (`ajans/magaza-hazirligi`).

**İki hâl (11 Aralık 2026, `ajans/magaza-play-hazir`):** kapalı teste hangi sürümün gireceği Kemal'de.
**A = reklamsız 1.0** (bu belgenin ilk bölümleri, oyunun bugünkü kodu); **B = ödüllü reklamlı sürüm** (en altta
"B · ödüllü reklamlı sürüm"; henüz yazılmadı, reklam ağı `[Kemal seçer]`). Öbür beyanlar: `play-console-beyanlari.md`.

A'nın cevapları oyunun bugünkü koduna göredir (sürüm 1.0, web). Kaynak: `docs/cikis-hazirlik.json` → "veriler"
ve kodun kendisi (`src/kayit.ts`, `can.ts`, `koleksiyon.ts`, `yardim.ts`, `dil.ts`, `deneme.ts`, `tarih.ts`).
Kısaca: **oyun hiçbir veriyi telefondan dışarı göndermez.** Kayıtlar yalnız telefonun kendi
belleğinde (tarayıcının yerel kaydı) durur; hesap, analitik, reklam, ödeme, dış istek yok.

> **Önemli uyarı:** Mağaza sürümü henüz paketlenmedi (web oyunu uygulama kabına konmadı). Paketleme
> sırasında eklenecek her araç (ör. kabın kendi kütüphaneleri, çökme raporu, reklam, satın alma) bu
> cevapları değiştirir. Paketleme bittiğinde bu belge yeniden denetlenir; ancak ondan sonra forma girilir.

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
| Reklam içeriyor mu? (Uygulama içeriği → Reklamlar) | **Hayır** | Reklam kodu yok. |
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

1. Paketleme yöntemi seçilince bu belgenin yeniden denetlenmesi (yukarıdaki uyarı).
2. Hedef yaş grubu (Play) ve "Çocuklar için" kategorisi (App Store) kararı.
3. Hukuki metinlerin kontrolü (veri sorumlusu ve destek e-postası 14 Aralık'ta doldu).
4. Formu kendi hesabından doldurmak (ajans mağaza hesabına girmez, göndermez).

---

## B · ödüllü reklamlı sürüm (yalnız Kemal B'yi seçerse)

**Bu sürüm henüz yok.** Oyunda reklam kodu yok, reklam ağı seçilmedi (`[Kemal seçer]`). Aşağıdaki cevaplar ödüllü
reklam ağlarının genelde beyan ettiği veri türlerine göre hazırlanmış **iskelettir**: ağ seçilince ağın kendi
"Play veri güvenliği" belgesiyle satır satır karşılaştırılır, fazlası silinir, eksiği eklenir. Google, reklam
kütüphanesinin topladığı veriyi bildirmekten uygulama sahibini sorumlu tutar (ajansın Play hesabı araştırması).
Bütün satırlar: Kemal Play Console'da ve ağın belgesinde doğrulamalı.

Oyunun kendi tuttuğu bilgiler A ile aynı kalır (telefonda yerel kayıt); değişen tek şey reklam ağının cihazdan
aldığı bilgidir.

### B · Google Play · "Data safety"

| Soru | Önerilen cevap | Gerekçe |
|---|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Evet** | Reklam ağı reklam göstermek için cihazdan bilgi alır. |
| Toplanan bütün veriler aktarım sırasında şifreleniyor mu? | **Evet**, ağın belgesi öyle diyorsa | Yaygın reklam ağları şifreli bağlantı kullanır; ağın belgesinden doğrulanır. |
| Kullanıcı verilerinin silinmesini isteme yolu | Ağın belgesine göre; oyunun kendisi veri toplamadığı için ağın silme yolu ve contact@kems.company yazılır | Ağın belgesinden doğrulanır. |
| Hesap oluşturma var mı? | **Hayır** | Hesap yok. |

Veri türleri (ağın belgesine göre işaretlenecek adaylar; her biri için "toplanıyor" ve "paylaşılıyor" ayrı sorulur):

| Veri türü | Toplanıyor / paylaşılıyor | Amaç | Zorunlu mu |
|---|---|---|---|
| Cihaz veya diğer kimlikler (reklam kimliği) | Ağın belgesine göre | Reklam veya pazarlama; ağ yazıyorsa Analiz, Dolandırıcılığı önleme | Ağın belgesine göre (kullanıcı reklam kimliğini sıfırlayabilir ya da silebilir) |
| Uygulama etkinliği (uygulama etkileşimleri: reklama dokunma, izleme) | Ağın belgesine göre | Reklam veya pazarlama, Analiz | Ağın belgesine göre |
| Uygulama bilgisi ve performans (kilitlenme günlüğü, tanılama) | Ağın belgesine göre | Analiz, Uygulama işlevi | Ağın belgesine göre |
| Konum (yaklaşık; bağlantı adresinden çıkarılan) | Ağın belgesine göre | Reklam veya pazarlama | Ağın belgesine göre |
| Kişisel bilgi (ad, e-posta, telefon), kesin konum, kişiler, fotoğraf, mikrofon, ödeme | **Hayır** | — | — |

Reklam ağı: `[Kemal seçer]`. Ağın panelinde yaş ayarı ve kişiselleştirilmiş reklam ayarı da bu beyanla uyumlu olmalı
(`play-console-beyanlari.md` → 4 ve 6).

Uygulama içi satın alma B'de de **yok** (yalnız reklam).

### B · Gizlilik politikası ve hukuki metinler

Bugünkü gizlilik, koşullar ve KVKK metni "reklam yok, veri dışarı gitmez" diyor; B'de **yeniden yazılmalı**: reklam
ağının adı ve gizlilik bağlantısı, reklam kimliği, kişiselleştirilmiş reklamı kapatma yolu. Veri sorumlusu:
H. Kemal Gündoğdu (Kems Company) · contact@kems.company (Kemal, 14 Aralık 2026). Reklamlı taslaklar hazır (14 Aralık 2026):
`gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`; oyuna reklam koduyla girer.

### B · App Store

App Store şimdilik sırada değil. B'ye geçilirse orada da "Data Not Collected" geçersiz olur ve takip izni
(App Tracking Transparency) sorusu yeniden cevaplanır.

