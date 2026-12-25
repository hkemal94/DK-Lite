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
// Uygulama, parmak basıldıktan hemen sonra 700 ms donarsa (yavaş telefon taklidi) ilk dokunuş ne oluyor; yeni dokunOlana ayırıyor mu?
const GECTI = `document.querySelector('.giris').classList.contains('gizli')`;
const say = { donuk: { n: 0, tekDokunus: 0, tekrar: 0, yanlisHata: 0 }, yutan: { n: 0, hataDedi: 0 } };
const asilLog = console.log; let satirlar = [];
console.log = (...a) => { satirlar.push(a.join(' ')); asilLog(...a); };
await d.ac('olc', 8); s = await d.sayfa(); const pid = d.surec();
const geri = async () => { kabuk('input keyevent 4'); if (!(await s.olana(`!(${GECTI})`, 8))) throw new Error('girişe dönmedi'); await bekle(1); };
for (let i = 0; i < 70; i++) {
  // dokun() önce ekran ağacını okur (~2 sn), sonra "input tap": dondurma, tap süreci görünür görünmez farklı gecikmelerle.
  const gecik = (30 + (i % 14) * 25) / 1000;
  kabuk(`(n=0; while ! pgrep -f "[c]ommands.input.Input tap" > /dev/null && [ $n -lt 900 ]; do n=$((n+1)); sleep 0.01; done; sleep ${gecik}; kill -STOP ${pid}; sleep 0.7; kill -CONT ${pid}) > /dev/null 2>&1 &`);
  satirlar = [];
  const oldu = await s.dokunOlana('#giris-basla', GECTI, 4).catch((e) => 'hata: ' + e.message);
  const uzun = satirlar.filter((x) => x.includes('uzun basma')).length;
  say.donuk.n++; if (oldu === true && !uzun) say.donuk.tekDokunus++; if (oldu === true && uzun) say.donuk.tekrar++; if (oldu !== true) say.donuk.yanlisHata++;
  asilLog(`OLCU donuk gecik=${gecik} sonuc=${oldu} | ${satirlar.join(' | ')}`);
  if (oldu !== true) { await bekle(2); kabuk(`kill -CONT ${pid}`); }
  if (await s.oku(GECTI)) await geri();
}
// Oyun tıklamayı gerçekten yutarsa: yeniden dokunmadan hata demeli.
await s.oku(`addEventListener('click', (e) => { e.stopImmediatePropagation(); e.preventDefault(); }, true)`);
for (let i = 0; i < 3; i++) { satirlar = []; const o = await s.dokunOlana('#giris-basla', GECTI, 3); say.yutan.n++; if (o === false && satirlar.length === 1) say.yutan.hataDedi++; asilLog(`OLCU yutan ${o} | ${satirlar.join(' | ')}`); }
asilLog('SONUC', JSON.stringify(say)); s.kapat();
