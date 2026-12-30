// Dizilim kilidi (30 Aralık 2026; 1200 bölüm güncellemesi, tasarım belgesi 1.28).
// Bölümler elle yazılmaz; her biri numarasından çıkan tohumla kurulur (src/bolum.ts). Bir ayar ya da kod
// değişikliği eski bölümlerin dizilimini fark ettirmeden değiştirebilir. Bu denetim bunu yakalar:
//   1) 0–600. bölümleri oyunun kendi koduyla kurar, her birinin tam içeriğinden (sütunlar, saklı sıra, istekler,
//      öğeler, hedef hamle) bir özet çıkarır ve depodaki dosyayla karşılaştırır: docs/denemeler/dizilim-ozeti-0-600.json.
//      Dosya 1.0.5'in ana dalından (c6b208e) alındı. Bir bölüm bile farklıysa çıkış kodu 1.
//   2) 601'den son bölüme kadar her bölümü kurar: kazanma yolu bulunuyor mu (bolumKur yalnız yolu bulunan dizilimi
//      döndürür) ve kaçıncı denemede kuruldu. Deneme sayısı DENEME_TAVANI'nı geçerse çıkış kodu 1 (bölüm telefonda
//      geç açılmasın diye). 601 sonrası özetle kilitlenmez: yeni ürünler gelince o bölümlerin ürünleri değişecek.
// Çalıştırma: node araclar/dizilim-denetimi.mjs            (derlemeden önce kendiliğinden; npm run denetimler)
//             node araclar/dizilim-denetimi.mjs --yaz      (özet dosyasını yeniden yazar; YALNIZ eski bölümlerin
//                                                           değişmesi Kemal'in kararıysa, gerekçesi PR'a yazılarak)
//             ILK=601 SON=900 node araclar/dizilim-denetimi.mjs --olc dosya.json   (yalnız ölçüm; parça parça)
import { build } from 'vite';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const OZET = join(KOK, 'docs/denemeler/dizilim-ozeti-0-600.json');
const KILITLI_SON = 600; // özetle kilitlenen son bölüm
const DENEME_TAVANI = 15; // bir bölüm en çok kaçıncı denemede kurulabilir (30 Aralık ölçümünde görülen en çok: 11)
const yaz = process.argv.includes('--yaz');
const olc = process.argv.includes('--olc') ? process.argv[process.argv.indexOf('--olc') + 1] : '';

const gecici = mkdtempSync(join(tmpdir(), 'dkl-dizilim-'));
try {
  const giris = join(gecici, 'giris.ts');
  writeFileSync(giris, `export { bolumKur } from ${JSON.stringify(join(KOK, 'src/bolum.ts'))};\nexport { BOLUM_SAYISI } from ${JSON.stringify(join(KOK, 'src/ayarlar.ts'))};\n`);
  await build({
    root: KOK,
    logLevel: 'silent',
    configFile: false,
    build: { lib: { entry: giris, formats: ['es'], fileName: 'giris' }, outDir: join(gecici, 'cikti'), emptyOutDir: true, minify: false },
  });
  const b = await import(pathToFileURL(join(gecici, 'cikti/giris.js')).href);
  const ozetCikar = (bolum) => createHash('sha256').update(JSON.stringify(bolum)).digest('hex').slice(0, 16);
  const kur = (no) => {
    const t = performance.now();
    const bolum = b.bolumKur(no);
    return { no, ms: Math.round((performance.now() - t) * 10) / 10, deneme: bolum.deneme, ozet: ozetCikar(bolum), bolum };
  };

  if (olc) {
    // Yalnız ölçüm: süre, deneme ve bölümün kısa bilgisi dosyaya yazılır.
    const ilk = Number(process.env.ILK ?? 0);
    const son = Number(process.env.SON ?? b.BOLUM_SAYISI);
    const satirlar = [];
    for (let no = ilk; no <= son; no++) {
      const k = kur(no);
      const x = k.bolum;
      satirlar.push({
        no, ms: k.ms, deneme: k.deneme, ozet: k.ozet, musteri: x.musteriler.length, bant: x.bantYeri, hedef: x.hedefHamle,
        uc: x.musteriler.filter((m) => m.parcalar.length === 3).length, sirali: x.musteriler.filter((m) => m.sirali).length,
        kilitYer: x.kilitliYer ? `${x.kilitliYer.acilis}:${x.kilitliYer.adet}` : '', bozulan: x.bozulanCesit ?? -1, yon: x.yonDegisim ?? 0, bagli: x.bagliSutun ? x.bagliSutun.musteri : 0,
      });
    }
    writeFileSync(olc, JSON.stringify(satirlar));
    const ms = satirlar.map((s) => s.ms).sort((x, y) => x - y);
    const top = ms.reduce((x, y) => x + y, 0);
    console.log(`${ilk}–${son}: ${satirlar.length} bölüm kuruldu · ortalama ${Math.round(top / ms.length)} ms · en uzun ${ms[ms.length - 1]} ms · deneme en çok ${Math.max(...satirlar.map((s) => s.deneme))}`);
  } else if (yaz) {
    const ozetler = {};
    for (let no = 0; no <= KILITLI_SON; no++) ozetler[no] = kur(no).ozet;
    writeFileSync(OZET, JSON.stringify({ aciklama: 'DK Lite 0–600. bölümlerin dizilim özeti (dizilim kilidi). Elle düzenlenmez; araclar/dizilim-denetimi.mjs okur.', ozetler }, null, 0) + '\n');
    console.log(`Özet yazıldı: 0–${KILITLI_SON} (${OZET}).`);
  } else {
    if (!existsSync(OZET)) throw new Error(`Özet dosyası yok: ${OZET}`);
    const beklenen = JSON.parse(readFileSync(OZET, 'utf8')).ozetler;
    const son = b.BOLUM_SAYISI;
    const farkli = [];
    const agir = [];
    let enCok = 0;
    for (let no = 0; no <= son; no++) {
      const k = kur(no);
      if (no <= KILITLI_SON && beklenen[no] !== k.ozet) farkli.push(no);
      if (k.deneme > DENEME_TAVANI) agir.push(`${no} (${k.deneme}. deneme)`);
      enCok = Math.max(enCok, k.deneme);
    }
    if (farkli.length) console.error(`Dizilim kilidi: 0–${KILITLI_SON} arasında ${farkli.length} bölümün dizilimi değişti: ${farkli.slice(0, 20).join(', ')}${farkli.length > 20 ? ' …' : ''}`);
    if (agir.length) console.error(`Deneme tavanı (${DENEME_TAVANI}) aşıldı: ${agir.join(', ')}`);
    if (farkli.length || agir.length) process.exitCode = 1;
    else console.log(`Dizilim kilidi: 0–${Math.min(son, KILITLI_SON)} birebir aynı; 0–${son} bölümün hepsi kazanma yolu bulunarak kuruldu (en çok ${enCok}. denemede).`);
  }
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
