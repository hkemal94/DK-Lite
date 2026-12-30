// Emülatör denemesinin bu oyuna özel ayarı. Başka oyuna taşırken yalnız bu dosya (ve reklam varsa reklam-akisi.mjs) değişir.
export default {
  uygulama: 'company.kems.dklite',
  etkinlik: '.MainActivity',
  // Giriş ekranı gerçekten çizildi mi: ekranda bunların hepsi yazmalı (emülatörün dili İngilizce).
  girisYazilari: ['Play', 'Levels', 'Daily Level'],
  // Girişte geri tuşuna basılınca değişmesi gereken durum: ilk açılıştaki "Nasıl oynanır" ya da en üstteki pencere
  // (açık olan kapanır; pencere yoksa çıkış sorusu gelir).
  geriDurumu: `[!!document.querySelector('#nasil-tamam'), [...document.querySelectorAll('.odul-ortu')].pop()?.id].join()`,
  // Paketin içinde kurucusuyla durması gereken, uygulamanın kendi sınıfları (öbürlerini aab-denetimi kendisi bulur).
  siniflar: ['company.kems.dklite.MuzikBilgisiPlugin'],
  reklam: './reklam-akisi.mjs', // reklamsız oyunda null
  reklamBirimi: 4, // paketin içinde olması gereken ayrı reklam birimi sayısı (aab-denetimi.mjs): yardımcı, para, can, ek hamle
};
