// Kayıt geçişi denetimi (30 Aralık 2026; 1200 bölüm güncellemesi, tasarım belgesi 1.28).
// 1.0.5'te (600 bölüm) yazılmış kayıtlar yeni kodla okununca oyuncu bir şey kaybediyor mu? Oyunun kendi kayıt kodunu
// (src/kayit.ts, src/koleksiyon.ts) sahte bir telefon belleğiyle çalıştırır ve her durumda beklenenle karşılaştırır:
//   - ilerleme ve yıldızlar aynı, kayıt yeni bölüm sayısına uzuyor,
//   - yıldız kilidinde bekleyen oyuncunun kaldığı bölüm aynı,
//   - altın aynı; kartını almış oyuncuya aynı otuzluk için ikinci kez altın verilmiyor; verilmemiş otuzluk bir kez veriliyor,
//   - kazanılmış rozetler (kalkan "lokasyon-tam" dahil) kayıtta duruyor,
//   - 600'ü bitirmiş kayıt 601'e geçiyor, Sürekli Mod kaydı (süren seri, rekor) hata vermeden ve silinmeden duruyor,
//   - bozuk ve sınır dışı kayıt oyunu düşürmüyor,
//   - geri dönüş: yeni sürümün yazdığı kayıt 1.0.5'in okuma koduyla hatasız okunuyor (bilinen kayıp aşağıda yazılı).
// Çalıştırma: node araclar/kayit-gecisi-denetimi.mjs   (derlemeden önce kendiliğinden; sorun varsa çıkış kodu 1)
import { build } from 'vite';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const ESKI_SAYI = 600; // 1.0.5'in bölüm sayısı
const gecici = mkdtempSync(join(tmpdir(), 'dkl-kayit-'));
const sorunlar = [];
let denetlenen = 0;
const esit = (durum, ne, bulunan, beklenen) => {
  denetlenen++;
  if (JSON.stringify(bulunan) !== JSON.stringify(beklenen)) sorunlar.push(`${durum}: ${ne} ${JSON.stringify(bulunan)}, beklenen ${JSON.stringify(beklenen)}`);
};

// Sahte telefon belleği (window.localStorage).
function bellekKur(baslangic) {
  const m = new Map(Object.entries(baslangic));
  globalThis.window = {
    localStorage: {
      getItem: (a) => (m.has(a) ? m.get(a) : null),
      setItem: (a, d) => void m.set(a, String(d)),
      removeItem: (a) => void m.delete(a),
    },
  };
  return m;
}
const yildizDizisi = (uzunluk, kadar, yildiz) => Array.from({ length: uzunluk }, (_, i) => (i < kadar ? yildiz : 0));
const topla = (d) => d.reduce((a, y) => a + y, 0);

// 1.0.5'in okuma kodunun kopyası (ana dal c6b208e, src/kayit.ts 20–37. satırlar; BOLUM_SAYISI = 600). Geri dönüş
// denetimi için burada durur; oyunun kodu değildir, değiştirilmez.
function eskiSurumOku(metin) {
  const k = { acik: 1, yildizlar: new Array(ESKI_SAYI).fill(0) };
  const ham = JSON.parse(metin);
  if (!ham || typeof ham !== 'object') return k;
  if (typeof ham.acik === 'number' && Number.isFinite(ham.acik)) k.acik = Math.min(ESKI_SAYI, Math.max(1, Math.floor(ham.acik)));
  if (Array.isArray(ham.yildizlar)) {
    for (let i = 0; i < ESKI_SAYI; i++) {
      const y = ham.yildizlar[i];
      if (typeof y === 'number' && Number.isFinite(y)) k.yildizlar[i] = Math.min(3, Math.max(0, Math.floor(y)));
    }
  }
  while (k.acik < ESKI_SAYI && k.yildizlar[k.acik - 1] > 0) k.acik++;
  return k;
}

try {
  const giris = join(gecici, 'giris.ts');
  const yol = (d) => JSON.stringify(join(KOK, d));
  writeFileSync(
    giris,
    `export { kayitOku, kayitYaz, bolumKazanildi, hepsiBitti, sonsuzOku } from ${yol('src/kayit.ts')};\n` +
      `export { koleksiyon, otuzlukOdulVer } from ${yol('src/koleksiyon.ts')};\n` +
      `export { BOLUM_SAYISI, KART_PARASI, SAYFADA_BOLUM } from ${yol('src/ayarlar.ts')};\n`,
  );
  bellekKur({});
  await build({
    root: KOK,
    logLevel: 'silent',
    configFile: false,
    build: { lib: { entry: giris, formats: ['es'], fileName: 'giris' }, outDir: join(gecici, 'cikti'), emptyOutDir: true, minify: false },
  });
  // Her durum oyunun kodunu baştan yükler (kayıt bellekte tutulduğu için).
  let sira = 0;
  const yukle = () => import(`${pathToFileURL(join(gecici, 'cikti/giris.js')).href}?d=${sira++}`);
  const kol = (ek = {}) => JSON.stringify({ para: 500, temalar: ['mor', 'gece'], tema: 'gece', kostumler: ['klasik'], kostum: 'klasik', rozetler: ['ilk-adim'], musteri: 321, enUzunSeri: 4, gunlukSeri: 2, eskiYildizParasi: true, kartlar: [], ...ek });

  // 1) Yeni oyuncu: hiç kayıt yok.
  {
    bellekKur({});
    const o = await yukle();
    const k = o.kayitOku();
    esit('yeni oyuncu', 'kalınan bölüm', k.acik, 1);
    esit('yeni oyuncu', 'yıldız dizisinin boyu', k.yildizlar.length, o.BOLUM_SAYISI);
    esit('yeni oyuncu', 'otuzluk ödülü', o.otuzlukOdulVer(k.yildizlar), 0);
    esit('yeni oyuncu', 'bölüm sayısı', o.BOLUM_SAYISI, 1200);
  }

  // 2) Yıldız kilidinde bekleyen: ilk 30 bölüm 2 yıldızla bitmiş (60 yıldız; eski kilit 75 isterdi), kartı alınmış.
  {
    const m = bellekKur({ 'dk-lite-kayit': JSON.stringify({ acik: 31, yildizlar: yildizDizisi(ESKI_SAYI, 30, 2) }), 'dk-lite-koleksiyon': kol({ kartlar: [0] }) });
    const o = await yukle();
    const k = o.kayitOku();
    esit('kilitte bekleyen', 'kalınan bölüm', k.acik, 31);
    esit('kilitte bekleyen', 'toplam yıldız', topla(k.yildizlar), 60);
    esit('kilitte bekleyen', 'yıldız dizisinin boyu', k.yildizlar.length, 1200);
    esit('kilitte bekleyen', 'otuzluk ödülü (kartı alınmış otuzluk ikinci kez verilmez)', o.otuzlukOdulVer(k.yildizlar), 0);
    esit('kilitte bekleyen', 'altın', o.koleksiyon().para, 500);
    esit('kilitte bekleyen', 'verilmiş otuzluklar', o.koleksiyon().kartlar, [0]);
    // 31'i kazanır: kayıt 1200'lük yazılır, 32 açılır.
    const y = o.bolumKazanildi(k, 31, 3);
    esit('kilitte bekleyen', '31 kazanılınca kalınan bölüm', y.acik, 32);
    esit('kilitte bekleyen', 'yazılan kaydın boyu', JSON.parse(m.get('dk-lite-kayit')).yildizlar.length, 1200);
  }

  // 3) Otuzluğu bitmiş ama ödülü işlenmemiş kayıt: bir kez verilir, ikincide verilmez.
  {
    bellekKur({ 'dk-lite-kayit': JSON.stringify({ acik: 61, yildizlar: yildizDizisi(ESKI_SAYI, 60, 3) }), 'dk-lite-koleksiyon': kol({ kartlar: [0] }) });
    const o = await yukle();
    const k = o.kayitOku();
    esit('ödülü bekleyen otuzluk', 'ilk çağrıda verilen', o.otuzlukOdulVer(k.yildizlar), o.KART_PARASI);
    esit('ödülü bekleyen otuzluk', 'ikinci çağrıda verilen', o.otuzlukOdulVer(k.yildizlar), 0);
    esit('ödülü bekleyen otuzluk', 'altın', o.koleksiyon().para, 500 + o.KART_PARASI);
    esit('ödülü bekleyen otuzluk', 'verilmiş otuzluklar', o.koleksiyon().kartlar, [0, 1]);
    esit('ödülü bekleyen otuzluk', 'kayda yazılan altın', JSON.parse(globalThis.window.localStorage.getItem('dk-lite-koleksiyon')).para, 500 + o.KART_PARASI);
  }

  // 4) 599'u bitirmiş, 600'de duran.
  {
    bellekKur({ 'dk-lite-kayit': JSON.stringify({ acik: 600, yildizlar: yildizDizisi(ESKI_SAYI, 599, 3) }), 'dk-lite-koleksiyon': kol({ kartlar: Array.from({ length: 19 }, (_, i) => i) }) });
    const o = await yukle();
    const k = o.kayitOku();
    esit('600\'de duran', 'kalınan bölüm', k.acik, 600);
    esit('600\'de duran', 'toplam yıldız', topla(k.yildizlar), 599 * 3);
    esit('600\'de duran', 'bütün bölümler bitti mi', o.hepsiBitti(k), false);
    esit('600\'de duran', 'otuzluk ödülü', o.otuzlukOdulVer(k.yildizlar), 0);
    const y = o.bolumKazanildi(k, 600, 3);
    esit('600\'de duran', '600 kazanılınca kalınan bölüm', y.acik, 601);
    esit('600\'de duran', '600 kazanılınca 20. otuzluğun ödülü', o.otuzlukOdulVer(y.yildizlar), o.KART_PARASI);
  }

  // 5) 600'ün hepsini bitirmiş, 20 kartı ve "lokasyon-tam" rozeti olan, Sürekli Mod'da süren serisi ve rekoru olan kayıt.
  {
    const sonsuz = JSON.stringify({ asama: 7, seriPuani: 12345, seriTohumu: 987654321, enIyiSeri: 9, enIyiPuan: 23456 });
    const m = bellekKur({
      'dk-lite-kayit': JSON.stringify({ acik: 600, yildizlar: yildizDizisi(ESKI_SAYI, 600, 3) }),
      'dk-lite-koleksiyon': kol({ para: 4321, kartlar: Array.from({ length: 20 }, (_, i) => i), rozetler: ['ilk-adim', 'lokasyon-tam', 'urun-hepsi'] }),
      'dk-lite-sonsuz': sonsuz,
    });
    const o = await yukle();
    const k = o.kayitOku();
    esit('600\'ü bitirmiş', 'kalınan bölüm', k.acik, 601);
    esit('600\'ü bitirmiş', 'toplam yıldız', topla(k.yildizlar), 1800);
    esit('600\'ü bitirmiş', 'bütün bölümler bitti mi (Sürekli Mod 1200 bitince açılır)', o.hepsiBitti(k), false);
    esit('600\'ü bitirmiş', 'otuzluk ödülü (20 kartı alınmış)', o.otuzlukOdulVer(k.yildizlar), 0);
    esit('600\'ü bitirmiş', 'altın', o.koleksiyon().para, 4321);
    // 2.0.0: eski rozet kayıtta durur; yeni takımdaki karşılığı (urun-hepsi → urun-altin) açık gelir, ödülü verilmez
    // (araclar/gecis-denetimi.mjs). Para aşağıda aynı kalmalı.
    esit('600\'ü bitirmiş', 'rozetler', o.koleksiyon().rozetler, ['ilk-adim', 'lokasyon-tam', 'urun-hepsi', 'urun-altin']);
    esit('600\'ü bitirmiş', 'tema', o.koleksiyon().tema, 'gece');
    esit('600\'ü bitirmiş', 'sayaçlar', [o.koleksiyon().musteri, o.koleksiyon().enUzunSeri], [321, 4]);
    esit('600\'ü bitirmiş', 'Sürekli Mod kaydı (dokunulmadan)', m.get('dk-lite-sonsuz'), sonsuz);
    const s = o.sonsuzOku();
    esit('600\'ü bitirmiş', 'Sürekli Mod kaydı okununca', [s.asama, s.seriPuani, s.seriTohumu, s.enIyiSeri, s.enIyiPuan], [7, 12345, 987654321, 9, 23456]);
    esit('600\'ü bitirmiş', 'Sürekli Mod kaydı (okunduktan sonra)', m.get('dk-lite-sonsuz'), sonsuz);
  }

  // 6) Bozuk kayıt ve sınır dışı değerler: oyun düşmez.
  {
    bellekKur({ 'dk-lite-kayit': '{bozuk', 'dk-lite-koleksiyon': 'x', 'dk-lite-sonsuz': '[' });
    const o = await yukle();
    const k = o.kayitOku();
    esit('bozuk kayıt', 'kalınan bölüm', k.acik, 1);
    esit('bozuk kayıt', 'altın', o.koleksiyon().para, 0);
    esit('bozuk kayıt', 'Sürekli Mod aşaması', o.sonsuzOku().asama, 1);
    bellekKur({ 'dk-lite-kayit': JSON.stringify({ acik: 99999, yildizlar: [7, -1, 2.9, 'x', null, ...new Array(2000).fill(3)] }) });
    const o2 = await yukle();
    const k2 = o2.kayitOku();
    esit('sınır dışı kayıt', 'kalınan bölüm', k2.acik, 1200);
    esit('sınır dışı kayıt', 'yıldız dizisinin boyu', k2.yildizlar.length, 1200);
    esit('sınır dışı kayıt', 'ilk beş yıldız', k2.yildizlar.slice(0, 5), [3, 0, 2, 0, 0]);
  }

  // 7) Geri dönüş: yeni sürümde 700'e gelmiş oyuncunun kaydı 1.0.5'in okuma koduyla.
  //    Beklenen ve BİLİNEN kayıp: eski kod yalnız ilk 600 bölümü tanır; kalınan bölüm 600 görünür, 601 sonrası yıldızlar
  //    eski sürüm kaydı yeniden yazarsa silinir. Play'de eski sürüm yenisinin üstüne kurulamaz; yol yalnız web'de,
  //    eski sayfa önbellekten açılırsa var. Buradaki şart: eski kod hata vermesin, ilk 600 bölümün yıldızı aynı kalsın.
  {
    const m = bellekKur({ 'dk-lite-kayit': JSON.stringify({ acik: 600, yildizlar: yildizDizisi(ESKI_SAYI, 600, 2) }) });
    const o = await yukle();
    let k = o.kayitOku();
    for (let no = 601; no <= 699; no++) k = o.bolumKazanildi(k, no, 3);
    esit('geri dönüş', 'yeni sürümde kalınan bölüm', k.acik, 700);
    let eski = null;
    try {
      eski = eskiSurumOku(m.get('dk-lite-kayit'));
    } catch (e) {
      sorunlar.push(`geri dönüş: 1.0.5'in okuma kodu hata verdi: ${e.message}`);
    }
    if (eski) {
      esit('geri dönüş', '1.0.5\'te kalınan bölüm', eski.acik, 600);
      esit('geri dönüş', '1.0.5\'te ilk 600 bölümün yıldızı', topla(eski.yildizlar), 1200);
      // Eski sürüm kaydı yazıp yeni sürüme dönülürse: ilk 600 durur, kalınan bölüm 601'den sürer.
      bellekKur({ 'dk-lite-kayit': JSON.stringify(eski) });
      const o3 = await yukle();
      const k3 = o3.kayitOku();
      esit('geri dönüş', 'yeniden yeni sürümde kalınan bölüm', k3.acik, 601);
      esit('geri dönüş', 'yeniden yeni sürümde ilk 600 bölümün yıldızı', topla(k3.yildizlar), 1200);
    }
  }

  if (sorunlar.length) {
    console.error(`Kayıt geçişi: ${sorunlar.length} sorun:\n- ${sorunlar.join('\n- ')}`);
    process.exitCode = 1;
  } else console.log(`Kayıt geçişi temiz (${denetlenen} denetim: ilerleme, yıldız, altın, otuzluk ödülü, rozet, Sürekli Mod kaydı, bozuk kayıt, geri dönüş).`);
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
