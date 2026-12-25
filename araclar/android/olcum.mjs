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
// adb'nin önüne geçen kabuk: istenen turda "input tap" yerine uzun basma (A) ya da basma, 700 ms donmuş oyun, kalkma (B) gönderir.
import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const asil = execSync('command -v adb', { shell: '/bin/bash' }).toString().trim();
mkdirSync('/tmp/shim', { recursive: true });
writeFileSync('/tmp/shim/adb', `#!/bin/bash
M=$(cat /tmp/shim/mod 2>/dev/null)
if [ -n "$M" ] && [ "$1" = shell ] && [[ "$2" == "input tap "* ]]; then
  : > /tmp/shim/mod; read -r _ _ X Y <<< "$2"
  if [ "$M" = A ]; then exec ${asil} shell "input swipe $X $Y $X $Y 700"; fi
  exec ${asil} shell "input motionevent DOWN $X $Y; kill -STOP $(cat /tmp/shim/pid); sleep 0.7; kill -CONT $(cat /tmp/shim/pid); input motionevent UP $X $Y"
fi
exec ${asil} "$@"
`); chmodSync('/tmp/shim/adb', 0o755); process.env.PATH = '/tmp/shim:' + process.env.PATH;
const GECTI = `document.querySelector('.giris').classList.contains('gizli')`;
const say = {};
const asilLog = console.log; let satirlar = [];
console.log = (...a) => { satirlar.push(a.join(' ')); asilLog(...a); };
await d.ac('olc', 8); s = await d.sayfa(); writeFileSync('/tmp/shim/pid', d.surec());
const geri = async () => { kabuk('input keyevent 4'); if (!(await s.olana(`!(${GECTI})`, 8))) throw new Error('girişe dönmedi'); await bekle(1); };
for (const mod of ['', 'A', 'B']) for (let i = 0; i < 8; i++) {
  writeFileSync('/tmp/shim/mod', mod); satirlar = [];
  const oldu = await s.dokunOlana('#giris-basla', GECTI, 4).catch((e) => 'hata: ' + e.message);
  const g = (say[mod || 'kisa'] ??= { n: 0, oldu: 0, tekrar: 0 }); g.n++; if (oldu === true) g.oldu++; if (satirlar.length > 1) g.tekrar++;
  asilLog(`OLCU ${mod || 'kisa'} sonuc=${oldu} | ${satirlar.join(' | ')}`);
  if (await s.oku(GECTI)) await geri();
}
await s.oku(`addEventListener('click', (e) => { e.stopImmediatePropagation(); e.preventDefault(); }, true)`);
say.yutan = { n: 0, hataDedi: 0 };
for (let i = 0; i < 4; i++) { satirlar = []; const o = await s.dokunOlana('#giris-basla', GECTI, 3); say.yutan.n++; if (o === false && satirlar.length === 1) say.yutan.hataDedi++; asilLog(`OLCU yutan ${o} | ${satirlar.join(' | ')}`); }
asilLog('SONUC', JSON.stringify(say)); s.kapat();
