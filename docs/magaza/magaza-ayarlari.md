# Google Play · Mağaza ayarları · iki kategori için hazır seçim

**TASLAK · Kemal onaylayacak.** Play Console'da yalnız uygulama oluşturuldu (23 Aralık 2026), başka alan girilmedi; ayarları Kemal kendi hesabından yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 11 Aralık 2026 (`ajans/magaza-play-hazir`).

Kategori: **Bulmaca** (Kemal seçti, 14 Aralık 2026); yalnız 2a girilir. Gündelik (2b) geçmiş olarak durur.

Play Console'daki yeri: **Oyun → Büyüme → Mağaza varlığı → Mağaza ayarları**. Menü adları Türkçe arayüzde biraz
farklı olabilir. Kemal Play Console'da doğrulamalı.

## 1. Uygulama kategorisi (iki hâlde aynı)

| Alan | Seçim |
|---|---|
| Uygulama mı, oyun mu | **Oyun** |

## 2a. Kategori: Bulmaca

| Alan | Seçim |
|---|---|
| Kategori | **Bulmaca** (İngilizce arayüzde "Puzzle") |
| Etiketler (en çok 5; Play'in hazır listesinden seçilir) | Adaylar, sırayla: **Bulmaca**, **Tek oyunculu**, **Çevrimdışı**, **Gündelik**, **Stilize** |

Neden: oyun bir sipariş bulmacası (açıklamanın ilk cümlesi, tasarım belgesi). Açıklama taslağındaki öneri de Bulmaca.

## 2b. Kategori: Gündelik

| Alan | Seçim |
|---|---|
| Kategori | **Gündelik** (İngilizce arayüzde "Casual") |
| Etiketler (en çok 5; Play'in hazır listesinden seçilir) | Adaylar, sırayla: **Gündelik**, **Bulmaca**, **Tek oyunculu**, **Çevrimdışı**, **Stilize** |

Neden: kısa bölümler, sakin tempo, kaybetme cezası hafif (5 can, 15 dakikada 1 can).

Etiket notu (iki kategori için de): etiketler serbest yazılmaz, Play'in verdiği listeden seçilir; listede olmayan
aday atlanır, yerine listeden en yakını seçilir. Listede "yemek" ya da "dondurma" gibi bir tema etiketi varsa
"Stilize" yerine o seçilebilir. Kategoriye göre liste değişebilir. Kemal Play Console'da doğrulamalı (adların tam
hâli ve en çok 5 kuralı).

## 3. İletişim bilgileri (iki hâlde aynı)

Yalnız depoda yazılı olan bilgi girildi; yazılı olmayan `[Kemal]`.

| Alan | Değer | Kaynak |
|---|---|---|
| E-posta (zorunlu, mağazada görünür) | **contact@kems.company** | Destek e-postası (Kemal, 10 Aralık 2026; `cikis-hazirlik.json` → `destekEposta`) |
| Web sitesi (isteğe bağlı) | **https://kems.company** (Kemal, 14 Aralık 2026: app-ads.txt bu sitenin kökünde; `admob-adimlari.md` → 6) | Reklamlı sürümde boş kalamaz: AdMob app-ads.txt'yi buradaki sitenin kökünde arar |
| Telefon (isteğe bağlı, mağazada görünebilir) | `[Kemal]` (depoda yok; boş bırakılabilir) | — |
| Dış pazarlama (Google oyunu Google dışında tanıtabilir mi) | `[Kemal]` | Depoda karar yok |

Zorunlu / isteğe bağlı ayrımı ve mağazada neyin görüneceği: Kemal Play Console'da doğrulamalı.

## 4. Uygulama oluşturulurken sorulanlar (iki hâlde aynı)

**Yapıldı (23 Aralık 2026, Kemal ve Kol):** uygulama Play Console'da oluşturuldu; ad, dil (Türkçe), oyun ve ücretsiz seçimleri
aşağıdaki gibi, üç beyanı Kemal onayladı. Paket adı `company.kems.dklite` "kullanılabilir" çıktı.

Bunlar mağaza ayarı değil, Play Console'da "Uygulama oluştur" penceresinde sorulur; aynı anda hazır olsun diye burada.

| Alan | Değer | Not |
|---|---|---|
| Uygulama adı | **Dondurmacı Kızlar Lite** (Türkçe sayfa) | Kesin ad (Kemal, 23 Aralık 2026; tasarım belgesi 1.12). 14 Aralık'ta Play'de arandı, birebir aynı ad çıkmadı; son kontrol Kol'da. |
| Varsayılan dil | **Türkçe (tr-TR)**; İngilizce sayfa çeviri olarak eklenir (adı "DK Lite: Ice Cream Puzzle"); Portekizce (Brezilya, pt-BR) sayfa da çeviri olarak eklenir (adı "DK Lite: Puzzle de Sorvete"; metni `magaza-girisi.md`, 15 Aralık 2026) | Oyunun kaynak dili Türkçe (`cikis-hazirlik.json` → dil) |
| Uygulama mı, oyun mu | **Oyun** | |
| Ücretsiz mi, ücretli mi | **Ücretsiz** | A'da satış yok; B Kemal'in 8 Aralık kararı ("ücretsiz + isteğe bağlı ödüllü reklam"). Ücretsiz yayımlanan uygulama sonra ücretliye çevrilemez. Kemal Play Console'da doğrulamalı. |
| Beyanlar (geliştirici politikaları, ABD ihracat yasaları) | Kemal okuyup işaretler | Ajans hukuki onay vermez |

## 5. Mağaza girişi (ana mağaza girişi) · hangi dosyadan

**22 Aralık 2026: güncel ad, açıklama ve görüntü listesi (TR, EN, PT) `magaza-girisi.md`'de.** Aşağıdaki tablo eski hâl.

| Alan | Sınır | Dosya |
|---|---|---|
| Uygulama adı | 30 | `magaza-girisi.md` (TR 22, EN 25, PT 26) |
| Kısa açıklama | 80 | `aciklama-taslak.md` (TR 78, EN 78; A ve B aynı) |
| Uzun açıklama | 4000 | `aciklama-taslak.md`: A ya da B bölümü (sayılar orada) |
| Uygulama simgesi 512 × 512 | — | `public/ikon/ikon-512.png` |
| Öne çıkan görsel 1024 × 500 | — | **Yok**; ayrı onayda, Kemal'in |
| Telefon ekran görüntüleri | en az 2, en çok 8 | `gorseller/google-play-1080x1920/tr` ve `/en` (5'er) |

Sınırlar: Kemal Play Console'da doğrulamalı (giriş kutusu sayacı da gösterir).

## Ne denenmedi

Mağaza ayarları ekranına girilmedi; etiket listesi ve alan adları bilgiden yazıldı. Ad araması: `magaza-girisi.md`.
