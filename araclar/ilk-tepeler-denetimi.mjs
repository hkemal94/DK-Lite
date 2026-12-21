// İlk tepeler denetimi (Kemal, 19 Aralık 2026; tasarım belgesi 0.98).
// İlk 10 bölümde bölüm başında ilk müşterilerin (bölüm her zaman en az BASTA_MUSTERI.enAz müşteriyle açılır)
// istediği çeşitlerden biri bir sütunun tepesinde olmalı; bölüm yine kazanma yolu bulunarak kurulmalı.
// Bölümleri oyunun kendi kodundan kurar (src/bolum.ts), her biri için şunları yazar:
//   bölüm no · ilk müşterilerin istediği çeşitler · sütun tepeleri · tutuyor mu · çözücünün yolu · hedef hamle.
// Çalıştırma: node araclar/ilk-tepeler-denetimi.mjs   (bir bölüm tutmazsa çıkış kodu 1)
//   KADAR=30 node araclar/ilk-tepeler-denetimi.mjs     (yalnız yazar; 10'dan sonrası kurala girmez)
import { build } from 'vite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const gecici = mkdtempSync(join(tmpdir(), 'dkl-tepe-'));
try {
  await build({
    root: KOK,
    logLevel: 'silent',
    configFile: false,
    build: {
      lib: { entry: join(KOK, 'src/bolum.ts'), formats: ['es'], fileName: 'bolum' },
      outDir: gecici,
      emptyOutDir: true,
      minify: false,
    },
  });
  const b = await import(pathToFileURL(join(gecici, 'bolum.js')).href);
  const ILK_MUSTERI = b.ILK_TEPE_MUSTERI ?? 2;
  const ILK_BOLUM = b.ILK_TEPE_BOLUMU ?? 10;
  const kadar = Number(process.env.KADAR ?? ILK_BOLUM);
  let sorun = 0;
  for (let no = 1; no <= kadar; no++) {
    const bolum = b.bolumKur(no);
    const ilk = new Set(bolum.musteriler.slice(0, ILK_MUSTERI).flatMap((m) => m.parcalar.map((p) => p.cesit)));
    const tepeler = bolum.sutunlar.map((s, i) => (i === bolum.kilitliSutun || s.length === 0 ? null : s[s.length - 1]));
    const tutuyor = tepeler.some((c) => c !== null && ilk.has(c));
    const yol = b.cozumHamlesi(bolum, bolum.kilitliSutun, bolum.kilitliYer ?? null, bolum.bagliSutun ?? null);
    const kural = no <= ILK_BOLUM;
    if (kural && (!tutuyor || yol === null)) sorun++;
    console.log(
      `Bölüm ${String(no).padStart(3)}: ilk müşteriler [${[...ilk].join(',')}] · tepeler [${tepeler.join(',')}] · ` +
        `${tutuyor ? 'tepede var' : 'TEPEDE YOK'} · kazanma yolu ${yol === null ? 'YOK' : yol + ' hamle'} · hedef ${bolum.hedefHamle}` +
        (kural ? '' : ' (kurala girmez)'),
    );
  }
  if (sorun) {
    console.error(`${sorun} bölüm kurala uymuyor.`);
    process.exitCode = 1;
  } else console.log(`İlk ${Math.min(kadar, ILK_BOLUM)} bölümün hepsinde ilk müşterilerin çeşidi tepede, kazanma yolu var.`);
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
