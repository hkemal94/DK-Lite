// Mağaza derlemesinde gizli deneme girişi kalmış mı (Kemal, 10 Aralık 2026: "gizli deneme anahtarı
// kapalı test sürümünde de olmasın"; iki aşamalı giriş 13 Aralık 2026). `npm run build:magaza`
// derledikten sonra çalışır: dist/ içindeki dosyalarda deneme kodu, kod alanı ya da Sürüm sayfası
// kalmışsa hata verir ve derleme başarısız sayılır. Ayrıntı: docs/deneme-girisi.md.
// Başka oyuna taşırken: KOD_DOSYASI ve ARANANLAR o oyuna göre değişir.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(KOK, 'dist');
const KOD_DOSYASI = 'src/ayarlar.ts';

const kaynak = readFileSync(join(KOK, KOD_DOSYASI), 'utf8');
const kod = kaynak.match(/export const DENEME_KODU\s*=\s*'([^']+)'/)?.[1];
if (!kod) {
  console.error(`deneme-denetimi: ${KOD_DOSYASI} içinde DENEME_KODU bulunamadı`);
  process.exit(1);
}
// Pakette bulunmaması gerekenler: kodun kendisi ve girişin ekrandaki parçalarının kimlikleri.
const ARANANLAR = [`"${kod}"`, `'${kod}'`, `\`${kod}\``, 'deneme-kodu-dugme', 'deneme-kodu-ac', 'surum-kutu'];
// Ekran denetimi kapısı ("?denetim" adresi, src/denetim.ts; 14 Aralık 2026): mağaza paketinde olmamalı.
const KAPI_ARANANLAR = ['"denetim"', "'denetim'", '`denetim`', '.dkLite='];

function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.(js|html|css)$/.test(ad)) liste.push(yol);
  }
  return liste;
}

const bulunan = [];
const kapi = [];
for (const yol of dosyalar(DIST)) {
  const ic = readFileSync(yol, 'utf8');
  for (const a of ARANANLAR) if (ic.includes(a)) bulunan.push(`${yol.slice(KOK.length + 1)}: ${a}`);
  for (const a of KAPI_ARANANLAR) if (ic.includes(a)) kapi.push(`${yol.slice(KOK.length + 1)}: ${a}`);
}
if (bulunan.length) console.error('deneme-denetimi: mağaza paketinde gizli deneme girişi kalmış:\n  ' + bulunan.join('\n  '));
if (kapi.length) console.error('deneme-denetimi: mağaza paketinde ekran denetimi kapısı kalmış:\n  ' + kapi.join('\n  '));
if (bulunan.length || kapi.length) process.exit(1);
console.log('Mağaza paketinde deneme girişi ve ekran denetimi kapısı yok');
