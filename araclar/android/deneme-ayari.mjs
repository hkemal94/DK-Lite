// Emülatör denemesinin bu oyuna özel ayarı. Başka oyuna taşırken yalnız bu dosya (ve reklam varsa reklam-akisi.mjs) değişir.
export default {
  uygulama: 'company.kems.dklite',
  etkinlik: '.MainActivity',
  // Giriş ekranı gerçekten çizildi mi: ekranda bunların hepsi yazmalı (emülatörün dili İngilizce).
  girisYazilari: ['Play', 'Levels', 'Daily Level'],
  // Girişte geri tuşuna basılınca değişmesi gereken durum: en üstteki pencere (pencere kapanır ya da çıkış sorusu gelir).
  geriDurumu: `[...document.querySelectorAll('.odul-ortu')].pop()?.id ?? ''`,
  // Paketin içinde kurucusuyla durması gereken, uygulamanın kendi sınıfları (öbürlerini aab-denetimi kendisi bulur).
  siniflar: ['company.kems.dklite.MuzikBilgisiPlugin'],
  reklam: './reklam-akisi.mjs', // reklamsız oyunda null
};
