// Eksik çeviri denetimi (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65; Portekizce 15 Aralık 2026).
// Oyunda yazılar t('Türkçe metin') ile gelir; anahtar Türkçe metnin kendisidir. Çeviriler ayrı dosyalarda:
// İngilizce src/ceviri/en.ts (EN, EN_ETKINLIK_TEMASI), Portekizce (Brezilya) src/ceviri/pt.ts (PT, PT_ETKINLIK_TEMASI).
// Çeviri eksikse oyun o dilde sessizce Türkçeyi gösterir; bu denetim derlemeden önce bunu her dil için yakalar
// (npm run build önce çalıştırır; eksik varsa derleme durur).
// Neye bakar:
//   1. src/ altındaki kodda t('...') ile yazılmış her Türkçe metin (değişkenli olanlar hariç),
//   2. t() ile çevrilen ama koddan değil veriden gelen adlar: ürün, tema, kostüm adları
//      (oyun-ayarlari.json), özel günlerin adları, rozet adları, yardımcı adları, bozulma
//      yazıları, takvimdeki gün kısaltmaları; etkinlik temalarının adları ayrı sözlükte,
//   3. Hakkında metinleri (src/veri/hukuki.json): her sayfanın Türkçesi, İngilizcesi ve Portekizcesi aynı
//      yapıda mı (başlık, bölüm ve paragraf sayısı), boş metin var mı; Google Play sürümünün reklamlı metni
//      ("magaza" bölümü, 15 Aralık 2026) de üç dilde aynı denetimden geçer,
//   4. her çeviride {0}, {1} yer tutucuları Türkçedekiyle aynı mı (eksik ya da fazla yer tutucu yanlış sayı gösterir).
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

// Diller ve sözlükleri: [ad, dosya, genel sözlük, etkinlik teması sözlüğü].
const DILLER = [
  ['İngilizce', 'src/ceviri/en.ts', 'EN', 'EN_ETKINLIK_TEMASI'],
  ['Portekizce', 'src/ceviri/pt.ts', 'PT', 'PT_ETKINLIK_TEMASI'],
];
function sozluk(dosya, ad) {
  const kaynak = oku(dosya);
  const bas = kaynak.indexOf(`export const ${ad}: Record<string, string> = {`);
  if (bas < 0) throw new Error(`${dosya}: ${ad} sözlüğü bulunamadı`);
  const son = kaynak.indexOf('\n};', bas);
  const sozler = new Map();
  const satirRe = new RegExp(`^\\s*(${YAZI})\\s*:\\s*(${YAZI})`, 'gm');
  for (const m of kaynak.slice(bas, son).matchAll(satirRe)) sozler.set(coz(m[1]), coz(m[2]));
  // İki satıra bölünmüş çeviri ('anahtar':\n    'çeviri').
  const ikiSatir = new RegExp(`^\\s*(${YAZI})\\s*:\\s*\\n\\s*(${YAZI})`, 'gm');
  for (const m of kaynak.slice(bas, son).matchAll(ikiSatir)) sozler.set(coz(m[1]), coz(m[2]));
  return sozler;
}
const SOZLUKLER = DILLER.map(([ad, dosya, genel, tema]) => ({ ad, dosya, genel: sozluk(dosya, genel), tema: sozluk(dosya, tema) }));
const EN = SOZLUKLER[0].genel;
const EN_TEMA = SOZLUKLER[0].tema;

// Her metin her dilde aranır; eksik olan dil ve ilk görüldüğü yer yazılır.
const eksik = new Map(); // "dil: metin" -> ilk görüldüğü yer
const bak = (metin, yer, tema = false) => {
  if (!metin || !/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(metin)) return; // yalnız sayı / simge
  for (const d of SOZLUKLER) {
    const anahtar = `${d.ad} (${d.dosya}): "${metin}"`;
    if (!(tema ? d.tema : d.genel).has(metin) && !eksik.has(anahtar)) eksik.set(anahtar, yer);
  }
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
for (const x of ayar.magaza?.eskiTemalar ?? []) bak(x.ad, 'oyun-ayarlari.json → magaza.eskiTemalar');
for (const x of ayar.magaza?.kostumler ?? []) bak(x.ad, 'oyun-ayarlari.json → magaza.kostumler');
for (const x of ayar.takvim?.gunler ?? []) bak(x.ad, 'oyun-ayarlari.json → takvim.gunler');
for (const x of ayar.takvim?.etkinlikTemalari ?? []) bak(x.ad, 'oyun-ayarlari.json → takvim.etkinlikTemalari (etkinlik teması sözlüğü)', true);
sayi += (ayar.urunler?.length ?? 0) + (ayar.takvim?.gunler?.length ?? 0);
// Koddaki listeler: ad / yazi / kisa alanları ve yardımcı adları, gün kısaltmaları.
const ayarlarTs = oku('src/ayarlar.ts');
const bolum = (kaynak, bas) => {
  const i = kaynak.indexOf(bas);
  if (i < 0) throw new Error(`bulunamadı: ${bas}`);
  return kaynak.slice(i, kaynak.indexOf('];', i) + 2 || kaynak.indexOf('};', i) + 2);
};
for (const [bas, alan] of [
  ['export const ESKI_ROZETLER', /\bad:\s*('(?:\\.|[^'\\])*')/g],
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

// 3. Hakkında metinleri: üç dil aynı yapıda mı (Türkçe kaynak; İngilizce ve Portekizce onunla karşılaştırılır).
const yapiSorunlari = [];
const hukuki = JSON.parse(oku('src/veri/hukuki.json'));
const HUKUKI_DILLER = [['en', 'İngilizcesi'], ['pt', 'Portekizcesi']];
// Google Play sürümünün reklamlı metni (sayfanın "magaza" bölümü, 15 Aralık 2026) aynı kurallarla ayrı sayfa gibi denetlenir.
const hukukiSayfalar = Object.entries(hukuki.sayfalar).flatMap(([id, s]) => (s.magaza ? [[id, s], [`${id}/magaza`, s.magaza]] : [[id, s]]));
for (const [id, s] of hukukiSayfalar) {
  const tr = s.tr;
  if (!tr) { yapiSorunlari.push(`${id}: Türkçesi yok`); continue; }
  if (!tr.baslik) yapiSorunlari.push(`${id}: Türkçe başlık boş`);
  for (const [kod, adi] of HUKUKI_DILLER) {
    const en = s[kod];
    if (!en) { yapiSorunlari.push(`${id}: ${adi} yok`); continue; }
    const on = `${id} (${kod})`;
    if (!en.baslik) yapiSorunlari.push(`${on}: başlık boş`);
    if (!!tr.taslak !== !!en.taslak) yapiSorunlari.push(`${on}: "taslak" işareti bir dilde var, ötekinde yok`);
    if (!!tr.not !== !!en.not) yapiSorunlari.push(`${on}: alt not bir dilde var, ötekinde yok`);
    if (tr.bolumler.length !== en.bolumler.length) yapiSorunlari.push(`${on}: bölüm sayısı farklı (${tr.bolumler.length} / ${en.bolumler.length})`);
    tr.bolumler.forEach((b, i) => {
      const e = en.bolumler[i];
      if (!e) return;
      if (!b.baslik || !e.baslik) yapiSorunlari.push(`${on} bölüm ${i + 1}: başlık boş`);
      if (b.paragraflar.length !== e.paragraflar.length) yapiSorunlari.push(`${on} bölüm ${i + 1} (${b.baslik}): paragraf sayısı farklı (${b.paragraflar.length} / ${e.paragraflar.length})`);
      // {veriSorumlusu}, {destek} ve [Kemal …] boşlukları her dilde aynı paragrafta kalmalı.
      b.paragraflar.forEach((p, j) => {
        const q = e.paragraflar[j];
        if (q === undefined) return;
        const isaret = (x) => (x.match(/\{[A-Za-z]+\}|\[Kemal[^\]]*\]/g) ?? []).sort().join(' ');
        if (isaret(p) !== isaret(q)) yapiSorunlari.push(`${on} bölüm ${i + 1} paragraf ${j + 1}: {…} ya da [Kemal …] boşlukları Türkçeyle aynı değil`);
      });
      [...b.paragraflar, ...e.paragraflar].forEach((p) => { if (!p || !p.trim()) yapiSorunlari.push(`${on} bölüm ${i + 1}: boş paragraf`); });
    });
  }
}

// 4. Yer tutucular: çevirideki {0}, {1} … Türkçedekiyle aynı mı.
// {0|tekil|çoğul} (Portekizce) yalnız Türkçede de olan bir sayıya bağlı ve iki sözü dolu olmalı.
const yerTutucular = (x) => [...new Set(x.match(/\{\d+\}/g) ?? [])].sort().join(' ');
const cogulHatasi = (tr, ceviri) =>
  (ceviri.match(/\{[^{}]*\|[^{}]*\}/g) ?? []).some((c) => {
    const m = c.match(/^\{(\d+)\|[^|]+\|[^|]+\}$/);
    return !m || !tr.includes(`{${m[1]}}`);
  });
for (const d of SOZLUKLER) {
  for (const sozler of [d.genel, d.tema]) {
    for (const [tr, ceviri] of sozler) {
      if (yerTutucular(tr) !== yerTutucular(ceviri)) yapiSorunlari.push(`${d.dosya}: "${tr}" çevirisinde {0}, {1} yer tutucuları Türkçeyle aynı değil`);
      if (cogulHatasi(tr, ceviri)) yapiSorunlari.push(`${d.dosya}: "${tr}" çevirisinde {0|tekil|çoğul} yazımı hatalı`);
    }
  }
}
// 5. Her dil İngilizcenin bütün anahtarlarını taşır (İngilizce en eski, en dolu sözlük).
for (const d of SOZLUKLER.slice(1)) {
  for (const k of EN.keys()) if (!d.genel.has(k)) eksik.set(`${d.ad} (${d.dosya}): "${k}"`, 'İngilizcede var');
  for (const k of EN_TEMA.keys()) if (!d.tema.has(k)) eksik.set(`${d.ad} (${d.dosya}, tema): "${k}"`, 'İngilizcede var');
}

if (eksik.size || yapiSorunlari.length) {
  if (eksik.size) {
    console.error(`Çevirisi eksik ${eksik.size} yazı var (ilgili src/ceviri/ dosyasına ekleyin):`);
    for (const [m, yer] of eksik) console.error(`  - ${m}  (${yer})`);
  }
  if (yapiSorunlari.length) {
    console.error(`Hakkında metinlerinde ya da çevirilerde ${yapiSorunlari.length} sorun:`);
    for (const s of yapiSorunlari) console.error('  - ' + s);
  }
  process.exit(1);
}
console.log(`Çeviriler tamam (${sayi} yazı, ${SOZLUKLER.map((d) => d.ad).join(' ve ')} denetlendi).`);
