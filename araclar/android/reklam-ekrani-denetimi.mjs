// Açılış denemesi iki parçalı reklamı bitirebiliyor mu (30 Aralık 2026). Emülatör gerekmez; her derlemede çalışır (npm run
// denetimler). `ornekler/` 24–28 Aralık'taki gerçek denemelerin ekran görüntülerinin üst şerididir (1080 × 260, gri).
import { bul, griSerit, ornek, reklamiKapat } from './reklam-ekrani.mjs';

const hatalar = [];
const bak = (ad, oldu) => oldu || hatalar.push(ad);
const SERIT = Object.fromEntries(['iki-parcali-16', 'iki-parcali-16-basta', 'iki-parcali-14', 'odul-13'].map((a) => [a, ornek(a)]));
const BOS = { en: 1080, veri: Buffer.alloc(1080 * 260) };

// Tanıma: "Test Ad" dördünde de var, ok yalnız "Next Ad" yazan ikisinde.
const OK = { 'iki-parcali-16': [1040, 196], 'iki-parcali-14': [1040, 201] };
for (const [ad, s] of Object.entries(SERIT)) {
  bak(`${ad}: "Test Ad" görülmedi`, bul(s, 'testYazisi'));
  const yer = bul(s, 'sonrakiOku');
  bak(`${ad}: ok ${JSON.stringify(yer)}`, OK[ad] ? yer && Math.hypot(yer.x - OK[ad][0], yer.y - OK[ad][1]) < 12 : !yer);
}
bak('boş ekranda yazı ya da ok görüldü', !bul(BOS, 'testYazisi') && !bul(BOS, 'sonrakiOku'));
// Ham görüntü okuması: 1080 × 260 noktalık ekran, 16 baytlık başlık.
const ham = Buffer.alloc(16 + 1080 * 260 * 4);
ham.writeUInt32LE(1080, 0);
ham.writeUInt32LE(260, 4);
SERIT['iki-parcali-16'].veri.forEach((v, i) => ham.fill(v, 16 + i * 4, 19 + i * 4));
bak('ham görüntüde ok görülmedi', bul(griSerit(ham, 260), 'sonrakiOku'));

// `parcaSuresi`: ok birinci parça bitmeden görünür; parça bitmeden basılırsa reklam ödülsüz kapanır (1 Ocak 2027).
// Akış: 28 Aralık'ın taklidi. İkinci parça kendiliğinden başlamaz, ağaç hep boş, birinci parçada geri tuşu işe yaramaz.
async function dene({ gorur = true, test = true, kendiliginden = Infinity, okCalisir = true, odulSuresi = 25, parcaSuresi = 16, haber = true }) {
  let an = 0, parca = 1, basladi = 0, acik = true, odul = false;
  const dokunuslar = [];
  const ilerle = (sn) => {
    an += sn;
    if (parca === 1 && an >= kendiliginden) [parca, basladi] = [2, an];
  };
  const ekran = () => (!gorur ? BOS : parca === 2 ? SERIT['odul-13'] : an < 10 ? SERIT['iki-parcali-16-basta'] : SERIT['iki-parcali-16']);
  const kapandi = await reklamiKapat({
    acik: () => acik,
    serit: () => (test ? ekran() : { en: 1080, veri: Buffer.concat([Buffer.alloc(1080 * 60), ekran().veri.subarray(1080 * 60)]) }), // "Test Ad" silinmiş
    bitenParca: () => (haber && an >= Math.min(parcaSuresi, kendiliginden) ? 1 : 0),
    agac: () => (ilerle(3), ''),
    dokun: (x, y) => {
      dokunuslar.push([x, y]);
      if (parca === 1 && an < parcaSuresi) acik = false;
      else if (parca === 1 && okCalisir && x > 1008 && x < 1073 && y > 162 && y < 231) [parca, basladi] = [2, an];
    },
    geri: () => {
      if (parca === 1) return;
      odul = an - basladi >= odulSuresi;
      acik = false;
    },
    bekle: async (sn) => ilerle(sn),
    kanit: () => {},
  });
  return { kapandi, odul, dokunus: dokunuslar.length };
}
const yazma = console.log;
const beklenen = async (ad, ayar, sonuc) => {
  console.log = () => {};
  const s = await dene(ayar);
  console.log = yazma;
  bak(`${ad}: ${JSON.stringify(s)}`, JSON.stringify(s) === JSON.stringify(sonuc));
};
await beklenen('ikinci parça kendiliğinden başlamıyor', {}, { kapandi: true, odul: true, dokunus: 1 });
await beklenen('ok parça bitmeden görünüyor', { parcaSuresi: 30 }, { kapandi: true, odul: true, dokunus: 1 });
await beklenen('ok beklenirken ikinci parça kendiliğinden başlıyor', { parcaSuresi: 30, kendiliginden: 30 }, { kapandi: true, odul: true, dokunus: 0 });
await beklenen('parçanın bittiği haberi gelmiyor', { parcaSuresi: 30, haber: false }, { kapandi: true, odul: true, dokunus: 1 });
await beklenen('ok tanınmıyor (28 Aralık’taki hâl)', { gorur: false }, { kapandi: false, odul: false, dokunus: 0 });
await beklenen('ikinci parça kendiliğinden başlıyor', { kendiliginden: 9 }, { kapandi: true, odul: true, dokunus: 0 });
await beklenen('"Test Ad" yazmıyor: dokunulmaz', { test: false }, { kapandi: false, odul: false, dokunus: 0 });
console.log = () => {};
const takili = await dene({ okCalisir: false });
console.log = yazma;
bak(`ok işe yaramazsa geçti sayılmaz: ${JSON.stringify(takili)}`, !takili.kapandi && !takili.odul);

if (hatalar.length) {
  console.error('reklam-ekrani-denetimi:\n  - ' + hatalar.join('\n  - '));
  process.exit(1);
}
console.log('Açılış denemesi iki parçalı reklamda sıradaki parçaya geçiyor; "Test Ad" görmeden dokunmuyor');
