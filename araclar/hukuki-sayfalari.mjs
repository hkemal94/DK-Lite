// Herkese açık hukuki sayfalar (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65).
// src/veri/hukuki.json'dan public/gizlilik.html, public/kosullar.html, public/kvkk.html üretir: tek sayfa düz
// HTML, Türkçe, İngilizce ve Portekizce (Brezilya; 15 Aralık 2026) aynı sayfada, oyunun renkleri. Oyun yayınlanınca
// https://hkemal94.github.io/DK-Lite/gizlilik.html gibi adreslerde açılır. Sayfalar elle düzenlenmez.
// Google Play sürümünün ödüllü reklamlı metni (15 Aralık 2026; tasarım belgesi 0.87) ayrı adreste: JSON'daki
// "magaza" bölümünden public/gizlilik-play.html, kosullar-play.html, kvkk-play.html. İki sayfa üstteki
// "Google Play" / "Web" bağlantısıyla birbirine gider.
// Çalıştırma: node araclar/hukuki-sayfalari.mjs            (sayfaları yeniden yazar)
//             node araclar/hukuki-sayfalari.mjs --denetle  (npm run build: sayfalar JSON'la aynı değilse durur)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERI = JSON.parse(readFileSync(join(KOK, 'src/veri/hukuki.json'), 'utf8'));
const denetle = process.argv.includes('--denetle');

const kacir = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const doldur = (s) => s.split('{veriSorumlusu}').join(VERI.veriSorumlusu).split('{destek}').join(VERI.destek);
// Metindeki https:// adresleri bağlantı olur.
const metin = (s) => kacir(doldur(s)).replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}" rel="noopener">${u}</a>`);

function bolum(dil, s) {
  const etiket = dil === 'pt' ? 'pt-BR' : dil;
  const parcalar = [`<section lang="${etiket}" id="${dil}">`, `<h1>${kacir(s.baslik)}</h1>`];
  if (s.taslak) parcalar.push(`<p class="taslak">${kacir(s.taslak)}</p>`);
  for (const b of s.bolumler) {
    parcalar.push(`<h2>${kacir(doldur(b.baslik))}</h2>`);
    for (const p of b.paragraflar) parcalar.push(`<p>${metin(p)}</p>`);
  }
  if (s.not) parcalar.push(`<p class="not">${metin(s.not)}</p>`);
  parcalar.push('</section>');
  return parcalar.join('\n');
}

// s: sayfanın üç dili; sürüm: 'web' ya da 'play'; obur: öbür sürümün dosya adı (yoksa bağlantı yok).
function sayfa(s, surum, obur) {
  const ek = surum === 'play' ? ' · Google Play' : '';
  const gecis = obur ? `<a href="${obur}">${surum === 'play' ? 'Web' : 'Google Play'}</a>` : '';
  return `<!doctype html>
<!-- Bu sayfa src/veri/hukuki.json'dan üretildi (araclar/hukuki-sayfalari.mjs); elle düzenlemeyin. -->
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${kacir(s.tr.baslik)} · ${kacir(s.en.baslik)} · ${kacir(s.pt.baslik)} · DK Lite${ek}</title>
<link rel="icon" href="ikon/favicon.ico" sizes="48x48">
<style>
  :root { --mor: #4e2470; --sari: #ffc928; --krem: #f7ead6; --hat: #5a3a22; }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--krem); color: var(--mor); font-family: Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif; line-height: 1.55; }
  main { max-width: 640px; margin: 0 auto; padding: 20px 18px 40px; }
  nav { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 700; font-size: 14px; }
  nav .diller { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
  nav a { color: var(--mor); background: #fffaf0; border: 2px solid var(--hat); border-radius: 999px; padding: 4px 12px; text-decoration: none; }
  h1 { font-size: 24px; line-height: 1.25; margin: 22px 0 8px; }
  h2 { font-size: 16px; margin: 20px 0 4px; }
  p { margin: 0 0 8px; font-size: 15px; color: #3b2a4a; }
  a { color: #7a3fa8; word-break: break-word; }
  .taslak { display: inline-block; background: var(--sari); color: var(--mor); font-weight: 800; font-size: 13px; letter-spacing: 0.02em; border-radius: 8px; padding: 4px 10px; }
  .not { font-size: 13px; opacity: 0.75; }
  hr { border: 0; border-top: 2px solid rgba(90, 58, 34, 0.25); margin: 32px 0 8px; }
  footer { margin-top: 28px; font-size: 13px; opacity: 0.75; }
</style>
</head>
<body>
<main>
<nav><span>Kems Company${ek}</span><span class="diller"><a href="#en">English</a><a href="#pt">Português</a>${gecis}</span></nav>
${bolum('tr', s.tr)}
<hr>
${bolum('en', s.en)}
<hr>
${bolum('pt', s.pt)}
<footer>Kems Company · DK Lite${ek}</footer>
</main>
</body>
</html>
`;
}

let farkli = [];
for (const [id, s] of Object.entries(VERI.sayfalar)) {
  if (!s.dosya) continue; // lisanslar yalnız oyunun içinde
  const surumler = [[s.dosya, sayfa(s, 'web', s.magaza?.dosya)]];
  if (s.magaza) surumler.push([s.magaza.dosya, sayfa(s.magaza, 'play', s.dosya)]);
  for (const [dosya, yeni] of surumler) {
    const yol = join(KOK, 'public', dosya);
    if (denetle) {
      if (!existsSync(yol) || readFileSync(yol, 'utf8') !== yeni) farkli.push(`public/${dosya} (${id})`);
    } else {
      writeFileSync(yol, yeni);
      console.log(`yazıldı: public/${dosya}`);
    }
  }
}
// Köşeli iç not ("[hukuki kontrol: …]", "[Kemal: …]") oyuncuya görünmesin (22 Aralık 2026): hukukçuya sorulacaklar
// docs/hukuki-kontrol.md'de durur. Bu metinlerde köşeli parantez hiç kullanılmaz.
const notlu = [];
for (const [id, s] of Object.entries(VERI.sayfalar)) {
  if (!s.dosya) continue;
  for (const [surum, w] of [['web', s], ['play', s.magaza]])
    for (const dil of ['tr', 'en', 'pt']) if (w && JSON.stringify([w[dil].baslik, w[dil].taslak, w[dil].bolumler.map((b) => [b.baslik, ...b.paragraflar].join(' ')).join(' '), w[dil].not]).slice(1, -1).includes('[')) notlu.push(`${id} · ${surum} · ${dil}`);
}
if (notlu.length) {
  console.error('Hukuki metinde köşeli not var, oyuncuya görünür (docs/hukuki-kontrol.md\'ye taşıyın): ' + notlu.join(', '));
  process.exit(1);
}
if (denetle) {
  if (farkli.length) {
    console.error('Herkese açık hukuki sayfalar src/veri/hukuki.json ile aynı değil; "node araclar/hukuki-sayfalari.mjs" çalıştırın:');
    for (const f of farkli) console.error('  - ' + f);
    process.exit(1);
  }
  console.log('Hukuki sayfalar güncel.');
}
