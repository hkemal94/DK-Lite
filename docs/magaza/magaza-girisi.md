# Google Play · Mağaza girişi paketi (tek yer)

**TASLAK · Kemal onaylayacak.** Play Console'a hiçbir şey girilmedi; yükleyen Kol ya da Kemal.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/play-paketi`).

Bu dosya Play'in "Ana mağaza girişi" ve ilgili alanlar için gereken her şeyi bir yerde toplar. Kararlar: mağaza
adı "Dondurmacı Kızlar Lite" (TR) ve "DK Lite Ice Cream Puzzle" (EN) (0.71, taslak); kapalı teste ödüllü reklamlı
sürüm, kategori Bulmaca, ağ AdMob (Kemal, 14 Aralık; 0.79). Metinler `aciklama-taslak.md`'den, bu kararlara göre
güncellendi; eski dosya geçmiş olarak duruyor, **Play'e bu dosyadakiler girilir**.

## Kontrol tablosu

| Play'in istediği | Sınır | Dosya / değer | Durum |
|---|---|---|---|
| Uygulama adı (TR) | 30 | **Dondurmacı Kızlar Lite** (22) | Taslak ad (Kemal, 9 Aralık); Play'de aynı ad aranmadı |
| Uygulama adı (EN) | 30 | **DK Lite Ice Cream Puzzle** (24) | Aynı |
| Kısa açıklama TR / EN | 80 | Aşağıda (78 / 78) | Hazır, onay bekliyor |
| Uzun açıklama TR / EN | 4000 | Aşağıda (sayılar tabloda) | Hazır, onay bekliyor |
| Uygulama simgesi | 512 × 512, 32-bit PNG, kenarsız | `gorseller/google-play-ikon-512/ikon-512.png` | Hazır (köşeler mor dolduruldu; Play kendi yuvarlar) |
| Öne çıkan görsel | 1024 × 500, JPEG ya da 24-bit PNG | `gorseller/google-play-one-cikan-1024x500.jpg` | Hazır (Kemal 10 Aralık'ta seçti; yazısız) |
| Telefon ekran görüntüleri TR | 2–8, 9:16 | `gorseller/google-play-1080x1920/tr/` (6) | Hazır (14 Aralık'ta yeniden çekildi) |
| Telefon ekran görüntüleri EN | 2–8, 9:16 | `gorseller/google-play-1080x1920/en/` (6) | Hazır |
| Tablet ekran görüntüleri | isteğe bağlı | Yok | Gerekmez (yalnız telefon) |
| Tanıtım videosu (YouTube) | isteğe bağlı | Yok | `[Kemal]` |
| Uygulama mı, oyun mu / kategori | — | Oyun · **Bulmaca** | Karar (14 Aralık); etiketler `magaza-ayarlari.md` → 2a |
| İletişim e-postası | zorunlu | **contact@kems.company** | Karar (10 Aralık) |
| Web sitesi | isteğe bağlı | kems.company (14 Aralık, #109) | Kol/Kemal girer |
| Telefon | isteğe bağlı | `[Kemal]` | Açık |
| Gizlilik politikası adresi | zorunlu | **https://kems.company/dk-lite/gizlilik/** (EN: https://kems.company/en/dk-lite/privacy/) | Kems-Ajans PR'ıyla yayına giriyor; TR adresi 14 Aralık'ta açılıyordu (içeriği bu PR'da denetlenmedi) |
| Reklam içeriyor mu | zorunlu | **Evet** (ödüllü, isteğe bağlı) | `play-console-beyanlari.md` → 3, B |
| Uygulama içeriği beyanları | zorunlu | `BENIOKU.md` → 2. tablo, B sütunu | Hazır |
| Ücretsiz / ücretli | — | Ücretsiz | Karar (8 Aralık) |
| Paket (`.aab`) | zorunlu | `android-paketi.md` | İş akışı hazır; yükleme anahtarı Kol'da |
| Sağlayıcı hakkında (tacir beyanı) | — | Play hesabındaki ad, adres, telefon görünür | Aşağıda not |

Sınırlar ve biçimler Play Console Yardım'dan bilinen hâli; Kemal Play Console'da doğrulamalı.

## Türkçe

**Uygulama adı:** Dondurmacı Kızlar Lite

**Kısa açıklama** (78):

Sütunlardan banda dondurma gönder, müşterilerin siparişini karşıla. 600 bölüm.

**Uzun açıklama:**

```text
Dondurmacı Kızlar Lite, Dondurmacı Kızlar dükkânının tezgâhında geçen sakin bir sipariş bulmacasıdır.

Nasıl oynanır
• Üstte müşteriler bekler; her birinin balonunda ne istediği ve kaç tane istediği görünür.
• Bir sütuna dokun: en üstteki dondurma dönen banda gider.
• Bant döner; istediği ürün önünden geçen müşteri onu alır.
• Bantta uzun kalan ürün bozulur. Bozulmayı Ayarlar'dan kapatabilir ya da süresini seçebilirsin.
• Bütün müşterileri karşılayınca bölüm biter; puana, hamleye ve isabete göre en çok 3 yıldız alırsın.

Oyunda neler var
• 600 bölüm, Düzada adasının 20 lokasyonunda. İlk bölüm kısa bir öğreticidir.
• Lokasyonlar ilerledikçe yeni öğeler gelir: kilitli sütun, kilitli bant yeri, çabuk bozulan ürün, yön değiştiren bant, bağlı sütunlar, sırayla sipariş veren müşteri.
• Her gün yeni bir Günlük Bölüm ve takvim; ayın günlerini tamamlayınca pul koleksiyonuna pul eklenir.
• Numaralı bölümler bitince Sürekli Mod.
• Albüm: açılan ürünler, rozetler, lokasyon kartları ve pullar.
• Mağaza: oyunda kazanılan parayla temalar, dondurmacının kostümleri ve yardımcılar.
• Aylara göre değişen tema ve özel günlerde kısa etkinlikler.
• 5 can; can bitince her 30 dakikada 1 can dolar.
• Türkçe ve İngilizce.

Reklam yalnız isteğe bağlıdır: istersen kısa bir reklam izleyip yardımcı, para, can ya da hamlen bitince ek hamle alırsın; zorunlu reklam yok. Hesap yok, gerçek parayla satın alma yok. Oyun ilerlemeni telefonunda saklar; reklam izlediğinde reklam ağı bazı cihaz bilgilerini alır, ayrıntısı gizlilik politikasında.

Kems Company

Düzada, bir Kems Company markasıdır.
```

## English

**App name:** DK Lite Ice Cream Puzzle

**Short description** (78):

Send scoops from the columns to the belt and fill customer orders. 600 levels.

**Full description:**

```text
DK Lite Ice Cream Puzzle is a calm order puzzle set behind the counter of the Dondurmacı Kızlar ice cream shop.

How to play
• Customers wait at the top; each speech bubble shows what they want and how many.
• Tap a column: its top scoop goes onto the moving belt.
• The belt turns; a customer takes the item they want as it passes.
• Items left on the belt too long spoil. You can turn spoiling off or choose its timing in Settings.
• Serve every customer to finish the level and earn up to 3 stars for score, moves and accuracy.

What's inside
• 600 levels across 20 locations on the island of Düzada. The first level is a short tutorial.
• New elements arrive as you go: locked columns, locked belt spots, fast-spoiling items, a belt that changes direction, linked columns and customers who order in sequence.
• A new Daily Level every day with a calendar; completing a month adds a stamp to your collection.
• Endless Mode once the numbered levels are done.
• Album: unlocked products, badges, location cards and stamps.
• Shop: themes, outfits for the shop assistant and helpers, bought with coins earned in play.
• A theme that changes with the month, and short events on special days.
• 5 lives; when they run out, 1 life refills every 30 minutes.
• Turkish and English.

Ads are optional: if you like, watch a short ad for a helper, coins, a life or extra moves when you run out; there are no forced ads. No account, no real-money purchases. The game keeps your progress on your phone; when you watch an ad, the ad network receives some device information, as explained in the privacy policy.

Kems Company

Düzada is a Kems Company brand.
```

## Karakter sayıları (14 Aralık 2026)

Bilgisayarla sayıldı (her harf, boşluk, işaret, "•" bir karakter).

| Alan | Sınır | TR | EN |
|---|---|---|---|
| Uygulama adı | 30 | 22 | 24 |
| Kısa açıklama | 80 | 78 | 78 |
| Uzun açıklama (satır sonları dahil) | 4000 | 1582 | 1647 |
| Uzun açıklama (satır sonları hariç) | 4000 | 1558 | 1623 |

## Metinde neyi değiştirdim, neden

- İlk cümle: "DK Lite, …" yerine mağaza adı ("Dondurmacı Kızlar Lite, …" / "DK Lite Ice Cream Puzzle is …"). Türkçede
  ad ve dükkân adı arka arkaya geliyor; istenmezse ilk cümle "Dondurmacı Kızlar Lite, bir dondurma dükkânının
  tezgâhında geçen sakin bir sipariş bulmacasıdır." olur (`[Kemal]`).
- Reklam paragrafı: `aciklama-taslak.md` → B paragrafına Kemal'in 14 Aralık'ta seçtiği dört ödül eklendi (1 yardımcı,
  para, 1 can, hamle bitince ek hamle; 0.79). "+5" sayısı yazılmadı (ödül sınırları DENEME). **Ödüllü reklam kodu
  henüz oyunda yok** (ayrı PR); bu açıklama reklamlı paketle birlikte yayına girmeli. Reklamsız paket yüklenirse
  `aciklama-taslak.md` → A metni kullanılır.
- Gerisi `aciklama-taslak.md` ile aynı; uydurma sayı ya da özellik eklenmedi. Pul koleksiyonu Ocak 2027'de başlar
  (0.64); mağaza sayfası o tarihten önce herkese açılırsa pul cümlesi düzeltilmeli.

## Ekran görüntüleri

Oyunun gerçek ekranları; üstüne yazı, çerçeve eklenmedi. 360 × 640 telefon görünümünde, 3 kat yoğunlukla çekildi
(1080 × 1920, JPEG). Web derlemesinden çekildi; ekranda deneme girişi ya da deneme yazısı yok. Sayılar (para,
yıldız, bölüm) çekim için kurulmuş kayıttan, oyunun kurallarıyla mümkün değerler.

| Dosya | Ekran |
|---|---|
| `01-giris.jpg` | Giriş ekranı (Aralık süsü) |
| `02-oyun.jpg` | 23. bölüm oynanırken |
| `03-bolumler.jpg` | Bölümler, Liman sayfası |
| `04-gunluk.jpg` | Günlük Bölüm takvimi |
| `05-magaza.jpg` | Mağaza → Kostüm |
| `06-album.jpg` | Albüm → Lokasyon kartları |

Görülen küçük kusurlar (oyunda, bu PR'da düzeltilmedi): Mağaza'da "Maraş dondurmacısı" kart adı TR'de kartın
kenarına dayanıyor; Albüm'de kart ızgarası pencerenin altında kesiliyor (kaydırılınca görünür).

## Sağlayıcı hakkında (tacir beyanı)

Play hesabı "Düzada Games" (kişisel hesap) için tacir beyanı yapıldı: mağaza sayfasında **"Sağlayıcı hakkında"**
bölümünde hesaptaki **ad, adres ve telefon** herkese görünür. Kemal ileride buraya **sanal ofis adresi ve ayrı bir
telefon hattı** koymayı düşünüyor; değişiklik Play Console → Ayarlar → Geliştirici hesabı'ndan yapılır, Google yeniden
doğrulama isteyebilir. Bu bilgiler depoya yazılmaz.

## Ne denenmedi

Play Console'a girilmedi, hiçbir alan doldurulmadı; gizlilik sayfasının içeriği (reklamlı metin mi) denetlenmedi, yalnız TR adresinin açıldığına bakıldı.
