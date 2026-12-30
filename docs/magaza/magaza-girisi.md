# Google Play · Mağaza girişi paketi (tek yer)

**Kısa ve uzun açıklama onaylı (Kemal, 24 Aralık 2026).** Play'de bu metin duruyor (30 Aralık'ta Kol baktı: üç dilde uzunluk, TR ve EN kısa açıklama aynı).
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/play-paketi`).

Bu dosya Play'in "Ana mağaza girişi" ve ilgili alanlar için gereken her şeyi bir yerde toplar. Kararlar: mağaza
adı "Dondurmacı Kızlar Lite" (TR), "DK Lite: Ice Cream Puzzle" (EN), "DK Lite: Puzzle de Sorvete" (PT-BR), kesin (Kemal, 23 Aralık 2026; 1.12); kapalı teste ödüllü reklamlı
sürüm, kategori Bulmaca, ağ AdMob (Kemal, 14 Aralık; 0.79). Metinler `aciklama-taslak.md`'den, bu kararlara göre
güncellendi; eski dosya geçmiş olarak duruyor, **Play'e bu dosyadakiler girilir**.

## Kontrol tablosu

| Play'in istediği | Sınır | Dosya / değer | Durum |
|---|---|---|---|
| Uygulama adı (TR) | 30 | **Dondurmacı Kızlar Lite** (22) | **Kesin** (Kemal, 23 Aralık 2026); varsayılan dil Türkçe. 14 Aralık'ta Play'de arandı, birebir aynı ad çıkmadı; Türkiye'den son kontrol Kol'da |
| Uygulama adı (EN) | 30 | **DK Lite: Ice Cream Puzzle** (25) | **Kesin** (Kemal, 23 Aralık 2026). 14 Aralık'ta Play'de arandı, birebir aynı ad çıkmadı; "Ice Cream Puzzle" sözü başka oyunlarda yaygın |
| Uygulama adı (PT-BR) | 30 | **DK Lite: Puzzle de Sorvete** (26) | **Kesin** (Kemal, 23 Aralık 2026). Portekizce ek için Play araması Kol'da |
| Kısa açıklama TR / EN / PT-BR | 80 | Aşağıda (77 / 75 / 68) | **Onaylı** (Kemal, 24 Aralık 2026); Play'de |
| Uzun açıklama TR / EN / PT-BR | 4000 | Aşağıda (sayılar tabloda) | **Onaylı** (Kemal, 24 Aralık 2026); Play'de |
| Uygulama simgesi | 512 × 512, 32-bit PNG, kenarsız | `gorseller/ikon-512.png` | Hazır: göz kırpan Ada, sarı zemin (Kemal, 23 Aralık 2026); 408 KB, saydam yer yok, köşeleri Play yuvarlar |
| Öne çıkan görsel | 1024 × 500, JPEG ya da 24-bit PNG | `gorseller/google-play-one-cikan-1024x500.jpg` | Hazır (Kemal 10 Aralık'ta seçti; yazısız) |
| Telefon ekran görüntüleri TR | 2–8, 9:16 | `gorseller/google-play-1080x1920/tr/` (6) | Play'de eskisi yayında (23 Aralık); yeni 01, 02 ve 05 Play'de taslakta, 1.0.5 ile incelemeye gider |
| Telefon ekran görüntüleri EN | 2–8, 9:16 | `gorseller/google-play-1080x1920/en/` (6) | Aynı: 01, 02, 05 yeni |
| Telefon ekran görüntüleri PT-BR | 2–8, 9:16 | `gorseller/google-play-1080x1920/pt/` (6) | Aynı: 01, 02, 05 yeni |
| Tablet ekran görüntüleri | isteğe bağlı | Yok | Gerekmez (yalnız telefon) |
| Tanıtım videosu (YouTube) | isteğe bağlı | Yok | `[Kemal]` |
| Uygulama mı, oyun mu / kategori | — | Oyun · **Bulmaca** | Karar (14 Aralık); etiketler `magaza-ayarlari.md` → 2a |
| İletişim e-postası | zorunlu | **contact@kems.company** | Karar (10 Aralık) |
| Web sitesi | isteğe bağlı | kems.company (14 Aralık, #109) | Kol/Kemal girer |
| Telefon | isteğe bağlı | `[Kemal]` | Açık |
| Gizlilik politikası adresi | zorunlu | **https://kems.company/dk-lite/gizlilik/** (EN: https://kems.company/en/dk-lite/privacy/) | Asıl adres. Kems-Ajans PR'ıyla yayına girdi; içerik reklamlı taslak (TASLAK, hukuki kontrol bekliyor). 15 Aralık'ta bakıldı: sayfa 14 Aralık metni, Türkiye onayı ve yurt dışı aktarım boşlukları (0.86) sayfada henüz dolmadı; oyunun içindeki ve `gizlilik-play.html`'deki metin günceli (0.87). Yedek adres: https://hkemal94.github.io/DK-Lite/gizlilik-play.html (üç dil) |
| Reklam içeriyor mu | zorunlu | **Evet** (ödüllü, isteğe bağlı) | `play-console-beyanlari.md` → 3, B |
| Uygulama içeriği beyanları | zorunlu | `BENIOKU.md` → 2. tablo, B sütunu | Hazır |
| Ücretsiz / ücretli | — | Ücretsiz | Karar (8 Aralık) |
| Paket (`.aab`) | zorunlu | `android-paketi.md` | 1.0.4 (5) kapalı testte yayında (28 Aralık); sıradaki 1.1.0 (7) |
| Sağlayıcı hakkında (tacir beyanı) | — | Play hesabındaki ad, adres, telefon görünür | Aşağıda not |

Sınırlar ve biçimler Play Console Yardım'dan bilinen hâli; Kemal Play Console'da doğrulamalı.

## Türkçe

**Uygulama adı:** Dondurmacı Kızlar Lite

**Kısa açıklama** (77):

Sakin bir dondurma bulmacası: dondurmayı banda gönder, siparişlerle eşleştir.

**Uzun açıklama:**

```text
Dondurmacı Kızlar Lite, bir dondurma dükkânının tezgâhında geçen sakin bir bulmaca oyunudur. Sütunlardaki dondurmayı banda gönderir, müşterilerin siparişiyle eşleştirirsin.

Nasıl oynanır
• Üstte müşteriler bekler; her birinin balonunda ne istediği ve kaç tane istediği görünür.
• Bir sütuna dokun: en üstteki dondurma dönen banda gider.
• Bant döner; istediği ürün önünden geçen müşteri onu alır.
• Bantta uzun kalan ürün bozulur. Bozulmayı Ayarlar'dan kapatabilir ya da süresini seçebilirsin.
• Bütün müşterileri karşılayınca bölüm biter; puana, hamleye ve isabete göre en çok 3 yıldız alırsın. Sabrı bitip giden her müşteri 1 yıldız götürür.

Oyunda neler var
• Bölümler Düzada adasının farklı yerlerinde geçer. İlk bölüm kısa bir öğreticidir.
• İlerledikçe yeni öğeler gelir: kilitli sütun, kilitli bant yeri, çabuk bozulan ürün, yön değiştiren bant, bağlı sütunlar, sırayla sipariş veren müşteri.
• Her gün yeni bir Günlük Bölüm ve takvim; ayın günlerini tamamlayınca pul koleksiyonuna pul eklenir.
• Numaralı bölümler bitince Sürekli Mod.
• Albüm: açılan ürünler, rozetler ve pullar.
• Mağaza: oyunda kazanılan parayla temalar, dondurmacının kostümleri ve yardımcılar.
• Aylara göre değişen tema ve özel günlerde kısa etkinlikler.
• 5 can; eksilince her 15 dakikada 1 can dolar.
• Sakin müzik ve kısa ses efektleri; ikisi de Ayarlar'dan kapatılabilir.
• İnternet olmadan da oynanır; reklamlı ödüller için internet gerekir.
• Türkçe, İngilizce ve Portekizce (Brezilya).

Reklam yalnız isteğe bağlıdır: istersen kısa bir reklam izleyip yardımcı, para, can ya da hamlen bitince ek hamle alırsın; zorunlu reklam yok. Hesap yok, gerçek parayla satın alma yok. Oyun ilerlemeni telefonunda saklar; reklam izlediğinde reklam ağı bazı cihaz bilgilerini alır, ayrıntısı gizlilik politikasında.

Kems Company

Düzada, bir Kems Company markasıdır.
```

## English

**App name:** DK Lite: Ice Cream Puzzle

**Short description** (75):

A relaxing ice cream puzzle: send scoops to the belt and match shop orders.

**Full description:**

```text
DK Lite: Ice Cream Puzzle is a relaxing puzzle game set behind the counter of the Dondurmacı Kızlar ice cream shop. Send scoops from the columns to the belt and match them to customer orders.

How to play
• Customers wait at the top; each speech bubble shows what they want and how many.
• Tap a column: its top scoop goes onto the moving belt.
• The belt turns; a customer takes the item they want as it passes.
• Items left on the belt too long spoil. You can turn spoiling off or choose its timing in Settings.
• Serve every customer to finish the level and earn up to 3 stars for score, moves and accuracy. Every customer who runs out of patience and leaves takes away 1 star.

What's inside
• Levels take place in different spots on the island of Düzada. The first level is a short tutorial.
• New elements arrive as you go: locked columns, locked belt spots, fast-spoiling items, a belt that changes direction, linked columns and customers who order in sequence.
• A new Daily Level every day with a calendar; completing a month adds a stamp to your collection.
• Endless Mode once the numbered levels are done.
• Album: unlocked products, badges and stamps.
• Shop: themes, outfits for the shop assistant and helpers, bought with coins earned in play.
• A theme that changes with the month, and short events on special days.
• 5 lives; when you lose some, 1 life refills every 15 minutes.
• Calm music and short sound effects; you can turn both off in Settings.
• Plays without internet; ad rewards need a connection.
• Turkish, English and Portuguese (Brazil).

Ads are optional: if you like, watch a short ad for a helper, coins, a life or extra moves when you run out; there are no forced ads. No account, no real-money purchases. The game keeps your progress on your phone; when you watch an ad, the ad network receives some device information, as explained in the privacy policy.

Kems Company

Düzada is a Kems Company brand.
```

## Português (Brasil)

Eklendi: 15 Aralık 2026 (`ajans/dil-portekizce`). Metin onaylı (Kemal, 24 Aralık 2026); anadili Portekizce olan biri okumadı.
Play'de "Çeviri ekle → Portekizce (Brezilya) pt-BR" ile girilir.

**Nome do app:** DK Lite: Puzzle de Sorvete

**Descrição curta** (68):

Quebra-cabeça relaxante de sorvete: combine os pedidos dos clientes.

**Descrição completa:**

```text
DK Lite: Puzzle de Sorvete é um quebra-cabeça relaxante, atrás do balcão da sorveteria Dondurmacı Kızlar. Mande os sorvetes das colunas para a esteira e combine cada um com o pedido do cliente.

Como jogar
• Os clientes esperam no alto; o balão de cada um mostra o que ele quer e a quantidade.
• Toque em uma coluna: a bola de sorvete do topo vai para a esteira giratória.
• A esteira gira; o cliente pega o item que quer quando ele passa.
• O item que fica muito tempo na esteira derrete. Em Ajustes, você pode desligar o derretimento ou escolher o tempo.
• Atenda todos os clientes para concluir a fase e ganhar até 3 estrelas pelos pontos, jogadas e precisão. Cada cliente que perde a paciência e vai embora leva 1 estrela.

O que tem no jogo
• As fases acontecem em diferentes lugares da ilha de Düzada. A primeira fase é um tutorial curto.
• Novos elementos aparecem conforme você avança: colunas bloqueadas, espaços bloqueados na esteira, itens que derretem rápido, esteira que muda de direção, colunas ligadas e clientes que pedem em ordem.
• Uma Fase Diária nova todo dia, com calendário; completar um mês adiciona um selo à sua coleção.
• Modo Infinito quando as fases numeradas acabam.
• Álbum: produtos desbloqueados, emblemas e selos.
• Loja: temas, roupas para a sorveteira e ajudas, comprados com moedas ganhas no jogo.
• Um tema que muda com o mês e eventos curtos em datas especiais.
• 5 vidas; quando você perde alguma, 1 vida recarrega a cada 15 minutos.
• Música tranquila e efeitos sonoros curtos; você pode desligar os dois em Ajustes.
• Funciona sem internet; os prêmios por anúncio precisam de conexão.
• Turco, inglês e português (Brasil).

Os anúncios são opcionais: se quiser, assista a um anúncio curto para ganhar uma ajuda, moedas, uma vida ou jogadas extras quando elas acabarem; não há anúncios obrigatórios. Sem conta, sem compras com dinheiro real. O jogo guarda seu progresso no celular; quando você assiste a um anúncio, a rede de anúncios recebe algumas informações do dispositivo, como explica a política de privacidade.

Kems Company

Düzada é uma marca da Kems Company.
```

## Karakter sayıları (24 Aralık 2026'da yeniden sayıldı)

Bilgisayarla sayıldı (her harf, boşluk, işaret, "•" bir karakter).

| Alan | Sınır | TR | EN | PT-BR |
|---|---|---|---|---|
| Uygulama adı | 30 | 22 | 25 | 26 |
| Kısa açıklama | 80 | 77 | 75 | 68 |
| Uzun açıklama (satır sonları dahil) | 4000 | 1872 | 1954 | 2128 |
| Uzun açıklama (satır sonları hariç) | 4000 | 1846 | 1928 | 2102 |

## Metinde neyi değiştirdim, neden

- **30 Aralık 2026 (öneri; tasarım belgesi 1.28; 1200 bölüm güncellemesi):** yer adları ve lokasyon kartları oyundan kalktığı için iki satır değişti, üç dilde: "Lokasyonlar ilerledikçe yeni öğeler gelir" → "İlerledikçe yeni öğeler gelir" (İngilizce ve Portekizcede "lokasyon" zaten yoktu, aynı kaldı); "Albüm: … lokasyon kartları …" satırından kartlar çıktı. **Play'e girilmedi:** güncelleme yayına çıkarken Kemal onaylar, Kol girer. `06-album.jpg` görüntüsü de (Albüm → Lokasyon kartları) o zaman yeniden çekilir; bu öneride çekilmedi.
- **24 Aralık 2026 (Kemal; tasarım belgesi 1.19):** kısa açıklama, ilk cümle, ses ve internet satırları yenilendi. **Bölüm ve lokasyon
  sayısı hiçbir mağaza yazısında geçmez** ("600 bölüm olarak kalmayacak, yazılara girmesine gerek yok").

- Reklam paragrafı: `aciklama-taslak.md` → B paragrafına Kemal'in 14 Aralık'ta seçtiği dört ödül eklendi (1 yardımcı,
  para, 1 can, hamle bitince ek hamle; 0.79). "+5" sayısı yazılmadı (ödül sınırları DENEME). Ödüllü reklam oyunda
  (0.81, 14 Aralık) ve mağaza paketinin Hakkında'daki gizlilik, koşullar, KVKK metinleri reklamlı (0.87, 15 Aralık); bu
  açıklama reklamlı paketle (`npm run build:magaza`) yayına girer. Reklamsız paket yüklenirse `aciklama-taslak.md` → A
  metni kullanılır.
- Gerisi `aciklama-taslak.md` ile aynı; uydurma sayı ya da özellik eklenmedi. Pul koleksiyonu Ocak 2027'de başlar
  (0.64); mağaza sayfası o tarihten önce herkese açılırsa pul cümlesi düzeltilmeli.
- **Portekizce (15 Aralık 2026):** İngilizce metnin birebir karşılığı; yeni bilgi, sayı ya da özellik eklenmedi. Marka imzası
  "Düzada é uma marca da Kems Company." Kemal'in harfiyen verdiği TR/EN imzanın çevirisidir, onayı Kemal'in. Oyundaki
  adlarla aynı terimler: Fase Diária, Modo Infinito (çalışma adı), Ajustes, Loja, Álbum. TR ve EN uzun açıklamada yalnız dil
  satırı değişti ("Türkçe, İngilizce ve Portekizce (Brezilya)"). İngilizce kontrol edildi: eksik ya da yanlış bulunmadı.

- **22 Aralık 2026 (`ajans/portekizce-kontrol`), üç dilde:** can satırı yanlıştı ("her 30 dakikada"; oyunda can 15 dakikada bir
  dolar ve beşin altına inince dolmaya başlar), düzeltildi. "Sabrı bitip giden her müşteri 1 yıldız götürür" (0.95) ve
  "Kısa ses efektleri; Ayarlar'dan kapatılabilir" (0.99) eklendi. Portekizcede "liberados" yerine oyundaki "desbloqueados",
  balon cümlesi düzgün kuruldu. 5 can, 3 yıldız ayar dosyasıyla karşılaştırıldı, doğru.

## Ekran görüntüleri

**24 Aralık 2026, 1.0.4'ten yeniden çekildi (Play'de taslakta; 1.0.5 ile birlikte incelemeye gider):** `01-giris`, `02-oyun`, `05-magaza`, üç dilde. Neyin değiştiği ve
Play'de nasıl değiştirileceği: `gorseller/README.md`. `06-album.jpg`'de 30 Aralık'tan beri "26 / 45" (1.1.0; önceden "10 / 20")
(ürün sayısı) yazıyor; mağaza yazılarında sayı istenmediği için Kemal'e soruldu. Öne çıkan görselde yazı yok.

Oyunun gerçek ekranları; üstüne yazı, çerçeve eklenmedi. 360 × 640 telefon görünümünde, 3 kat yoğunlukla çekildi
(1080 × 1920, JPEG). Web derlemesinden `araclar/magaza-goruntuleri.cjs`
ile çekildi (22 Aralık; üç dil aynı sahne, aynı kayıt); ekranda deneme girişi ya da deneme yazısı yok. Mağaza'daki reklamla para
düğmesi ("+25") görüntüde yok (günlük hakkı kullanılmış kayıt). Sayılar (para,
yıldız, bölüm) çekim için kurulmuş kayıttan, oyunun kurallarıyla mümkün değerler.

| Dosya | Ekran |
|---|---|
| `01-giris.jpg` | Giriş ekranı (Aralık süsü) |
| `02-oyun.jpg` | 23. bölüm oynanırken |
| `03-bolumler.jpg` | Bölümler, ilk sayfa (1–30) |
| `04-gunluk.jpg` | Günlük Bölüm takvimi |
| `05-magaza.jpg` | Mağaza → Kostüm |
| `06-album.jpg` | Albüm → Ürünler |

14 Aralık'ta görülen küçük kusurlar (Maraş kartının adı, Albüm'ün alt kenarı) oyunda 0.82'de düzeldi; yeni görüntülerde yok.

## Sağlayıcı hakkında (tacir beyanı)

Play hesabı "Düzada Games" (kişisel hesap) için tacir beyanı yapıldı: mağaza sayfasında **"Sağlayıcı hakkında"**
bölümünde hesaptaki **ad, adres ve telefon** herkese görünür. Kemal ileride buraya **sanal ofis adresi ve ayrı bir
telefon hattı** koymayı düşünüyor; değişiklik Play Console → Ayarlar → Geliştirici hesabı'ndan yapılır, Google yeniden
doğrulama isteyebilir. Bu bilgiler depoya yazılmaz.

## Ne denenmedi

Play Console'a girişi Kol yaptı (23 Aralık 2026); yukarıdaki ekran adları önceden, bilgiden yazıldı.
