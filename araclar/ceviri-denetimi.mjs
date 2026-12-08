// Eksik İngilizce çeviri denetimi (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65).
// Oyunda yazılar t('Türkçe metin') ile gelir; anahtar Türkçe metnin kendisidir ve İngilizcesi
// src/dil.ts'teki EN sözlüğünde durur. Çeviri eksikse oyun İngilizcede sessizce Türkçeyi gösterir;
// bu denetim derlemeden önce bunu yakalar (npm run build önce çalıştırır; eksik varsa derleme durur).
// Neye bakar:
//   1. src/ altındaki kodda t('...') ile yazılmış her Türkçe metin (değişkenli olanlar hariç),
//   2. t() ile çevrilen ama koddan değil veriden gelen adlar: ürün, tema, kostüm adları
//      (oyun-ayarlari.json), özel günlerin adları, rozet adları, yardımcı adları, bozulma
//      yazıları, takvimdeki gün kısaltmaları; etkinlik temalarının adları ayrı sözlükte,
//   3. Hakkında metinleri (src/veri/hukuki.json): her sayfanın Türkçesi ve İngilizcesi aynı
//      yapıda mı (başlık, bölüm ve paragraf sayısı), boş metin var mı.
// Çalıştırma: node araclar/ceviri-denetimi.mjs   (sorun yoksa "Çeviriler tamam" yazar)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const oku = (y) => readFileSync(join(KOK, y), 'utf8');

// Tırnak içindeki yazıyı JavaScript'in okuduğu gibi çözer ('\'' gibi kaçışlar).
const coz = (ham) => {
  const tirnak = ham[0];
  const ic = ham.slice(1, -1);
  if (tirnak === '`') return ic.replace(/\\`/g, '`').replace(/\\\\/g, '\\');
  return JSON.parse('"' + ic.replace(/\\'/g, "'").replace(/(?<!\\)"/g, '\\"') + '"');
};
const YAZI = String.raw`'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\`(?:\\.|[^\`\\])*\``;

// Sözlükler: dil.ts'teki EN ve EN_ETKINLIK_TEMASI.
const dil = oku('src/dil.ts');
function sozluk(ad) {
  const bas = dil.indexOf(`const ${ad}: Record<string, string> = {`);
  if (bas < 0) throw new Error(`dil.ts: ${ad} sözlüğü bulunamadı`);
  const son = dil.indexOf('\n};', bas);
  const anahtarlar = new Set();
  const satirRe = new RegExp(`^\\s*(${YAZI})\\s*:`, 'gm');
  for (const m of dil.slice(bas, son).matchAll(satirRe)) anahtarlar.add(coz(m[1]));
  return anahtarlar;
}
const EN = sozluk('EN');
const EN_TEMA = sozluk('EN_ETKINLIK_TEMASI');

const eksik = new Map(); // metin -> ilk görüldüğü yer
const bak = (metin, yer, sozlukSet = EN) => {
  if (!metin || !/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(metin)) return; // yalnız sayı / simge
  if (!sozlukSet.has(metin) && !eksik.has(metin)) eksik.set(metin, yer);
};

// 1. Koddaki t('...') çağrıları.
function dosyalar(klasor) {
  const liste = [];
  for (const ad of readdirSync(klasor)) {
    const yol = join(klasor, ad);
    if (statSync(yol).isDirectory()) liste.push(...dosyalar(yol));
    else if (/\.ts$/.test(ad)) liste.push(yol);
  }
  return liste;
}
const cagri = new RegExp(String.raw`(?<![\w.$])t\(\s*(${YAZI})`, 'g');
let sayi = 0;
for (const yol of dosyalar(join(KOK, 'src'))) {
  if (yol.endsWith('dil.ts')) continue;
  const metin = readFileSync(yol, 'utf8');
  for (const m of metin.matchAll(cagri)) {
    if (m[1].startsWith('`') && m[1].includes('${')) continue; // değişkenli yazı: denetlenemez
    const satir = metin.slice(0, m.index).split('\n').length;
    bak(coz(m[1]), `${relative(KOK, yol)}:${satir}`);
    sayi++;
  }
}

// 2. Veriden gelen adlar.
const ayar = JSON.parse(oku('src/veri/oyun-ayarlari.json'));
for (const u of ayar.urunler ?? []) bak(u.ad, 'oyun-ayarlari.json → urunler');
for (const x of ayar.magaza?.temalar ?? []) bak(x.ad, 'oyun-ayarlari.json → magaza.temalar');
for (const x of ayar.magaza?.kostumler ?? []) bak(x.ad, 'oyun-ayarlari.json → magaza.kostumler');
for (const x of ayar.takvim?.gunler ?? []) bak(x.ad, 'oyun-ayarlari.json → takvim.gunler');
for (const x of ayar.takvim?.etkinlikTemalari ?? []) bak(x.ad, 'oyun-ayarlari.json → takvim.etkinlikTemalari (EN_ETKINLIK_TEMASI)', EN_TEMA);
sayi += (ayar.urunler?.length ?? 0) + (ayar.takvim?.gunler?.length ?? 0);
// Koddaki listeler: ad / yazi / kisa alanları ve yardımcı adları, gün kısaltmaları.
const ayarlarTs = oku('src/ayarlar.ts');
const bolum = (kaynak, bas) => {
  const i = kaynak.indexOf(bas);
  if (i < 0) throw new Error(`bulunamadı: ${bas}`);
  return kaynak.slice(i, kaynak.indexOf('];', i) + 2 || kaynak.indexOf('};', i) + 2);
};
for (const [bas, alan] of [
  ['export const ROZETLER', /\bad:\s*('(?:\\.|[^'\\])*')/g],
  ['export const ERIME_BICIMLERI', /\b(?:yazi|kisa):\s*('(?:\\.|[^'\\])*')/g],
]) {
  for (const m of bolum(ayarlarTs, bas).matchAll(alan)) bak(coz(m[1]), `src/ayarlar.ts → ${bas.split(' ').pop()}`);
}
{
  const i = ayarlarTs.indexOf('export const YARDIMCI_ADLARI');
  const p = ayarlarTs.slice(i, ayarlarTs.indexOf('};', i));
  for (const m of p.matchAll(/:\s*('(?:\\.|[^'\\])*')/g)) bak(coz(m[1]), 'src/ayarlar.ts → YARDIMCI_ADLARI');
}
{
  const oyun = oku('src/oyun.ts');
  const m = oyun.match(/const GUN_KISA = \[([^\]]*)\]/);
  if (!m) throw new Error('src/oyun.ts: GUN_KISA bulunamadı');
  for (const g of m[1].matchAll(/'([^']*)'/g)) bak(g[1], 'src/oyun.ts → GUN_KISA');
}

// 3. Hakkında metinleri: iki dil aynı yapıda mı.
const yapiSorunlari = [];
const hukuki = JSON.parse(oku('src/veri/hukuki.json'));
for (const [id, s] of Object.entries(hukuki.sayfalar)) {
  const tr = s.tr, en = s.en;
  if (!tr || !en) { yapiSorunlari.push(`${id}: ${!tr ? 'Türkçesi' : 'İngilizcesi'} yok`); continue; }
  if (!tr.baslik || !en.baslik) yapiSorunlari.push(`${id}: başlık boş`);
  if (!!tr.taslak !== !!en.taslak) yapiSorunlari.push(`${id}: "taslak" işareti bir dilde var, ötekinde yok`);
  if (!!tr.not !== !!en.not) yapiSorunlari.push(`${id}: alt not bir dilde var, ötekinde yok`);
  if (tr.bolumler.length !== en.bolumler.length) yapiSorunlari.push(`${id}: bölüm sayısı farklı (${tr.bolumler.length} / ${en.bolumler.length})`);
  tr.bolumler.forEach((b, i) => {
    const e = en.bolumler[i];
    if (!e) return;
    if (!b.baslik || !e.baslik) yapiSorunlari.push(`${id} bölüm ${i + 1}: başlık boş`);
    if (b.paragraflar.length !== e.paragraflar.length) yapiSorunlari.push(`${id} bölüm ${i + 1} (${b.baslik}): paragraf sayısı farklı (${b.paragraflar.length} / ${e.paragraflar.length})`);
    [...b.paragraflar, ...e.paragraflar].forEach((p) => { if (!p || !p.trim()) yapiSorunlari.push(`${id} bölüm ${i + 1}: boş paragraf`); });
  });
}

if (eksik.size || yapiSorunlari.length) {
  if (eksik.size) {
    console.error(`İngilizcesi eksik ${eksik.size} yazı var (src/dil.ts → EN sözlüğüne ekleyin):`);
    for (const [m, yer] of eksik) console.error(`  - "${m}"  (${yer})`);
  }
  if (yapiSorunlari.length) {
    console.error(`Hakkında metinlerinde (src/veri/hukuki.json) ${yapiSorunlari.length} sorun:`);
    for (const s of yapiSorunlari) console.error('  - ' + s);
  }
  process.exit(1);
}
console.log(`Çeviriler tamam (${sayi} yazı denetlendi).`);
