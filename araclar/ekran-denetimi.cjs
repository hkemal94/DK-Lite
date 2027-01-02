// Ekran denetimi (Kemal, 6 Kasım 2026: "Böyle optimizasyon problemlerini kökten düzelt").
// Bütün ekranları ve pencereleri iki telefon boyutunda (360x640, 390x844) açar; her birinde
// şunlara bakar ve bulduklarını yazar:
//   - sayfanın yana taşması,
//   - ekrandan taşan düğme ve yazılar,
//   - kesilen yazılar,
//   - üst üste binen düğme / yazı / başlık,
//   - ışık halesinin pencere başlığına binmesi,
//   - görünür ama yazısız (boş) düğme (8 Aralık 2026).
// Her durumun ekran görüntüsü denetim-ciktisi/<boyut>/ klasörüne kaydedilir.
//
// Çalıştırma (oyun derlenmiş ve önizleme açık olmalı):
//   npm run build && npx vite preview --port 4173 &
//   node araclar/ekran-denetimi.cjs            (sorun varsa çıkış kodu 1)
//   DURUM='^giris$|seri-afisi' node araclar/ekran-denetimi.cjs   (yalnız adı bu düzene uyan durumlar; 9 Aralık 2026)
//   ADRES='http://localhost:4173/?denetim&arkaPlan=c' …        (ana sayfa yedek arka planıyla; varsayılan A)
//   DIL='pt' node araclar/ekran-denetimi.cjs                     (yalnız Portekizce; 15 Aralık 2026)
//   YAZI='buyuk' node araclar/ekran-denetimi.cjs                 (her durum yazı boyu "Büyük"le; 22 Aralık 2026)
//   BOYUT='800x1280' node araclar/ekran-denetimi.cjs                (tablet; 24 Aralık 2026)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

// Toplam bölüm ayar dosyasından (bütün bölümleri bitmiş kayıt: Sürekli Mod durumları).
const SON = require('../src/veri/oyun-ayarlari.json').bolumSayisi;
const ADRES = process.env.ADRES || 'http://localhost:4173/?denetim';
const CIKTI = path.join(__dirname, '..', process.env.CIKTI || 'denetim-ciktisi');
// Her durum üç dilde denetlenir (Türkçe, İngilizce; 9 Kasım; Portekizce · Brezilya, 15 Aralık 2026).
// Yalnız bazı diller: DIL='pt' ya da DIL='en,pt' (klasör: denetim-ciktisi/<boyut>-<dil>).
const DILLER = process.env.DIL ? process.env.DIL.split(',') : ['tr', 'en', 'pt'];
// Yalnız bir boy: BOYUT='360x640' (15 Aralık 2026; iki boy ayrı ayrı, aynı anda çalıştırılabilsin diye).
const BOYUTLAR = [
  { ad: '360x640', width: 360, height: 640 },
  { ad: '390x844', width: 390, height: 844 },
  { ad: '320x568', width: 320, height: 568, istenince: true }, // en küçük telefon (2.0.0 ekran düzeni); yalnız BOYUT='320x568' ile
  { ad: '430x932', width: 430, height: 932, istenince: true }, // büyük telefon (2.0.0 ekran düzeni); yalnız BOYUT='430x932' ile
  { ad: '412x915', width: 412, height: 915, istenince: true }, // uzun Android telefonu (23 Aralık 2026); yalnız BOYUT='412x915' ile
  { ad: '800x1280', width: 800, height: 1280, istenince: true }, // tablet (24 Aralık 2026; tasarım belgesi 1.23); yalnız BOYUT='800x1280' ile
].filter((b) => (process.env.BOYUT ? b.ad === process.env.BOYUT : !b.istenince));

function bugun(fark = 0) {
  const d = new Date();
  d.setDate(d.getDate() + fark);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Kayıt: kaç bölüm açık, kaç yıldızlı; günlük ödül alınmış mı.
function kayitKur({ acik = 5, yildiz = 3, kadar = acik - 1, gunlukAlindi = true, seri = 0 } = {}) {
  const y = new Array(SON).fill(0);
  for (let i = 0; i < kadar; i++) y[i] = yildiz;
  return {
    'dk-lite-ogretici': '1',
    'dk-lite-kayit': JSON.stringify({ acik, yildizlar: y }),
    'dk-lite-yardim': JSON.stringify({
      adet: { 'bant-bosalt': 1, karistir: 1, 'sabir-durdur': 1, 'fazla-bant': 1, 'ek-sutun': 1 },
      seri,
      gunlukSira: gunlukAlindi ? 2 : 1,
      gunlukTarih: gunlukAlindi ? bugun() : bugun(-1),
    }),
  };
}

// Yeni oyuncu: öğretici bölüm oynanmamış, Nasıl oynanır hiç gösterilmemiş (0.96).
function yeniOyuncu() {
  const k = kayitKur({ acik: 1, kadar: 0 });
  delete k['dk-lite-ogretici'];
  return k;
}

// Günlük bölüm (tasarım belgesi 0.55): bir ayın bütün günleri ("YYYY-AA-GG"); `haric` o güne yıldız konmaz.
function ayinGunleri(yil, ay, haric = '') {
  const g = [];
  for (let i = 1; i <= new Date(yil, ay, 0).getDate(); i++) g.push(`${yil}-${String(ay).padStart(2, '0')}-${String(i).padStart(2, '0')}`);
  return g.filter((t) => t !== haric);
}
const gunlukKayit = (gunler, k = kayitKur()) => ({ ...k, 'dk-lite-gunluk-bolum': JSON.stringify(gunler) });
// Aylık tema ve etkinlik: deneme tarihi saklı (yalnız ?denetim adresinde ve deneme modunda okunur; src/tarih.ts).
const tarihli = (tarih, ek = {}, k = kayitKur({ acik: 30, kadar: 29 })) => ({ ...k, 'dk-lite-deneme-tarih': tarih, ...ek });

const isaretli = (no) => ({ ...kayitKur({ acik: no, kadar: no - 1 }), 'dk-lite-ayarlar': JSON.stringify({ isaretler: true }) });

// Denetlenecek durumlar: [ad, kayıt, yapılacak (sayfada çalışır), bekleme ms]
const DURUMLAR = [
  ['giris', kayitKur(), null, 600],
  // Galibiyet serisi afişi bölüm başında bandın içinde; balonlara binmez (9 Aralık 2026, tasarım belgesi 0.70).
  ['oyun-seri-afisi', kayitKur({ seri: 3 }), 'o.bolumBaslat(4)', 700],
  ['gunluk-odul', kayitKur({ gunlukAlindi: false }), null, 800],
  // Can 6'dayken bugünün "+1 can"ı yerine 1 yardımcı (Kemal, 16 Aralık 2026).
  ['gunluk-odul-can-dolu', { ...kayitKur({ gunlukAlindi: false }), 'dk-lite-can': JSON.stringify({ can: 6, sonDolum: Date.now(), sinirsizBitis: 0 }) }, null, 800],
  ['gunluk-odul-can-dolu-al', { ...kayitKur({ gunlukAlindi: false }), 'dk-lite-can': JSON.stringify({ can: 6, sonDolum: Date.now(), sinirsizBitis: 0 }) }, "document.querySelector('#gunluk .gunluk-al').click()", 900],
  ['ayarlar', kayitKur(), 'o.ayarlarAc()', 400],
  // Çıkışa hazırlık (8 Aralık 2026): Hakkında, hukuki metin, lisanslar; yazı boyu "Büyük".
  ['ayarlar-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.ayarlarAc()', 400],
  ['hakkinda', kayitKur(), 'o.hakkindaAc()', 400],
  // Sade menü (8 Aralık 2026): Görünüm, Bozulma, Dil alt sayfaları; Günlük Ödül ✕ ile kapanınca giriş ekranı.
  ['ayarlar-gorunum', kayitKur(), 'o.gorunumAc()', 400],
  ['ayarlar-gorunum-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.gorunumAc()', 400],
  ['ayarlar-bozulma', kayitKur(), 'o.bozulmaAc()', 400],
  ['ayarlar-dil', kayitKur(), 'o.dilAc()', 400],
  ['gunluk-odul-kapat', kayitKur({ gunlukAlindi: false }), "document.querySelector('#gunluk-kapat').click()", 500],
  // Kapatılan ödül Günlük Bölüm takviminin üstünde bekler (Kemal, 29 Aralık 2026; tasarım belgesi 1.27). Mayıs 2027: altı
  // haftalık, etkinlikli ve pullu ay, en uzun takvim. Ödül telefonun gerçek gününe bakar, ay deneme tarihiyle seçilir.
  ...['', '-buyuk'].flatMap((x) => {
    const ek = x ? { 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) } : {};
    const bekleyen = "document.querySelector('#gunluk-kapat').click(); o.gunlukTakvimAc()";
    return [
      [`giris-odul-bekliyor${x}`, { ...kayitKur({ gunlukAlindi: false }), ...ek }, "document.querySelector('#gunluk-kapat').click()", 500],
      [`takvim-odul${x}`, { ...kayitKur({ gunlukAlindi: false }), ...ek }, bekleyen, 600],
      [`takvim-odul-mayis${x}`, tarihli('2027-05-12', ek, kayitKur({ acik: 30, kadar: 29, gunlukAlindi: false })), bekleyen, 600],
    ];
  }),
  ['takvim-odul-pencere', kayitKur({ gunlukAlindi: false }), "document.querySelector('#gunluk-kapat').click(); o.gunlukTakvimAc(); document.querySelector('#takvim-odul-al').click()", 800],
  ['takvim-odul-alindi', kayitKur({ gunlukAlindi: false }), "document.querySelector('#gunluk-kapat').click(); o.gunlukTakvimAc(); document.querySelector('#takvim-odul-al').click(); document.querySelector('#gunluk .gunluk-al').click(); document.querySelectorAll('.odul-ortu:not(#gunluk-bolum)').forEach((e) => e.remove())", 600],
  ['hakkinda-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.hakkindaAc()', 400],
  // İki aşamalı deneme girişi (13 Aralık 2026; yalnız web sürümünde): Sürüm sayfası, kod alanı açık, deneme açıkken.
  ['surum', kayitKur(), 'o.surumAc()', 400],
  ['surum-kod', kayitKur(), "o.surumAc(); document.querySelector('#deneme-kodu-dugme').click()", 400],
  ['surum-deneme-acik', { ...kayitKur(), 'dk-lite-deneme-modu': '1' }, 'o.surumAc()', 400],
  ['metin-gizlilik', kayitKur(), "o.metinSayfasiAc('gizlilik')", 400],
  // Koşullar ve KVKK (15 Aralık 2026, tasarım belgesi 0.87). Google Play sürümünün reklamlı metinleri mağaza derlemesinde
  // görünür; denetim için `VITE_DENETIM_KAPISI=acik npx vite build --mode magaza` ile derlenen pakette aynı durumlar çalışır.
  ['metin-kosullar', kayitKur(), "o.metinSayfasiAc('kosullar')", 400],
  ['metin-kvkk', kayitKur(), "o.metinSayfasiAc('kvkk')", 400],
  ['metin-gizlilik-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.metinSayfasiAc('gizlilik')", 400],
  ['metin-lisanslar', kayitKur(), "o.metinSayfasiAc('lisanslar')", 400],
  // Nasıl oynanır (mağaza hazırlığı, 8 Aralık 2026; tasarım belgesi 0.66).
  ['nasil-oynanir', kayitKur(), 'o.nasilOynanirAc()', 500],
  ['nasil-oynanir-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.nasilOynanirAc()', 500],
  // Nasıl oynanır ilk açılışta (yeni oyuncu, bir kez) ve duraklatmadan (Kemal, 16 Aralık 2026; 0.96).
  ['nasil-ilk-acilis', yeniOyuncu(), null, 600],
  ['nasil-ilk-acilis-buyuk', { ...yeniOyuncu(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, null, 600],
  ['nasil-ilk-acilis-kapat', yeniOyuncu(), "document.querySelector('#nasil-tamam').click()", 500],
  ['nasil-duraklatma', kayitKur(), "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ayarlar').click(); document.querySelector('#ayarlar-nasil').click()", 900],
  ['nasil-duraklatma-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ayarlar').click(); document.querySelector('#ayarlar-nasil').click()", 900],
  ['nasil-duraklatma-kapat', kayitKur(), "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ayarlar').click(); document.querySelector('#ayarlar-nasil').click(); document.querySelector('#ayarlar-kapat').click()", 900],
  ['duraklat-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.bolumBaslat(1); o.duraklat()', 900],
  ['album', kayitKur({ acik: 25 }), 'o.albumAc()', 500],
  ['bolumler-liman', kayitKur({ acik: 31, yildiz: 2, kadar: 30 }), "o.listeAc('giris')", 600],
  // Yıldız kilidi kalktı (Kemal, 30 Aralık 2026; tasarım belgesi 1.28): az yıldızla da sayfa açık, sonraki okta kilit yok.
  ['bolumler-az-yildiz', kayitKur({ acik: 121, yildiz: 1, kadar: 120 }), "o.listeAc('giris')", 600],
  ['bolumler-az-yildiz-sonraki-sayfa', kayitKur({ acik: 121, yildiz: 1, kadar: 120 }), "o.listeAc('giris'); document.querySelectorAll('.sayfa-ok')[1].click()", 700],
  // Otuzluk ödülü: 30. bölüm bitince fişte sade "+150" (kart penceresi yok).
  ['sonuc-otuzluk-odul', kayitKur({ acik: 30, kadar: 29 }), "o.bolumBaslat(30); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  // Kalkan "Bir lokasyonda bütün yıldızlar" rozeti yalnız kazanmış olanda görünür.
  ['album-rozet-eski', { ...kayitKur({ acik: 40, kadar: 39 }), 'dk-lite-koleksiyon': JSON.stringify({ para: 640, rozetler: ['ilk-adim', 'lokasyon-tam'], kartlar: [0] }) }, "o.albumAc('rozet')", 500],
  ['oyun-1', kayitKur(), 'o.bolumBaslat(1)', 2500],
  ['oyun-23-coklu-istek', kayitKur({ acik: 23, kadar: 22 }), 'o.bolumBaslat(23)', 2500],
  ['oyun-91-aceleci', kayitKur({ acik: 91, kadar: 90 }), "o.bolumBaslat(91); document.querySelector('#tanitim .odul-tamam')?.click()", 4000],
  ['tanitim-121', kayitKur({ acik: 121, kadar: 120 }), 'o.bolumBaslat(121)', 900],
  // 14. lokasyon ve üç çeşit isteyen müşteri (tasarım belgesi 0.52).
  ['bolumler-lokasyon-14', kayitKur({ acik: 391, yildiz: 3, kadar: 390 }), "o.listeAc('giris')", 600],
  ['tanitim-391', kayitKur({ acik: 391, kadar: 390 }), 'o.bolumBaslat(391)', 900],
  ['oyun-391-uc-cesit', kayitKur({ acik: 391, kadar: 390 }), "o.bolumBaslat(391); document.querySelector('#tanitim .odul-tamam')?.click()", 3000],
  // Uzun lokasyon adı (1 Aralık 2026): 11. lokasyon "Liman İdare Binası" kart penceresinde.
  ['bolumler-lokasyon-11', kayitKur({ acik: 301, yildiz: 3, kadar: 300 }), "o.listeAc('giris')", 600],
  ['bolumler-lokasyon-7', kayitKur({ acik: 181, yildiz: 3, kadar: 180 }), "o.listeAc('giris')", 600],
  // Yeni hediye ürün (1 Aralık 2026; tasarım belgesi 0.54): 395'te Kaymak, yer tutucu simgesiyle.
  ['yeni-urun-395', kayitKur({ acik: 395, kadar: 394 }), "o.bolumBaslat(395); o.bitir('kazandin')", 2500],
  ['oyun-396-kaymak', kayitKur({ acik: 396, kadar: 395 }), 'o.bolumBaslat(396)', 2500],
  ['album-urun-tumu', kayitKur({ acik: SON, kadar: SON }), "o.albumAc('urun')", 500],
  // 15. lokasyon ve kilitli bant yeri (5 Aralık 2026; tasarım belgesi 0.56).
  ['bolumler-lokasyon-15', kayitKur({ acik: 421, yildiz: 3, kadar: 420 }), "o.listeAc('giris')", 600],
  ['tanitim-421', kayitKur({ acik: 421, kadar: 420 }), 'o.bolumBaslat(421)', 900],
  ['oyun-421-kilitli-bant', kayitKur({ acik: 421, kadar: 420 }), "o.bolumBaslat(421); document.querySelector('#tanitim .odul-tamam')?.click()", 2500],
  ['oyun-421-kilit-aciliyor', kayitKur({ acik: 421, kadar: 420 }), "o.bolumBaslat(421); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.karsilanan = 3; o.kilitGuncelle(); o.bantKilitGuncelle(); }, 2000)", 2250],
  ['tanitim-436', kayitKur({ acik: 436, kadar: 435 }), 'o.bolumBaslat(436)', 900],
  ['oyun-436-tur', kayitKur({ acik: 436, kadar: 435 }), "o.bolumBaslat(436); document.querySelector('#tanitim .odul-tamam')?.click()", 5000],
  ['oyun-436-kilit-aciliyor', kayitKur({ acik: 436, kadar: 435 }), "o.bolumBaslat(436); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.bantTuru = 0.985; }, 2000)", 2450],
  ['yeni-urun-425', kayitKur({ acik: 425, kadar: 424 }), "o.bolumBaslat(425); o.bitir('kazandin')", 2500],
  ['oyun-426-kakaolu-sut', kayitKur({ acik: 426, kadar: 425 }), 'o.bolumBaslat(426)', 2500],
  // 16. lokasyon ve çabuk bozulan ürün (5 Aralık 2026; tasarım belgesi 0.57).
  ['bolumler-lokasyon-16', kayitKur({ acik: 451, yildiz: 3, kadar: 450 }), "o.listeAc('giris')", 600],
  ['tanitim-451', kayitKur({ acik: 451, kadar: 450 }), 'o.bolumBaslat(451)', 900],
  ['oyun-456-bozulan-bantta', kayitKur({ acik: 456, kadar: 455 }), "o.bolumBaslat(456); setTimeout(() => { const b = o.bolum.bozulanCesit; const s = o.sutunlar.findIndex((x) => x[x.length - 1] === b); if (s >= 0) o.gonder(s); }, 300)", 4000],
  ['oyun-456-bozulan-sutunda', kayitKur({ acik: 456, kadar: 455 }), "o.bolumBaslat(456); setTimeout(() => { const b = o.bolum.bozulanCesit; o.sutunlar.forEach((s, i) => { const j = s.length - 1; if (s[j] === b) o.ozel[i][j].yas = 1.2; }); }, 500)", 1500],
  ['yeni-urun-455', kayitKur({ acik: 455, kadar: 454 }), "o.bolumBaslat(455); o.bitir('kazandin')", 2500],
  // 17. lokasyon Ada Tepesi: yeni öğe yok, üçünün birlikteliği (5 Aralık 2026; tasarım belgesi 0.58).
  ['bolumler-lokasyon-17', kayitKur({ acik: 481, yildiz: 3, kadar: 480 }), "o.listeAc('giris')", 600],
  ['oyun-481-merakli-kilit', kayitKur({ acik: 481, kadar: 480 }), 'o.bolumBaslat(481)', 3000],
  ['oyun-482-kilit-bozulan', kayitKur({ acik: 482, kadar: 481 }), 'o.bolumBaslat(482)', 3000],
  ['oyun-483-merakli-bozulan', kayitKur({ acik: 483, kadar: 482 }), 'o.bolumBaslat(483)', 3000],
  ['oyun-491-uclu', kayitKur({ acik: 491, kadar: 490 }), 'o.bolumBaslat(491)', 3000],
  ['yeni-urun-485', kayitKur({ acik: 485, kadar: 484 }), "o.bolumBaslat(485); o.bitir('kazandin')", 2500],
  ['oyun-486-cam-bali', kayitKur({ acik: 486, kadar: 485 }), 'o.bolumBaslat(486)', 3000],
  ['oyun-510-final', kayitKur({ acik: 510, kadar: 509 }), 'o.bolumBaslat(510)', 3000],
  ['sonuc-510-kazandi', kayitKur({ acik: 510, kadar: 509 }), "o.bolumBaslat(510); o.bitir('kazandin')", 2500],
  // 18. lokasyon Liman Balık Hali ve yön değiştiren bant (5 Aralık 2026; tasarım belgesi 0.60).
  ['bolumler-lokasyon-18', kayitKur({ acik: 511, yildiz: 3, kadar: 510 }), "o.listeAc('giris')", 600],
  ['tanitim-511', kayitKur({ acik: 511, kadar: 510 }), 'o.bolumBaslat(511)', 900],
  ['oyun-511-yon-bant', kayitKur({ acik: 511, kadar: 510 }), "o.bolumBaslat(511); document.querySelector('#tanitim .odul-tamam')?.click()", 2500],
  ['oyun-511-yon-yakinda', kayitKur({ acik: 511, kadar: 510 }), "o.bolumBaslat(511); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.yonTuru = o.bolum.yonDegisim - 0.15; }, 1500)", 1900],
  ['oyun-511-ters', kayitKur({ acik: 511, kadar: 510 }), "o.bolumBaslat(511); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.yonTuru = o.bolum.yonDegisim - 0.02; }, 1000)", 2000],
  ['yeni-urun-515', kayitKur({ acik: 515, kadar: 514 }), "o.bolumBaslat(515); o.bitir('kazandin')", 2500],
  ['oyun-516-kola', kayitKur({ acik: 516, kadar: 515 }), 'o.bolumBaslat(516)', 3000],
  ['oyun-521-dort-oge', kayitKur({ acik: 521, kadar: 520 }), 'o.bolumBaslat(521)', 3000],
  ['oyun-540-final', kayitKur({ acik: 540, kadar: 539 }), 'o.bolumBaslat(540)', 3000],
  // 19. lokasyon Kuzey Sırtı ve bağlı sütunlar (5 Aralık 2026; tasarım belgesi 0.61).
  ['bolumler-lokasyon-19', kayitKur({ acik: 541, yildiz: 3, kadar: 540 }), "o.listeAc('giris')", 600],
  ['tanitim-541', kayitKur({ acik: 541, kadar: 540 }), 'o.bolumBaslat(541)', 900],
  ['oyun-541-bagli', kayitKur({ acik: 541, kadar: 540 }), "o.bolumBaslat(541); document.querySelector('#tanitim .odul-tamam')?.click()", 2500],
  ['oyun-541-ikisi-gitti', kayitKur({ acik: 541, kadar: 540 }), "o.bolumBaslat(541); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => o.gonder(o.bolum.bagliSutun.sutunlar[0]), 1000)", 1500],
  ['oyun-541-bag-koptu', kayitKur({ acik: 541, kadar: 540 }), "o.bolumBaslat(541); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.karsilanan = 4; o.kilitGuncelle(); }, 1000)", 2000],
  ['yeni-urun-545', kayitKur({ acik: 545, kadar: 544 }), "o.bolumBaslat(545); o.bitir('kazandin')", 2500],
  ['oyun-546-keci-sutlu', kayitKur({ acik: 546, kadar: 545 }), 'o.bolumBaslat(546)', 3000],
  ['oyun-551-dort-oge', kayitKur({ acik: 551, kadar: 550 }), 'o.bolumBaslat(551)', 3000],
  ['oyun-570-final', kayitKur({ acik: 570, kadar: 569 }), 'o.bolumBaslat(570)', 3000],
  // 20. lokasyon Sade Meze (22 Aralık 2026'ya kadar Sade Meyhane) ve sıralı sipariş (5 Aralık 2026; tasarım belgesi 0.62).
  ['bolumler-lokasyon-20', kayitKur({ acik: 571, yildiz: 3, kadar: 570 }), "o.listeAc('giris')", 600],
  ['tanitim-571', kayitKur({ acik: 571, kadar: 570 }), 'o.bolumBaslat(571)', 900],
  ['oyun-571-sirali', kayitKur({ acik: 571, kadar: 570 }), "o.bolumBaslat(571); document.querySelector('#tanitim .odul-tamam')?.click()", 2500],
  ['oyun-580-sirali-hepsi', kayitKur({ acik: 580, kadar: 579 }), "o.bolumBaslat(580); setTimeout(() => { for (const m of o.musteriYerleri) if (m && m.parcalar.length > 1) m.sirali = true; o.musterileriCiz(); }, 2300)", 2500],
  ['yeni-urun-575', kayitKur({ acik: 575, kadar: 574 }), "o.bolumBaslat(575); o.bitir('kazandin')", 2500],
  ['oyun-576-tahin-helvasi', kayitKur({ acik: 576, kadar: 575 }), 'o.bolumBaslat(576)', 3000],
  ['oyun-581-dort-oge', kayitKur({ acik: 581, kadar: 580 }), 'o.bolumBaslat(581)', 3000],
  ['oyun-591-hepsi', kayitKur({ acik: 591, kadar: 590 }), 'o.bolumBaslat(591)', 3000],
  // Yazı boyu Büyük'te bölüm içi üst bilgiler (Kemal, 16 Aralık 2026): numaralı, günlük, sonsuz, etkinlik.
  ['oyun-571-buyuk', { ...kayitKur({ acik: 571, kadar: 570 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(571); document.querySelector('#tanitim .odul-tamam')?.click()", 2500],
  ['oyun-590-buyuk', { ...kayitKur({ acik: 590, kadar: 589 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.bolumBaslat(590)', 3000],
  ['oyun-gunluk-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, `o.gunlukBaslat('${bugun()}')`, 2500],
  ['oyun-sonsuz-buyuk', { ...kayitKur({ acik: SON, kadar: SON }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "document.querySelector('#giris-basla').click()", 2500],
  ['oyun-600-final', kayitKur({ acik: 600, kadar: 599 }), 'o.bolumBaslat(600)', 3000],
  // Giden müşteri sayacı ve kuralı (Kemal, 16 Aralık 2026; tasarım belgesi 0.95): sayaç 0/3, 2/3, Büyük yazıda;
  // giden müşteri yüzünden yıldızı 0'a inen bölümün fişi ("Yıldız kalmadı") ve 1 giden ile kazanılan bölümün fişi.
  ['oyun-giden-0', kayitKur(), 'o.bolumBaslat(4)', 1500],
  // 2.00 (31 Aralık 2026): üst sıra tek satır; 2× sayılı, süresi düğmede, bitince soru.
  ['oyun-616-hiz-giden', kayitKur({ acik: 616, kadar: 615 }), "o.bolumBaslat(616); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.kacan = 1; o.sayaclariCiz(); document.querySelector('#hiz').click(); }, 200)", 1500],
  ['oyun-1200-hiz-giden-buyuk', { ...kayitKur({ acik: 1200, kadar: 1199 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(1200); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.kacan = 2; o.sayaclariCiz(); document.querySelector('#hiz').click(); }, 200)", 1500],
  ['oyun-hiz-sor', kayitKur(), "o.bolumBaslat(4); setTimeout(() => { document.querySelector('#hiz').click(); o.hizKalan = 0; o.hizli = false; document.querySelector('#hiz').click(); }, 200)", 1500],
  ['oyun-giden-2', kayitKur(), 'o.bolumBaslat(4); setTimeout(() => { o.kacan = 2; o.sayaclariCiz(); }, 200)', 1500],
  ['oyun-giden-2-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.bolumBaslat(4); setTimeout(() => { o.kacan = 2; o.sayaclariCiz(); }, 200)', 1500],
  ['oyun-571-giden-buyuk', { ...kayitKur({ acik: 571, kadar: 570 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(571); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => { o.kacan = 2; o.sayaclariCiz(); }, 200)", 2500],
  ['oyun-gunluk-giden-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, `o.gunlukBaslat('${bugun()}'); setTimeout(() => { o.kacan = 1; o.sayaclariCiz(); }, 200)`, 2500],
  ['sonuc-yildizsiz', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.bolumBaslat(4); o.kacan = 1; o.hamle = 999; o.puan = o.enYuksekPuan(); o.bitir('yildizsiz')", 1800],
  // Fişte sınırın altında "seri puanı hariç {0}" (Kemal, 30 Aralık 2026; tasarım belgesi 1.30).
  ['sonuc-seri-notu', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.bolumBaslat(4); o.seriPuani = 44; o.puan = o.enYuksekPuan() + 44; o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-seri-notu-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.bolumBaslat(4); o.seriPuani = 44; o.puan = o.enYuksekPuan() + 44; o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-kazandi-giden', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.bolumBaslat(4); o.kacan = 1; o.puan = o.enYuksekPuan(); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  // 3 yıldızın şartları (Kemal, 19 Aralık 2026; tasarım belgesi 0.98): bölüm başında afiş (seri afişi varsa ondan sonra),
  // duraklatmada kısa hâli, fişte her satırın yanında "3★" sınırı ve ✓ / ✗; Normal ve Büyük yazı.
  ['uc-yildiz-afis', kayitKur(), 'o.bolumBaslat(3)', 1500],
  ['uc-yildiz-afis-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.bolumBaslat(3)', 1500],
  ['uc-yildiz-afis-seri', kayitKur({ seri: 3 }), 'o.bolumBaslat(4)', 2800],
  ['uc-yildiz-afis-571-buyuk', { ...kayitKur({ acik: 571, kadar: 570 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(571); document.querySelector('#tanitim .odul-tamam')?.click()", 2000],
  ['uc-yildiz-afis-gunluk-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, `o.gunlukBaslat('${bugun()}')`, 1500],
  ['duraklat-uc-yildiz-gunluk-buyuk', { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, `o.gunlukBaslat('${bugun()}'); o.duraklat()`, 900],
  ['duraklat-uc-yildiz-sonsuz-buyuk', { ...kayitKur({ acik: SON, kadar: SON }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, 'o.sonsuzBaslat(); o.duraklat()', 900],
  ['sonuc-uc-yildiz', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.bolumBaslat(4); o.hamle = o.bolum.hedefHamle + 4; o.bosaTop = Math.round(o.hamle * 0.35); o.puan = o.enYuksekPuan() - 10; o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-uc-yildiz-buyuk', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(4); o.hamle = o.bolum.hedefHamle + 4; o.bosaTop = Math.round(o.hamle * 0.35); o.puan = o.enYuksekPuan() - 10; o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-uc-yildiz-tam-buyuk', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(4); o.hamle = o.bolum.hedefHamle - 2; o.bosaTop = 3; o.puan = o.enYuksekPuan(); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-uc-yildiz-sonsuz-buyuk', { ...kayitKur({ acik: SON, kadar: SON }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.sonsuzBaslat(); o.hamle = 120; o.bosaTop = 20; o.puan = o.enYuksekPuan(); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-uc-yildiz-etkinlik-buyuk', tarihli('2026-12-30', { 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }), "o.etkinlikBaslat(1); o.hamle = 30; o.bosaTop = 4; o.kacan = 1; o.puan = o.enYuksekPuan(); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-600-kazandi', kayitKur({ acik: 600, kadar: 599 }), "o.bolumBaslat(600); o.bitir('kazandin')", 2500],
  // 1200 bölüm (Kemal, 30 Aralık 2026; tasarım belgesi 1.28): 601'in sayfası (20 rengin ikinci turu), son sayfa, son bölüm
  // ve bitişi ("Bütün bölümler bitti"; Sürekli Mod bundan sonra açılır). SON ayar dosyasından.
  ['bolumler-601', kayitKur({ acik: 601, yildiz: 3, kadar: 600 }), "o.listeAc('giris')", 600],
  ['bolumler-son-sayfa', kayitKur({ acik: SON - 15, yildiz: 2, kadar: SON - 16 }), "o.listeAc('giris')", 600],
  ['oyun-601', kayitKur({ acik: 601, kadar: 600 }), 'o.bolumBaslat(601)', 3000],
  // 1200 bölümün 10 ürünü (30 Aralık 2026; 1.28): en uzun adlı üçünün "Yeni ürün!" penceresi (Portekizcede Menta com
  // chocolate, Picolé de frutas, Sanduíche de wafer), o bölümler oyunda, bölüm sonu fişinde ürün sayaçları.
  ['tanitim-751-nane-cikolata', kayitKur({ acik: 751, kadar: 750 }), 'o.bolumBaslat(751)', 900],
  ['tanitim-866-meyveli-buz', kayitKur({ acik: 866, kadar: 865 }), 'o.bolumBaslat(866)', 900],
  ['tanitim-1156-kagit-helva', kayitKur({ acik: 1156, kadar: 1155 }), 'o.bolumBaslat(1156)', 900],
  ['oyun-1156-kagit-helva', kayitKur({ acik: 1156, kadar: 1155 }), "o.bolumBaslat(1156); document.querySelector('#tanitim .odul-tamam')?.click()", 4000],
  ['sonuc-1156-kazandi', kayitKur({ acik: 1156, kadar: 1155 }), "o.bolumBaslat(1156); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-1155-yeni-urun', kayitKur({ acik: 1155, kadar: 1154 }), "o.bolumBaslat(1155); o.bitir('kazandin')", 2500],
  ['oyun-son-bolum', kayitKur({ acik: SON, kadar: SON - 1 }), `o.bolumBaslat(${SON})`, 3000],
  ['sonuc-son-bolum-kazandi', kayitKur({ acik: SON, kadar: SON - 1 }), `o.bolumBaslat(${SON}); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())`, 2500],
  // Ayarlar duraklatmadan (Kemal, 22 Aralık 2026; 1.07): aynı ekran, Dil satırı yok; kapanınca menü geri gelir.
  ['duraklat-ayarlar', kayitKur(), "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ayarlar').click()", 900],
  ['duraklat-ayarlar-kapat', kayitKur(), "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ayarlar').click(); document.querySelector('#ayarlar-kapat').click()", 900],
  // Bekleyen bölüm varken dil sorusu ve bölüm başında duraklatınca seri afişi (22 Aralık 2026; 1.08).
  ['dil-bekleyen-bolum', kayitKur(), "o.bolumBaslat(1); o.bolumuBeklet(); o.dilAc(); document.querySelector('#ayarlar .ayar-tek:not(.secili)').click()", 900],
  ['duraklat-seri-afisi', kayitKur({ seri: 3 }), 'o.bolumBaslat(5); o.duraklat()', 500],
  ['duraklat', kayitKur(), 'o.bolumBaslat(1); o.duraklat()', 900],
  // Mola'da "Baştan Başla" önce sorar (Kemal, 29 Aralık 2026; tasarım belgesi 1.27); sınırsız canda yazısı başka.
  ...[['', {}], ['-buyuk', { 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }]].flatMap(([x, ek]) => [
    [`bastan-basla-sorusu${x}`, { ...kayitKur(), ...ek }, "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-bastan').click()", 900],
    [`bastan-basla-sinirsiz${x}`, { ...kayitKur(), ...ek, 'dk-lite-can': JSON.stringify({ can: 5, sonDolum: Date.now(), sinirsizBitis: Date.now() + 864e5 }) }, "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-bastan').click()", 900],
  ]),
  // Duraklatmada "Ana Sayfa" (Kemal, 16 Aralık 2026): soru yok, bölüm bekler, girişte "Devam Et"; can gitmez.
  ['ana-sayfa-bekliyor', kayitKur(), "o.bolumBaslat(1); o.duraklat(); document.querySelector('#menu-ana-sayfa').click()", 900],
  // "Bölümü bırak?" yalnız bölüm sürerken Sürekli Mod'a ya da sonsuz bölümden başka bölüme geçerken.
  ['birak-onay', kayitKur({ acik: SON, kadar: SON }), 'o.bolumBaslat(1); o.sonsuzBaslat()', 900],
  // Telefonun geri tuşu (8 Aralık 2026): bölümden girişe dönüş ("Devam Et"). Girişte "Çıkmak istiyor musun?" yalnız
  // Play paketinde çıkar (16 Aralık 2026, tasarım belgesi 0.94; web'de geri tarayıcıya bırakılır); görüntüsü doğrudan açılır.
  ['geri-bolum-bekliyor', kayitKur(), 'o.bolumBaslat(1); setTimeout(() => o.geriTusu(), 300)', 900],
  ['geri-cikis-sorusu', kayitKur(), 'o.cikisSor()', 600],
  ['sonuc-kazandi', kayitKur({ seri: 2 }), "o.bolumBaslat(4); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-kaybetti', kayitKur(), "o.bolumBaslat(4); o.bitir('kacti')", 1800],
  // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Kaybettin sahnesi (ödül pencereleri kapalı) ve Ayrıntı kâğıdı;
  // Mola'dan "Baştan mı?" sorusu (seri varken, sınırsız canda); ana ekrandan Günlük, ödül şeridi alınmış ve bekliyor.
  ...['', '-buyuk'].flatMap((x) => {
    const ek = x ? { 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) } : {};
    const kayip = "o.bolumBaslat(4); o.kacan = 3; o.hamle = 70; o.bosaTop = 9; o.bitir('kacti'); document.querySelectorAll('.odul-ortu').forEach((e) => e.remove())";
    return [
      [`kaybettin-sahne${x}`, { ...kayitKur(), ...ek }, kayip, 900],
      [`kaybettin-ayrinti${x}`, { ...kayitKur(), ...ek }, `${kayip}; document.querySelector('#sonuc-ayrinti').click()`, 900],
      [`kaybettin-ayrinti-yildizsiz${x}`, { ...kayitKur(), ...ek }, "o.bolumBaslat(4); o.kacan = 1; o.hamle = 999; o.puan = o.enYuksekPuan(); o.bitir('yildizsiz'); document.querySelectorAll('.odul-ortu').forEach((e) => e.remove()); document.querySelector('#sonuc-ayrinti').click()", 900],
      [`kaybettin-gunluk${x}`, { ...kayitKur(), ...ek }, `o.gunlukBaslat('${bugun()}'); o.bitir('doldu'); document.querySelectorAll('.odul-ortu').forEach((e) => e.remove())`, 900],
      [`kaybettin-sonsuz-ayrinti${x}`, { ...kayitKur({ acik: SON, kadar: SON }), ...ek }, "o.sonsuzBaslat(); o.bitir('kalmadi'); document.querySelectorAll('.odul-ortu').forEach((e) => e.remove()); document.querySelector('#sonuc-ayrinti').click()", 900],
      [`bastan-mi${x}`, { ...kayitKur({ seri: 4 }), ...ek }, "o.bolumBaslat(4); o.duraklat(); document.querySelector('#menu-bastan').click()", 900],
      [`bastan-mi-sinirsiz${x}`, { ...kayitKur(), ...ek, 'dk-lite-can': JSON.stringify({ can: 5, sonDolum: Date.now(), sinirsizBitis: Date.now() + 3600000 }) }, "o.bolumBaslat(4); o.duraklat(); document.querySelector('#menu-bastan').click()", 900],
      [`gunluk-serit-bekliyor${x}`, { ...kayitKur({ gunlukAlindi: false }), ...ek }, "document.querySelector('#gunluk-kapat').click(); document.querySelector('#giris-gunluk-bolum').click()", 700],
      [`giris-bekleyen-bolum${x}`, { ...kayitKur(), ...ek }, 'o.bolumBaslat(4); o.geriTusu()', 900],
    ];
  }),
  ['sandik', kayitKur({ acik: 10, kadar: 9 }), "o.bolumBaslat(10); o.bitir('kazandin')", 4500],
  // Canlar doluyken (6) sandıktan "+1 can" yerine 1 yardımcı (Kemal, 17 Aralık 2026; tasarım belgesi 0.97). Şans sabit: "+1 can".
  ['sandik-can-dolu', { ...kayitKur({ acik: 10, kadar: 9 }), 'dk-lite-can': JSON.stringify({ can: 6, sonDolum: Date.now(), sinirsizBitis: 0 }) }, "o.bolumBaslat(10); Math.random = () => 0.1; o.bitir('kazandin')", 4500],
  ['sandik-can-dolu-buyuk', { ...kayitKur({ acik: 10, kadar: 9 }), 'dk-lite-can': JSON.stringify({ can: 6, sonDolum: Date.now(), sinirsizBitis: 0 }), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }, "o.bolumBaslat(10); Math.random = () => 0.1; o.bitir('kazandin')", 4500],
  ['yeni-urun', kayitKur({ acik: 10, kadar: 9 }), "o.bolumBaslat(10); o.bitir('kazandin'); setTimeout(() => document.querySelector('#sandik .odul-tamam')?.click(), 100)", 4500],
  ['seri-odulu', kayitKur(), "o.odulSirasi([() => o.yardimciPenceresi('Seri ödülü!', 'karistir')], false, o.kok)", 900],
  ['gunluk-can', kayitKur(), "o.odulSirasi([() => o.canOdulPenceresi('+1 can', '+1')], false, o.kok)", 900],
  ['can-yok', kayitKur(), 'o.canYokGoster()', 500],
  // Ödüllü reklam (tasarım belgesi 0.81; web'de reklamsız ödül düğmeleri): can yokken "+1 can",
  // "+5 hamle" yardımcısı yokken "Hamle bitti"de ikinci şans, sayısı 0 olan yardımcıda "+1", Mağaza'da "+25".
  ['can-yok-odul', { ...kayitKur(), 'dk-lite-can': JSON.stringify({ can: 0, sonDolum: Date.now(), sinirsizBitis: 0 }) }, 'o.canYokGoster()', 500],
  ['hamle-bitti-odul', { ...kayitKur({ acik: 12, kadar: 11 }), 'dk-lite-yardim': JSON.stringify({ adet: { 'bant-bosalt': 0, karistir: 1, 'sabir-durdur': 0, 'fazla-bant': 1, 'ek-sutun': 1, 'ek-hamle': 0 }, seri: 0, gunlukSira: 2, gunlukTarih: bugun() }) }, 'o.bolumBaslat(12); o.hamleBittiGoster()', 700],
  ['album-rozet', { ...kayitKur({ acik: 40, kadar: 39 }), 'dk-lite-koleksiyon': JSON.stringify({ para: 640, rozetler: ['ilk-adim', 'seri-5', 'urun-10'] }) }, "o.albumAc('rozet')", 500],
  ['rozet-bilgi', { ...kayitKur({ acik: 40, kadar: 39 }), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, "o.albumAc('rozet'); document.querySelector('[data-rozet=\"musteri-gumus\"]').click()", 600],
  // Pul koleksiyonu (tasarım belgesi 0.49): Albüm → Pullar. Pullar günlük bölümün yıldızlarından gelir (0.55).
  // Koleksiyon Ocak 2027'den başlar (Kemal, 7 Aralık 2026; 1.0): ikincisinde tarih 31 Aralık 2027 ve
  // 2027'nin son çeyreği tam (onaylı dört pul resimli).
  ['album-pul', kayitKur(), "o.albumAc('pul')", 600],
  ['album-pul-tam', tarihli('2027-12-31', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 10), ...ayinGunleri(2027, 11), ...ayinGunleri(2027, 12)]) }, kayitKur()), "o.albumAc('pul')", 800],
  // 2027'nin 1. çeyreği (Kemal, 9 Aralık 2026: Ocak, Şubat, Mart ve büyük pul resimli): 31 Mart 2027, çeyrek tam.
  ['album-pul-q1', tarihli('2027-03-31', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 1), ...ayinGunleri(2027, 2), ...ayinGunleri(2027, 3)]) }, kayitKur()), "o.albumAc('pul')", 800],
  // 2. ve 3. çeyrek (14 Aralık 2026; 0.83): 31 Aralık 2027, bütün yıl tam (16 pulun hepsi resimli).
  ['album-pul-yil', tarihli('2027-12-31', { 'dk-lite-gunluk-bolum': JSON.stringify(Array.from({ length: 12 }, (_, i) => ayinGunleri(2027, i + 1)).flat()) }, kayitKur()), "o.albumAc('pul')", 800],
  // Günlük bölüm (tasarım belgesi 0.55): giriş düğmesi, takvim penceresi, oyun, sonuç, pul penceresi.
  ['giris-gunluk-yildiz', gunlukKayit([bugun()]), null, 600],
  ['takvim', gunlukKayit([bugun(-3), bugun(-5)]), 'o.gunlukTakvimAc()', 600],
  ['takvim-kazanildi', gunlukKayit([bugun()]), 'o.gunlukTakvimAc()', 600],
  ['takvim-ay-tamam', gunlukKayit(ayinGunleri(2026, 11)), 'o.gunlukTakvimAc(2026, 11)', 600],
  ['takvim-ilk-ay', gunlukKayit(ayinGunleri(2026, 10, '2026-10-14')), "o.gunlukTakvimAc(2026, 10, '2026-10-14')", 600],
  ['takvim-yeni-oyuncu', { ...yeniOyuncu(), 'dk-lite-nasil': '1' }, 'o.gunlukTakvimAc()', 600],
  ['oyun-gunluk', kayitKur(), `o.gunlukBaslat('${bugun()}')`, 2500],
  ['ana-sayfa-bekliyor-gunluk', kayitKur(), `o.gunlukBaslat('${bugun()}'); o.duraklat(); document.querySelector('#menu-ana-sayfa').click()`, 900],
  ['sonuc-gunluk-kazandi', kayitKur(), `o.gunlukBaslat('${bugun()}'); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())`, 2500],
  ['sonuc-gunluk-kaybetti', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, `o.gunlukBaslat('${bugun()}'); o.bitir('kacti')`, 1800],
  // Pul penceresi: koleksiyon 2027'den (1.0), tarih taklitle 2027'ye alınır.
  ['pul-odul', tarihli('2027-11-30', { 'dk-lite-gunluk-bolum': JSON.stringify(ayinGunleri(2027, 11, '2027-11-30')) }, kayitKur()), "o.gunlukBaslat('2027-11-30'); o.bitir('kazandin')", 3000],
  ['pul-odul-ocak', tarihli('2027-01-31', { 'dk-lite-gunluk-bolum': JSON.stringify(ayinGunleri(2027, 1, '2027-01-31')) }, kayitKur()), "o.gunlukBaslat('2027-01-31'); o.bitir('kazandin')", 3000],
  ['pul-odul-buyuk-q1', tarihli('2027-03-31', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 1), ...ayinGunleri(2027, 2), ...ayinGunleri(2027, 3, '2027-03-31')]) }, kayitKur()), "o.gunlukBaslat('2027-03-31'); o.bitir('kazandin')", 3000],
  ['pul-odul-buyuk-q2', tarihli('2027-06-30', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 4), ...ayinGunleri(2027, 5), ...ayinGunleri(2027, 6, '2027-06-30')]) }, kayitKur()), "o.gunlukBaslat('2027-06-30'); o.bitir('kazandin')", 3000],
  ['pul-odul-buyuk-q3', tarihli('2027-09-30', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 7), ...ayinGunleri(2027, 8), ...ayinGunleri(2027, 9, '2027-09-30')]) }, kayitKur()), "o.gunlukBaslat('2027-09-30'); o.bitir('kazandin')", 3000],
  ['pul-odul-buyuk', tarihli('2027-12-01', { 'dk-lite-gunluk-bolum': JSON.stringify([...ayinGunleri(2027, 10), ...ayinGunleri(2027, 11), ...ayinGunleri(2027, 12, '2027-12-01')]) }, kayitKur()), "o.gunlukBaslat('2027-12-01'); o.bitir('kazandin')", 3000],
  ['takvim-sonuctan', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }, `o.gunlukBaslat('${bugun()}'); o.bitir('kacti'); document.querySelector('#sonuc-yan').click()`, 1800],
  ['oyun-tema-kis', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ temalar: ['mor', 'kis'], tema: 'kis', kostumler: ['klasik', 'kislik'], kostum: 'kislik' }) }, 'o.bolumBaslat(1)', 2500],
  ['magaza-kostum-yeni', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 900, kostumler: ['klasik', 'yazlik'], kostum: 'yazlik' }) }, "o.magazaAc('kostum'); document.querySelector('#magaza .m2-sayfa-govde').scrollTop = 999", 500],
  ['magaza-tema', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 640, temalar: ['mor', 'gece'], tema: 'gece' }) }, "o.magazaAc('tema')", 500],
  ['magaza-kostum', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 900, kostumler: ['klasik', 'maras'], kostum: 'maras' }) }, "o.magazaAc('kostum')", 500],
  ['oyun-kostum-maras', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ kostumler: ['klasik', 'maras'], kostum: 'maras' }) }, 'o.bolumBaslat(1)', 2500],
  ['magaza-yardim', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 640 }) }, "o.magazaAc('yardim')", 500],
  // Satın almadan önce sorar (Kemal, 1 Ocak 2027): her ürünün sorusu; "al" deyince kısa "Alındı.".
  ...[['yardim', 8], ['tema', 1], ['kostum', 5]].flatMap(([s, n]) => Array.from({ length: n }, (_, i) => [`magaza-sor-${s}-${i}`, { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 12640 }), 'dk-lite-can': JSON.stringify({ can: 3, sonDolum: Date.now(), sinirsizBitis: 0 }) }, `o.magazaAc('${s}'); [...document.querySelectorAll('#magaza .magaza-al:not(.kapali)')].filter((d) => d.querySelector('svg'))[${i}].click()`, 500])),
  // Yeni fiyatlar (24 Aralık 2026; tasarım belgesi 1.19) büyük yazıda ve para yeterken.
  ...['tema', 'kostum', 'yardim'].map((x) => [`magaza-${x}-buyuk`, { ...kayitKur(), 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }), 'dk-lite-koleksiyon': JSON.stringify({ para: 12640 }) }, `o.magazaAc('${x}')`, 500]),
  ['magaza-alindi', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 640 }) }, "o.magazaAc('yardim'); document.querySelector('#magaza .magaza-al').click(); setTimeout(() => document.querySelector('#magaza-al-sor-dugme').click(), 500)", 900],
  ['magaza-alindi-tema', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ para: 1640 }) }, "o.magazaAc('tema'); document.querySelector('#magaza .magaza-al:not(.kapali):has(svg)').click(); setTimeout(() => document.querySelector('#magaza-al-sor-dugme').click(), 500)", 900],
  ['rozet-odul', kayitKur(), "o.odulSirasi([() => o.rozetPenceresi('musteri-gumus')], false, o.kok)", 900],
  ['oyun-tema-gece', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ temalar: ['mor', 'gece'], tema: 'gece' }) }, 'o.bolumBaslat(1)', 2500],
  // 2.0.0 renkleri (30 Aralık 2026): Mağaza'da üç renk; Mor ve Koyu mor'da Sayfa, Kâğıt, oyun ve Albüm; eski oyuncuda Temalar sekmesi.
  ['magaza-renkler-yeni-oyuncu', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ surum: 2, para: 2400, temalar: ['renk-krem'], tema: 'renk-krem' }) }, "o.magazaAc('tema')", 500],
  // Seçili tema üç renkten biri değilse (eski kayıt) o da "Seçili" kartıyla görünür; yeni renk seçiliyken çerçeveli.
  ['magaza-eski-tema-secili', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ surum: 2, para: 640, temalar: ['renk-krem', 'renk-mor', 'renk-koyu-mor', 'mor', 'gece'], tema: 'gece' }) }, "o.magazaAc('tema')", 500],
  ['album-yeni-oyuncu-temasiz', { ...kayitKur(), 'dk-lite-koleksiyon': JSON.stringify({ surum: 2, temalar: ['renk-krem'], tema: 'renk-krem' }) }, "o.albumAc('tema')", 500],
  ...['renk-mor', 'renk-koyu-mor'].flatMap((r) => {
    const k = { ...kayitKur({ acik: 40, kadar: 39 }), 'dk-lite-koleksiyon': JSON.stringify({ surum: 2, para: 640, temalar: ['renk-krem', 'renk-mor', 'renk-koyu-mor', 'mor', 'gece', 'etk-yilbasi'], tema: r, rozetler: ['bolum-bronz', 'musteri-bronz', 'musteri-gumus', 'ilk-adim', 'lokasyon-tam'] }) };
    return [
      [`giris-${r}`, k, null, 600],
      [`magaza-${r}`, k, "o.magazaAc('tema')", 500],
      [`album-rozet-${r}`, k, "o.albumAc('rozet')", 500],
      [`album-tema-${r}`, k, "o.albumAc('tema')", 500],
      [`takvim-${r}`, k, 'o.gunlukTakvimAc()', 600],
      [`ayarlar-${r}`, k, 'o.ayarlarAc()', 400],
      [`bolumler-${r}`, k, "o.listeAc('giris')", 600],
      [`mola-${r}`, k, 'o.bolumBaslat(5); o.duraklat()', 900],
      [`oyun-${r}`, k, 'o.bolumBaslat(12)', 2500],
      [`rozet-odul-${r}`, k, "o.odulSirasi([() => o.rozetPenceresi('urun-altin')], false, o.kok)", 900],
    ];
  }),
  ['hamle-bitti', kayitKur({ acik: 12, kadar: 11 }), 'o.bolumBaslat(12); o.hamleBittiGoster()', 700],
  // Sonsuz bölümler (tasarım belgesi 0.50): bütün numaralı bölümler bitmiş kayıt.
  ['bolumler-sonsuz', kayitKur({ acik: SON, kadar: SON }), "o.listeAc('giris')", 600],
  ['oyun-sonsuz', kayitKur({ acik: SON, kadar: SON }), "document.querySelector('#giris-basla').click()", 2500],
  ['birak-onay-sonsuz', kayitKur({ acik: SON, kadar: SON }), 'o.sonsuzBaslat(); o.bolumBaslat(1)', 900],
  ['sonuc-sonsuz-kazandi', kayitKur({ acik: SON, kadar: SON }), "o.sonsuzBaslat(); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-sonsuz-kaybetti', kayitKur({ acik: SON, kadar: SON }), "o.sonsuzBaslat(); o.bitir('kacti')", 1800],
  // Aylık tema ve etkinlik (5 Aralık 2026; tasarım belgesi 0.63). Tarih deneme tarihiyle sabit (src/tarih.ts).
  // 2.0.0 (30 Aralık 2026): takvimde yalnız Yılbaşı, Sevgililer Günü, Bayram ve Anneler Günü var; kalkan etkinliklerin
  // günlerinde etkinlik çıkmadığına ve pencerenin çökmediğine bakılır. Eski ve etkinlik temaları Albüm → Temalar'da.
  ['giris-aralik-etkinliksiz', tarihli('2026-12-10'), null, 600],
  ['etkinlik-pencere', tarihli('2026-12-30'), 'o.etkinlikAc()', 600],
  ['etkinlik-pencere-yarim', tarihli('2026-12-30', { 'dk-lite-etkinlik': JSON.stringify({ 'yilbasi-2027-01-01': 3 }) }), 'o.etkinlikAc()', 600],
  ['etkinlik-pencere-tamam', tarihli('2026-12-30', { 'dk-lite-etkinlik': JSON.stringify({ 'yilbasi-2027-01-01': 5 }) }), 'o.etkinlikAc()', 600],
  ['oyun-etkinlik', tarihli('2026-12-30'), 'o.etkinlikBaslat(1)', 2500],
  ['oyun-etkinlik-buyuk', tarihli('2026-12-30', { 'dk-lite-ayarlar': JSON.stringify({ yaziBoyu: 'buyuk' }) }), 'o.etkinlikBaslat(1)', 2500],
  ['sonuc-etkinlik', tarihli('2026-12-30'), "o.etkinlikBaslat(1); o.bitir('kazandin'); document.querySelectorAll('.odul-ortu').forEach(e => e.remove())", 2500],
  ['sonuc-etkinlik-kaybetti', tarihli('2026-12-30', { 'dk-lite-koleksiyon': JSON.stringify({ rozetler: ['ilk-adim'] }) }), "o.etkinlikBaslat(1); o.bitir('kacti')", 1800],
  ['tema-odul', tarihli('2026-12-30', { 'dk-lite-etkinlik': JSON.stringify({ 'yilbasi-2027-01-01': 4 }) }), "o.etkinlikBaslat(5); o.bitir('kazandin'); document.querySelector('#sandik')?.remove()", 2500],
  ['album-tema', tarihli('2026-12-30', { 'dk-lite-koleksiyon': JSON.stringify({ para: 900, temalar: ['mor', 'etk-yilbasi'], tema: 'etk-yilbasi' }) }), "o.albumAc('tema')", 600],
  ['takvim-etkinlik', tarihli('2026-12-30'), 'o.gunlukTakvimAc()', 600],
  ['oyun-gunluk-etkinlik', tarihli('2026-12-30'), "o.gunlukBaslat('2026-12-30')", 2500],
  ['giris-ay-ocak', tarihli('2027-01-15'), null, 600],
  ['oyun-ay-ocak', tarihli('2027-01-15'), 'o.bolumBaslat(4)', 2500],
  ['oyun-ay-nisan', tarihli('2027-04-10'), 'o.bolumBaslat(4)', 2500],
  ['oyun-ay-temmuz', tarihli('2027-07-10'), 'o.bolumBaslat(4)', 2500],
  ['oyun-ay-kasim', tarihli('2026-11-10'), 'o.bolumBaslat(4)', 2500],
  ['oyun-etkinlik-ramazan', tarihli('2027-03-10'), 'o.etkinlikBaslat(1)', 2500],
  // Özel günler kısa etkinlik (Kemal, 5 Aralık 2026): birkaç gün, kendi ürünü ve temasıyla; çakışmada yakın olan.
  ['giris-etkinlik-yilbasi', tarihli('2026-12-30'), null, 600],
  ['etkinlik-pencere-yilbasi', tarihli('2026-12-30'), 'o.etkinlikAc()', 600],
  ['oyun-etkinlik-yilbasi', tarihli('2026-12-30'), 'o.etkinlikBaslat(1)', 2500],
  ['etkinlik-pencere-ramazan', tarihli('2027-03-09'), 'o.etkinlikAc()', 600],
  ['etkinlik-pencere-anneler', tarihli('2027-05-09'), 'o.etkinlikAc()', 600],
  ['oyun-etkinlik-kurban', tarihli('2027-05-19'), 'o.etkinlikBaslat(1)', 2500],
  ['etkinliksiz-gun-pencere', tarihli('2027-09-10'), 'o.etkinlikAc()', 600],
  ['takvim-mayis-etkinlikler', tarihli('2027-05-12'), 'o.gunlukTakvimAc()', 600],
  ['oyun-ay-ocak-etkinliksiz', tarihli('2027-01-20'), 'o.bolumBaslat(4)', 2500],
  // Brezilya'da başka günde kutlanan günlerin uzun Portekizce adları (22 Aralık 2026, tasarım belgesi 1.03).
  ['etkinlik-pencere-sevgililer', tarihli('2027-02-14'), 'o.etkinlikAc()', 600],
  ['etkinlik-pencere-kurban', tarihli('2027-05-19'), 'o.etkinlikAc()', 600],
  ['takvim-23-nisan', tarihli('2027-04-23'), 'o.gunlukTakvimAc()', 600],
  // Renk körlüğü desteği açıkken (22 Aralık 2026, tasarım belgesi 1.03): sütun, bant ve balonda işaretler.
  ['oyun-1-isaret', isaretli(1), 'o.bolumBaslat(1); setTimeout(() => o.gonder(0), 1500)', 2500],
  ['oyun-23-isaret', isaretli(23), 'o.bolumBaslat(23); setTimeout(() => o.gonder(0), 1500)', 2500],
  ['oyun-391-isaret', isaretli(391), "o.bolumBaslat(391); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => o.gonder(0), 1500)", 2500],
  ['oyun-511-isaret', isaretli(511), "o.bolumBaslat(511); document.querySelector('#tanitim .odul-tamam')?.click(); setTimeout(() => o.gonder(0), 1500)", 2500],
  ['ayarlar-deneme-tarihi', tarihli('2027-01-15', { 'dk-lite-deneme-modu': '1' }), 'o.ayarlarAc()', 500],
  // 2028 takvimi (8 Aralık 2026): Ramazan Bayramı, Kurban içinde Hıdırellez günü (çakışmada Hıdırellez), Mayıs takvimi.
  ['etkinlik-pencere-ramazan-2028', tarihli('2028-02-26'), 'o.etkinlikAc()', 600],
  ['etkinlik-pencere-kurban-2028', tarihli('2028-05-06'), 'o.etkinlikAc()', 600],
  ['takvim-mayis-2028', tarihli('2028-05-14'), 'o.gunlukTakvimAc()', 600],
  // Kabotaj Bayramı (Kemal, 8 Aralık 2026): yalnız 1 Temmuz, pencere 29 Haziran – 3 Temmuz; 10 Temmuz'da etkinlik yok.
  ['etkinliksiz-temmuz-pencere', tarihli('2027-07-01'), 'o.etkinlikAc()', 600],
  ['giris-kabotaj-sonrasi', tarihli('2027-07-10'), null, 600],
  // Giriş ekranının arka planı (Kemal, 9 Aralık 2026; tasarım belgesi 0.72): Kabotaj ve Hıdırellez C (dalga), kış D, gerisi A.
  ['giris-temmuz', tarihli('2027-07-01'), null, 600],
  ['giris-mayis', tarihli('2027-05-06'), null, 600],
  ['giris-kis-ocak', tarihli('2027-01-20'), null, 600],
  ['giris-mart', tarihli('2027-03-10'), null, 600],
  // Sandığın üç ödülü ayrı ayrı (19 Aralık 2026): "+1 can" ve "Canlar doldu" İngilizce ve Portekizcede Türkçe kalıyordu.
  // Şans sabitlenir (0.1 +1 can, 0.6 canlar doldu, 0.9 sınırsız); fişteki "Kazanılanlar" satırı da ayrı durumda.
  ['sandik-bir-can', kayitKur({ acik: 10, kadar: 9 }), "Math.random = () => 0.1; o.bolumBaslat(10); o.bitir('kazandin')", 4500],
  ['sandik-canlar-dolu', kayitKur({ acik: 10, kadar: 9 }), "Math.random = () => 0.6; o.bolumBaslat(10); o.bitir('kazandin')", 4500],
  ['sandik-sinirsiz', kayitKur({ acik: 10, kadar: 9 }), "Math.random = () => 0.9; o.bolumBaslat(10); o.bitir('kazandin')", 4500],
  ['sonuc-sandik-bir-can', kayitKur({ acik: 10, kadar: 9 }), "Math.random = () => 0.1; o.bolumBaslat(10); o.bitir('kazandin'); setTimeout(() => document.querySelectorAll('.odul-ortu').forEach(e => e.remove()), 3000)", 4500],
  ['sonuc-sandik-canlar-dolu', kayitKur({ acik: 10, kadar: 9 }), "Math.random = () => 0.6; o.bolumBaslat(10); o.bitir('kazandin'); setTimeout(() => document.querySelectorAll('.odul-ortu').forEach(e => e.remove()), 3000)", 4500],
];

// Sayfada çalışan ölçüm: sorunların listesini verir.
function olc() {
  const sorunlar = [];
  const vw = innerWidth;
  const vh = innerHeight;
  const ad = (el) => {
    const id = el.id ? '#' + el.id : '';
    const sinif = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const yazi = (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 24).replace(/\s+/g, ' ');
    return `${el.tagName.toLowerCase()}${id}${sinif}${yazi ? ` "${yazi}"` : ''}`;
  };
  const s0 = (el) => getComputedStyle(el);
  const gorunur = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    for (let e = el; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false;
    }
    return true;
  };
  const kaydirmali = (el) => {
    for (let e = el.parentElement; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (/(auto|scroll)/.test(s.overflowY + s.overflowX) && e.scrollHeight > e.clientHeight + 1) return true;
    }
    return false;
  };
  // Görünen kutu: kaydırılan ya da kesilen kapların dışında kalan kısım sayılmaz
  // (ör. Bölümler'de kayan kutular alttaki şeridin arkasına girer; bu sorun değil).
  const kutuAl = (el) => {
    let r = el.getBoundingClientRect();
    let x0 = r.left, y0 = r.top, x1 = r.right, y1 = r.bottom;
    for (let e = el.parentElement; e; e = e.parentElement) {
      const s = getComputedStyle(e);
      if (/(auto|scroll|hidden|clip)/.test(s.overflowX + s.overflowY)) {
        const q = e.getBoundingClientRect();
        x0 = Math.max(x0, q.left); y0 = Math.max(y0, q.top); x1 = Math.min(x1, q.right); y1 = Math.min(y1, q.bottom);
      }
    }
    return { left: x0, top: y0, right: x1, bottom: y1, width: x1 - x0, height: y1 - y0 };
  };
  if (document.documentElement.scrollWidth > vw + 1) sorunlar.push(`sayfa yana taşıyor (${document.documentElement.scrollWidth} > ${vw})`);

  // Üstteki pencere(ler): en üstteki ödül/onay penceresi, yoksa açık sonuç / menü / ayarlar.
  const ortular = [...document.querySelectorAll('.odul-ortu')].filter(gorunur);
  let kapsamlar = ortular.length ? [ortular[ortular.length - 1]] : [...document.querySelectorAll('.son:not(.gizli) .pencere, .son:not(.gizli) .m2-kagit, .son.kayip-sahne:not(.gizli), .harita-ekran:not(.gizli), .giris:not(.gizli)')].filter(gorunur);
  // Kaybettin sahnesinde Ayrıntı kâğıdı açıksa yalnız kâğıt ölçülür (sahne arkada kalır; ödül penceresindeki gibi).
  if (kapsamlar.some((k) => k.classList.contains('m2-kagit'))) kapsamlar = kapsamlar.filter((k) => !k.classList.contains('kayip-sahne'));
  if (!kapsamlar.length) kapsamlar = [document.querySelector('.sahne')];

  const SECICI = 'button, .m2-sayfa-baslik, .m2-sayfa-sag, .m2-kagit-baslik, .m2-not, .m2-hap, .kayip-alt-yazi, .gunluk-serit-gun, .takvim-sayi, .giden-sayac, .pencere-baslik, .odul-ad, .odul-not, .son-baslik, .sonuc-bilgi > div, .sonuc-puan, .gunluk-gun, .album-urun, .mahalle-cubuk, .istek, .sutun, .yardim-dugme, .can-gosterge, .sayac, .bolum-no, .erime-dugme, .liste-baslik, .durak-ilerleme, .sayfa-yazi, .ok-sayac, .seri-afis, .sonuc-sag, .sonuc-puan-deger, .sonuc-uc, .uc-yildiz-kisa';
  for (const kap of kapsamlar) {
    const els = [...kap.querySelectorAll(SECICI)].filter(gorunur);
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (!kaydirmali(el) && (r.left < -1 || r.right > vw + 1 || r.top < -1 || r.bottom > vh + 1)) {
        sorunlar.push(`ekrandan taşıyor: ${ad(el)} [${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}]`);
      }
      // Boş düğme (8 Aralık 2026): görünen bir düğmenin yazısı, simgesi ya da ekran okuyucu adı yoksa sorun
      // (etkinliksiz günde girişteki etkinlik düğmesi boş görünüyordu).
      if (el.tagName === 'BUTTON' && !el.innerText.trim() && !el.children.length && !(el.getAttribute('aria-label') || '').trim()) {
        sorunlar.push(`boş düğme: ${ad(el)} [${Math.round(r.width)}x${Math.round(r.height)}]`);
      }
      // Düğme yazısı iki satıra bölünmesin (tek satırlık düğmeler).
      if (el.tagName === 'BUTTON' && el.innerText.trim() && !el.innerText.includes('\n')) {
        const lh = parseFloat(s0(el).lineHeight) || parseFloat(s0(el).fontSize) * 1.3;
        const ic = el.clientHeight - parseFloat(s0(el).paddingTop) - parseFloat(s0(el).paddingBottom);
        if (el.classList.contains('dugme') && ic > lh * 1.8) sorunlar.push(`düğme yazısı bölünüyor: ${ad(el)}`);
        // 2.0.0 sekmeleri ve yazı düğmeleri: dokunma alanı yazıdan yüksek olduğu için yazının satırları sayılır.
        if (el.classList.contains('m2-sekme') || el.classList.contains('m2-yazi-dugme') || el.classList.contains('m2-kucuk')) {
          const alan = document.createRange();
          alan.selectNodeContents(el.querySelector('.m2-kucuk-yazi') || el);
          const satirlar = new Set([...alan.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top / 4)));
          if (satirlar.size > 1) sorunlar.push(`düğme yazısı bölünüyor: ${ad(el)}`);
        }
      }
      // Kesilen yazı: yazının kendi kutusuna sığmaması.
      const s = getComputedStyle(el);
      if ((s.overflow === 'hidden' || s.textOverflow === 'ellipsis' || s.whiteSpace === 'nowrap') && el.scrollWidth > el.clientWidth + 2 && el.innerText.trim()) {
        sorunlar.push(`yazı sığmıyor: ${ad(el)} (${el.scrollWidth} > ${el.clientWidth})`);
      }
    }
    // Üst üste binme: iç içe olmayan iki öğe.
    for (let i = 0; i < els.length; i++) {
      for (let j = i + 1; j < els.length; j++) {
        const a = els[i], b = els[j];
        if (a.contains(b) || b.contains(a)) continue;
        const ra = kutuAl(a), rb = kutuAl(b);
        if (ra.width <= 0 || ra.height <= 0 || rb.width <= 0 || rb.height <= 0) continue;
        const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        if (w > 2 && h > 2) sorunlar.push(`üst üste: ${ad(a)} ↔ ${ad(b)} (${Math.round(w)}x${Math.round(h)})`);
      }
    }
    // Işık halesi başlığa binmesin: hale görünen kısmı (daire) ile başlık kutusu.
    const basliklar = [...kap.querySelectorAll('.pencere-baslik, .m2-kagit-baslik, .m2-sayfa-baslik')].filter(gorunur);
    const haleler = [...kap.querySelectorAll('.odul-isik, .sandik-isik')].filter(gorunur);
    for (const h of haleler) {
      const r = h.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2, yc = Math.min(r.width, r.height) / 2;
      for (const t of basliklar) {
        const q = t.getBoundingClientRect();
        const nx = Math.max(q.left, Math.min(cx, q.right)), ny = Math.max(q.top, Math.min(cy, q.bottom));
        if ((nx - cx) ** 2 + (ny - cy) ** 2 < (yc * 0.85) ** 2) sorunlar.push(`ışık halesi başlığa biniyor: ${ad(h)} ↔ ${ad(t)}`);
      }
    }
    // Albüm sekmeleri pencerenin içinde kalsın (dört sekme; Pullar eklendi, 1 Aralık 2026).
    for (const k of [...kap.querySelectorAll('.album-kutu')].filter(gorunur)) {
      const q = k.getBoundingClientRect();
      for (const sk of [...k.querySelectorAll('.album-sekme')].filter(gorunur)) {
        const r = sk.getBoundingClientRect();
        if (r.left < q.left - 1 || r.right > q.right + 1) sorunlar.push(`pencereden taşıyor: ${ad(sk)}`);
        // Sekme adı düğmenin iç payına taşmasın (Portekizcede "Emblemas"; 22 Aralık 2026).
        const yazi = document.createRange();
        yazi.selectNodeContents(sk);
        const y = yazi.getBoundingClientRect();
        if (y.left < r.left + 5 || y.right > r.right - 5) sorunlar.push(`sekme adı kenara dayanıyor: ${ad(sk)}`);
      }
    }
  }
  // Tezgâhtaki dükkân resmi ezilmesin (31 Aralık 2026): resmin oranı 799 x 441.
  const sahne = document.querySelector('.bar-sahne');
  if (sahne && sahne.offsetHeight && Math.abs(sahne.offsetWidth / sahne.offsetHeight - 799 / 441) > 0.03) sorunlar.push(`dükkân resmi eziliyor: ${sahne.offsetWidth}x${sahne.offsetHeight}`);
  return [...new Set(sorunlar)];
}

(async () => {
  const tarayici = await chromium.launch();
  let toplam = 0;
  const rapor = [];
  for (const dil of DILLER) for (const boyut of BOYUTLAR) {
    const klasor = dil === 'tr' ? boyut.ad : `${boyut.ad}-${dil}`;
    fs.mkdirSync(path.join(CIKTI, klasor), { recursive: true });
    const filtre = process.env.DURUM ? new RegExp(process.env.DURUM) : null;
    for (const [durum, kayit0, yap, bekle] of DURUMLAR.filter(([ad]) => !filtre || filtre.test(ad))) {
      const kayit = { ...kayit0, 'dk-lite-dil': dil };
      if (process.env.YAZI) kayit['dk-lite-ayarlar'] = JSON.stringify({ ...JSON.parse(kayit['dk-lite-ayarlar'] || '{}'), yaziBoyu: process.env.YAZI });
      const sayfa = await tarayici.newPage({ viewport: { width: boyut.width, height: boyut.height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      const hatalar = [];
      sayfa.on('pageerror', (e) => hatalar.push(e.message));
      await sayfa.goto(ADRES);
      await sayfa.evaluate((k) => {
        localStorage.clear();
        for (const [a, d] of Object.entries(k)) localStorage.setItem(a, d);
      }, kayit);
      await sayfa.reload();
      await sayfa.waitForTimeout(500);
      if (yap) await sayfa.evaluate(`(() => { const o = window.dkLite; ${yap}; })()`);
      await sayfa.waitForTimeout(bekle);
      // 2.0.0: Kâğıt alttan çıkarken ölçülmez; çıkışı bitene kadar (en çok 2 sn) beklenir.
      await sayfa.waitForFunction(() => !document.getAnimations().some((a) => a.animationName === 'kagit-cik' && a.playState === 'running'), null, { timeout: 2000 }).catch(() => {});
      const sorunlar = [...hatalar.map((h) => `sayfa hatası: ${h}`), ...(await sayfa.evaluate(olc))];
      await sayfa.screenshot({ path: path.join(CIKTI, klasor, `${durum}.png`) });
      toplam += sorunlar.length;
      rapor.push(`${klasor} ${durum}: ${sorunlar.length ? sorunlar.length + ' sorun' : 'temiz'}`);
      for (const s of sorunlar) rapor.push(`    - ${s}`);
      await sayfa.close();
    }
  }
  // Ana ekranın resimleri gelmezse (Kemal, 30 Aralık 2026): arkadan oyun ekranı görünmez, kırık resim simgesi çıkmaz.
  // Resim istekleri engellenerek üç genişlikte bakılır (telefon, tablet, bilgisayar); geniş ekranın resmi tek başına
  // gelmezse dar resim gelir. BOYUT ve DIL'den bağımsız, Türkçe bir kez çalışır (DURUM verilmişse adı uyarsa).
  const resimsizFiltre = process.env.DURUM ? new RegExp(process.env.DURUM) : null;
  if (DILLER.includes('tr')) for (const [durum, engel] of [['giris-resimsiz', /gorseller\/(liman|ada-|logo-)/], ['giris-genis-resimsiz', /gorseller\/liman-tam/]]) {
    if (resimsizFiltre && !resimsizFiltre.test(durum)) continue;
    for (const [en, boy] of [[390, 844], [820, 1180], [1366, 768]]) {
      const klasor = `${en}x${boy}`;
      fs.mkdirSync(path.join(CIKTI, klasor), { recursive: true });
      const baglam = await tarayici.newContext({ viewport: { width: en, height: boy }, deviceScaleFactor: 1, isMobile: en < 1000, hasTouch: en < 1000 });
      const sayfa = await baglam.newPage();
      const hatalar = [];
      sayfa.on('pageerror', (e) => hatalar.push(e.message));
      await sayfa.route(engel, (r) => r.abort());
      await sayfa.goto(ADRES);
      await sayfa.evaluate((k) => { localStorage.clear(); for (const [a, d] of Object.entries(k)) localStorage.setItem(a, d); }, { ...kayitKur(), 'dk-lite-dil': 'tr' });
      await sayfa.reload();
      await sayfa.waitForTimeout(1500);
      const sorunlar = [...hatalar.map((h) => `sayfa hatası: ${h}`), ...(await sayfa.evaluate((genisYalniz) => {
        const s = [];
        const gorunur = (el) => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.display === 'none' || c.visibility === 'hidden' || Number(c.opacity) < 0.05) return false; } const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
        // Kırık resim simgesi: ana ekranda yüklenememiş ama görünen resim.
        for (const r of document.querySelectorAll('#giris img')) if (gorunur(r) && r.complete && r.naturalWidth === 0) s.push(`kırık resim görünüyor: ${r.currentSrc || r.src}`);
        // Oyun ekranı görünmesin: ekranı baştan sona kaplayan, zemini saydam olmayan bir giriş katmanı olmalı.
        const opak = [...document.querySelectorAll('#giris, #giris .giris-arka')].some((el) => {
          const r = el.getBoundingClientRect();
          const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
          const alfa = m ? (m[1].split(',').length > 3 ? Number(m[1].split(',')[3]) : 1) : 0;
          return gorunur(el) && alfa >= 1 && r.left <= 0 && r.top <= 0 && r.right >= innerWidth && r.bottom >= innerHeight;
        });
        if (!opak) s.push('giriş katmanının düz zemini ekranı kaplamıyor: arkadan oyun ekranı görünür');
        for (const [x, y] of [[4, 4], [innerWidth - 4, 4], [4, innerHeight - 4], [innerWidth - 4, innerHeight - 4], [innerWidth / 2, innerHeight / 2]]) {
          // Katmanlar dokunuşa kapalı olduğu için (pointer-events: none) ölçerken açılır: en üstteki öğe giriş ekranının olmalı.
          for (const k of document.querySelectorAll('#giris .giris-arka, #giris .giris-golge')) k.style.pointerEvents = 'auto';
          const el = document.elementFromPoint(x, y);
          if (!el || !el.closest('#giris')) s.push(`(${Math.round(x)}, ${Math.round(y)}) noktasında giriş ekranı değil oyun ekranı üstte`);
        }
        const liman = document.querySelector('#giris .giris-arka img');
        // Yalnız geniş resim engellenince dar resim gelmiş olmalı; hepsi engellenince resim gizli olmalı.
        if (genisYalniz && !(liman && gorunur(liman) && liman.naturalWidth > 0)) s.push('geniş ekranın resmi gelmeyince dar resim denenmedi');
        if (!genisYalniz && liman && gorunur(liman)) s.push('gelmeyen liman resmi gizlenmedi');
        return s;
      }, durum === 'giris-genis-resimsiz'))];
      await sayfa.screenshot({ path: path.join(CIKTI, klasor, `${durum}.png`) });
      toplam += sorunlar.length;
      rapor.push(`${klasor} ${durum}: ${sorunlar.length ? sorunlar.length + ' sorun' : 'temiz'}`);
      for (const x of sorunlar) rapor.push(`    - ${x}`);
      await baglam.close();
    }
  }
  await tarayici.close();
  const yazi = rapor.join('\n') + `\n\nToplam sorun: ${toplam}\n`;
  fs.writeFileSync(path.join(CIKTI, 'rapor.txt'), yazi);
  console.log(yazi);
  process.exit(toplam > 0 ? 1 : 0);
})();
