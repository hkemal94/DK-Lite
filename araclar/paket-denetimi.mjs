// Derlenen pakete (dist/) girmemesi ve girmesi gerekenler (24 Aralık 2026; tasarım belgesi 1.18). Her derlemenin sonunda çalışır:
//   1. İç not yok: ayar dosyalarındaki "aciklama", "durum", "not" yazıları, "DENEME", "[Kemal]", "tasarım belgesi", kişi adı
//      (vite.config.ts → icNotlariCikar). Veri sorumlusunun adı hukuki metinlerde geçer, sayılmaz.
//   2. Eski tarayıcı uyarısı yerinde: index.html oyundan önce bakar, uyarı sayfası eski yazımla kalmış.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(KOK, 'dist');
const oku = (yol) => readFileSync(join(KOK, yol), 'utf8');
const sorunlar = [];

function dosyalar(klasor) {
  return readdirSync(klasor).flatMap((ad) => {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) return dosyalar(yol);
    return /\.(js|html|css|json|webmanifest|svg|txt)$/.test(ad) ? [yol] : [];
  });
}

// Kaynaktaki notların kendisi de aranır: yeni bir not başka sözle yazılsa da yakalansın.
const notlar = [];
JSON.parse(oku('src/veri/oyun-ayarlari.json'), (ad, x) => {
  if (['aciklama', 'durum', 'not'].includes(ad) && typeof x === 'string' && x.length > 12) notlar.push(x.slice(0, 40));
  return x;
});
notlar.push(JSON.parse(oku('src/veri/hukuki.json')).aciklama.slice(0, 40));
if (notlar.length < 10) sorunlar.push('ayar dosyasında not bulunamadı; bu denetim boşa çalışıyor');
const kacis = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ARANAN = new RegExp(`${notlar.map(kacis).join('|')}|DENEME|YER TUTUCU|tasarım belgesi|Kemal(?! Gündoğdu)`, 'g');
for (const yol of dosyalar(DIST)) {
  const ic = readFileSync(yol, 'utf8');
  for (const m of ic.matchAll(ARANAN))
    sorunlar.push(`iç not pakette: ${yol.slice(KOK.length + 1)}: …${ic.slice(Math.max(0, m.index - 20), m.index + 50).replace(/\s+/g, ' ')}…`);
}

const giris = readFileSync(join(DIST, 'index.html'), 'utf8');
const bakis = giris.indexOf("location.replace('tarayici-guncelle.html')");
if (bakis < 0 || !/<body>\s*<script>/.test(giris)) sorunlar.push('index.html: eski tarayıcı bakışı yok');
const uyari = readFileSync(join(DIST, 'tarayici-guncelle.html'), 'utf8');
const betik = uyari.split('<script>')[1] ?? '';
if (!betik || /=>|`|\b(const|let|class|async)\b|\?\.|\?\?/.test(betik)) sorunlar.push('tarayici-guncelle.html: betik eski yazımla değil');

if (sorunlar.length) {
  console.error(`paket-denetimi: ${sorunlar.length} sorun\n  ` + sorunlar.slice(0, 20).join('\n  '));
  process.exit(1);
}
console.log('Pakette iç not yok; eski tarayıcı uyarısı yerinde');
