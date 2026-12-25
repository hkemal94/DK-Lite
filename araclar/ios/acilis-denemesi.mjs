// Oyunu çalışan iPhone simülatöründe dener (docs/ios.md). Simülatörü ve derlenmiş oyunu .github/workflows/ios-denemesi.yml hazırlar.
//   node araclar/ios/acilis-denemesi.mjs <xctestrun dosyası> <simülatör kimliği> <çıktı klasörü>
// Sırayla: ilk açılış ve dokunuşla giriş, Türkçe telefon, internetsiz açılış, art arda açılışlarda ilk dokunuş, bir bölüm (arka plan, yan çevirme), reklam ve ödül.
// Biri tutmazsa çıkış kodu 1. Çıkış kodu 3: oyunda hata yok ama Google reklam vermedi; bu da geçmiş sayılmaz.
import { appendFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import AYAR from './deneme-ayari.mjs';
import { bekle, calistir, denemeKur, internet, parmagiBaslat, parmak } from './ortak.mjs';

const [XCTESTRUN, CIHAZ, KLASOR = 'cikti'] = process.argv.slice(2);
const CIKTI = resolve(KLASOR);
mkdirSync(CIKTI, { recursive: true });
const d = denemeKur(AYAR, CIHAZ, CIKTI);
const ozet = [];
const ILK_DOKUNUS = 10;
const surucu = await parmagiBaslat(XCTESTRUN, CIHAZ, CIKTI);

// Bir adım: içindeki hata yazılır, ekranı ve günlüğü saklanır.
async function adim(ad, is) {
  const once = d.hatalar.length;
  let sonuc;
  try {
    sonuc = await is();
  } catch (e) {
    d.sorun(e.message);
    try {
      d.goruntu(`${ad.replace(/[^\wçğıöşü]+/gi, '-')}-hata`);
      d.yaz(`${ad.replace(/[^\wçğıöşü]+/gi, '-')}-hata.txt`, `${await d.ustEkran()}\n${await d.ekranAgaci()}`);
    } catch (h) {
      console.log(`hata ekranı alınamadı: ${h.message}`);
    }
    d.gunlukBak();
  }
  const cokme = await d.cokmeBak();
  if (cokme) d.sorun(cokme);
  ozet.push([ad, d.hatalar.length > once ? 'HATA' : sonuc === 'reklam-yok' ? 'Google reklam vermedi; ödül akışı DENENMEDİ' : 'temiz']);
  return sonuc;
}

async function acilis(ad, sn, ek, yazilar = AYAR.girisYazilari) {
  await d.ac(ad, sn, ek);
  const s = await d.sayfa();
  const yazi = await s.oku('document.body.innerText');
  const eksik = yazilar.filter((y) => !yazi.includes(y));
  d.goruntu(ad);
  const { uyari } = await parmak('/uyari');
  if (uyari) d.sorun(`iPhone bir pencere açtı: "${uyari}"`); // izin sorusu istenmiyor
  if (eksik.length) d.sorun(`giriş ekranında yazmıyor: ${eksik.join(', ')}`);
  return s;
}

await adim('ilk açılış, dokunuşla giriş', async () => {
  const s = await acilis('1-ilk-acilis', 15);
  if (!(await s.dokunOlana(AYAR.ilkDugme, AYAR.ilkDugmeSonra, 5))) throw new Error('ilk dokunuş işlemedi');
  await bekle(1);
  d.goruntu('1-dokununca');
  // Kendi parçalarımız cevap veriyor mu; oyunun sesi başkasının müziğini kesmeyen türde mi.
  const p = await s.oku(`(async () => ({ muzik: (await Capacitor.nativePromise('MuzikBilgisi', 'caliyorMu', {})).caliyor, titresim: await Capacitor.nativePromise('Titresim', 'cal', { desen: [18, 30, 28] }).then(() => true), ses: navigator.audioSession?.type ?? 'yok' }))()`);
  console.log(`başka müzik ${p.muzik}; titreşim parçası ${p.titresim ? 'cevap verdi' : 'yok'}; ses türü ${p.ses}`);
  if (p.muzik !== false || !p.titresim) d.sorun(`iPhone parçaları cevap vermedi: ${JSON.stringify(p)}`);
  if (p.ses !== 'ambient') d.sorun(`oyunun ses türü "${p.ses}", beklenen "ambient"`);
  // Çentik ve alttaki çizgi.
  const g = await s.oku(`(() => { const b = getComputedStyle(document.body); const ust = parseFloat(b.paddingTop), alt = parseFloat(b.paddingBottom);
    return { ust, alt, en: innerWidth, boy: innerHeight, ekran: screen.height, tasan: ${JSON.stringify(AYAR.guvenliDugmeler)}.filter((q) => { const r = document.querySelector(q)?.getBoundingClientRect(); return !r || r.top < ust || r.bottom > innerHeight - alt || r.left < 0 || r.right > innerWidth; }) }; })()`);
  console.log(`ekran ${g.en}x${g.boy}, üstte ${g.ust}, altta ${g.alt} piksel güvenli pay`);
  if (g.boy !== g.ekran) d.sorun(`oyun ekranı doldurmuyor: ${g.boy}, ekran ${g.ekran}`);
  if (g.tasan.length) d.sorun(`çentiğin ya da alt çizginin altında kalan düğme: ${g.tasan.join(', ')}`);
  d.gunlukBak();
});
await adim('ikinci açılış, telefon Türkçe', async () => {
  const s = await acilis('2-turkce-acilis', 10, ['-AppleLanguages', '(tr)', '-AppleLocale', 'tr_TR'], []);
  if (!(await s.oku(AYAR.turkceMi))) d.sorun(`Türkçe telefonda oyun Türkçe açılmadı: ${await s.oku('navigator.language')}`);
  d.gunlukBak();
});
await adim('internetsiz açılış', async () => {
  await internet(false);
  try {
    await acilis('3-internetsiz', 10);
    d.gunlukBak();
  } finally {
    await internet(true);
  }
});
// Oyuncunun ilk dokunuşu her açılışta işlemeli: hata yalnız bazı açılışlarda çıkar (25 Aralık 2026: 32 açılışın 5'inde ilk
// dokunuş boşa gitti; src/main.ts → IPHONE). Açılıştan hemen sonra, simülatör en meşgulken dokunulur.
if (!d.hatalar.length) await adim(`ilk dokunuş, ${ILK_DOKUNUS} açılış`, async () => {
  let bos = 0;
  await (await d.sayfa()).oku(AYAR.ilkDugmeyiGeriGetir);
  for (let i = 1; i <= ILK_DOKUNUS; i++) {
    await parmak('/ana'); // kayıt diske yazılsın
    await bekle(5);
    await d.ac(`ilk-dokunus-${i}`, 2);
    const s = await d.sayfa();
    if (!(await s.dokunOlana(AYAR.ilkDugme, AYAR.ilkDugmeSonra, 5))) bos++;
    await s.oku(AYAR.ilkDugmeyiGeriGetir);
  }
  if (bos) d.sorun(`${ILK_DOKUNUS} açılışın ${bos} tanesinde ilk dokunuş boşa gitti`);
  d.gunlukBak();
});
if (AYAR.oyun && !d.hatalar.length) await adim('bir bölüm; arka plan, yan çevirme', async () => (await import(AYAR.oyun)).default(d));
let reklam = null;
if (AYAR.reklam && !d.hatalar.length) reklam = await adim('reklam ve ödül', async () => (await import(AYAR.reklam)).default(d, { ucak: (ac) => internet(!ac) }));
else if (AYAR.reklam) ozet.push(['reklam ve ödül', 'denenmedi (öncesi geçmedi)']);

// Denemenin gözü: önce oyunun sayfası, sonra oyunun kendisi bilerek çökertilir; ikisi de görülmeli. Görülmezse yukarıdaki
// "temiz"lerin anlamı yoktur.
if (!d.hatalar.length) {
  await d.ac('goz', 5);
  const gozler = [
    ['sayfa', () => calistir('pkill', ['-ABRT', '-f', 'RuntimeRoot/.*com.apple.WebKit.WebContent'])],
    ['oyun', () => process.kill(d.surec(), 'SIGABRT')],
  ];
  for (const [ne, cokert] of gozler) {
    const once = await d.cokmeBak();
    cokert();
    let goruldu = '';
    for (let i = 0; i < 20 && !(goruldu = await d.cokmeBak()); i++) await bekle(1);
    console.log(`bilerek çökertme (${ne}): önce "${once || 'sağlam'}", sonra "${goruldu || 'görülmedi'}"`);
    if (once && ne === 'sayfa') d.sorun(`çökertmeden önce: ${once}`);
    if (!goruldu || goruldu === once) d.sorun(`bilerek çökertme görülmedi (${ne}); deneme çökmeyi göremiyor`);
  }
  ozet.push(['deneme çökmeyi görüyor mu', d.hatalar.length ? 'HAYIR' : 'evet']);
}
await parmak('/son').catch(() => {});
await Promise.race([new Promise((r) => surucu.on('exit', r)), bekle(30)]);
surucu.kill();

const tablo = ozet.map(([a, s]) => `| ${a} | ${s} |`).join('\n');
console.log(tablo);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${process.env.DENEME_ADI ?? 'iPhone simülatörü'}\n\n| Adım | Sonuç |\n|---|---|\n${tablo}\n\n${d.hatalar.map((h) => `- ${h}`).join('\n')}\n`);
if (d.hatalar.length) process.exit(1);
if (reklam === 'reklam-yok') {
  console.log('::error::Google reklam vermedi: ödül akışı denenemedi, sonuç geçmiş sayılmaz. Bir süre sonra yeniden çalıştır.');
  process.exit(3);
}
process.exit(0);
