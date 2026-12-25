// Geçici ölçüm (birleşmez): soğuk açılış, uçak modu, ilk dokunuş "Play". Tık kaybolunca basma süresi ne?
import AYAR from './deneme-ayari.mjs';
import { bekle, denemeKur, emulatorDursun, kabuk, pencereleriGizle, yabanciPencereleriKapat, yoneticiOl } from './ortak.mjs';
const d = denemeKur(AYAR, process.argv[2]);
pencereleriGizle(); await emulatorDursun(); await yoneticiOl(); await yabanciPencereleriKapat(AYAR.uygulama);
kabuk('settings put secure immersive_mode_confirmations confirmed');
await d.ac('hazirlik', 8);
let s = await d.sayfa();
await s.oku(`(() => { const L = localStorage, bugun = new Date().toLocaleDateString('sv'); L.setItem('dk-lite-ogretici', '1'); L.setItem('dk-lite-nasil', '1');
  L.setItem('dk-lite-kayit', JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }));
  L.setItem('dk-lite-yardim', JSON.stringify({ adet: { 'bant-bosalt': 0, karistir: 0, 'sabir-durdur': 0, 'fazla-bant': 0, 'ek-sutun': 0, 'ek-hamle': 0 }, seri: 0, gunlukSira: 2, gunlukTarih: bugun })); return 1; })()`);
s.kapat(); kabuk('input keyevent KEYCODE_HOME'); await bekle(12);
kabuk('cmd connectivity airplane-mode enable'); await bekle(3);
const DINLE = `(() => { window.D = []; for (const t of ['pointerdown','pointerup','pointercancel','touchend','click','contextmenu']) addEventListener(t, (e) => D.push([t, Math.round(e.timeStamp), Math.round(performance.now())]), true); return 1; })()`;
const GECTI = `document.querySelector('.giris').classList.contains('gizli')`;
const say = {};
// yük: işlemciyi meşgul eder (aynı emülatör, daha yavaş). uzun: bilerek 700 ms basma.
async function dene(tur, i) {
  await d.ac(`${tur}-${i}`, 8);
  s = await d.sayfa();
  await s.oku(DINLE);
  if (tur === 'yuk') kabuk('for i in 1 2 3 4 5 6; do (timeout 12 sh -c "while :; do :; done" &) ; done');
  if (tur === 'uzun') {
    const y = await s.oku(`(() => { const r = document.querySelector('#giris-basla').getBoundingClientRect(); return { x: (r.x + r.width / 2) * devicePixelRatio, y: (r.y + r.height / 2) * devicePixelRatio }; })()`);
    const ust = Number(/class="android\.webkit\.WebView"[^>]*bounds="\[\d+,(\d+)\]/.exec(d.ekranAgaci())?.[1] ?? 0);
    const x = Math.round(y.x), yy = Math.round(y.y + ust); kabuk(`input swipe ${x} ${yy} ${x} ${yy} 700`);
  } else await s.dokun('#giris-basla');
  const gecti = await s.olana(GECTI, tur === 'yuk' ? 14 : 4);
  const o = await s.oku('D');
  const an = (t, k) => o.find((x) => x[0] === t)?.[k];
  const basma = (an('pointerup', 1) ?? an('pointercancel', 1)) - an('pointerdown', 1), islenen = (an('pointerup', 2) ?? an('pointercancel', 2)) - an('pointerdown', 2);
  const g = (say[tur] ??= { n: 0, kayip: 0, kayipKisa: 0, tiksizUzun: 0 }); g.n++;
  if (!gecti) { g.kayip++; if (!(basma >= 400)) g.kayipKisa++; d.goruntu(`${tur}-${i}-kayip`); }
  console.log(`OLCU ${tur} ${i} ${gecti ? 'gecti' : 'KAYIP'} basma=${basma} islenen=${islenen} ${o.map((x) => x[0]).join(',')}`);
  s.kapat();
}
for (let i = 0; i < 4; i++) await dene('uzun', i);
for (let i = 0; i < 22; i++) await dene('duz', i);
for (let i = 0; i < 22; i++) await dene('yuk', i);
console.log('SONUC', JSON.stringify(say));
