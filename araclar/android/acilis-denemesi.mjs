// Mağaza paketini (küçültülmüş, R8) çalışan emülatörde dener (24 Aralık 2026; tasarım belgesi 1.21; Kemal: hiçbir paket bu
// denemeden geçmeden imzalanmaz). Emülatörü ve paketi .github/workflows/acilis-denemesi.yml hazırlar.
//   node araclar/android/acilis-denemesi.mjs <çıktı klasörü>
// Sırayla: ilk açılış, ikinci açılış, uçak modunda açılış; art arda kısa açılışlar; reklam varsa ödül akışı (deneme-ayari.mjs → reklam).
// Her açılışta bir kez telefonun geri tuşuna basılır: hata yalnız bazı açılışlarda çıkar (24 Aralık 2026: 1.0.3'te Android 13'te
// 24 açılışın 7'sinde geri tuşu ölüydü), kısa açılışların sayısı bu yüzden (GERI_ACILIS, varsayılan 6).
// Biri tutmazsa çıkış kodu 1. Çıkış kodu 3: oyunda hata yok ama Google reklam vermedi; bu da geçmiş sayılmaz.
import { appendFileSync } from 'node:fs';
import AYAR from './deneme-ayari.mjs';
import { bekle, denemeKur, emulatorDursun, izinPenceresi, pencereleriGizle, kabuk, adb, yabanciPencereleriKapat, yoneticiOl } from './ortak.mjs';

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

pencereleriGizle(); // yük beklenmeden önce: pencere tam o bekleyişte açılıyor
await emulatorDursun();
await yoneticiOl();
await yabanciPencereleriKapat(AYAR.uygulama);
kabuk('settings put secure immersive_mode_confirmations confirmed'); // Android'in "Viewing full screen" uyarısı oyunun üstünü örter
console.log(kabuk(`dumpsys package ${AYAR.uygulama}`).match(/version(Name|Code)=\S+/g)?.join(' '), '·', kabuk('dumpsys webviewupdate').match(/Current WebView package.*/)?.[0]);

// Geri tuşu bu açılışta çalışıyor mu. Sayfaya hiçbir şey eklenmez; yalnız okunur.
async function geriCalisiyor(ad) {
  const s = await d.sayfa();
  const once = await s.oku(AYAR.geriDurumu);
  kabuk('input keyevent 4');
  const oldu = await s.olana(`(${AYAR.geriDurumu}) !== ${JSON.stringify(once)}`, 8);
  s.kapat();
  if (!oldu) d.goruntu(`${ad}-geri-olu`);
  return oldu;
}

async function acilis(ad, sn) {
  const once = d.hatalar.length;
  await d.ac(ad, sn);
  let eksik = AYAR.girisYazilari;
  let izin = false;
  for (let i = 0; i < 3 && eksik.length; i++) {
    let agac = d.ekranAgaci();
    // Google'ın Avrupa izni penceresi girişi örter (deneme makinesi Avrupa'dan bağlandıysa). Yalnız ilk açılışta ve bir kez:
    // "Consent"e basılır, pencere ayrı adla saklanır, sonra giriş yazıları aynen aranır. Sonraki açılışlarda çıkarsa cevap
    // hatırlanmıyor demektir; basılmaz, hata yazılır (Cards Club'daki yöntem, 30 Aralık 2026).
    const pencere = izinPenceresi(agac);
    if (pencere && ad.startsWith('1') && !izin) {
      izin = true;
      console.log(`${ad}: Avrupa izni penceresi çıktı; "Consent"e basılıyor`);
      d.yaz(`${ad}-izin-penceresi.xml`, agac);
      d.goruntu(`${ad}-izin-penceresi`);
      kabuk(`input tap ${pencere.x} ${pencere.y}`);
      await bekle(6);
      agac = d.ekranAgaci();
    } else if (pencere) d.sorun(ad.startsWith('1') ? '"Consent"e basıldı ama Avrupa izni penceresi kapanmadı' : 'Avrupa izni penceresi yeniden çıktı: ilk açılışta verilen cevap hatırlanmıyor');
    d.yaz(`${ad}.xml`, agac);
    // Yazı tam olarak ya da iki satırlı düğmenin ilk satırı olarak (ardından boşluk ya da satır sonu) geçmeli.
    eksik = AYAR.girisYazilari.filter((y) => ![`text="${y}"`, `text="${y} `, `text="${y}&#10;`, `text="${y}\n`].some((x) => agac.includes(x)));
    if (eksik.length) await bekle(5);
  }
  d.goruntu(ad);
  d.gunlukBak();
  if (eksik.length) d.sorun(`giriş ekranında yazmıyor: ${eksik.join(', ')}`);
  else if (!(await geriCalisiyor(ad))) d.sorun('telefonun geri tuşu çalışmadı');
  ozet.push([ad, (d.hatalar.length === once ? 'temiz' : 'HATA') + (izin ? ' · Avrupa izni penceresi çıktı, "Consent"e basıldı' : ad.startsWith('1') ? ' · izin penceresi çıkmadı' : '')]);
}

await acilis('1-ilk-acilis', 40);
await acilis('2-ikinci-acilis', 35);
await ucak(true);
await acilis('3-ucak-modu', 35);
await ucak(false);

if (!d.hatalar.length) {
  const kac = Number(process.env.GERI_ACILIS) || 6;
  let olu = 0;
  for (let i = 1; i <= kac; i++) {
    await d.ac(`geri-${i}`, 5);
    if (!(await geriCalisiyor(`geri-${i}`))) olu++;
  }
  d.adimAdi('geri');
  console.log(`geri tuşu: ${kac} kısa açılışın ${olu} tanesinde çalışmadı`);
  if (olu) d.sorun(`telefonun geri tuşu ${kac} açılışın ${olu} tanesinde çalışmadı`);
  ozet.push([`geri tuşu, ${kac} kısa açılış`, olu ? `HATA (${olu} açılışta çalışmadı)` : 'temiz']);
}

// Telefonun çizdiği açılış ekranının görüntüsü (logo ve altında "Düzada Games"; 31 Aralık 2026). Yalnız kanıt: sonucu değiştirmez,
// ekran birkaç yüz milisaniye durduğu için arka arkaya dört kare alınır.
try {
  kabuk(`am force-stop ${AYAR.uygulama}`);
  await bekle(2);
  kabuk(`am start -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n ${AYAR.uygulama}/${AYAR.etkinlik}; for i in 1 2 3 4; do screencap /data/local/tmp/ac$i.raw; done; for i in 1 2 3 4; do gzip -f /data/local/tmp/ac$i.raw; done`);
  for (const i of [1, 2, 3, 4]) adb('pull', `/data/local/tmp/ac${i}.raw.gz`, `${process.argv[2] ?? 'cikti'}/acilis-ekrani-${i}.raw.gz`);
} catch (e) {
  console.log(`açılış ekranının görüntüsü alınamadı: ${e.message}`);
}

let reklamYok = false;
if (AYAR.reklam && !d.hatalar.length) {
  const { default: akis } = await import(AYAR.reklam);
  const once = d.hatalar.length;
  try {
    reklamYok = (await akis(d, { ucak, satir: (ad, sonuc) => ozet.push([ad, sonuc]) })) === 'reklam-yok';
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
