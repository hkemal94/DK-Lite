// Açılış denemesinin gözü bozulmasın (24 Aralık 2026; tasarım belgesi 1.24): oyunun çökmesi ve yanıt vermemesi günlükten
// yakalanıyor mu, başka uygulamanınki oyuna yazılıyor mu, yalnız yabancı pencere mi kapatılıyor. Emülatör gerekmez; her
// derlemede çalışır (npm run denetimler). Günlük satırları 24 Aralık'ta emülatörde (Android 13–16) Android'in hata pencereleri
// gizliyken bilerek yapılan çökme ve donmadan alındı; "Java çökmesi" satırı aynı biçimde yazıldı.
import AYAR from './deneme-ayari.mjs';
import { gunluktekiSorunlar, yabanciPencereler } from './ortak.mjs';

const OYUN = AYAR.uygulama;
const BASKA = 'com.google.android.apps.nexuslauncher';
const donma = (u) => `12-24 18:14:45.404   678  9702 E ActivityManager: ANR in ${u} (${u}/.MainActivity)`;
const donmaPencere = (u) => `12-24 18:08:11.784   512   612 I WindowManager: ANR in Window{b99557a u0 ${u}/${u}.MainActivity}. Reason:b99557a ${u}/${u}.MainActivity (server) is not responding.`;
const java = (u) => `12-24 18:15:12.661  9778  9778 E AndroidRuntime: FATAL EXCEPTION: main\n12-24 18:15:12.661  9778  9778 E AndroidRuntime: Process: ${u}, PID: 9778`;
const yerel = (u) => `12-24 18:15:17.118  9947  9947 F DEBUG   : pid: 9753, tid: 9753, name: any.kems.dklite  >>> ${u} <<<`;
const oldu = (u) => `12-24 18:15:17.161   678  1952 I ActivityManager: Process ${u} (pid 9753) has died: fg  TOP `;

const hatalar = [];
const bak = (ad, gunluk, coktu, yanitVermedi) => {
  const s = gunluktekiSorunlar(gunluk, OYUN);
  if (s.coktu !== coktu || s.yanitVermedi !== yanitVermedi) hatalar.push(`${ad}: ${JSON.stringify(s)}`);
};
bak('Java çökmesi', java(OYUN), true, false);
bak('yerel çökme', yerel(OYUN), true, false);
bak('süreç öldü', oldu(OYUN), true, false);
bak('yanıt vermedi', donma(OYUN), false, true);
bak('yanıt vermedi (pencere satırı)', donmaPencere(OYUN), false, true);
bak('başka uygulama', [java, yerel, oldu, donma, donmaPencere].map((f) => f(BASKA)).join('\n'), false, false);
bak('başka uygulamanın yanında oyun', [donma(BASKA), donma(OYUN), oldu(OYUN)].join('\n'), true, true);
bak('temiz günlük', '12-24 18:15:00.000   678  1952 I ActivityManager: Start proc 9753:company.kems.dklite/u0a190 for top-activity', false, false);

const pencere = (u, tur = 'Not Responding') => `  Window #3 Window{78ae156 u0 Application ${tur}: ${u}}:`;
const yabanci = (metin, beklenen) => {
  const s = yabanciPencereler(metin, OYUN).join();
  if (s !== beklenen) hatalar.push(`kapatılacak pencere "${s}", beklenen "${beklenen}"`);
};
yabanci(pencere(OYUN), ''); // oyununkine dokunulmaz
yabanci([pencere(BASKA), pencere(BASKA), pencere(OYUN)].join('\n'), BASKA);
yabanci(pencere('com.android.systemui', 'Error'), 'com.android.systemui');
yabanci(`  Window #4 Window{b99557a u0 ${OYUN}/${OYUN}.MainActivity}:`, '');

if (hatalar.length) {
  console.error('gunluk-denetimi:\n  - ' + hatalar.join('\n  - '));
  process.exit(1);
}
console.log('Açılış denemesi çökmeyi ve yanıt vermemeyi günlükten yakalıyor; yalnız yabancı pencereyi kapatıyor');
