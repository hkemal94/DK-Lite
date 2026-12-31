# DK Lite · Ayar dosyası (KKM paneli için)

Kemal, 9 Kasım 2026: KKM'de "bölümler, arka planlar şu bu değiştirebileceğim; hediyeleri, yeni açılacak
şeyleri ... sürükle bırakla bir şeyleri bir yerlere koyabileceğim" bir panel. Seçimleri: panel **KKM'de,
Oyunlar ekranında**; ilk etapta **hediyeler ve sırası, lokasyonlar, mağaza, bölüm ayarları**.

Bu belge panelin düzenleyeceği dosyayı anlatır. Panelin kendisi KKM deposunda yapılır (ayrı iş).

## Dosya ve akış

- Dosya: `src/veri/oyun-ayarlari.json` (DK Lite deposu, `hkemal94/dk-lite`).
- Panel dosyayı okur; Kemal değiştirip "Kaydet" deyince panel **ayrı dalda** (`ajans/panel-<kısa-konu>`)
  dosyanın yeni hâlini yazar ve ana dala **öneri (PR)** açar. Birleştiren Kemal; ana dala doğrudan yazılmaz.
- Derleme önce `node araclar/ayar-denetimi.mjs` çalıştırır. Dosyada yanlış değer varsa derleme durur,
  oyun yayına çıkmaz; hatalar Türkçe listelenir (ör. "hediye bölümleri artan sırada olmalı").
  Panel aynı denetimi kaydetmeden önce kendi içinde de yapmalı (kurallar aşağıda).
- Yazı düzeni: 2 boşluk girinti, Türkçe karakterler olduğu gibi (UTF-8). Alanların sırası korunur.
- Değişiklik ekranı değiştiriyorsa PR'da yol haritasına bir satır eklenir (`docs/yol-haritasi.md`).

## Alanlar

### `bolumSayisi`
Toplam bölüm (0. bölüm hariç). Şu an 1200 (30 Aralık 2026; tasarım belgesi 1.28; önce 600). 0–600'ün dizilimi kilitlidir:
bu sayıyı ya da başka bir ayarı değiştirmek o bölümleri değiştirirse derleme durur (`araclar/dizilim-denetimi.mjs`).

### `lokasyon`
- `bolumSayisi`: bir lokasyonda kaç bölüm (30).
- `acmaYildizi` alanı kalktı (30 Aralık 2026; 1.28): yıldız kilidi yok, bölümü geçen ilerler.
- `liste`: 30 bölümlük sayfaların zemin renkleri, sırayla; biterse baştan döner (601–1200 aynı 20 rengin ikinci turu).
  Yer adları ve lokasyon kartları 30 Aralık 2026'da oyundan kalktı; `ad` ekranda görünmez, rengin iç notudur. Her biri:
  - `ad`: eskiden görünen ad (adlar Kemal'in). "Lokasyon 11" gibi adlar İngilizcede "Location 11" olur; yer adları çevrilmez.
    Onaylı adlar (Kemal, 1 Aralık 2026; tasarım belgesi 0.53): 6 Kuzey Plajı, 7 Kemsköy Caddesi, 8 Deniz Feneri,
    9 Dirlik Stadı, 10 Merkez Pazarı, 11 Liman İdare Binası, 12 Sahil Yolu, 13 Sahil Merdiveni, 14 Güney Burnu,
    15 Düzada İlkokulu (oyunda 5 Aralık 2026; rengi `#56708a` onaylı), 16 Küçükçetmi Çiftliği (oyunda 5 Aralık 2026; rengi `#6f7d33` onaylı), 17 Ada Tepesi (oyunda 5 Aralık 2026; rengi `#8c5a2b` onaylı).
    18–20 (Kemal, 5 Aralık 2026; tasarım belgesi 0.60): 18 Liman Balık Hali (oyunda; rengi `#1d6f6a` onaylı), 19 Kuzey Sırtı (oyunda; rengi `#6b7f99` onaylı), 20 Sade Meze (oyunda; rengi `#7a2f3f` onaylı; 22 Aralık 2026'ya kadar "Sade Meyhane", 1.04).
  - `renk`: `#rrggbb`. Bölümler ekranının zemini; açık ve koyu tonlar oyunda türetilir.
  - `resim` (isteğe bağlı): zemine konacak resim, `public/` altındaki yol (ör. `gorseller/lokasyon/liman.webp`).
    Resim dosyası depoda olmalı; panel resmi yüklüyorsa aynı PR'a koyar.

### `urunler`
Oyundaki bütün ürünler. Her biri `id` (küçük harf, rakam, `-`), `ad`, `tur` (`dondurma` | `tatli` | `icecek`),
`renk` (`#rrggbb`, simgenin ana rengi). Resmi `public/gorseller/urunler/<id>.webp` olmalı (Canva çizimi;
kaynağı `docs/lisanslar.md`'ye yazılır). Panel yeni ürünü ancak resmiyle birlikte ekleyebilir.
Çizimi henüz olmayan ürün soluk yer tutucu simgeyle girebilir; bugün `kaymak`, `incir`, `seftali-suyu`, `kakaolu-sut` (1 ve 5 Aralık 2026,
tasarım belgesi 0.54). Çizim gelince yalnız resim dosyası değişir.

### `baslangicUrunleri`
Oyunun başında açık ürünler (en az iki dondurma).

### `hediyeler` (sürükle bırak)
Sırayla `{ "urun": id, "bolum": n }`. Ürün, `bolum` ilk kez kazanılınca açılır ve sonraki bölümde mutlaka gelir.
- Bölümler **artan** sırada, her bölümde en çok bir hediye; 0 ile `bolumSayisi − 1` arasında.
- Başlangıç ürünü hediye olamaz; bir ürün bir kez hediye olur.
- Her ürün ya başlangıçta ya hediyede olmalı (yoksa oyunda hiç gelmez).
- Sürükle bırakta önerilen davranış: ürünlerin **sırası** değişir, bölüm numaraları yerinde kalır
  (yani "5. bölümün hediyesi şu olsun"). Bölüm numarası ayrıca elle değiştirilebilir.

### `yeniUrun`
`sayi`: son açılan kaç ürün sık gelir (3). `sure`: bir ürün açıldıktan sonra kaç bölüm "yeni" sayılır (30).

### `para`
`yildiz` (yeni yıldız başına), `sandik` ([en az, en çok]), `gunluk`, `gunluk7` (7. gün ayrıca), `kart`
(30 bölümlük dilim bitince; adı lokasyon kartından kaldı, kart kalktı, para sürer: Kemal, 30 Aralık 2026). Hepsi onaylı (Kemal, 7 Aralık 2026).

### `magaza`
- `yardimciFiyati`, `hizFiyati` (2× hız), `canFiyati`, `temaFiyati`, `kostumFiyati`: pozitif tam sayı.
- `eskiTemalar` (2.0.0): 1.0.x'in temaları `{ id, ad }`. Satılmaz; sahibi Albüm → Temalar'dan seçer. Listeden tema silinmez (sahibinin kaydından düşer; denetim durdurur).
- `temalar` (2.0.0'da renkler: Krem, Mor, Koyu mor): `{ id, ad }`; ilki başta açık. **Yeni tema** için oyunun stil dosyasında o temanın görünüşü
  gerekir (`#kok[data-tema="<id>"]`); panel yalnız ad ve sırayı değiştirebilir, yeni temayı ekip ekler.
- `kostumler`: `{ id, ad }`; ilki başta açık (resmi `gorseller/tezgah/dondurmaci.webp`), ötekilerin resmi
  `gorseller/tezgah/dondurmaci-<id>.webp`. Yeni kostüm resmiyle birlikte eklenir.

### `bolumler`
- `ilkBolumler`: 1–10. bölüm, satır satır: `sutun`, `cesit` (kaç çeşit ürün), `musteri`, `istekEnAz`,
  `istekEnCok`, `bantYeri`, `ikiCesitOrani` (0–1). Hangi ürünlerin geleceğini oyun seçer; çeşit o bölümde
  açılmış ürün sayısını geçemez.
- `kural`: 11. bölümden sonrası.
  - `musteri`: `baslangic` + her `herKacBolumdeBir` bölümde 1 artar, en çok `enCok`.
  - `cesit`, `bantYeri`, `ikiCesitOrani`: "şu bölümden itibaren şu değer" satırları (`bolumden` artan sırada).
  - `istekEnAz`, `istekEnCok`, `sutun`: sabit.
- `zor` (her 10'luk dilimin 5. bölümü), `cokZor` (10. bölümü, sandıklı): `musteri` fazla, `bantEksik`,
  `ikiCesit` artışı. `rahatGeri`: 6. bölüm kaç bölüm önceki kadar kolay. `bantEnAz`, `ikiCesitEnCok`: sınırlar.
- `musteriEnCok` (tasarım belgesi 0.74; Kemal, 8 Aralık 2026): hiçbir bölümde müşteri bundan fazla olmaz (`zor`, `cokZor`
  eklemesinden sonra da; etkinlik bölümleri dahil). Bugün 20 (DENEME). `kural.musteri.enCok` bundan büyük olamaz.
- `sabir` (tasarım belgesi 0.74): `dilimler`: sırayla `{ bolumden, saniye }`; müşterinin bekleme süresi. İlk dilim
  1. bölümden başlar (Günlük Bölüm ve etkinlik bölümleri de bunu alır); her dilim sonraki dilime kadar sürer, son dilim
  Sürekli Mod'da da geçerli. Aceleci müşteri bunun 0,6 katı bekler. İlk dilim (90) onaylı, sonrakiler DENEME. Bugün 90 / 85 / 80 / 75 / 75 (151, 271,
  391, 511'den); 511 dilimi 10 Aralık 2026'da 70'ten 75'e çıktı (Kemal; tasarım belgesi 0.75).
- `bantHizi` (tasarım belgesi 0.77; Kemal, 10 Aralık 2026: "Hız da zorluğa girsin"): `noktalar`: sırayla `{ bolum, kat }`;
  `kat` bandın bugünkü hızının (`BANT_TUR_SANIYE`, tur 12 sn) katı, 0,5–2 (1,2: %20 hızlı, tur 10 sn). Noktaların arası düz
  çizgiyle geçer; ilk noktadan önce ilk, son noktadan sonra son değer. Sürekli Mod son bölümün katını alır; Günlük Bölüm,
  etkinlik bölümleri ve 0. bölüm 1. Erime, kilitli bant yeri ve yön değişimi turla sayıldığı için bantla birlikte hızlanır.
  Hepsi DENEME. Ölçüm: `docs/denemeler/bant-hizi-zorluk-2026-12-10.md`.
- `lokasyonDalgasi` (testere dişi; tasarım belgesi 0.52): `bolumden` (bir lokasyonun ilk bölümü, 391) sonrası
  bu kuralla kurulur. `baslangic` ve `bitis`: lokasyonun 1. ve 30. bölümündeki `musteri`, `cesit` (en çok 6),
  `bantYeri`, `ikiCesitOrani`; aradakiler düz artar. `lokasyonBasiArtis`: sonraki her lokasyonda ikisine eklenen
  (tam sayı; oran −1–1). 10'luk dalga (`zor`, `cokZor`, `rahatGeri`) üstüne biner. `aciklama` yalnız not.
  `artisDurur` (tasarım belgesi 0.60; Kemal, 5 Aralık 2026): değer adı (`musteri`, `cesit`, `bantYeri`,
  `ikiCesitOrani`) → bölüm (dalganın ikinci lokasyonundan sonraki bir lokasyonun ilk bölümü). O bölümden sonra o değerin
  lokasyon başı artışı durur, bir önceki lokasyonun sayılarında kalır. Bugün `musteri`: 511 (müşteri sayısı 17'deki gibi;
  onaylı, Kemal 7 Aralık 2026).
- `yeniOgeler`: `buzluTop`, `gizliTop`, `aceleciMusteri`, `ucCesitMusteri` (`bolum`: ilk geldiği bölüm, o bölümde
  "Yeni!" penceresiyle tanıtılır; `oran`: 0–1), `kilitliSutun` (`bolum`). `buzluTop`, `gizliTop`, `aceleciMusteri`'de
  isteğe bağlı `dilimler` (tasarım belgesi 0.74): sırayla `{ bolumden, oran }`; `oran` öğenin `bolum`'ünden ilk dilime
  kadar geçerli, her dilim sonraki dilime kadar sürer, son dilim Sürekli Mod'da da geçerli. Dilimler DENEME.
- `yeniOgeler.kilitliBantYeri` (tasarım belgesi 0.56; Kemal, 5 Aralık 2026): `bolum` (ilk geldiği bölüm, 421; "Yeni!"
  penceresi), `dilimler`: sırayla `{ bolumden, acilis, yer, musteri? }`. Her dilim `bolumden`'den sonraki dilime kadar
  sürer; son dilim sonraki bütün bölümlerde ve Sürekli Mod'da geçerli. `acilis`: `musteri` (kilitlerin hepsi `musteri`
  kadar müşteri karşılanınca açılır) ya da `tur` (bant her tur döndüğünde bir kilit açılır; ilk `tur` diliminin ilk
  bölümünde de "Yeni!" penceresi çıkar). `yer`: kaç bant yeri kilitli (1–3; bant yerinden en az 4 yer açık kalacak
  kadar azalır). Sayılar onaylı (Kemal, 7 Aralık 2026). `aciklama` yalnız not.
- `yeniOgeler.cabukBozulan` (tasarım belgesi 0.57; Kemal, 5 Aralık 2026): `bolum` (ilk geldiği bölüm, 451; "Yeni!"
  penceresi), `bantKati` (bantta normal topa göre kaç kat hızlı erir; pozitif), `sutunKati` (sütunun en üstünde beklerken
  süresinin işleme hızı, bantta normal top = 1; pozitif), `fazlaOrani` (o çeşitten istenenin bu kadarı fazla toplardan o
  çeşide ayrılır; 0 ya da pozitif). Sayılar onaylı (Kemal, 7 Aralık 2026). `aciklama` yalnız not.
- `yeniOgeler.yonBant` (tasarım belgesi 0.60; Kemal, 5 Aralık 2026): `bolum` (ilk geldiği bölüm, 511; "Yeni!"
  penceresi), `dilimler`: sırayla `{ bolumden, tur }` (bant kaç turda bir yön değiştirir; en az 0,5), `uyariTur`
  (değişimden kaç tur önce yön oku yanıp söner; en kısa dilimin turundan küçük). Son dilim sonraki bütün bölümlerde ve
  Sürekli Mod'da geçerli. Sayılar onaylı (Kemal, 7 Aralık 2026). `aciklama` yalnız not.
- `yeniOgeler.bagliSutun` (tasarım belgesi 0.61; Kemal, 5 Aralık 2026): `bolum` (ilk geldiği bölüm, 541; "Yeni!"
  penceresi), `dilimler`: sırayla `{ bolumden, musteri }` (bağ kaç müşteri karşılanınca kopar). Son dilim sonraki bütün
  bölümlerde ve Sürekli Mod'da geçerli. Hangi iki sütunun bağlı olduğu kodda (kilitli sütunun dışındaki yan yana iki
  sütun, bölüm numarasından). Sayılar onaylı (Kemal, 7 Aralık 2026). `aciklama` yalnız not.
- `yeniOgeler.siraliSiparis` (tasarım belgesi 0.62; Kemal, 5 Aralık 2026): `bolum` (ilk geldiği bölüm, 571; "Yeni!"
  penceresi), `oran` (birden çok çeşit isteyen müşterilerin kabaca ne kadarı sıralı; 0–1), `ucluBolum` (bu bölümden
  sonra üç çeşit isteyen Meraklı müşteri de sıralı olabilir; önce yalnız iki çeşitliler). Sayılar onaylı (Kemal, 7 Aralık 2026). `aciklama`
  yalnız not.
- `yeniOgeler.birlikte` (tasarım belgesi 0.58; Kemal, 5 Aralık 2026; 17. lokasyondan): `dilimler`: sırayla
  `{ bolumden, ogeler }`. `ogeler` takımların listesi; her takım `ucCesit` (Meraklı müşteri), `kilitliBant` (kilitli bant
  yeri), `cabukBozulan` (çabuk bozulan ürün), `yonBant` (yön değiştiren bant), `bagliSutun` (bağlı sütunlar), `siraliSiparis` (sıralı sipariş) adlarından (her biri en çok bir kez). Dilimdeki bölümler takımları sırayla
  alır (dilimin ilk bölümü ilk takımı); takımda olmayan öğe o bölümde gelmez, takımdaki Meraklı müşteri bölümde en az bir
  kez gelir. İlk dilimden önceki bölümlere dokunmaz; son dilim Sürekli Mod'da da geçerli. Bugün 481'den üç ikili takım
  dönüşümlü, 491'den üçü birden, 511'den Meraklı ve yön değiştiren bant, 521'den dördü birden, 541'den Meraklı, bağlı sütunlar ve yön değiştiren bant,
  551'den iki dörtlü takım dönüşümlü, 571'den sıralı sipariş, Meraklı ve bağlı sütunlar, 581'den üç dörtlü takım
  dönüşümlü, 591'den altısı birden. Takımlar ve dilimler onaylı (Kemal, 7 Aralık 2026). `aciklama` yalnız not.

### `sonsuz` (sonsuz bölümler; tasarım belgesi 0.50)
- `asamaBasiArtis`: seri puanında aşama katsayısı `1 + (aşama − 1) × artış` (0,5: Aşama 2 ×1,5, Aşama 3 ×2). 0 ya da pozitif. Yarım kat (0,5): Kemal 17 Kasım.
- `sandikAraligi`: her kaç aşamada sandık (10; Kemal'in kararı).
- `lokasyonAraligi`: her kaç aşamada sıradaki lokasyonun zemini (30; Kemal'in kararı).
- `denemeSiniri`: bir kademede en çok kaç dizilim denenir; aşılırsa bölüm bir kademe kolay kurulur (40). onaylı (Kemal, 7 Aralık 2026).
- `aciklama`: yalnız okuyan için not.

### `gunluk` (Günlük Bölüm; tasarım belgesi 0.55)
Her gün herkese aynı bulmaca; tek orta zorluk (Kemal, 1 Aralık 2026). Sayılar onaylı (Kemal, 7 Aralık 2026): 10. bölümün
değerleri. Ürün yazılmaz: çeşitler oyuncunun açtığı ürünlerle eşlenir. Bir sayı değişirse bütün günlerin bulmacası değişir.
- `sutun`, `musteri`, `istekEnAz`, `istekEnCok`, `bantYeri`, `ikiCesitOrani`: numaralı bölümlerdeki anlamıyla.
- `cesit`: kaç çeşit (2–6). Başlangıç ürünleri ve 0. bölümün hediyesinden fazla olamaz; oyuncu bu kadar ürün açınca günlük bölümü oynar.
- `hamleSiniri`: Sürekli Mod'daki gibi hamle sınırı açık mı (`true` / `false`; onaylı, Kemal 7 Aralık 2026).
- `aciklama`: yalnız okuyan için not.

### `takvim` (aylık tema ve özel gün etkinlikleri; tasarım belgesi 0.63)
Kemal, 5 Aralık 2026: her ay bir tema (yalnız görünüm, bütün ay); her özel gün kısa bir etkinlik, kendi ürünü ve
temasıyla. Sayılar, renkler ve takvim onaylı (Kemal, 7 Aralık 2026).
- `aylar`: 12 satır, sırayla (`ay` 1–12). `mevsim`, `hava`: not (künyeden: kışın poyraz, baharda sis, sonbaharda lodos).
  `sus`: `kar` | `sis` | `cicek` | `gunes` | `yaprak` | `yildiz` | `seker` | `bayrak` | `kalp` | `uzum` | `zeytin` | `balon`
  (çizimi kodda; yeni süs ekipten). `renk`: `zemin`, `zeminAcik`, `zeminKoyu` (oyun ekranının zemini), `bant`, `bant2`
  (bandın ve tentenin açık çizgisi), `bantYan`, `sus` (zemindeki soluk süs), `dizi1`, `dizi2` (üst şeridin altındaki süs
  dizisi); hepsi `#rrggbb`.
- `etkinlik`: `once`, `sonra` (özel günün kaç gün öncesinden kaç gün sonrasına kadar açık; 2 / 2), `bolumSayisi` (5),
  `musteriArtis` (her bölümde günlük bölüme göre kaç fazla müşteri; 1), `para` (her bölüm ilk kez kazanılınca; 20).
- `gunler`: özel günlerin türü: `{ tur, ad, urun, tema }`. `ad` takvimdeki adı (ekranda; İngilizcesi `src/ceviri/en.ts`, Portekizcesi `src/ceviri/pt.ts`),
  `urun` var olan bir ürün, `tema` `etkinlikTemalari`'ndan.
- 2.0.0 (Kemal, 30 Aralık 2026): `gunler` ve `etkinlikler`'de yalnız Yılbaşı, Sevgililer Günü, Ramazan Bayramı, Kurban Bayramı (ikisi tek tema) ve Anneler Günü. `etkinlikTemalari`'ndan tema silinmez: kalkan etkinliğin temasını kazanmış oyuncu olabilir.
- `etkinlikler`: tarih sırasıyla `{ tur, gun: "YYYY-AA-GG", gunSayisi?, once?, sonra?, mevsimlik?, bitis?, not? }`.
  `gun` özel günün (ilk) günü; `gunSayisi` bayram gibi birkaç günlükse; `once` / `sonra` varsayılanın yerine.
  `mevsimlik: true` künyedeki günü yazmayan ada dönemi: `gun`'den `bitis`'e kadar bütün dönem. Çakışma: belli günlü
  etkinlik mevsimliğe üstün; iki belli günlüden özel günü yakın olan, eşitse daha sonra olan. Dini bayramlar ve Anneler /
  Babalar Günü yıldan yıla değişir: liste yıl yıl yazılır. `not` yalnız okuyan için.
- `etkinlikTemalari`: `{ id: "etk-…", ad, sus, renk }` (`renk` aylarınki gibi). Etkinlik bölümlerinde görünür; son
  bölümün ödülü olarak mağazada seçilebilir. `ad` Kemal'in (5 Aralık 2026; tasarım belgesi 0.63); İngilizcesi `src/ceviri/en.ts`'te, Portekizcesi `src/ceviri/pt.ts`'te
  `EN_ETKINLIK_TEMASI` listesine (ad değişince orada da değişir).

## Panelin yapamayacakları (ekip yapar)

- Yeni çizim (ürün, kostüm, lokasyon resmi) üretmek: Canva'da çizilir, sonra panelden seçilir/yüklenir.
- Yeni tema görünüşü, yeni zorluk öğesi, yeni rozet: kod gerektirir.

## Denetim

- `npm run ayar-denetimi`: yalnız dosyayı denetler.
- `npm run build`: denetim + derleme.
- Bütün bölümlerin kazanılabilir kurulduğu ve ekranların bozulmadığı ekip araçlarıyla denenir
  (`araclar/ekran-denetimi.cjs`); panelden gelen büyük değişikliklerde (bölüm sayısı, hediye düzeni) ekip PR'ı
  birleşmeden önce dener.

### `reklam` (14 Aralık 2026; tasarım belgesi 0.81)
Ödüllü reklamın dört ödülü: `yardimci`, `para`, `can`, `ekHamle`. Her birinde `gundeEnCok` (bir günde en çok kaç kez;
pozitif tam sayı) ve `aradaDk` (iki ödül arası en az dakika; 0 bekleme yok). `para.miktar` reklam başına para (pozitif),
`ekHamle.bolumdeEnCok` bir bölümde en çok kaç kez (pozitif). Bütün sayılar **DENEME** (`durum`); Kemal onaylayınca kesinleşir.
Web sürümünde aynı sınırlar reklamsız ödüle uygulanır.
