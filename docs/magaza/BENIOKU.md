# DK Lite · Google Play · Kemal seçince ne yapılır

**TASLAK · Kemal onaylayacak.** Play Console'da yalnız uygulama oluşturuldu (23 Aralık 2026), başka alan girilmedi; her adımı Kemal kendi hesabından yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 11 Aralık 2026 (`ajans/magaza-play-hazir`).

Bu klasörde Google Play'e girilecek her metin hazır. Kemal iki seçimi 14 Aralık 2026'da yaptı: **B** (ödüllü reklamlı) ve
**Bulmaca**. Aşağıdaki listelerde **B** ve **Bulmaca** satırları uygulanır; A ve Gündelik geçmiş olarak durur.

1. **Kapalı teste hangi sürüm:** **A = reklamsız 1.0** ya da **B = ödüllü reklamlı sürüm**.
2. **Kategori:** **Bulmaca** ya da **Gündelik**.

**14 Aralık 2026 (`ajans/play-paketi`):** Android paketi (Capacitor) `android-paketi.md`; Play'e girilecek ad, açıklama ve görseller tek yerde `magaza-girisi.md`; hesap onayından sonraki sıra `kapali-test.md` → "Sıra (14 Aralık)".

**Kemal seçti (14 Aralık 2026):** kapalı teste **B** (ödüllü reklamlı), kategori **Bulmaca**, reklam ağı **AdMob**.
AdMob rehberi ve AdMob'a göre hazırlanan reklamlı metinler: `admob-adimlari.md`, `veri-guvenligi-reklamli.md`,
`gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`. **AdMob kuruldu (14 Aralık;
bireysel hesap):** uygulama "Dondurmacı Kızlar Lite" ve dört ödüllü reklam birimi; kimlikler `admob-adimlari.md` → "AdMob
kimlikleri"; ödeme profili tamamlandı, hesap onaylandı (15 Aralık).

"Kemal Play Console'da doğrulamalı" yazan satırlar Google'ın kuralına dayanır; bilgiden yazıldı, denenmedi.

## Seçime göre hangi dosya, hangi bölüm

| Konu | A seçilirse | B seçilirse |
|---|---|---|
| Uygulama içeriği beyanları | `play-console-beyanlari.md` → her tablonun **A** sütunu | Aynı dosya → **B** sütunu |
| Veri güvenliği | `veri-guvenligi.md` → **"A · Google Play"** | **`veri-guvenligi-reklamli.md`** |
| Yaş anketi | `yas-derecelendirmesi.md` → **"A · Google Play · IARC"** | Aynı tablo + en alttaki **"B"** tablosundaki değişen satırlar |
| Uzun açıklama | `aciklama-taslak.md` → **"Türkçe"** ve **"English"** | `magaza-girisi.md` (22 Aralık, üç dilde) |
| Ad ve kısa açıklama | `aciklama-taslak.md` → "Türkçe" / "English" | `magaza-girisi.md` |
| Gizlilik politikası | Bugünkü metin (veri sorumlusu dolu: H. Kemal Gündoğdu (Kems Company) · contact@kems.company; hukuki kontrol bekliyor) | Reklamlı metin oyunda (15 Aralık, 0.87): mağaza paketinin Hakkında'sı ve `gizlilik-play.html`, `kosullar-play.html`, `kvkk-play.html` (TR, EN, PT); Play'e girilecek adres kems.company'deki sayfa (`magaza-girisi.md`). Hukuki kontrol bekliyor |

| Konu | Bulmaca seçilirse | Gündelik seçilirse |
|---|---|---|
| Kategori ve etiketler | `magaza-ayarlari.md` → **"2a. Kategori: Bulmaca"** | `magaza-ayarlari.md` → **"2b. Kategori: Gündelik"** |

## B'nin oyun tarafı (Play Console'dan önce)

1. Reklam ağı: **AdMob. Yapıldı** (14 Aralık; hesap ve ödeme profili tamam, 15 Aralık).
2. Ödüllü reklam oyunda: **Yapıldı** (14 Aralık, 0.81; dört ödül: 1 yardımcı, para, 1 can, hamle bitince +5 hamle;
   `admob-adimlari.md` → "Ödüller"). Gerçek telefonda denenmedi.
3. Gizlilik, koşullar, KVKK metni reklamlı hâle göre yeniden yazılır (ayrı PR). **Yapıldı (15 Aralık, 0.87);** hukuki kontrol bekliyor.
4. `veri-guvenligi-reklamli.md` Google'ın AdMob veri sayfasıyla karşılaştırıldı (**22 Aralık**), paketin gerçek izinleriyle de bakıldı (**23 Aralık**).
5. Mağaza paketi reklamla birlikte üretilir ve telefonda denenir. **Üretildi ve denetlendi** (23 Aralık, tek kullanımlık deneme anahtarıyla; `android-paketi.md`). **Kaldı:** gerçek yükleme anahtarıyla paket, telefonda deneme.

A seçilirse bu adımlar yok; yalnız mağaza paketi (aşağıda 0. adım) gerekir.

## Play Console'da sırayla (kopyala, yapıştır)

**0. Önce:** mağaza paketi (`.aab`) hazır olmalı; yöntem Capacitor, üretimi `android-paketi.md` (14 Aralık). Paket yoksa
aşağıdaki 1–4 yine girilebilir, ama sürüm yüklenemez.

**1. Uygulama oluştur: yapıldı (23 Aralık 2026)**
- Ad, varsayılan dil, oyun, ücretsiz: `magaza-ayarlari.md` → 4. İki hâlde aynı.

**2. Uygulama içeriği** (Politika → Uygulama içeriği). Bu sırayla; hedef kitle en son:

| Sıra | Play Console ekranı | Ne yapıştırılır / seçilir |
|---|---|---|
| 2.1 | Gizlilik politikası | Adres: `play-console-beyanlari.md` → 1 |
| 2.2 | Uygulama erişimi | `play-console-beyanlari.md` → 2 |
| 2.3 | Reklamlar | `play-console-beyanlari.md` → 3 (A: Hayır, B: Evet) |
| 2.4 | Reklam kimliği | `play-console-beyanlari.md` → 4 (A: Hayır, B: Evet + amaçlar) |
| 2.5 | İçerik derecelendirmesi | `yas-derecelendirmesi.md` (A ya da A + B) |
| 2.6 | Veri güvenliği | `veri-guvenligi-reklamli.md` (B) |
| 2.7 | Haber uygulamaları | `play-console-beyanlari.md` → 8 (Hayır) |
| 2.8 | Sağlık | `play-console-beyanlari.md` → 9 |
| 2.9 | Devlet uygulamaları | `play-console-beyanlari.md` → 10 (Hayır) |
| 2.10 | Finansal özellikler | `play-console-beyanlari.md` → 11 |
| 2.11 | Hedef kitle ve içerik | `play-console-beyanlari.md` → 6 (13–15, 16–17, 18 ve üstü) |

**3. Mağaza ayarları** (Büyüme → Mağaza varlığı → Mağaza ayarları)
- Kategori ve etiketler: `magaza-ayarlari.md` → 2a ya da 2b.
- İletişim: `magaza-ayarlari.md` → 3 (e-posta contact@kems.company; telefon ve web sitesi Kemal'in).

**4. Ana mağaza girişi** (Büyüme → Mağaza varlığı → Ana mağaza girişi)

**22 Aralık 2026: B için girilecek ad, açıklama ve görüntüler tek yerde, üç dilde `magaza-girisi.md`'de.** Aşağıdaki tablo ve
`aciklama-taslak.md` 11 Aralık'taki hâl, geçmiş olarak duruyor.

| Alan | Türkçe sayfa | İngilizce sayfa | Sınır | A / B |
|---|---|---|---|---|
| Uygulama adı | `aciklama-taslak.md` → Türkçe (22) | → English (24) | 30 | Aynı |
| Kısa açıklama | → Türkçe (78) | → English (78) | 80 | Aynı |
| Uzun açıklama | A: → Türkçe (1296); B: → "B" Türkçe (1427) | A: → English (1334); B: → "B" English (1501) | 4000 | Farklı |
| Simge | `public/ikon/ikon-512.png` | aynı | 512 × 512 | Aynı |
| Öne çıkan görsel | `gorseller/google-play-one-cikan-1024x500.jpg` (`one-cikan-gorsel.md`) | aynı | 1024 × 500 | Aynı |
| Telefon ekran görüntüleri | `gorseller/google-play-1080x1920/tr` (5) | `.../en` (5) | en az 2, en çok 8 | Aynı |

Sayılar satır sonları dahil; ayrıntı `aciklama-taslak.md` → "Karakter sayıları". Sınırlar: Kemal Play Console'da
doğrulamalı.

**5. Kapalı test**: `kapali-test.md` → "Adımlar (Kemal yapar)".

## Hâlâ Kemal'den beklenen (iki seçimden ayrı)

- Hukuki kontrol: gizlilik, koşullar, KVKK metinleri (veri sorumlusu 14 Aralık'ta doldu: H. Kemal Gündoğdu (Kems Company) · contact@kems.company).
- `[Kemal: emeği geçenler]`: Ayarlar → Hakkında → Lisanslar ve emeği geçenler.
- İletişimde telefon ve dış pazarlama izni: `[Kemal]` (web sitesi: kems.company, 14 Aralık).
- Play'de ad: 14 Aralık'ta arandı, birebir aynı ad çıkmadı. Portekizce ek ("DK Lite: Puzzle de Sorvete") ve Türkiye son kontrolü Kol'da (23 Aralık).
- Yükleme anahtarı ve dört GitHub sırrı (Kemal girer, KKM'deki sayfadan; `android-paketi.md` → "Yükleme anahtarı"); sonra imzalı paketin telefonda denenmesi.
- Yalnız B'de: AdMob mağaza bağlantısı (uygulama Play'de yayınlanınca; ödeme profili ve hesap onayı 15 Aralık'ta tamam); reklamlı hukuki metinler; mağazada adının ve adresinin görünmesi
  (`play-console-beyanlari.md` → "Kemal için ek not").

## Ne denenmedi

Play Console'a girilmedi, hiçbir form gönderilmedi. Ekran adları ve sıra bilgiden yazıldı.
