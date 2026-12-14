// Ekran denetimi kapısı (araclar/ekran-denetimi.cjs): "?denetim" adresinde oyun pencereye açılır
// (window.dkLite) ve adresteki "tarih=" ile tarih taklit edilebilir (src/tarih.ts).
// Mağaza sürümünde (Play paketi, kapalı test dahil) bu kapı yok: derleme ayarı
// VITE_DENETIM_KAPISI=kapali (.env.magaza, `npm run build:magaza`). O derlemede aşağıdaki sabit
// false olur, kapının kodu paketten tamamen çıkar; `araclar/deneme-denetimi.mjs` derlemeden sonra
// paketi arar. Web deneme sürümünde (GitHub Pages, `npm run build`) ve yerel denetimde açık.
// Gizli deneme girişinden (src/deneme.ts) ayrıdır.

// Derleme anında sabitlenir.
export const DENETIM_KAPISI: boolean = import.meta.env.VITE_DENETIM_KAPISI !== 'kapali';

// Adres "?denetim" içeriyor mu (mağaza derlemesinde her zaman false).
export function denetimAdresi(): boolean {
  return DENETIM_KAPISI && typeof location !== 'undefined' && location.search.includes('denetim');
}
