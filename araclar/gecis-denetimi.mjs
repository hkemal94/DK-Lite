// Kayıt geçişi denetimi (2.0.0; Kemal, 30 Aralık 2026; tasarım belgesi 2.00).
// 1.0.x kaydı 2.0.0'da açılınca ne olur: renkler (Krem, Mor, Koyu mor) ve eski temalar. Oyunun kendi kodunu kurar
// (src/koleksiyon.ts) ve sahte bir telefon kaydıyla dener; ekran açmaz.
// Bakılanlar: yeni oyuncu · eski oyuncu, başlangıç teması seçili · başka tema seçili · Gece sahibi · etkinlik teması
// seçili · geçiş iki kez çalışınca aynı sonuç · bozuk ve eksik alanlar · koleksiyon kaydı hiç yazılmamış eski oyuncu.
// Çalıştırma: node araclar/gecis-denetimi.mjs   (sorun varsa çıkış kodu 1; npm run denetimler de çalıştırır)
import { build } from 'vite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const gecici = mkdtempSync(join(tmpdir(), 'dkl-gecis-'));
const sorunlar = [];
let sayi = 0;
const bekle = (kosul, yazi) => { sayi++; if (!kosul) sorunlar.push(yazi); };
const esit = (a, b, yazi) => bekle(isDeepStrictEqual(a, b), `${yazi}: beklenen ${JSON.stringify(b)}, gelen ${JSON.stringify(a)}`);

// Sahte telefon kaydı (localStorage). `bozuk`: yazma hata verir (saklama kapalı tarayıcı).
function telefon(ilk = {}, bozuk = false) {
  const d = new Map(Object.entries(ilk));
  globalThis.window = {
    localStorage: {
      getItem: (a) => (d.has(a) ? d.get(a) : null),
      setItem: (a, v) => { if (bozuk) throw new Error('saklanamadı'); d.set(a, String(v)); },
      removeItem: (a) => d.delete(a),
    },
  };
  return d;
}

try {
  telefon();
  await build({
    root: KOK,
    logLevel: 'silent',
    configFile: false,
    build: { lib: { entry: { koleksiyon: join(KOK, 'src/koleksiyon.ts'), ayTemasi: join(KOK, 'src/ayTemasi.ts'), etkinlik: join(KOK, 'src/etkinlik.ts') }, formats: ['es'] }, outDir: gecici, emptyOutDir: true, minify: false },
  });
  let n = 0;
  // Her çağrı oyunu baştan açmak gibidir (bellekteki kayıt sıfırlanır).
  const ac = () => import(pathToFileURL(join(gecici, 'koleksiyon.js')).href + `?n=${n++}`);
  const { koleksiyonCoz: coz, KAYIT_SURUMU } = await ac();
  const KREM = 'renk-krem', MOR = 'renk-mor', KOYU = 'renk-koyu-mor';
  const iki = (ham, eski, ad) => {
    const bir = coz(ham, eski);
    const tekrar = coz(JSON.parse(JSON.stringify(bir)), eski);
    esit(tekrar, bir, `${ad}: geçiş iki kez çalışınca aynı sonuç`);
    return bir;
  };

  // ---------- Renkler ----------
  // 1. Yeni oyuncu: yalnız Krem, Krem seçili; eski tema yok, hediye yok.
  let k = iki(null, false, 'yeni oyuncu');
  esit(k.temalar, [KREM], 'yeni oyuncu: temalar');
  esit(k.tema, KREM, 'yeni oyuncu: seçili');
  esit(k.surum, KAYIT_SURUMU, 'yeni oyuncu: sürüm');

  // 2. Eski oyuncu, başlangıç teması (Dükkân) seçili: seçili değişmez, Krem açık, Mor hediye, Koyu mor yok.
  k = iki({ para: 340, temalar: ['mor'], tema: 'mor', kostumler: ['klasik'], kostum: 'klasik', rozetler: ['ilk-adim'], musteri: 77, enUzunSeri: 4, gunlukSeri: 3, eskiYildizParasi: true, kartlar: [0] }, true, 'eski oyuncu, Dükkân seçili');
  esit(k.tema, 'mor', 'eski oyuncu, Dükkân seçili: seçili tema değişmez');
  esit(k.temalar, ['mor', KREM, MOR], 'eski oyuncu, Dükkân seçili: temalar');
  esit([k.para, k.musteri, k.enUzunSeri, k.gunlukSeri, k.eskiYildizParasi, k.kartlar, k.rozetler], [340, 77, 4, 3, true, [0], ['ilk-adim']], 'eski oyuncu: öbür alanlar aynı');

  // 3. Eski oyuncu, başka tema seçili: seçili değişmez, aldığı temalar durur.
  k = iki({ para: 10, temalar: ['mor', 'sonbahar', 'deniz'], tema: 'sonbahar' }, true, 'eski oyuncu, Sonbahar seçili');
  esit(k.tema, 'sonbahar', 'eski oyuncu, Sonbahar seçili: seçili tema değişmez');
  esit(k.temalar, ['mor', 'sonbahar', 'deniz', KREM, MOR], 'eski oyuncu, Sonbahar seçili: temalar');

  // 4. Gece sahibi: Koyu mor açık; Gece silinmez, seçiliyse seçili kalır.
  k = iki({ temalar: ['mor', 'gece'], tema: 'gece' }, true, 'Gece sahibi');
  esit(k.temalar, ['mor', 'gece', KREM, MOR, KOYU], 'Gece sahibi: temalar');
  esit(k.tema, 'gece', 'Gece sahibi: seçili tema değişmez');
  k = coz({ temalar: ['mor', 'kis'], tema: 'mor' }, true);
  bekle(!k.temalar.includes(KOYU), 'Gece teması olmayana Koyu mor verilmemeli');

  // 5. Etkinlik teması seçili (kalkan etkinliğin teması da): silinmez, seçili kalır.
  k = iki({ temalar: ['mor', 'etk-yilbasi', 'etk-surek-gelenegi'], tema: 'etk-surek-gelenegi' }, true, 'etkinlik teması seçili');
  esit(k.tema, 'etk-surek-gelenegi', 'kalkan etkinliğin teması seçili kalır');
  esit(k.temalar, ['mor', 'etk-yilbasi', 'etk-surek-gelenegi', KREM, MOR], 'etkinlik temaları silinmez');

  // 6. Geçişi yapılmış kayıt: hediye ikinci kez verilmez, eski başlangıç teması eklenmez.
  k = iki({ surum: 2, temalar: [KREM], tema: KREM, para: 5 }, true, '2.0.0 kaydı');
  esit(k.temalar, [KREM], '2.0.0 oyuncusuna eski tema ve hediye verilmez');
  k = coz({ surum: 2, temalar: [KREM, 'gece'], tema: 'gece' }, true);
  esit(k.temalar, [KREM, 'gece'], '2.0.0 kaydında Gece, Koyu mor\'u ikinci kez açmaz');
  // 2.0.0'da Mor satın alan: sahip, seçili kalır.
  k = iki({ surum: 2, temalar: [KREM, MOR], tema: MOR }, true, '2.0.0, Mor alınmış');
  esit(k.tema, MOR, '2.0.0, Mor seçili kalır');

  // 7. Bozuk ve eksik alanlar: çökmez, anlamlı varsayılan.
  for (const [ad, ham] of [['dizi', []], ['yazı', 'bozuk'], ['sayı', 7], ['boş nesne', {}], ['alanlar null', { para: null, temalar: null, tema: null, kostumler: null, kostum: null, rozetler: null, kartlar: null }],
    ['yanlış türler', { para: '12', temalar: 'mor', tema: 5, kostumler: {}, kostum: [], rozetler: 'x', musteri: NaN, enUzunSeri: -3, gunlukSeri: Infinity, kartlar: ['a', 1.5, 2], surum: 'iki' }]]) {
    k = iki(ham, true, `bozuk kayıt (${ad})`);
    esit(k.tema, 'mor', `bozuk kayıt (${ad}): eski oyuncunun seçili teması eski başlangıç teması`);
    esit(k.temalar, ['mor', KREM, MOR], `bozuk kayıt (${ad}): temalar`);
    bekle(k.para === 0 && k.kostum === 'klasik' && Array.isArray(k.rozetler) && Array.isArray(k.kartlar), `bozuk kayıt (${ad}): öbür alanlar varsayılan`);
  }
  k = iki({ temalar: ['gece', 'gece', 'yok-boyle-tema', 42, null, 'deniz'], tema: 'yok-boyle-tema', para: -50, rozetler: ['a', 'a', 3] }, true, 'bilinmeyen tema');
  esit(k.temalar, ['mor', 'gece', 'deniz', KREM, MOR, KOYU], 'bilinmeyen ve yinelenen tema ayıklanır, eski başlangıç teması eklenir');
  esit(k.tema, 'mor', 'seçili tema bilinmiyorsa eski başlangıç teması');
  esit([k.para, k.rozetler], [0, ['a']], 'eksi para 0 olur, rozet yinelenmez');
  // Sahibi olmadığı tema seçili yazıyorsa seçilmez.
  k = coz({ temalar: ['mor'], tema: 'kis' }, true);
  esit(k.tema, 'mor', 'sahip olunmayan tema seçili olamaz');
  k = coz({ surum: 2, temalar: [KREM], tema: MOR }, true);
  esit(k.tema, KREM, '2.0.0 kaydında sahip olunmayan renk seçili olamaz');

  // ---------- Uçtan uca: telefondaki kayıtla ----------
  const koleksiyonAc = async (ilk, bozuk = false) => { const d = telefon(ilk, bozuk); const m = await ac(); const kol = m.koleksiyon(); return { d, m, kol }; };
  const sakli = (d) => JSON.parse(d.get('dk-lite-koleksiyon') ?? 'null');
  // 8. Yeni oyuncu: ilk açılışta sürüm saklanır; sonra bölüm kaydı oluşsa da eski oyuncu sayılmaz.
  let a = await koleksiyonAc({});
  esit(sakli(a.d)?.surum, KAYIT_SURUMU, 'yeni oyuncu: sürüm ilk açılışta saklanır');
  a.d.set('dk-lite-kayit', JSON.stringify({ acik: 3, yildizlar: [3, 2] }));
  a.d.set('dk-lite-ogretici', '1');
  let b = await koleksiyonAc(Object.fromEntries(a.d));
  esit(b.kol.temalar, [KREM], 'yeni oyuncu ikinci açılışta eski oyuncu sayılmaz');
  // 9. Koleksiyon kaydı hiç yazılmamış eski oyuncu (yalnız bölüm kaydı var): Mor hediye, eski başlangıç teması seçili.
  a = await koleksiyonAc({ 'dk-lite-kayit': JSON.stringify({ acik: 2, yildizlar: [1] }) });
  esit(a.kol.temalar, ['mor', KREM, MOR], 'yalnız bölüm kaydı olan eski oyuncu: temalar');
  esit(a.kol.tema, 'mor', 'yalnız bölüm kaydı olan eski oyuncu: seçili');
  // 10. Eski kayıt: açılışta geçiş saklanır; ikinci açılış aynı kaydı verir, para ve hediye ikilenmez.
  a = await koleksiyonAc({ 'dk-lite-koleksiyon': JSON.stringify({ para: 900, temalar: ['mor', 'gece'], tema: 'gece' }) });
  const ilkSakli = sakli(a.d);
  esit(ilkSakli.temalar, ['mor', 'gece', KREM, MOR, KOYU], 'eski kayıt: geçiş saklanır');
  b = await koleksiyonAc(Object.fromEntries(a.d));
  esit(b.kol, a.kol, 'eski kayıt: ikinci açılış aynı');
  esit(sakli(b.d), ilkSakli, 'eski kayıt: ikinci açılışta saklanan aynı');
  // 11. Bozuk metin (JSON değil): çökmez, eski oyuncu sayılır.
  a = await koleksiyonAc({ 'dk-lite-koleksiyon': '{bozuk' });
  esit(a.kol.temalar, ['mor', KREM, MOR], 'JSON olmayan kayıt: çökmez');
  // 12. Saklama çalışmıyor: çökmez, bellekte sürer.
  a = await koleksiyonAc({}, true);
  esit(a.kol.temalar, [KREM], 'saklama kapalı: çökmez');

  // ---------- Etkinlik takvimi (2.0.0): yalnız Yılbaşı, Sevgililer Günü, Bayram, Anneler Günü ----------
  const modul = (ad) => import(pathToFileURL(join(gecici, `${ad}.js`)).href);
  const ay = await modul('ayTemasi');
  const KALAN = ['yilbasi', 'sevgililer-gunu', 'ramazan-bayrami', 'kurban-bayrami', 'anneler-gunu'];
  bekle(ay.ETKINLIKLER.length > 0 && ay.ETKINLIKLER.every((e) => KALAN.includes(e.tur)), 'takvimde kalkması gereken etkinlik var');
  for (const tur of KALAN) bekle(ay.ETKINLIKLER.some((e) => e.tur === tur), `takvimde ${tur} yok`);
  for (const [gun, tur] of [['2026-12-15', null], ['2026-12-30', 'yilbasi'], ['2027-02-14', 'sevgililer-gunu'], ['2027-03-08', 'ramazan-bayrami'], ['2027-04-23', null], ['2027-05-09', 'anneler-gunu'],
    ['2027-05-17', 'kurban-bayrami'], ['2027-05-19', 'kurban-bayrami'], ['2027-07-01', null], ['2027-08-30', null], ['2027-09-15', null], ['2027-10-29', null], ['2027-11-24', null], ['2027-12-10', null]]) {
    esit(ay.etkinlikBul(gun)?.tur ?? null, tur, `${gun} gününün etkinliği`);
  }
  // Bayram: Ramazan ve Kurban ayrı etkinlik (ayrı sayılır), tek tema.
  const ramazan = ay.ETKINLIKLER.find((e) => e.tur === 'ramazan-bayrami'), kurban = ay.ETKINLIKLER.find((e) => e.tur === 'kurban-bayrami');
  bekle(ramazan.id !== kurban.id, 'Ramazan ve Kurban ayrı etkinlik olmalı');
  esit(kurban.tema, ramazan.tema, 'Ramazan ve Kurban tek tema');
  // Kalkan etkinliğin verisi: kayıt okunur, çökmez; kazanılan tema silinmez.
  esit(ay.etkinlikIdIle('surek-gelenegi-2026-12-01'), null, 'kalkan etkinlik takvimde bulunmaz');
  for (const id of ['etk-surek-gelenegi', 'etk-deniz-senligi', 'etk-cumhuriyet-bayrami', 'etk-kurban-bayrami', 'etk-kadinlar-gunu']) bekle(ay.etkinlikTemasiMi(id) && !!ay.etkinlikTemasi(id)?.ad, `kalkan etkinliğin teması (${id}) tanınmalı`);
  telefon({ 'dk-lite-etkinlik': JSON.stringify({ 'surek-gelenegi-2026-12-01': 5, 'cumhuriyet-bayrami-2026-10-29': 3, 'yilbasi-2027-01-01': 2, bozuk: 'x', eksi: -4, cok: 99 }) });
  const etk = await modul('etkinlik');
  esit([etk.etkinlikKazanilan('surek-gelenegi-2026-12-01'), etk.etkinlikBittiMi('surek-gelenegi-2026-12-01'), etk.etkinlikKazanilan('cumhuriyet-bayrami-2026-10-29'), etk.etkinlikKazanilan('yilbasi-2027-01-01'), etk.etkinlikKazanilan('bozuk'), etk.etkinlikKazanilan('eksi'), etk.etkinlikKazanilan('cok')],
    [5, true, 3, 2, 0, 0, 5], 'kalkan etkinliğin kaydı okunur');
  esit(etk.etkinlikKazanildi('yilbasi-2027-01-01', 3), { ilkKez: true, sonBolum: false }, 'süren etkinlik eski kayıtla ilerler');
  esit(JSON.parse(globalThis.window.localStorage.getItem('dk-lite-etkinlik'))['surek-gelenegi-2026-12-01'], 5, 'kalkan etkinliğin kaydı yazarken silinmez');
  for (const bozuk of ['{bozuk', '[]', '7', 'null']) { telefon({ 'dk-lite-etkinlik': bozuk }); esit(etk.etkinlikKazanilan('yilbasi-2027-01-01'), 0, `bozuk etkinlik kaydı (${bozuk}) çökmez`); }
  // EKLER (rozetler) bu satırın altına gelir.
} finally {
  rmSync(gecici, { recursive: true, force: true });
}

if (sorunlar.length) {
  console.error(`Kayıt geçişinde ${sorunlar.length} sorun var:`);
  for (const s of sorunlar) console.error('  - ' + s);
  process.exit(1);
}
console.log(`Kayıt geçişi temiz (${sayi} deneme): renkler ve eski temalar, etkinlik takvimi.`);
