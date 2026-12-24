// Mağaza paketini (küçültülmüş, R8) çalışan emülatörde dener (24 Aralık 2026; tasarım belgesi 1.21; Kemal: hiçbir paket bu
// denemeden geçmeden imzalanmaz). Emülatörü ve paketi .github/workflows/acilis-denemesi.yml hazırlar.
//   node araclar/android/acilis-denemesi.mjs <çıktı klasörü>
// Sırayla: ilk açılış, ikinci açılış, uçak modunda açılış; reklam varsa ödül akışı (deneme-ayari.mjs → reklam).
// Biri tutmazsa çıkış kodu 1. Çıkış kodu 3: oyunda hata yok ama Google reklam vermedi; bu da geçmiş sayılmaz.
import { appendFileSync } from 'node:fs';
import AYAR from './deneme-ayari.mjs';
import { adb, bekle, denemeKur, emulatorDursun, kabuk } from './ortak.mjs';

const d = denemeKur(AYAR, process.argv[2] ?? 'cikti');
const ozet = [];
const ucak = async (ac) => {
  kabuk(`cmd connectivity airplane-mode ${ac ? 'enable' : 'disable'}`);
  await bekle(ac ? 3 : 15);
};

// Emülatörün kendisi kapanırsa bu oyunun hatası değildir; yine de geçmiş sayılmaz (çıkış kodu 4).
process.on('uncaughtException', (e) => {
  console.error(e);
  let cihaz = '';
  try {
    cihaz = adb('get-state');
  } catch {
    // cihaz yok
  }
  console.log(cihaz.includes('device') ? '::error::deneme betiği yarıda kaldı' : '::error::EMÜLATÖR KAPANDI: oyun denenemedi, yeniden çalıştır (emulator.log)');
  process.exit(cihaz.includes('device') ? 1 : 4);
});

await emulatorDursun();
kabuk('settings put secure immersive_mode_confirmations confirmed'); // Android'in "Viewing full screen" uyarısı oyunun üstünü örter
adb('root'); // yalnız "yanıt vermiyor" kaydını (/data/anr) okuyabilmek için
await bekle(3);
adb('wait-for-device');
console.log(kabuk(`dumpsys package ${AYAR.uygulama}`).match(/version(Name|Code)=\S+/g)?.join(' '), '·', kabuk('dumpsys webviewupdate').match(/Current WebView package.*/)?.[0]);

async function acilis(ad, sn) {
  const once = d.hatalar.length;
  await d.ac(ad, sn);
  let eksik = AYAR.girisYazilari;
  for (let i = 0; i < 3 && eksik.length; i++) {
    const agac = d.ekranAgaci();
    d.yaz(`${ad}.xml`, agac);
    eksik = AYAR.girisYazilari.filter((y) => !agac.includes(`text="${y}"`));
    if (eksik.length) await bekle(5);
  }
  d.goruntu(ad);
  d.gunlukBak();
  if (eksik.length) d.sorun(`giriş ekranında yazmıyor: ${eksik.join(', ')}`);
  ozet.push([ad, d.hatalar.length === once ? 'temiz' : 'HATA']);
}

await acilis('1-ilk-acilis', 40);
await acilis('2-ikinci-acilis', 35);
await ucak(true);
await acilis('3-ucak-modu', 35);
await ucak(false);

let reklamYok = false;
if (AYAR.reklam && !d.hatalar.length) {
  const { default: akis } = await import(AYAR.reklam);
  const once = d.hatalar.length;
  try {
    reklamYok = (await akis(d, { ucak })) === 'reklam-yok';
  } catch (e) {
    d.goruntu('reklam-hata');
    d.gunlukBak();
    d.sorun(`akış bozuk: ${e.message}`);
  }
  ozet.push(['reklam ve ödül', d.hatalar.length > once ? 'HATA' : reklamYok ? 'Google reklam vermedi; ödül akışı DENENMEDİ' : 'temiz']);
} else if (AYAR.reklam) ozet.push(['reklam ve ödül', 'denenmedi (açılış geçmedi)']);

const tablo = ozet.map(([a, s]) => `| ${a} | ${s} |`).join('\n');
console.log(tablo);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### ${process.env.DENEME_ADI ?? 'Emülatör'}\n\n| Adım | Sonuç |\n|---|---|\n${tablo}\n\n${d.hatalar.map((h) => `- ${h}`).join('\n')}\n`);
if (d.hatalar.length) process.exit(1);
if (reklamYok) {
  console.log('::error::Google reklam vermedi: ödül akışı denenemedi, sonuç geçmiş sayılmaz. Bir süre sonra yeniden çalıştır.');
  process.exit(3);
}
