// Görünmeyen etiket denetimi (Kemal, 1 Aralık 2026). Ekran okuyucunun okuduğu ve
// parmak bekleyince çıkan yazılar (aria-label, title, alt, placeholder, aria-description ...)
// ekranda görünmez; koda gömülü kalırsa İngilizcede de Türkçe okunur. Bu denetim src/
// altındaki kodda bu yazılara doğrudan yazılmış metin arar; metin t('...') ile dil.ts'ten
// gelmeli. npm run build bunu önce çalıştırır; bulursa derleme durur.
// Özel adlar (dükkânın, oyunun adı) çevrilmez: o satırın sonuna "// özel ad" yazılır.
// Ayrıca (Kemal, 1 Aralık 2026): src/dil.ts ve çevirilerdeki (src/ceviri/*.ts; 15 Aralık 2026) ekran yazılarında "[YER TUTUCU" ya da
// "[PLACEHOLDER" kalmışsa açık bir uyarı yazar; bu uyarı derlemeyi durdurmaz.
// Çalıştırma: node araclar/etiket-denetimi.mjs   (sorun yoksa "Etiketler temiz" yazar)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const ETIKETLER = 'aria-label|aria-description|aria-roledescription|aria-valuetext|aria-placeholder|title|alt|placeholder';
const HARF = /[A-Za-zÇĞİÖŞÜçğıöşüâîû]/;

function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.(ts|js)$/.test(ad)) liste.push(yol);
  }
  return liste;
}

// Yazının içindeki ${...} parçalarını ve t('...') çağrılarını çıkarır; geriye harf kalırsa gömülü metindir.
const temizle = (s) =>
  s.replace(/\$\{[^}]*\}/g, '').replace(/\bt\(\s*(['"`])(?:\\.|(?!\1).)*\1/g, 't(');
const gomuluMetin = (s) => {
  const yazilar = temizle(s).match(/(['"`])(?:\\.|(?!\1).)*\1/g) ?? [];
  return yazilar.find((y) => HARF.test(y.slice(1, -1)));
};

const ATAMA = new RegExp(`setAttribute\\(\\s*['"](?:${ETIKETLER})['"]\\s*,(.*)$|\\.(?:title|alt|placeholder|ariaLabel|ariaDescription)\\s*=(?!=)(.*)$`);
const HTML = new RegExp(`(?:^|[\\s<])(?:${ETIKETLER})="([^"]*)"`, 'g');

const sorunlar = [];
for (const yol of dosyalar(join(KOK, 'src'))) {
  if (yol.endsWith('dil.ts')) continue;
  readFileSync(yol, 'utf8').split('\n').forEach((satir, i) => {
    if (/\/\/\s*özel ad/.test(satir) || /^\s*\/\//.test(satir)) return;
    const yer = `${relative(KOK, yol)}:${i + 1}`;
    const m = satir.match(ATAMA);
    if (m) {
      const y = gomuluMetin(m[1] ?? m[2] ?? '');
      if (y) sorunlar.push(`${yer}: ${y}`);
    }
    for (const h of satir.matchAll(HTML)) {
      if (HARF.test(temizle(h[1]))) sorunlar.push(`${yer}: "${h[1]}"`);
    }
  });
}

// Yer tutucu uyarısı: ekrana yer tutucu sızmasın (yorum satırlarına bakılmaz).
const DIL_DOSYALARI = process.env.DIL_DOSYASI
  ? [process.env.DIL_DOSYASI]
  : [join(KOK, 'src/dil.ts'), ...readdirSync(join(KOK, 'src/ceviri')).filter((ad) => ad.endsWith('.ts')).map((ad) => join(KOK, 'src/ceviri', ad))];
const yerTutucular = [];
for (const DIL of DIL_DOSYALARI) readFileSync(DIL, 'utf8').split('\n').forEach((satir, i) => {
  if (/^\s*\/\//.test(satir)) return;
  if (/\[(YER TUTUCU|PLACEHOLDER)/i.test(satir)) yerTutucular.push(`${relative(KOK, DIL)}:${i + 1}: ${satir.trim()}`);
});
if (yerTutucular.length) {
  console.warn(`UYARI: ekran yazılarında ${yerTutucular.length} yer tutucu var (oyuna böyle çıkar; derleme durmadı):`);
  for (const y of yerTutucular) console.warn('  - ' + y);
} else {
  console.log('Yer tutucu yok.');
}

if (sorunlar.length) {
  console.error(`Koda gömülü ${sorunlar.length} görünmeyen etiket var (dil.ts'e taşıyıp t('...') ile alın):`);
  for (const s of sorunlar) console.error('  - ' + s);
  process.exit(1);
}
console.log('Etiketler temiz.');
