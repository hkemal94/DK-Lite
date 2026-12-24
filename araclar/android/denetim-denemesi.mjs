// Denetimin kendisini dener (24 Aralık 2026; tasarım belgesi 1.24): Android'in hata pencereleri gizliyken oyunun çökmesi ve yanıt
// vermemesi yine yakalanıyor mu; yalnız başka uygulamanın penceresi mi kapatılıyor. Emülatörde, acilis-denemesi.mjs'ten sonra:
//   node araclar/android/denetim-denemesi.mjs <çıktı klasörü>
// GitHub'da: "Açılış denemesi" → Run workflow → "Denetimin kendisini de dene". Hatalar bilerek yapılır; oyunun hatası değildir.
import AYAR from './deneme-ayari.mjs';
import { bekle, denemeKur, emulatorHazirla, hataPencereleri, kabuk, yabanciPencereleriKapat } from './ortak.mjs';

const d = denemeKur(AYAR, process.argv[2] ?? 'cikti-denetim', true);
const sonuc = [];
const bak = (ad, tamam) => {
  sonuc.push(tamam);
  console.log(`${tamam ? 'TAMAM' : '::error::TUTMADI'}: ${ad}`);
};
const pencereler = (goster) => kabuk(`settings put global hide_error_dialogs ${goster ? 0 : 1}`);
const olana = async (kosul, sn) => {
  for (let i = 0; i < sn; i += 2) {
    if (kosul()) return true;
    await bekle(2);
  }
  return false;
};
const gunluktenOku = () => {
  const once = d.hatalar.length;
  d.gunlukBak();
  return d.hatalar.slice(once).join(' · ');
};
// Uygulamayı dondurur ve ekrana dokunur: Android beş saniye cevap alamayınca "yanıt vermiyor" der.
const dondur = async (surec, kosul) => {
  const p = kabuk(`pidof ${surec}`).split(' ')[0];
  kabuk(`kill -STOP ${p}`);
  for (let i = 0; i < 3; i++) {
    kabuk('input tap 500 1200 &');
    await bekle(1);
  }
  const oldu = await olana(kosul, 120);
  kabuk(`kill -CONT ${p}`);
  return oldu;
};
const anrYazdi = () => kabuk(`logcat -b system,main -d | grep "ANR in ${AYAR.uygulama}"`) !== '';

await emulatorHazirla();

// 1. Başka uygulamanın penceresi: açılır, kapatılır.
pencereler(true);
kabuk(`am force-stop ${AYAR.uygulama}`);
kabuk('input keyevent KEYCODE_HOME');
await bekle(5);
const anaEkran = kabuk('cmd package resolve-activity --brief -c android.intent.category.HOME -a android.intent.action.MAIN').split('\n').pop().split('/')[0];
console.log(`ana ekran uygulaması: ${anaEkran}`);
const acildi = await dondur(anaEkran, () => hataPencereleri().includes(anaEkran));
d.goruntu('1-yabanci-pencere');
bak(`${anaEkran} yanıt vermeyince pencere açıldı`, acildi);
await yabanciPencereleriKapat(AYAR.uygulama);
d.goruntu('1-yabanci-pencere-sonra');
bak('yabancı pencere kapandı', hataPencereleri().length === 0);

// 2. Oyunun kendi penceresi: kapatılmaz, günlükten de yakalanır.
await d.ac('2-oyun-yanit-vermiyor-pencereli', 10);
bak('oyun yanıt vermeyince pencere açıldı', await dondur(AYAR.uygulama, () => hataPencereleri().includes(AYAR.uygulama)));
await yabanciPencereleriKapat(AYAR.uygulama);
bak('oyunun penceresi kapatılmadı', hataPencereleri().includes(AYAR.uygulama));
bak('günlükten yakalandı', /ANR/.test(gunluktenOku()));

// 3. ve 4. Pencereler gizliyken (gerçek denemedeki hâl) oyunun yanıt vermemesi ve çökmesi.
pencereler(false);
await d.ac('3-oyun-yanit-vermiyor-gizli', 10);
await dondur(AYAR.uygulama, anrYazdi);
await bekle(5);
bak('pencere gizliyken yanıt vermeme yakalandı', /ANR/.test(gunluktenOku()));
await d.ac('4-oyun-coktu-gizli', 10);
kabuk(`am crash ${AYAR.uygulama}`);
await bekle(8);
bak('pencere gizliyken çökme yakalandı', /çöktü/.test(gunluktenOku()));
bak('ekranda pencere yok', hataPencereleri().length === 0);

console.log(`denetim denemesi: ${sonuc.filter(Boolean).length}/${sonuc.length}`);
process.exit(sonuc.every(Boolean) ? 0 : 1);
