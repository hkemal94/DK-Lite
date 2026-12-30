// Zamansız bot: yalnız dizilimin zorluğunu ölçer (30 Aralık 2026; 1200 bölüm güncellemesi, tasarım belgesi 1.28).
// Oyunun bölüm kuran çözücüsüyle (src/bolum.ts → cozumHamlesi) AYNI kurallarla oynar: bant bir torbadır, bantta
// istenen çeşit varsa görünen müşteri hemen alır; sabır, erime, bant hızı, yön değişimi ve buz yoktur. Çözücü her
// yolu dener; bot ise dikkatsiz bir oyuncu gibi oynar: görünen müşterilerin en çok istediği üst topu gönderir, istenen
// yoksa altındaki top istenen sütunu açar, o da yoksa rastgele; hamlelerin %20'si baştan rastgeledir. Bant dolarsa ya da
// top kalmazsa kaybeder. Her bölüm 20 kez (aynı tohumlarla; her çalıştırmada aynı sonuç).
// Bu bot tasarım belgesi 0.74'teki ölçümün botu DEĞİL (o betik depoda yok); aynı tarifle yeniden yazıldı. Sayıları
// yalnız kendi içinde karşılaştırılır (ör. 601–1200'ün dilimleri, bu botun 571–600 sonucuyla).
// Kullanım: node araclar/zamansiz-bot.mjs [--ilk 391] [--son 1200] [--tekrar 20] [--rastgele 0.2] [--cikti dosya.json]
import { build } from 'vite';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (ad, v) => (process.argv.includes('--' + ad) ? process.argv[process.argv.indexOf('--' + ad) + 1] : v);
const TEKRAR = Number(arg('tekrar', 20));
const RASTGELE = Number(arg('rastgele', 0.2));

function uretec(tohum) {
  let a = tohum >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const gecici = mkdtempSync(join(tmpdir(), 'dkl-bot-'));
try {
  const giris = join(gecici, 'giris.ts');
  const yol = (d) => JSON.stringify(join(KOK, d));
  writeFileSync(giris, `export { bolumKur } from ${yol('src/bolum.ts')};\nexport { BOLUM_SAYISI, AYNI_ANDA_MUSTERI, KILIT_ACAN_MUSTERI, TEK_SEFERDE_TOP, URUNLER, bolumTuru } from ${yol('src/ayarlar.ts')};\n`);
  await build({ root: KOK, logLevel: 'silent', configFile: false, build: { lib: { entry: giris, formats: ['es'], fileName: 'giris' }, outDir: join(gecici, 'cikti'), emptyOutDir: true, minify: false } });
  const o = await import(pathToFileURL(join(gecici, 'cikti/giris.js')).href);
  const ILK = Number(arg('ilk', 1));
  const SON = Number(arg('son', o.BOLUM_SAYISI));

  // Bir oyun: 'kazandi' | 'bant' (bant doldu) | 'top' (top kalmadı).
  function oyna(b, r) {
    const sutunlar = b.sutunlar.map((s) => s.slice());
    const bant = new Array(o.URUNLER.length).fill(0);
    let gorunen = [];
    let siradaki = 0, sakliSira = 0, hamle = 0;
    for (;;) {
      // Bantta olanı müşterilere ver; biten gider, sıradaki gelir (çözücüdeki döngünün aynısı).
      let degisti = true;
      while (degisti) {
        degisti = false;
        for (const m of gorunen) for (const g of m) {
          const al = Math.min(g.kalan, bant[g.cesit]);
          if (al > 0) { g.kalan -= al; bant[g.cesit] -= al; degisti = true; }
          if (g.sirali && g.kalan > 0) break;
        }
        gorunen = gorunen.filter((m) => m.some((g) => g.kalan > 0));
        while (gorunen.length < o.AYNI_ANDA_MUSTERI && siradaki < b.musteriler.length) {
          const m = b.musteriler[siradaki++];
          gorunen.push(m.parcalar.map((p) => ({ cesit: p.cesit, kalan: p.adet, sirali: !!m.sirali })));
          degisti = true;
        }
      }
      if (gorunen.length === 0) return { sonuc: 'kazandi', hamle };
      const bantta = bant.reduce((x, y) => x + y, 0);
      const karsilanan = siradaki - gorunen.length;
      const ky = b.kilitliYer;
      const kapali = ky && ky.acilis === 'musteri' && karsilanan < ky.musteri ? ky.adet : 0;
      const bos = b.bantYeri - kapali - bantta;
      if (bos <= 0) return { sonuc: 'bant', hamle };
      const kilitAcik = karsilanan >= o.KILIT_ACAN_MUSTERI;
      const adaylar = sutunlar.map((s, i) => i).filter((i) => sutunlar[i].length > 0 && !(i === b.kilitliSutun && !kilitAcik));
      if (adaylar.length === 0) return { sonuc: 'top', hamle };
      // Görünen müşterilerin şu an alabileceği çeşitler (sıralı müşteride yalnız sıradaki).
      const ihtiyac = new Array(bant.length).fill(0);
      for (const m of gorunen) for (const g of m) { if (g.kalan > 0) { ihtiyac[g.cesit] += g.kalan; if (g.sirali) break; } }
      let secilen;
      if (r() < RASTGELE) secilen = adaylar[Math.floor(r() * adaylar.length)];
      else {
        let en = -1e9, iyiler = [];
        for (const i of adaylar) {
          const s = sutunlar[i];
          const ust = s[s.length - 1], alt = s[s.length - 2];
          let p = ihtiyac[ust] > 0 ? 100 + ihtiyac[ust] : 0;
          if (alt !== undefined && ihtiyac[alt] > 0) p += 10;
          if (p > en) { en = p; iyiler = [i]; } else if (p === en) iyiler.push(i);
        }
        secilen = iyiler[Math.floor(r() * iyiler.length)];
      }
      hamle++;
      const bag = b.bagliSutun && karsilanan < b.bagliSutun.musteri ? b.bagliSutun.sutunlar : null;
      const es = !bag ? -1 : secilen === bag[0] ? bag[1] : secilen === bag[1] ? bag[0] : -1;
      let yer = bos;
      for (const c of es >= 0 ? [secilen, es] : [secilen]) {
        const s = sutunlar[c];
        if (s.length === 0 || yer <= 0) continue;
        const ust = s[s.length - 1];
        let obek = 0;
        for (let i = s.length - 1; i >= 0 && s[i] === ust; i--) obek++;
        const giden = Math.min(obek, Math.max(1, o.TEK_SEFERDE_TOP), yer);
        yer -= giden;
        bant[ust] += giden;
        s.length -= giden;
        const gelen = [];
        for (let k = 0; k < giden && sakliSira < b.sakli.length; k++) gelen.push(b.sakli[sakliSira++]);
        s.unshift(...gelen.reverse());
      }
    }
  }

  const satirlar = [];
  for (let no = ILK; no <= SON; no++) {
    const b = o.bolumKur(no);
    let kazanilan = 0, bantDoldu = 0;
    for (let k = 0; k < TEKRAR; k++) {
      const s = oyna(b, uretec(no * 7919 + k * 104729 + 17));
      if (s.sonuc === 'kazandi') kazanilan++;
      else if (s.sonuc === 'bant') bantDoldu++;
    }
    satirlar.push({ no, tur: o.bolumTuru(no), kazanilan, bantDoldu, oyun: TEKRAR, musteri: b.musteriler.length, bant: b.bantYeri });
  }
  const yuzde = (X) => (X.length ? Math.round((100 * X.reduce((a, s) => a + s.kazanilan, 0)) / X.reduce((a, s) => a + s.oyun, 0)) : null);
  const otuzluklar = [];
  for (let ilk = Math.floor((ILK - 1) / 30) * 30 + 1; ilk <= SON; ilk += 30) {
    const X = satirlar.filter((s) => s.no >= ilk && s.no < ilk + 30);
    if (X.length) otuzluklar.push({ ilk, son: ilk + 29, bolum: X.length, kazanma: yuzde(X), rahat: yuzde(X.filter((s) => s.tur === 'rahat')), normal: yuzde(X.filter((s) => s.tur === 'normal')), zor: yuzde(X.filter((s) => s.tur === 'zor')), cokZor: yuzde(X.filter((s) => s.tur === 'cok-zor')), hicKazanilmayan: X.filter((s) => s.kazanilan === 0).map((s) => s.no) });
  }
  for (const d of otuzluklar) console.log(`${d.ilk}–${d.son}: %${d.kazanma} · rahat %${d.rahat} · normal %${d.normal} · zor %${d.zor} · çok zor %${d.cokZor}${d.hicKazanilmayan.length ? ` · hiç kazanılmayan: ${d.hicKazanilmayan.join(', ')}` : ''}`);
  console.log(`Toplam ${ILK}–${SON}: %${yuzde(satirlar)} (${satirlar.length} bölüm × ${TEKRAR} oyun, rastgele hamle oranı ${RASTGELE})`);
  const cikti = arg('cikti', '');
  if (cikti) writeFileSync(cikti, JSON.stringify({ ilk: ILK, son: SON, tekrar: TEKRAR, rastgele: RASTGELE, otuzluklar, bolumler: satirlar }));
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
