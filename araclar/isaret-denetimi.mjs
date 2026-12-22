// Renk körlüğü işaretleri denetimi (tasarım belgesi 1.03). Her derlemede çalışır; tutmazsa derleme durur.
//   1) Her ürünün işareti var; iki ürünün işareti (şekil + zemin) aynı değil; fazladan işaret yok.
//   2) İşaretler küçükken de ayrılıyor: her biri oyundaki en küçük boyda (11 × 11 nokta, gri tonlu) çizilir,
//      bütün ikililer karşılaştırılır. En yakın ikilinin farkı EN_AZ_FARK'ın altına inemez.
//   3) 0–600 arasında bir bölümde aynı işaret iki kez yok; aynı şekli paylaşan ikilinin türü farklı.
//   4) Dondurmaların (yalnız renkle ayrılan toplar) şekli kendi arasında hep farklı.
// Tek başına: node araclar/isaret-denetimi.mjs   (en yakın ikilileri de yazar)
import { build } from 'vite';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const BOY = 11; // stil.css .isaret min-width
const EN_AZ_FARK = 0.12; // ortalama ton farkı (0: aynı, 1: tam ters)
const ORNEK = 6; // nokta başına 6 × 6 örnek

const gecici = mkdtempSync(join(tmpdir(), 'dkl-isaret-'));
const hatalar = [];
try {
  const giris = join(gecici, 'giris.ts');
  writeFileSync(giris, `export * from ${JSON.stringify(join(KOK, 'src/isaretler.ts'))};\nexport { URUNLER, BOLUM_SAYISI, bolumZorlugu } from ${JSON.stringify(join(KOK, 'src/ayarlar.ts'))};\n`);
  await build({
    root: KOK, logLevel: 'silent', configFile: false,
    build: { lib: { entry: giris, formats: ['es'], fileName: 'isaret' }, outDir: join(gecici, 'cikti'), emptyOutDir: true, minify: false },
  });
  const b = await import(pathToFileURL(join(gecici, 'cikti', 'isaret.js')).href);
  const idler = b.URUNLER.map((u) => u.id);
  const tur = Object.fromEntries(b.URUNLER.map((u) => [u.id, u.tur]));

  // 1) Tam ve tek
  const gorulen = new Map();
  for (const id of idler) {
    const i = b.URUN_ISARETLERI[id];
    if (!i) { hatalar.push(`${id}: işareti yok (src/isaretler.ts)`); continue; }
    const ad = i.join('-');
    if (gorulen.has(ad)) hatalar.push(`${id} ile ${gorulen.get(ad)} aynı işareti taşıyor: ${ad}`);
    gorulen.set(ad, id);
  }
  for (const id of Object.keys(b.URUN_ISARETLERI)) if (!idler.includes(id)) hatalar.push(`${id}: böyle bir ürün yok`);

  // 2) Küçük boyda çizip karşılaştırma
  const icinde = (parcalar, x, y) => {
    let ic = false;
    for (const p of parcalar) for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ic = !ic;
    }
    return ic;
  };
  const ciz = ([sekil, zemin]) => {
    const r = [];
    for (let sy = 0; sy < BOY; sy++) for (let sx = 0; sx < BOY; sx++) {
      let t = 0, n = 0;
      for (let a = 0; a < ORNEK; a++) for (let c = 0; c < ORNEK; c++) {
        const x = ((sx + (c + 0.5) / ORNEK) * 24) / BOY, y = ((sy + (a + 0.5) / ORNEK) * 24) / BOY;
        if (Math.hypot(x - 12, y - 12) > 11.2) continue; // rozetin dışı
        n++;
        t += icinde(b.SEKILLER[sekil], x, y) === (zemin === 'koyu') ? 1 : 0;
      }
      if (n) r.push(t / n);
    }
    return r;
  };
  const resim = Object.fromEntries(idler.filter((id) => b.URUN_ISARETLERI[id]).map((id) => [id, ciz(b.URUN_ISARETLERI[id])]));
  const ikililer = [];
  const adlar = Object.keys(resim);
  for (let i = 0; i < adlar.length; i++) for (let j = i + 1; j < adlar.length; j++) {
    const A = resim[adlar[i]], B = resim[adlar[j]];
    ikililer.push([A.reduce((s, x, k) => s + Math.abs(x - B[k]), 0) / A.length, adlar[i], adlar[j]]);
  }
  ikililer.sort((x, y) => x[0] - y[0]);
  for (const [f, x, y] of ikililer) if (f < EN_AZ_FARK) hatalar.push(`${x} (${b.URUN_ISARETLERI[x]}) ile ${y} (${b.URUN_ISARETLERI[y]}) küçükken çok benziyor: fark ${f.toFixed(3)}`);

  // 3) ve 4)
  const dondurma = idler.filter((id) => tur[id] === 'dondurma').map((id) => b.URUN_ISARETLERI[id]?.[0]);
  if (new Set(dondurma).size !== dondurma.length) hatalar.push('İki dondurma aynı şekli taşıyor.');
  let ayniSekil = 0;
  for (let no = 0; no <= b.BOLUM_SAYISI; no++) {
    const u = b.bolumZorlugu(no).urunler;
    let var1 = false;
    for (let i = 0; i < u.length; i++) for (let j = i + 1; j < u.length; j++) {
      const A = b.URUN_ISARETLERI[u[i]], B = b.URUN_ISARETLERI[u[j]];
      if (!A || !B || A[0] !== B[0]) continue;
      var1 = true;
      if (A[1] === B[1]) hatalar.push(`Bölüm ${no}: ${u[i]} ve ${u[j]} aynı işaret`);
      if (tur[u[i]] === tur[u[j]]) hatalar.push(`Bölüm ${no}: ${u[i]} ve ${u[j]} aynı şekil, aynı tür`);
    }
    if (var1) ayniSekil++;
  }

  if (hatalar.length) {
    console.error('İşaret denetimi: ' + hatalar.length + ' sorun\n  ' + hatalar.join('\n  '));
    process.exitCode = 1;
  } else {
    console.log(`İşaret denetimi: ${idler.length} ürün, ${idler.length} ayrı işaret; ${ikililer.length} ikili karşılaştırıldı, en yakını ${ikililer[0][1]} / ${ikililer[0][2]} (fark ${ikililer[0][0].toFixed(2)}, sınır ${EN_AZ_FARK}). Aynı şekli ters zeminle taşıyan bölüm: ${ayniSekil}.`);
  }
  if (process.argv.includes('--ayrinti')) for (const [f, x, y] of ikililer.slice(0, 15)) console.log(f.toFixed(3), x, b.URUN_ISARETLERI[x].join('-'), '|', y, b.URUN_ISARETLERI[y].join('-'));
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
