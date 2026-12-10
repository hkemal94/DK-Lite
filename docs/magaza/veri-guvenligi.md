# Veri güvenliği formu ve gizlilik etiketi · cevap taslağı

**TASLAK · Kemal onaylayacak.** Mağazaya henüz girilmedi; formu Kemal (geliştirici hesabından) doldurur.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 8 Aralık 2026 (`ajans/magaza-hazirligi`).

Cevaplar oyunun bugünkü koduna göredir (sürüm 1.0, web). Kaynak: `docs/cikis-hazirlik.json` → "veriler"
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

## Google Play · "Data safety" (Veri güvenliği) bölümü

| Soru | Önerilen cevap | Gerekçe |
|---|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Hayır** | Google'ın tanımında "toplamak" veriyi cihazdan dışarı göndermektir. Oyun yerel kayıt dışında hiçbir şey göndermez. Yalnız cihazda işlenen veri "toplanmış" sayılmaz. |
| (Hayır denince) Veri türleri, amaç, paylaşım soruları | Sorulmaz | — |
| Veriler aktarım sırasında şifreleniyor mu? | Sorulmaz (veri toplanmıyor) | Web sürümü HTTPS ile açılıyor; bilgi olarak. |
| Kullanıcı verilerinin silinmesini isteyebilir mi? | Sorulmaz (veri toplanmıyor) | Kayıtlar telefonda; uygulama silinince ya da uygulamanın verisi temizlenince gider. |
| Gizlilik politikası adresi (zorunlu) | `https://hkemal94.github.io/DK-Lite/gizlilik.html` | Taslak hâliyle yayında (ana dala birleşince). Hukuki kontrol ve `[Kemal: veri sorumlusu]` doldurulmadan mağazaya gönderilmemeli. |
| Hesap oluşturma var mı? | **Hayır** | Hesap yok. |
| Reklam içeriyor mu? (Uygulama içeriği → Reklamlar) | **Hayır** | Reklam kodu yok. |
| Uygulama içi satın alma | **Yok** | Mağaza ve para oyun içi, yalnız oynayarak kazanılır; gerçek ödeme yok. Gerçek parayla can satışı ileride düşünülüyor (tasarım belgesi 7. bölüm); gelirse bu cevap değişir. |

Play Console'da ayrıca doldurulacak, **Kemal'in kararı** olan yerler (bu belge seçmez):
- **Hedef kitle ve içerik** (hangi yaş grupları): `[Kemal]`. 13 yaş altı seçilirse Aileler politikası
  devreye girer (ek kurallar, öğretmen onaylı program vb.); oyun reklamsız ve verisiz olduğu için engel
  görünmüyor, ama karar ve beyan Kemal'in.
- **Veri sorumlusu / geliştirici adı, adresi, iletişim e-postası:** `[Kemal: veri sorumlusu]`, contact@kems.company.

## App Store · "App Privacy" (Gizlilik etiketi)

| Soru | Önerilen cevap | Gerekçe |
|---|---|---|
| Siz ya da üçüncü taraf ortaklarınız bu uygulamadan veri topluyor mu? | **Hayır, bu uygulamadan veri toplamıyoruz** | Apple'ın tanımında "toplamak" veriyi cihazdan, uygulamanın gerçek zamanlı isteğine hizmet etmenin ötesinde bir süre erişilebilecek biçimde dışarı aktarmaktır. Oyun hiçbir veriyi dışarı aktarmaz. |
| Sonuç etiketi | **"Data Not Collected" (Veri Toplanmaz)** | — |
| Takip (App Tracking Transparency) | **Yok**; izin penceresi gerekmez | Reklam ve reklam kimliği yok. |
| Gizlilik politikası adresi (zorunlu) | `https://hkemal94.github.io/DK-Lite/gizlilik.html` | Yukarıdaki not geçerli. |
| Destek adresi (zorunlu) | contact@kems.company | Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal; 8 Aralık'taki kişisel adresin yerine). |

## Kemal'den beklenen

1. Paketleme yöntemi seçilince bu belgenin yeniden denetlenmesi (yukarıdaki uyarı).
2. Hedef yaş grubu (Play) ve "Çocuklar için" kategorisi (App Store) kararı.
3. Veri sorumlusu ve destek e-postası; hukuki metinlerin kontrolü.
4. Formu kendi hesabından doldurmak (ajans mağaza hesabına girmez, göndermez).
