// Açık duran reklamı bitirir (30 Aralık 2026). Neden ayrı: 28 Aralık'ta Android 16'da Google iki parçalı reklam verdi ("Ad 1 of 2 ·
// Next Ad"). İkinci parça çoğu zaman kendiliğinden başlar; o gün başlamadı. Geri tuşu birinci parçada hiçbir şey yapmaz (18 kez
// basıldı), ileri yalnız "Next Ad"in yanındaki ok götürür. Üstelik ekran ağacı 25 okumanın 24'ünde boş geldi. Bu yüzden "Test Ad" yazısı ve ok
// ağaçtan değil ekranın görüntüsünden tanınır. Kayıtlı ekranlarla denemesi: reklam-ekrani-denetimi.mjs.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const EN = 1080; // emülatör hep pixel_6: 1080 × 2400
export const ornek = (ad) => ({ en: EN, veri: gunzipSync(readFileSync(new URL(`./ornekler/${ad}.gri.gz`, import.meta.url))) });

// `screencap` (-p'siz) çıktısı: kısa başlık, sonra her nokta dört bayt. Yalnız üst şerit, gri olarak.
export function griSerit(ham, boy = 330) {
  const en = ham.readUInt32LE(0);
  const bas = ham.length - en * ham.readUInt32LE(4) * 4;
  if (en !== EN || (bas !== 12 && bas !== 16)) throw new Error(`ekran görüntüsü okunamadı (en ${en}, başlık ${bas})`);
  const veri = Buffer.alloc(en * boy);
  for (let i = 0, k = bas; i < veri.length; i++, k += 4) veri[i] = (ham[k] * 299 + ham[k + 1] * 587 + ham[k + 2] * 114) / 1000;
  return { en, veri };
}

// Kalıp, 28 Aralık'taki gerçek ekrandan kesilir: açık renk noktalar (yazı, ok) ve koyu noktalar (zemin) ayrı ayrı tutmalı.
function kalip(x, y, en, boy, ustler) {
  const { veri } = ornek('iki-parcali-16');
  const acik = [], koyu = [];
  for (let j = 0; j < boy; j++)
    for (let i = 0; i < en; i++) {
      const v = veri[(y + j) * EN + x + i];
      if (v > 200) acik.push(j * EN + i);
      else if (v < 150) koyu.push(j * EN + i);
    }
  return { x, en, boy, acik, koyu, ustler };
}
const KALIPLAR = {
  testYazisi: kalip(468, 0, 143, 53, [0, 200]),
  sonrakiOku: kalip(1008, 162, 65, 69, [120, 260]),
};
// Yeri: { x, y } (ortası) ya da null. 24–28 Aralık denemelerinin 1308 görüntüsünde denendi: ağaçta "Test Ad" yazan 335 ekranın hepsinde
// yazı görüldü; oyunun kendi ekranlarında ne yazı ne ok görüldü.
export function bul(serit, ad) {
  const k = KALIPLAR[ad];
  const pay = (noktalar, bas, tutar) => {
    let n = 0;
    for (const o of noktalar) if (tutar(serit.veri[bas + o])) n++;
    return n / noktalar.length;
  };
  const son = Math.min(k.ustler[1], serit.veri.length / EN - k.boy);
  for (let y = k.ustler[0]; y <= son; y++)
    for (let x = k.x - 3; x <= Math.min(k.x + 3, EN - k.en); x++) {
      const bas = y * EN + x;
      if (pay(k.acik, bas, (v) => v > 180) > 0.95 && pay(k.koyu, bas, (v) => v < 170) > 0.95) return { x: x + (k.en >> 1), y: y + (k.boy >> 1) };
    }
  return null;
}

// Reklam kapanana kadar: sıradaki parçaya geçer, ödül kazanılınca kapatır. Dönen: kapandı mı. Ödülün geldiğine burada bakılmaz;
// oyunun sayacından ayrıca okunur (reklam-akisi.mjs).
// e: { acik, serit, bitenParca, agac, dokun, geri, bekle, kanit } (denetimde taklidi verilir). `bitenParca`: reklam açıldığından beri
// sonuna kadar oynayan parça sayısı (telefonun günlüğünden).
export async function reklamiKapat(e) {
  let testReklami = false, parca = 1, gecilen = 0;
  // "Test Ad" görülmeden reklam ekranında hiçbir yere dokunulmaz. Ok, parça bitmeden de ekranda
  // durur; bitmeden basılırsa Google reklamı ödülsüz kapatır (1 Ocak 2027, Android 13 ve 15). Parçanın bitmesi, sonra da ikinci parçanın
  // kendiliğinden başlaması için kısa süre beklenir; ok hâlâ duruyorsa basılır. Bitti haberi gelmezse en çok 60 sn.
  const sonrakiParca = async () => {
    const s = e.serit();
    testReklami ||= !!bul(s, 'testYazisi');
    if (!testReklami || !e.acik() || !bul(s, 'sonrakiOku')) return false;
    for (let sn = 0; sn < 60 && e.acik() && e.bitenParca() <= gecilen; sn += 2) await e.bekle(2);
    await e.bekle(4);
    gecilen = e.bitenParca();
    const ok = e.acik() && bul(e.serit(), 'sonrakiOku');
    if (!ok) return false;
    // Önce basılır, görüntü sonra alınır: araya saniyeler girmesin.
    e.dokun(ok.x, ok.y);
    console.log(`iki parçalı reklam: "Next Ad" okuna basıldı (${ok.x}, ${ok.y})`);
    e.kanit(`parca-${parca}`);
    await e.bekle(2);
    return true;
  };
  // Ödüllü reklam en çok 60 saniye sayılır; kapatma düğmesi ödül kazanılınca gelir. Yeni parçada bekleyiş baştan başlar (en çok üç kez).
  for (let i = 0; i < 24 && e.acik(); i++) {
    if ((await sonrakiParca()) && parca < 4) {
      parca++;
      i = 0;
    }
    await e.bekle(5);
    const a = e.agac();
    testReklami ||= /Test (Ad|mode)/i.test(a);
    if (/reward granted|reward earned/i.test(a) || i >= 6) {
      e.kanit('sonu', a);
      const k = testReklami && /<node[^>]*(?:content-desc|text)="[^"]*(?:close|Close)[^"]*"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(a);
      if (k) e.dokun((+k[1] + +k[3]) >> 1, (+k[2] + +k[4]) >> 1);
      else e.geri();
      await e.bekle(2);
    }
  }
  return !e.acik();
}
