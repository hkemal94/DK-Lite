// Bant hızı denemesi (Kemal, 10 Aralık 2026: "zorluk için bant hızı da değişsin mi?
// Bant hızlanınca bu oyunda bölüm kolaylaşıyor. → Ayrı bir denemede bakılsın").
//
// Oyunun kodu DEĞİŞMEZ. Betik her bant hızı için oyunun ayrı bir kopyasını derler: derlerken
// yalnız bellekte `src/ayarlar.ts` içindeki BANT_TUR_SANIYE sayısını değiştirir (dosyaya yazmaz),
// çıktıyı geçici bir klasöre koyar. Sonra her kopyayı tarayıcıda zamanlı oto-oyuncuyla oynatır
// (tasarım belgesi 0.74–0.75'teki oyuncunun aynısı: sahte saat, 0,7 sn'de bir dokunuş, istenen topu
// seçer, işe yarar dokunuş yoksa istenen topa en yakın sütunu kazar; yardımcı yok, seri yok,
// bozulma "2 tur"). Aynı bölüm her hızda aynı rastgelelikle (aynı tohum) oynanır.
//
// Kullanım (depo kökünde; playwright ve /usr/bin/google-chrome gerekir):
//   NODE_PATH=/opt/node22/lib/node_modules node araclar/bant-hizi-denemesi.mjs \
//     [--katlar 1,0.8,0.9,1.1,1.25,1.5] [--tekrar 2] [--paralel 3] [--tepki 700] \
//     [--bolumler 11,25,...] [--cikti /tmp/bant-hizi]
// Kat: bandın hızı mevcut hızın katı (1.25 = %25 hızlı; tur süresi 12 / 1.25 sn). Hepsi DENEME.
// Bant hızı eğrisi (tasarım belgesi 0.77; Kemal, 10 Aralık 2026) geldikten sonra:
//   - sayı (ör. 1): bütün bölümlerde sabit o kat (eğri o derlemede düz çizgi olur; "bugünkü sabit hız" = 1),
//   - "egri": ayar dosyasındaki eğri olduğu gibi,
//   - "ad:1=1.2/150=1.1/390=1/600=0.9": denemelik eğri (bölüm=kat noktaları; dosyaya yazılmaz).
// Örnek: --katlar 1,egri,v2:1=1.15/150=1.08/390=1/600=0.95
// Çıktı: <cikti>/sonuc.json (her oyun) ve ekrana özet tablo.

import { build } from 'vite';
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const KOK = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function arg(ad, varsayilan) {
  const i = process.argv.indexOf('--' + ad);
  return i >= 0 ? process.argv[i + 1] : varsayilan;
}

// Örneklem: erken (1–150), orta (151–390), geç (391–600) dilimlerinden 10'ar bölüm, eşit aralıklı.
// Her dilimde çok zor (10'un katı) bölümler de kendiliğinden düşer.
const VARSAYILAN_BOLUMLER = [
  ...Array.from({ length: 10 }, (_, i) => 12 + i * 14), // 12 … 138
  ...Array.from({ length: 10 }, (_, i) => 160 + i * 24), // 160 … 376
  ...Array.from({ length: 10 }, (_, i) => 400 + i * 22), // 400 … 598
];

const katlar = arg('katlar', '1,0.8,0.9,1.1,1.25,1.5').split(',');
const bolumler = arg('bolumler', '') ? arg('bolumler').split(',').map(Number) : VARSAYILAN_BOLUMLER;
const tekrar = Number(arg('tekrar', '2'));
const paralel = Number(arg('paralel', '3'));
const tepki = Number(arg('tepki', '700'));
const cikti = arg('cikti', path.join(os.tmpdir(), 'dk-lite-bant-hizi'));
fs.mkdirSync(cikti, { recursive: true });

// --- 1. Her hız için ayrı derleme (oyunun dosyaları değişmez) ---
const JSON_DOSYASI = path.join(KOK, 'src', 'veri', 'oyun-ayarlari.json');
// Bir --katlar girdisinden derlemede kullanılacak eğri noktaları (null: dosyadaki eğri).
function egriNoktalari(girdi) {
  if (girdi === 'egri') return null;
  if (/^[0-9.]+$/.test(girdi)) return [{ bolum: 1, kat: Number(girdi) }];
  const [, tanim] = girdi.split(':');
  return tanim.split('/').map((p) => { const [b, k] = p.split('='); return { bolum: Number(b), kat: Number(k) }; });
}
const AYAR_DOSYASI = path.join(KOK, 'src', 'ayarlar.ts');
const KALIP = /export const BANT_TUR_SANIYE = (\d+(?:\.\d+)?);/;
const mevcutTur = Number(fs.readFileSync(AYAR_DOSYASI, 'utf8').match(KALIP)?.[1]);
if (!mevcutTur) throw new Error('src/ayarlar.ts içinde BANT_TUR_SANIYE bulunamadı');

function bantHiziEklentisi(turSaniye, noktalar) {
  return {
    name: 'bant-hizi-denemesi',
    enforce: 'pre',
    transform(kod, id) {
      if (noktalar && path.resolve(id.split('?')[0]) === JSON_DOSYASI) {
        const a = JSON.parse(kod);
        if (!a.bolumler?.bantHizi) throw new Error('bolumler.bantHizi ayar dosyasında yok');
        a.bolumler.bantHizi.noktalar = noktalar;
        return JSON.stringify(a);
      }
      if (path.resolve(id.split('?')[0]) !== AYAR_DOSYASI) return null;
      if (!KALIP.test(kod)) throw new Error('BANT_TUR_SANIYE derlemede bulunamadı');
      return kod.replace(KALIP, `export const BANT_TUR_SANIYE = ${turSaniye};`);
    },
  };
}

async function derle(kat) {
  const klasor = path.join(cikti, `derleme-${kat.replace(/[^a-z0-9.]/gi, '_')}`);
  // Eğri geldikten sonra hız eğriden ayarlanır; tur süresi hep dosyadaki (12 sn) kalır.
  const egriVar = /"bantHizi"/.test(fs.readFileSync(JSON_DOSYASI, 'utf8'));
  const tur = egriVar ? mevcutTur : mevcutTur / Number(kat);
  await build({
    root: KOK,
    configFile: path.join(KOK, 'vite.config.ts'),
    logLevel: 'error',
    plugins: [bantHiziEklentisi(tur, egriVar ? egriNoktalari(kat) : null)],
    build: { outDir: klasor, emptyOutDir: true },
  });
  return klasor;
}

// --- 2. Derlemeyi sunan küçük sunucu ---
const TURLER = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.webmanifest': 'application/manifest+json' };
function sun(klasor) {
  return new Promise((coz) => {
    const s = http.createServer((ist, cev) => {
      let yol = decodeURIComponent(ist.url.split('?')[0]);
      if (yol.endsWith('/')) yol += 'index.html';
      const dosya = path.join(klasor, path.normalize(yol));
      if (!dosya.startsWith(klasor) || !fs.existsSync(dosya)) { cev.writeHead(404); cev.end(); return; }
      cev.writeHead(200, { 'Content-Type': TURLER[path.extname(dosya)] ?? 'application/octet-stream' });
      fs.createReadStream(dosya).pipe(cev);
    });
    s.listen(0, '127.0.0.1', () => coz({ sunucu: s, adres: `http://127.0.0.1:${s.address().port}/` }));
  });
}

// --- 3. Zamanlı oto-oyuncu (tek oyun) ---
async function oyna(tarayici, adres, no, k) {
  const sayfa = await tarayici.newPage({ viewport: { width: 390, height: 844 } });
  await sayfa.clock.install({ time: new Date('2026-12-10T12:00:00') });
  await sayfa.addInitScript((k) => {
    localStorage.setItem('dk-lite-ogretici', '1');
    localStorage.setItem('dk-lite-deneme-modu', '1');
    localStorage.setItem('dk-lite-kayit', JSON.stringify({ acik: 600, yildizlar: new Array(600).fill(3) }));
    // Müşterilerin geliş aralığı Math.random'dan: her tekrar farklı, her hızda aynı tohum.
    let a = 12345 + k * 7919;
    Math.random = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }, k);
  await sayfa.goto(adres + '?denetim');
  await sayfa.clock.runFor(1500);
  await sayfa.evaluate((no) => { window.__eriyen = new WeakSet(); window.__eriyenSay = 0; window.dkLite.yenidenBasla(no); }, no);
  await sayfa.clock.runFor(500);
  let bilgi = null;
  for (let adim = 0; adim < 4000 && !bilgi; adim++) {
    bilgi = await sayfa.evaluate(() => {
      const o = window.dkLite;
      if (o.duraklatildi) { o.devamEt && o.devamEt(); }
      document.querySelectorAll('.tanitim button, .yeni-oge button').forEach((b) => b.click());
      for (const t of o.toplar) if (t.durum === 'eriyor' && !window.__eriyen.has(t)) { window.__eriyen.add(t); window.__eriyenSay++; }
      if (o.bitti) {
        return { bitti: o.bitti, kacan: o.kacan, karsilanan: o.karsilanan, toplam: o.bolum.musteriler.length,
          sure: Math.round(o.oyunAn / 100) / 10, hamle: o.hamle, puan: o.puan,
          yildiz: o.bitti === 'kazandin' ? o.yildizSayisi() : 0, eriyen: window.__eriyenSay };
      }
      const ihtiyac = {};
      for (const m of o.musteriYerleri) {
        if (!m || m.durum !== 'bekliyor') continue;
        for (const p of m.parcalar) { if (p.kalan > 0) { ihtiyac[p.cesit] = (ihtiyac[p.cesit] || 0) + p.kalan; if (m.sirali) break; } }
      }
      for (const t of o.toplar) if (t.durum === 'ucuyor' || t.durum === 'bantta') ihtiyac[t.cesit] = (ihtiyac[t.cesit] || 0) - 1;
      const bos = o.yuvalar.filter((t, i) => !t && !o.yuvaKilitliMi(i)).length;
      let en = -1, enPuan = -1e9;
      for (let i = 0; i < o.sutunlar.length; i++) {
        const s = o.sutunlar[i];
        if (!s.length || o.kilitliMi(i)) continue;
        const oz = o.ozel[i][s.length - 1];
        const ust = s[s.length - 1];
        let p;
        if (oz.buz > 0) p = (ihtiyac[ust] || 0) > 0 && !oz.gizli ? 60 : 5; // buz kır
        else if (oz.gizli) p = 0;
        else p = (ihtiyac[ust] || 0) > 0 ? 100 + ihtiyac[ust] : -50;
        const alt = s[s.length - 2];
        if (alt !== undefined && (ihtiyac[alt] || 0) > 0) p += 10;
        if (p > enPuan) { enPuan = p; en = i; }
      }
      // İstenmeyen top göndermek gerekiyorsa bantta en az 3 boş yer kalsın; yoksa bekle.
      if (en >= 0 && (enPuan > 0 || bos >= 3)) o.gonder(en);
      return null;
    });
    if (!bilgi) await sayfa.clock.runFor(tepki);
  }
  await sayfa.close();
  return bilgi ?? { bitti: 'zaman', kacan: null };
}

// --- 4. Hepsi ---
const sonucDosyasi = path.join(cikti, 'sonuc.json');
const sonuc = fs.existsSync(sonucDosyasi) && process.argv.includes('--devam') ? JSON.parse(fs.readFileSync(sonucDosyasi, 'utf8')) : [];
const yapildi = new Set(sonuc.map((r) => `${r.kat}/${r.no}/${r.k}`));
const tarayici = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
for (const kat of katlar) {
  const klasor = await derle(kat);
  const { sunucu, adres } = await sun(klasor);
  const isler = [];
  for (const no of bolumler) for (let k = 0; k < tekrar; k++) if (!yapildi.has(`${kat}/${no}/${k}`)) isler.push({ no, k });
  const isci = async () => {
    while (isler.length) {
      const { no, k } = isler.shift();
      const r = await oyna(tarayici, adres, no, k);
      const nk = egriNoktalari(kat);
      sonuc.push({ kat, turSaniye: nk && nk.length === 1 ? Math.round((mevcutTur / nk[0].kat) * 100) / 100 : null, no, k, ...r });
      fs.writeFileSync(sonucDosyasi, JSON.stringify(sonuc));
      process.stdout.write(`${kat}:${no}/${k}:${r.bitti} `);
    }
  };
  await Promise.all(Array.from({ length: paralel }, isci));
  sunucu.close();
  console.log(`\nkat ${kat} bitti`);
}
await tarayici.close();

// --- 5. Özet ---
const dilim = (no) => (no <= 150 ? 'erken' : no <= 390 ? 'orta' : 'geç');
const DILIMLER = ['erken', 'orta', 'geç'];
const oran = (X) => `${X.filter((r) => r.bitti === 'kazandin').length}/${X.length}`;
const ort = (X, f) => (X.length ? (X.reduce((a, r) => a + f(r), 0) / X.length).toFixed(1) : '-');
const kazanan = (X) => X.filter((r) => r.bitti === 'kazandin');
console.log('\n| Hız | Kazanma | Erken | Orta | Geç | Ort. kaçan (e/o/g) | Süre, kazanılan (e/o/g, sn) | Eriyen top (ort.) | Yıldız 1/2/3 |');
console.log('|---|---|---|---|---|---|---|---|---|');
for (const kat of katlar) {
  const R = sonuc.filter((r) => r.kat === kat && bolumler.includes(r.no));
  const kaz = kazanan(R);
  const D = (d) => R.filter((r) => dilim(r.no) === d);
  const y = [1, 2, 3].map((n) => kaz.filter((r) => r.yildiz === n).length).join('/');
  console.log(`| ${kat} | ${oran(R)} | ${DILIMLER.map((d) => oran(D(d))).join(' | ')} | ${ort(R, (r) => r.kacan ?? 0)} (${DILIMLER.map((d) => ort(D(d), (r) => r.kacan ?? 0)).join(' / ')}) | ${ort(kaz, (r) => r.sure)} (${DILIMLER.map((d) => ort(kazanan(D(d)), (r) => r.sure)).join(' / ')}) | ${ort(R, (r) => r.eriyen ?? 0)} | ${y} |`);
}
console.log(`\nSonuç: ${sonucDosyasi}`);
