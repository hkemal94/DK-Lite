// Ödüllü reklam kimlikleri doğru pakette mi (tasarım belgesi 0.81; docs/magaza/admob-adimlari.md).
// Kural: geliştirmede ve web'de Google'ın test reklam birimi; gerçek AdMob kimlikleri yalnız mağaza
// paketinde (.env.magaza, `npm run build:magaza`). Derlemeden sonra dist/ içine bakar:
//   node araclar/reklam-denetimi.mjs web     → gerçek yayıncı kimliği hiç olmamalı
//   node araclar/reklam-denetimi.mjs magaza  → dört gerçek birim olmalı; test birimi, test yayıncısı
//                                              ve onay formu deneme ayarları (AB taklidi) olmamalı
//   node araclar/reklam-denetimi.mjs ios-deneme → iPhone'un gerçek kimlikleri gelene kadar (docs/ios.md): yalnız Google'ın
//                                              iPhone test birimi olmalı; Android'in gerçek kimliği olmamalı
// Sorun varsa hata verir, derleme başarısız sayılır.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(KOK, 'dist');
const tur = process.argv[2];
if (!['web', 'magaza', 'ios-deneme'].includes(tur)) {
  console.error('reklam-denetimi: "web", "magaza" ya da "ios-deneme" yazılmalı');
  process.exit(1);
}

// Gerçek kimlikler .env.magaza'dan okunur (tek yer).
const env = Object.fromEntries(
  readFileSync(join(KOK, '.env.magaza'), 'utf8')
    .split('\n')
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith('#') && s.includes('='))
    .map((s) => [s.slice(0, s.indexOf('=')), s.slice(s.indexOf('=') + 1)]),
);
const BIRIM_ADLARI = ['VITE_ADMOB_ODUL_YARDIMCI', 'VITE_ADMOB_ODUL_PARA', 'VITE_ADMOB_ODUL_CAN', 'VITE_ADMOB_ODUL_EK_HAMLE'];
const gercekBirimler = BIRIM_ADLARI.map((a) => env[a]);
const sorunlar = [];
if (gercekBirimler.some((b) => !/^ca-app-pub-\d+\/\d+$/.test(b ?? ''))) sorunlar.push('.env.magaza: dört reklam biriminden biri eksik ya da biçimi yanlış');
const gercekYayinci = (gercekBirimler[0] ?? '').match(/ca-app-pub-(\d+)\//)?.[1] ?? '';
const TEST_YAYINCI = '3940256099942544'; // Google'ın test yayıncısı (test uygulama ve birim kimlikleri)

function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.(js|html|css|json)$/.test(ad)) liste.push(yol);
  }
  return liste;
}
const hepsi = dosyalar(DIST).map((yol) => ({ yol: yol.slice(KOK.length + 1), ic: readFileSync(yol, 'utf8') }));
const bul = (aranan) => hepsi.filter((d) => d.ic.includes(aranan)).map((d) => d.yol);

if (tur !== 'magaza') {
  if (gercekYayinci && bul(gercekYayinci).length) sorunlar.push(`${tur} paketinde gerçek AdMob kimliği var: ${bul(gercekYayinci).join(', ')}`);
  if (tur === 'ios-deneme') {
    if (!bul(`${TEST_YAYINCI}/1712485313`).length) sorunlar.push('iPhone paketinde Google\'ın iPhone test birimi yok');
    if (bul(`${TEST_YAYINCI}/5224354917`).length) sorunlar.push('iPhone paketinde Android\'in test birimi var');
  }
} else {
  for (const [i, b] of gercekBirimler.entries()) if (b && !bul(b).length) sorunlar.push(`mağaza paketinde ${BIRIM_ADLARI[i]} (${b}) yok`);
  if (bul(TEST_YAYINCI).length) sorunlar.push(`mağaza paketinde Google'ın test reklam kimliği var: ${bul(TEST_YAYINCI).join(', ')}`);
  for (const a of ['debugGeography', 'testDeviceIdentifiers', 'resetConsentInfo('])
    if (bul(a).filter((y) => !/web-[\w-]+\.js$/.test(y)).length) sorunlar.push(`mağaza paketinde onay formu deneme ayarı var: ${a}`);
}

if (sorunlar.length) {
  console.error('reklam-denetimi:\n  ' + sorunlar.join('\n  '));
  process.exit(1);
}
console.log(tur !== 'magaza' ? `${tur === 'web' ? 'Web' : 'iPhone (DENEME reklamlı)'} paketinde gerçek reklam kimliği yok` : 'Mağaza paketinde dört gerçek reklam birimi var; test kimliği ve onay deneme ayarı yok');
