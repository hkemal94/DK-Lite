// DK Lite iPhone'da oyuncu gibi: bir bölüm baştan sona parmakla oynanır; arada ana ekrana çıkılıp dönülür, telefon yan
// çevrilir. Bölümü kazanmak gerekmez (betik rastgele oynar): sonuç penceresi gelmeli, her dokunuş hamle sayılmalı.
import { KAYIT, bolumeBasla, sutunaDokun } from '../android/reklam-akisi.mjs';
import { bekle, parmak } from './ortak.mjs';

const SONUC = `(document.querySelector('#son:not(.gizli)')?.dataset.sonuc ?? '')`;
const HAMLE = `(/(\\d+)\\/\\d+/.exec([...document.querySelectorAll('.sayac-deger')].map((e) => e.textContent).join(' '))?.[0] ?? '')`;
const EN_COK_DOKUNUS = 150;

export default async function oyunAkisi(d) {
  // Kayıt telefonda kalıyor mu: yazılır, ana ekrana çıkılır, uygulama kapatılıp yeniden açılır.
  let s = await d.sayfa();
  await s.oku(KAYIT);
  await d.anaEkran();
  await bekle(8);
  await d.ac('4-bolum', 6);
  s = await d.sayfa();
  if (!(await s.oku(`localStorage.getItem('dk-lite-ogretici') === '1'`))) throw new Error('kayıt yeniden açılışta yok');
  await bolumeBasla(s);
  await bekle(3);
  d.goruntu('4-bolum-basi');
  await sutunaDokun(d, s, 'ilk hamle');

  // Arka plan: ana ekran, bekle, dön. Aynı süreç, aynı sayfa, aynı hamle; oyun kaldığı yerden sürer.
  d.adimAdi('5-arka-plan');
  const once = { surec: d.surec(), hamle: await s.oku(HAMLE) };
  await d.anaEkran();
  await bekle(15);
  d.goruntu('5-ana-ekran');
  await parmak('/don');
  await bekle(3);
  const sonra = { surec: d.surec(), hamle: await s.oku(HAMLE) };
  d.goruntu('5-geri-donus');
  console.log(`arka plan: ${JSON.stringify(once)} → ${JSON.stringify(sonra)}`);
  if (JSON.stringify(once) !== JSON.stringify(sonra) || !(await d.ayniSayfaMi())) throw new Error('arka plandan dönünce oyun kaldığı yerde değil');

  // Yan çevirme: ekran dik kalır.
  d.adimAdi('6-yan');
  await parmak('/cevir?yon=yan');
  await bekle(3);
  d.goruntu('6-yan-cevrildi');
  const dik = await s.oku('innerHeight > innerWidth && !document.querySelector("#dik-tut")');
  await parmak('/cevir?yon=dik');
  await bekle(2);
  if (!dik) throw new Error('telefon yan çevrilince oyun da döndü');

  // Bölüm sonuna kadar: sütunlara sırayla dokunulur. Üstü kapalı an (müşteri ayrılırken küçük pencere) atlanır.
  d.adimAdi('7-bolum-sonu');
  let dokunus = 0;
  for (; dokunus < EN_COK_DOKUNUS && !(await s.oku(SONUC)); dokunus++) {
    const n = await s.oku(`document.querySelectorAll('.sutun').length`);
    const y = await s.oku(`(() => { const r = document.querySelectorAll('.sutun')[${dokunus} % ${n}].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
    await parmak(`/dokun?x=${y.x}&y=${y.y}`);
    if (dokunus === 10) d.goruntu('7-bolum-ortasi');
  }
  const sonuc = await s.oku(SONUC);
  await bekle(3);
  d.goruntu('7-bolum-sonu');
  console.log(`bölüm: ${dokunus} dokunuş, hamle ${await s.oku(HAMLE)}, sonuç "${sonuc}"`);
  if (!sonuc) throw new Error(`${dokunus} dokunuşta bölüm bitmedi`);
  if (!(await d.ayniSayfaMi())) throw new Error('oynarken sayfa kendiliğinden yeniden yüklendi');
  d.gunlukBak();
}
