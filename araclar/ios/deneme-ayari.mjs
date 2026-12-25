// iPhone denemesinin bu oyuna özel ayarı (docs/ios.md). Kimlik, giriş yazıları ve reklam akışı Android'inkiyle aynı.
import ANDROID from '../android/deneme-ayari.mjs';

export default {
  uygulama: ANDROID.uygulama,
  girisYazilari: ANDROID.girisYazilari,
  // İlk açılışta parmakla dokunulan düğme ve dokununca doğru olması gereken durum ("Nasıl oynanır" penceresi kapanır).
  ilkDugme: '#nasil-tamam',
  ilkDugmeSonra: `!document.querySelector('#nasil-tamam')`,
  // Telefonun dili Türkçeyken sayfanın dil etiketi.
  turkceMi: `document.documentElement.lang === 'tr'`,
  // Çentiğin ve alttaki çizginin altında kalmaması gereken düğmeler (giriş ekranı).
  guvenliDugmeler: ['#giris-basla', '#giris-magaza'],
  oyun: './oyun-akisi.mjs', // bir bölüm oynama, arka plana gidip dönme, yan çevirme
  reklam: '../android/reklam-akisi.mjs', // reklamsız oyunda null
};
