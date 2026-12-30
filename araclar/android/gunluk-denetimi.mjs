// Açılış denemesinin gözü bozulmasın (24 Aralık 2026; tasarım belgesi 1.24): oyunun çökmesi ve yanıt vermemesi günlükten
// yakalanıyor mu, başka uygulamanınki oyuna yazılıyor mu, yalnız yabancı pencere mi kapatılıyor. Emülatör gerekmez; her
// derlemede çalışır (npm run denetimler). Günlük satırları 24 Aralık'ta emülatörde (Android 13–16) Android'in hata pencereleri
// gizliyken bilerek yapılan çökme ve donmadan alındı; "Java çökmesi" satırı aynı biçimde yazıldı.
import AYAR from './deneme-ayari.mjs';
import { gunluktekiSorunlar, izinPenceresi, yabanciPencereler } from './ortak.mjs';
import { sesAcik } from './reklam-akisi.mjs';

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

// Google'ın Avrupa izni penceresi yalnız başlığı ve düğmesi birlikte görünürse tanınır (30 Aralık 2026; düğümler Cards Club'ın o
// günkü gerçek ekran ağacından kısaltıldı).
const dugum = (sinif, yazi, tik, sinir) => `<node index="0" text="${yazi}" resource-id="" class="${sinif}" package="${OYUN}" content-desc="" clickable="${tik}" bounds="${sinir}" />`;
const BASLIK = dugum('android.widget.TextView', 'Publisher Test Ads asks for your consent to use your personal data to:', false, '[118,511][963,627]');
const CONSENT = dugum('android.widget.Button', 'Consent', true, '[97,1603][984,1708]');
const HAYIR = dugum('android.widget.Button', 'Do not consent', true, '[97,1745][984,1850]');
const izin = (ad, agac, dugme, beklenen) => {
  const s = JSON.stringify(izinPenceresi(agac, dugme));
  if (s !== JSON.stringify(beklenen)) hatalar.push(`izin penceresi, ${ad}: ${s}`);
};
izin('kabul', BASLIK + CONSENT + HAYIR, 'Consent', { x: 541, y: 1656 });
izin('ret', BASLIK + CONSENT + HAYIR, 'Do not consent', { x: 541, y: 1798 });
izin('"Do not consent" kabul sayılmaz', BASLIK + HAYIR, 'Consent', null);
izin('başlıksız', CONSENT + HAYIR, 'Consent', null);
izin('oyunun girişi', dugum('android.widget.Button', 'Play', true, '[393,1737][690,1868]'), 'Consent', null);
izin('boş ağaç', '', 'Consent', null);

// Oyunun sesi günlükten: en yeni ses akışı başlatılmış ve durdurulmamışsa açık (satırlar 30 Aralık 2026, Android 15 denemesinden).
const sesSatiri = (ne, no, surec = 7033) => `12-30 12:10:50.070  ${surec}  7074 D AAudio  : AAudioStream_request${ne}(s#${no}) called${ne === 'Start' ? ' --------------' : ''}`;
const ses = (ad, satirlar, beklenen, reklamda) => {
  const s = sesAcik(satirlar.join('\n'), 7033, reklamda);
  if (s !== beklenen) hatalar.push(`ses, ${ad}: ${s}`);
};
ses('oyun çalıyor', [sesSatiri('Start', 1)], true);
ses('oyunun akışı durdu, yalnız reklamınki açık', [sesSatiri('Start', 1), sesSatiri('Stop', 1), sesSatiri('Start', 2)], false, [1, 2]);
ses('reklam kapandı, oyunun sesi gelmedi', [sesSatiri('Start', 1), sesSatiri('Stop', 1), sesSatiri('Start', 2), sesSatiri('Stop', 2)], false, [1, 2]);
ses('reklam kapandı, oyun yeni akış açtı; eski akışın geç gelen durma satırı sayılmaz', [sesSatiri('Start', 1), sesSatiri('Stop', 1), sesSatiri('Start', 2), sesSatiri('Stop', 2), sesSatiri('Start', 3), sesSatiri('Stop', 2)], true, [1, 2]);
// Android 15 denemesinin kaydı (30 Aralık 2026): oyun reklamdan sonra ESKİ akışını (s#1) yeniden başlattı.
ses('Android 15: oyun eski akışını yeniden başlattı', [sesSatiri('Stop', 1), sesSatiri('Start', 2), sesSatiri('Stop', 2), sesSatiri('Start', 1)], true, [1, 2]);
// Android 14 denemesinin kaydı: reklamdan önce kısa süren bir akış (s#5) açılıp kapandı; oyunun akışı s#3, reklamınki s#6.
const A14 = [sesSatiri('Start', 3), sesSatiri('Start', 5), sesSatiri('Stop', 5), sesSatiri('Stop', 3), sesSatiri('Start', 6), sesSatiri('Stop', 6), sesSatiri('Start', 3)];
ses('Android 14: reklamdan önce', A14.slice(0, 3), true);
ses('Android 14: reklamdan sonra', A14, true, [5, 6]);
ses('Android 14: ses hiç dönmedi, yalnız reklamın akışı açık kaldı', A14.slice(0, 5), false, [5, 6]);
ses('başka uygulamanın satırı', [sesSatiri('Start', 1, 999)], null);
ses('ses satırı yok', ['12-30 12:10:50.070  7033  7074 D Baska: satir'], null);

if (hatalar.length) {
  console.error('gunluk-denetimi:\n  - ' + hatalar.join('\n  - '));
  process.exit(1);
}
console.log('Açılış denemesi çökmeyi ve yanıt vermemeyi günlükten yakalıyor; yalnız yabancı pencereyi kapatıyor; izin penceresini ve oyunun sesini tanıyor');
