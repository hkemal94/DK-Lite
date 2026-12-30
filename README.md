# DK Lite

Dondurmacı Kızlar'ın küçük, sade bulmaca sürümü (Kems Company).
Aşama: güncel durum `docs/yol-haritasi.md` → "Neredeyiz"de (7 Aralık 2026: sürüm 1.0; 30 Aralık 2026 önerisi: 1200 bölüm ve 0. öğretici bölüm).

- Tasarım belgesi: `docs/tasarim-belgesi.md`
- Yol haritası: `docs/yol-haritasi.md`
- Kemal'in taslak ekranları: `docs/gorseller/kemal-taslak/`

KKM'de oyunun künyesine depo olarak `hkemal94/DK-Lite` yazılınca bu iki
belge oyun sayfasında canlı okunur.

## Nasıl denenir

Telefonda şu bağlantıyı aç: https://hkemal94.github.io/DK-Lite/

- Numaralı bölümler: oyun açılınca kaldığın bölüm doğrudan başlar (ilk
  açılışta Bölüm 1). Üst şeritte solda "Bölüm 3" gibi bölüm numarası yazar.
  Her bölüm biraz daha zor. 1200 bölüm var, 1'den 1200'e numaralı; Bölümler ekranı 30'ar bölümlük sayfalardır, her sayfanın zemin rengi ayrı (30 Aralık 2026, tasarım belgesi 1.28: yer adları, yıldız kilidi ve lokasyon kartları kalktı; 601–1200 bugünkü kuralların karışımları). İlk 600 bölümün geçmişi: 20 lokasyon, her birinde 30 bölüm (9 Kasım 2026, tasarım belgesi 0.47; 14. lokasyon 30 Kasım, 0.52; 15. lokasyon 5 Aralık, 0.56; 16. lokasyon 5 Aralık, 0.57; 17. lokasyon 5 Aralık, 0.58; 18. lokasyon 5 Aralık, 0.60; 19. lokasyon 5 Aralık, 0.61; 20. lokasyon 5 Aralık, 0.62); ayrıca 0. bölüm öğretici. Sayılar onaylı (Kemal, 7 Aralık 2026; `src/veri/oyun-ayarlari.json`).
- Aynı bölüm her açılışta aynı başlar (sütunlar ve saklı yerden gelen
  topların sırası aynı); müşterilerin hangi yere ve kaç saniye arayla
  geldiği yine değişir.
- Bir bölümü kazanınca sonraki açılır. Kaldığın bölüm ve her bölümde
  kazandığın en iyi yıldız telefonda saklanır; sayfayı kapatıp açınca
  kaldığın yerden sürer. Telefon saklamaya izin vermezse oyun yine açılır,
  Bölüm 1'den.
- "Bölümler" bölüm seçme ekranını açar (giriş ekranında, duraklatmada, bölüm
  sonunda; oyun sırasında "Bölüm 3" yazısına dokununca da). Bölümler sabit
  mor zeminin üstünde numaralı kutular, her lokasyon kendi sayfasında (30 bölüm;
  tasarım belgesi 0.24, 0.47). Geçilen bölüm mor ve altında yıldızları, sıradaki
  sarı, kilitli olanlar soluk (dokununca başlamaz). Açık bir bölüme dokununca
  o bölüm başlar.
- Üstte müşteriler (aynı anda en çok 5) ve her birinin istediği çeşit (harf) ve adet.
  Bölüm birkaç müşteriyle başlar, ötekiler arayla gelir; giden müşterinin
  yerine yenisi birkaç saniye sonra gelir.
- Ortada dönen bant; altta sütunlar.
- Bölüm başında her sütunda 4 top durur. Geri kalan bütün toplar tek bir
  ortak saklı yerde bekler; kaç tane kaldığı yazmaz. Toplar top top
  karışıktır; aynı çeşit art arda en çok 2 kez gelir. Sıradaki top sütunun
  banda yakın ucunda parlak durur, altındakiler soluktur.
- Bir sütuna dokun: o sütunun en üstteki tek topu banda gider. Kalanlar
  yukarı kayar, ortak saklı yerden sıradaki top o sütunun en altına gelir.
  Hangi sütuna dokunursan dokun, gelen top ortak sıranın sıradakidir; yani
  sütunların içi baştan belli değildir. Saklı yer boşalınca sütunlar
  kısalmaya başlar. İstediği harf önünden geçen müşteri onu alır.
- Sütunlarda müşterilerin istediğinden fazla top var; hata yapma payı.
- En üstte sade bir şerit: solda bölüm numarası ve erime düğmesi, sağda sayaçlar.
  "Müşteri" karşılanan / toplam müşteriyi (ör. "3 / 12"), "Puan" toplanan
  puanı, "Bant" ince çubukla bantın ne kadar dolu olduğunu gösterir.
- Puan: müşterinin aldığı her top puan getirir. Erime açıkken ("1 tur
  sonra", "2 tur sonra") bantta 1 turdan uzun kalan top hafif soluklaşır ve
  alttan biraz erimiş görünür; o top alınırsa puanın yarısını getirir.
  "Erime yok"ta her top tam puan getirir ve top soluklaşmaz.
- Erime düğmesi her dokunuşta değişir: "Erime yok", "1 tur sonra",
  "2 tur sonra" (başlangıç). Bantta kimsenin almadığı top, bant o kadar tur
  dönünce yavaşça solup kaybolur ve yeri açılır. Seçim bölüm değişince de
  kalır; sayfa yenilenince başlangıca döner.
- Bütün müşteriler karşılanınca "Bölüm tamamlandı": yıldızlar (en çok 3),
  puan, "Tekrar oyna" (aynı bölüm baştan; sütunlar ve saklı yerden gelen
  topların sırası aynı), "Devam et" (sonraki bölüm) ve altta küçük
  "Bölümler" (haritaya dönüş). Son bölümde "Devam et" haritayı açar; son
  bölüm de bitince "Bütün bölümler bitti" yazar.
  Yıldız şimdilik puana göre bir denemedir; Kemal "şimdiki kalsın" dedi.
- Toplar eriyip kalanlar istekleri karşılayamazsa "Top kalmadı". "Erime
  yok" seçiliyken bant dolar ve bantta kimsenin istemediği toplar kalırsa
  "Bant doldu". Bu ikisinde yıldız yok; "Tekrar oyna" ve "Bölümler" var.
- Her bölüm kazanılabilir (bölüm kurulurken denenir).
- Sonsuz bölümler (16 Kasım; adı Kemal'in, ekranda yer tutucu): bütün numaralı bölümler
  bitince Bölümler ekranında son lokasyondan sonra yeni bir sayfa açılır; giriş ekranında
  "Başla" da oraya götürür. Kaybedene kadar Aşama 1, 2, 3… diye sürer; kaybedince 1 can
  gider ve seri Aşama 1'den yeni dizilimle başlar. Her 10 aşamada sandık. Ayrıntı:
  tasarım belgesi 0.50.
- Kaydı silip baştan denemek için: tarayıcının bu siteye ait verilerini
  temizle (ya da gizli sekmede aç).

Bağlantı, bu değişiklik ana dala birleştirildikten birkaç dakika sonra
çalışır. Sayılar (bölüm sayısı, her bölümün sütun, çeşit, müşteri ve bant yeri sayısı, bant hızı, puan, yıldız eşikleri…) onaylıdır (Kemal, 7 Aralık 2026; DK Lite 1.0);
`src/ayarlar.ts` ve `src/veri/oyun-ayarlari.json` dosyalarında durur.

### Kemal'in bir kez yapması gereken ayar

Bağlantının çalışması için GitHub'da bir kez şu ayar yapılır:

1. GitHub'da `DK-Lite` deposunu aç.
2. Üstte **Settings** (Ayarlar) sekmesine gir.
3. Soldaki listede **Pages**'e tıkla.
4. **Source** yazan kutuda **GitHub Actions**'ı seç.

Bu kadar. Sonra her birleştirmede oyun kendiliğinden yenilenir.
