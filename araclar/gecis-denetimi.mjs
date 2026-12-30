// Kayıt geçişi denetimi (2.0.0; Kemal, 30 Aralık 2026; tasarım belgesi 2.00).
// 1.0.x kaydı 2.0.0'da açılınca ne olur: renkler (Krem, Mor, Koyu mor) ve eski temalar. Oyunun kendi kodunu kurar
// (src/koleksiyon.ts) ve sahte bir telefon kaydıyla dener; ekran açmaz.
// Rozetler (24 rozet: hedef, ödül, eski 12 rozetin karşılığı, ödülün ikilenmemesi) ve etkinlik takvimi de burada.
// Bakılanlar: yeni oyuncu · eski oyuncu, başlangıç teması seçili · başka tema seçili · Gece sahibi · etkinlik teması
// seçili · geçiş iki kez çalışınca aynı sonuç · bozuk ve eksik alanlar · koleksiyon kaydı hiç yazılmamış eski oyuncu.
// Çalıştırma: node araclar/gecis-denetimi.mjs   (sorun varsa çıkış kodu 1; npm run denetimler de çalıştırır)
import { build } from 'vite';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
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
    build: { lib: { entry: { koleksiyon: join(KOK, 'src/koleksiyon.ts'), ayTemasi: join(KOK, 'src/ayTemasi.ts'), etkinlik: join(KOK, 'src/etkinlik.ts'), rozet: join(KOK, 'src/rozet.ts') }, formats: ['es'] }, outDir: gecici, emptyOutDir: true, minify: false },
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

  // ---------- 24 rozet (2.0.0) ----------
  const rz = await modul('rozet');
  const say = (ek = {}) => ({ bolum: 0, musteri: 0, yildiz: 0, ustuste: 0, urun: 9, urunToplam: 35, gun: 0, temiz: 0, etkinlik: 0, ...ek });
  esit(rz.YENI_ROZETLER.length, 24, 'rozet sayısı');
  // Onaylı hedefler ve ödüller.
  const HEDEF = { bolum: [30, 300, 1200], musteri: [100, 1000, 10000], yildiz: [10, 50, 300], ustuste: [5, 10, 25], urun: [10, 25, 35], gun: [7, 30, 100], temiz: [1, 10, 50], etkinlik: [1, 3, 7] };
  const KADEME = ['bronz', 'gumus', 'altin'];
  let toplamPara = 0;
  for (const [konu, h] of Object.entries(HEDEF)) KADEME.forEach((kd, i) => {
    const id = `${konu}-${kd}`;
    esit(rz.rozetHedefi(id, 35), h[i], `${id} hedefi`);
    bekle(!rz.rozetTamam(id, say({ [konu]: h[i] - 1 })) && rz.rozetTamam(id, say({ [konu]: h[i] })), `${id}: hedefin bir eksiğinde kapalı, hedefte açık olmalı`);
    esit(rz.rozetOdulu(id), [{ para: 100 }, { para: 200, yardimci: true }, { para: 300, can: true }][i], `${id} ödülü`);
    toplamPara += rz.rozetOdulu(id).para;
    bekle(rz.rozetAdi(id, 35).length > 3 && !rz.rozetAdi(id, 35).includes('{'), `${id} adı boş ya da yer tutuculu`);
    bekle(existsSync(join(KOK, 'public', rz.rozetResmi(id))), `${id} resmi yok: public/${rz.rozetResmi(id)}`);
  });
  esit(toplamPara, 4800, '24 rozetin toplam altını');
  // "Hepsi" ürün sayısını koddan okur: 10 ürün eklenince hedef 45; bölümün altını oyundaki bölüm sayısına bakmaz.
  esit([rz.rozetHedefi('urun-altin', 45), rz.rozetTamam('urun-altin', say({ urun: 35, urunToplam: 45 })), rz.rozetTamam('urun-altin', say({ urun: 45, urunToplam: 45 }))], [45, false, true], 'ürünün altını bütün ürünler');
  esit(rz.rozetHedefi('bolum-altin', 45), 1200, 'bölümün altını 1200');
  // Eski oyuncu: karşılığı olan 10 rozet açık gelir, hiçbiri silinmez, iki kez çalışınca aynı.
  const ESKI12 = ['ilk-adim', 'musteri-100', 'musteri-1000', 'yildiz3-10', 'yildiz3-50', 'seri-5', 'seri-10', 'lokasyon-tam', 'urun-10', 'urun-hepsi', 'gunluk-7', 'kusursuz'];
  const gecen = rz.rozetGecisi(ESKI12);
  esit(gecen, [...ESKI12, 'musteri-bronz', 'musteri-gumus', 'yildiz-bronz', 'yildiz-gumus', 'ustuste-bronz', 'ustuste-gumus', 'urun-bronz', 'urun-altin', 'gun-bronz', 'temiz-bronz'], 'eski 12 rozetin geçişi');
  esit(rz.rozetGecisi(gecen), gecen, 'rozet geçişi iki kez çalışınca aynı');
  esit(rz.rozetGecisi(['ilk-adim', 'lokasyon-tam']), ['ilk-adim', 'lokasyon-tam'], 'karşılığı olmayan iki rozet olduğu gibi kalır');
  esit(rz.rozetGecisi([]), [], 'rozetsiz kayıt');
  // Kayıttan geçince de aynı (koleksiyonCoz), ikinci açılışta değişmez.
  k = iki({ rozetler: ['musteri-100', 'kusursuz', 'ilk-adim'], musteri: 400, tema: 'mor', temalar: ['mor'] }, true, 'eski rozetli kayıt');
  esit(k.rozetler, ['musteri-100', 'kusursuz', 'ilk-adim', 'musteri-bronz', 'temiz-bronz'], 'kayıttaki eski rozetlerin karşılığı açılır');
  esit([k.gunSerisi, k.gunSerisiEnCok, k.gunSerisiGunu, k.temizBolum], [0, 0, '', 0], 'art arda gün ve boşa topsuz bölüm sayacı sıfırdan başlar');
  // Ödül iki kez verilmez: karşılığı açık gelen rozet "yeni kazanılan" sayılmaz; sayısı dolmuş yeni rozet sayılır.
  const eskiOyuncu = say({ bolum: 40, musteri: 1500, yildiz: 60, ustuste: 12, urun: 35, gun: 0, temiz: 0 });
  esit(rz.yeniKazanilanlar(gecen, eskiOyuncu), ['bolum-bronz', 'urun-gumus'], 'eski oyuncunun ilk açılışta ödülüyle gelen rozetleri');
  esit(rz.yeniKazanilanlar([...gecen, 'bolum-bronz', 'urun-gumus'], eskiOyuncu), [], 'ikinci bakışta yeni rozet yok (ödül ikilenmez)');
  // 7 gün ve boşa topsuz bronzu olanın bronzu durur; gümüş için sayaç sıfırdan başlar.
  bekle(gecen.includes('gun-bronz') && gecen.includes('temiz-bronz') && !rz.rozetTamam('gun-gumus', eskiOyuncu) && !rz.rozetTamam('temiz-gumus', eskiOyuncu), 'gün ve boşa topsuz: bronz durur, gümüş sıfırdan');
  // "Bütün ürünler" rozetini kazanmış olan, 10 ürün eklenince altını kaybetmez ve ikinci kez ödül almaz.
  const urunEklendi = say({ urun: 35, urunToplam: 45 });
  bekle(gecen.includes('urun-altin') && !rz.yeniKazanilanlar(gecen, urunEklendi).includes('urun-altin'), 'bütün ürünler: altın kalır, ödülü ikinci kez verilmez');
  // Yeni oyuncu: hiçbir rozet hazır gelmez.
  esit(rz.yeniKazanilanlar([], say()), [], 'yeni oyuncuda hazır rozet yok');
  // Bozuk sayaç çökmez, rozet vermez.
  esit(rz.yeniKazanilanlar([], say({ musteri: NaN, bolum: undefined, urunToplam: 0, urun: 0 })), [], 'bozuk sayaç rozet vermez');
  // Art arda gün: dünden sonra bugün artar; aynı gün ve geri alınan tarih saymaz; gün kaçınca 1'den; en uzun seri durur.
  const g = { gunSerisi: 0, gunSerisiEnCok: 0, gunSerisiGunu: '' };
  const adim = (gun) => { rz.gunSerisiIsle(g, gun); return [g.gunSerisi, g.gunSerisiEnCok]; };
  esit(adim('2026-12-30'), [1, 1], 'gün serisi: ilk gün');
  esit(adim('2026-12-30'), [1, 1], 'gün serisi: aynı gün ikinci kez sayılmaz');
  esit(adim('2026-12-31'), [2, 2], 'gün serisi: ertesi gün');
  esit(adim('2027-01-01'), [3, 3], 'gün serisi: yıl dönümü');
  esit(adim('2026-12-25'), [3, 3], 'gün serisi: geri alınan tarih sayılmaz');
  esit(adim('2027-01-03'), [1, 3], 'gün serisi: gün kaçınca 1, en uzun seri durur');
  esit(adim('bozuk'), [1, 3], 'gün serisi: bozuk tarih sayılmaz');
  g.gunSerisiGunu = 'bozuk'; esit(adim('2027-03-01'), [1, 3], 'gün serisi: kayıttaki bozuk tarih çökmez');
  esit(adim('2027-03-02'), [2, 3], 'gün serisi: ay başı');
  // Etkinlik rozeti toplam sayar: yıllar birikir, Ramazan ve Kurban ayrı, yarım kalan sayılmaz, kalkan etkinlikten tamamlanan sayılır.
  telefon({ 'dk-lite-etkinlik': JSON.stringify({ 'yilbasi-2027-01-01': 5, 'yilbasi-2028-01-01': 5, 'ramazan-bayrami-2027-03-09': 5, 'kurban-bayrami-2027-05-16': 5, 'anneler-gunu-2027-05-09': 4, 'surek-gelenegi-2026-12-01': 5, bozuk: 'x' }) });
  esit(etk.tamamlananEtkinlikSayisi(), 5, 'tamamlanan etkinlik sayısı');
  telefon({});
  esit(etk.tamamlananEtkinlikSayisi(), 0, 'etkinlik kaydı yokken 0');
} finally {
  rmSync(gecici, { recursive: true, force: true });
}

if (sorunlar.length) {
  console.error(`Kayıt geçişinde ${sorunlar.length} sorun var:`);
  for (const s of sorunlar) console.error('  - ' + s);
  process.exit(1);
}
console.log(`Kayıt geçişi temiz (${sayi} deneme): renkler ve eski temalar, etkinlik takvimi, 24 rozet.`);
