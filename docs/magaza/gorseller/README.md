# Mağaza ekran görüntüleri

**Google Play'de 23 Aralık 2026'daki set var (Kol).** 24 Aralık'ta 01, 02 ve 05 yeniden çekildi; **Play'de taslakta, 1.0.5 ile birlikte incelemeye gider.** App Store'a yüklenmedi.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 8 Aralık 2026 (`ajans/magaza-hazirligi`).

Oyunun gerçek ekranları; üstüne yazı, çerçeve, telefon kasası eklenmedi. Bilgisayarda tarayıcıda, telefon
boyunda açılıp tam piksel ölçüsünde çekildi (yüksek çözünürlüklü telefon gibi, 3 kat). JPEG (saydamlık yok;
iki mağaza da kabul eder). Türkçe ve İngilizce ayrı klasörde: her dil kendi mağaza sayfasına yüklenir.

## Hangi klasör nereye

| Klasör | Boyut (piksel) | Nereye yüklenir |
|---|---|---|
| `google-play-1080x1920/tr`, `/en`, `/pt` | 1080 × 1920 (9:16, dikey) | Google Play Console → Mağaza girişi → Telefon ekran görüntüleri (en az 2, en çok 8; öne çıkma için en az 4 önerilir) |
| `app-store-6.7-1290x2796/tr`, `/en` | 1290 × 2796 | App Store Connect → iPhone 6.7" ekran görüntüleri (en az 1, en çok 10) |
| `app-store-6.5-1242x2688/tr`, `/en` | 1242 × 2688 | App Store Connect → iPhone 6.5" ekran görüntüleri (6.7" yüklenirse çoğu zaman isteğe bağlı) |

Not: mağazaların istediği ölçüler zamanla değişebilir; yüklemeden önce mağazanın o günkü listesine bakılır
(App Store bazen 6.9" 1320 × 2868 de ister; gerekirse aynı yolla çekilir).

**24 Aralık 2026** (`ajans/play-goruntuleri-1-0-4`): eskiyen üç kare 1.0.4'ten yeniden çekildi, üç dilde (9 dosya). Eski ve yeni yan yana:
`docs/ekran/play-goruntuleri-1-0-4/`.

| Dosya | Neden |
|---|---|
| `01-giris.jpg` | Yeni kar tanesi; altta "Düzada Games" imzası |
| `02-oyun.jpg` | Balonlarda ürün adedi tam görünüyor (eskide rakamın altı kesikti) |
| `05-magaza.jpg` | Kostüm fiyatı 1600 (eskide 800); arkada yeni kar tanesi |

`03-bolumler` aynı. `04-gunluk` ve `06-album`de tek fark, karartılmış arka plandaki soluk imza; değiştirilmedi. App Store klasörleri de
eskidi (15 Aralık), hiç yüklenmedi; App Store'a sıra gelince yeniden çekilir.

**30 Aralık 2026** (`ajans/magaza-goruntuleri-1-1-0`): `03-bolumler` ve `06-album` 1.1.0'dan yeniden çekildi, üç dilde (6 dosya).
Bölümler'de yıldız kilidi ve yer adı kalktı; Albüm'de Kartlar sekmesi kalktığı için Ürünler (26 / 45) görünüyor. Play'e yüklenmedi;
1.1.0 ile birlikte, Kemal onaylayınca. Yani Play'de 01, 02, 03, 05 ve 06 değişir; `04-gunluk` aynı.

### Play'de değiştirmek (Kol; Kemal onaylayınca)

1. Play Console → Mağaza girişi → Telefon ekran görüntüleri. Türkçe, İngilizce ve Portekizce (Brezilya) ayrı ayrı yapılır.
2. Her dilde eski 1., 2., 3., 5. ve 6. görüntüyü kaldır; `google-play-1080x1920/<dil>/` içinden `01-giris`, `02-oyun`, `03-bolumler`, `05-magaza`, `06-album`'ü yükle.
3. Sırayı düzelt: 01 giriş, 02 oyun, 03 bölümler, 04 günlük, 05 mağaza, 06 albüm. Her dilde altı görüntü kalmalı.
4. Kaydet, incelemeye gönder. Paket yüklemekten ayrı iştir; AdMob'a ve testçi listesine dokunulmaz.

**14 Aralık 2026:** `google-play-1080x1920` güncel oyunla yeniden çekildi, 6 görüntü (giriş, oyun, bölümler, Günlük
Bölüm, Mağaza, Albüm); liste `../magaza-girisi.md` → "Ekran görüntüleri". Play ikonu (512, kenarsız):
`ikon-512.png` (23 Aralık'a kadar ayrı klasördeydi). App Store klasörleri değişmedi.

**23 Aralık 2026** (`ajans/yeni-ikon`): Play ikonu değişti: göz kırpan Ada, sarı zemin (`ikon-512.png`; `araclar/ikon-uret.py`). "Lite"
rozeti yok. Ekran görüntüleri değişmedi (simge görünmüyor).

**16 Aralık 2026** (`ajans/lite-rozeti-sari-simge`): Play ikonu yeniden üretildi: zemin koyu mor `#4E2470`, rozet marka
kitinin sarı "Lite" rozeti, simgenin 1/3'ü (`araclar/ikon-uret.py`). Ekran görüntüleri değişmedi (rozet zaten sarı).

**15 Aralık 2026** (`ajans/lite-rozeti-tek-tip`): App Store klasörleri (6.7" ve 6.5", TR ve EN) güncel oyunla yeniden
çekildi; "Lite" rozeti artık oyundaki tek tip sarı rozet. Görüntüler ve kayıtlar aşağıdaki tabloyla aynı (giriş ekranı
Aralık'ta D arka planıyla). Play klasörleri değişmedi.

**22 Aralık 2026** (`ajans/portekizce-kontrol`): `google-play-1080x1920` üç dilde (TR, EN, **PT**) bugünkü oyunla yeniden çekildi;
altı sahne aynı. Çekim artık betikle: `node araclar/magaza-goruntuleri.cjs`. App Store klasörleri değişmedi (PT yok).

## Her klasördeki 5 görüntü (sıra önerisi) · App Store klasörleri

| Dosya | Ekran | Kayıt |
|---|---|---|
| `01-giris.jpg` | Giriş ekranı (Aralık teması süsüyle) | 17 bölüm geçilmiş |
| `02-oyun.jpg` | 23. bölüm oynanırken: müşteriler, bant, sütunlar, yardımcılar | 3 dokunuş yapılmış |
| `03-bolumler.jpg` | Bölümler ekranı, Liman sayfası | 17 bölüm 3 yıldız |
| `04-magaza.jpg` | Mağaza → Kostüm | Oyun içi para, Maraş kostümü seçili |
| `05-album.jpg` | Albüm → Lokasyon kartları | 300 bölüm geçilmiş (10 kart) |

Ekranlardaki sayılar (para, yıldız, bölüm) çekim için kurulmuş deneme kaydından gelir; oyunun kendi kurallarıyla
mümkün değerlerdir. Mağaza öne çıkan görseli (Play "feature graphic", 1024 × 500): `google-play-one-cikan-1024x500.jpg`
(yazısız yapay zekâ taslağı, Kemal 10 Aralık'ta seçti; ayrıntı `docs/magaza/one-cikan-gorsel.md`).

## Yeniden çekmek

Oyun derlenip önizleme açıkken (`npm run build && npx vite preview --port 4610`) her görüntü adres
`http://localhost:4610/?denetim` ile açılır; kayıt tarayıcının yerel kaydına yazılır ve ekran
`window.dkLite` üzerinden açılır (ekran denetimindeki yol, `araclar/ekran-denetimi.cjs`).
Çekim ölçüleri: 360 × 640, 430 × 932, 414 × 896 görünüm, 3 kat yoğunluk.
