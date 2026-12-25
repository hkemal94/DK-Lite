import { bekle, denemeKur, parmagiBaslat, parmak } from './ortak.mjs';
import AYAR from './deneme-ayari.mjs';
const [X, C, K] = process.argv.slice(2);
import { mkdirSync } from 'node:fs'; mkdirSync(K, { recursive: true });
const d = denemeKur(AYAR, C, K);
await parmagiBaslat(X, C, K);
const say = {};
const NASIL = `localStorage.removeItem('dk-lite-nasil'), localStorage.removeItem('dk-lite-ogretici'), 1`;
for (let i = 1; i <= 16; i++) {
  for (const bek of [3]) {
    await d.ac(`a${i}`, bek);
    const s = await d.sayfa();
    const nasil = await s.oku(`!!document.querySelector('#nasil-tamam')`);
    await s.oku('(denemeOlay.length = 0)');
    const h = nasil ? '#nasil-tamam' : '#giris-magaza';
    let oldu = false;
    try { await s.dokun(h); } catch (e) { console.log(e.message); continue; }
    oldu = await s.olana(nasil ? `!document.querySelector('#nasil-tamam')` : `!!document.querySelector('#magaza')`, 5);
    const o = await s.oku('denemeOlay');
    console.log(`${i} ilk ${h} ${oldu ? 'oldu' : 'OLMADI'} :: ${o.join(' · ')}`);
    (say.ilk ??= []).push(oldu);
    // aynı açılışta sonraki dokunuşlar
    for (let j = 0; j < 4; j++) {
      await s.oku('(denemeOlay.length = 0)');
      const acik = await s.oku(`!!document.querySelector('#magaza')`);
      const n = await s.oku(`!!document.querySelector('#nasil-tamam')`);
      const q = n ? '#nasil-tamam' : acik ? '#magaza-kapat' : '#giris-magaza';
      try { await s.dokun(q); } catch (e) { console.log(e.message); break; }
      const ok = await s.olana(n ? `!document.querySelector('#nasil-tamam')` : `!!document.querySelector('#magaza') !== ${acik}`, 4);
      if (!ok) console.log(`${i}.${j} sonra ${q} OLMADI :: ${(await s.oku('denemeOlay')).join(' · ')}`);
      (say.sonra ??= []).push(ok);
    }
    await s.oku(NASIL);
    await parmak('/ana'); await bekle(6);
  }
}
for (const [a, l] of Object.entries(say)) console.log(`SONUC ${a}: ${l.filter(Boolean).length}/${l.length}`);
await parmak('/son').catch(() => {});
process.exit(0);
