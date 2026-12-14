// Gizli deneme anahtarı (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun,
// ben olduğumu anla"). İki aşamalı giriş (Kemal, 13 Aralık 2026: "7 kere falan basmak istemiyorum;
// ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin"):
// Ayarlar → Hakkında → Sürüm satırı → Sürüm sayfası → "Deneme kodu" düğmesi → kod alanı.
// Doğru kod girilince bu telefon "deneme" olur ve bu telefonda hatırlanır. Deneme modunda bütün
// bölümler ve lokasyonlar kilitsiz; kazanma, yıldız, pul normal işler. Kod: src/ayarlar.ts → DENEME_KODU.
//
// Mağaza sürümünde (kapalı test dahil; Kemal, 10 Aralık 2026) giriş hiç yok: derleme ayarı
// VITE_DENEME_GIRISI=kapali (.env.magaza, `npm run build:magaza`). O derlemede Sürüm satırı düz yazıdır,
// deneme modu telefonda kayıtlı olsa bile açılmaz; kod ve giriş paketten tamamen çıkar
// (docs/deneme-girisi.md). Web deneme sürümünde (GitHub Pages, `npm run build`) giriş açık.

// Derleme anında sabitlenir: mağaza derlemesinde false, girişin kodu pakete hiç girmez.
export const DENEME_GIRISI: boolean = import.meta.env.VITE_DENEME_GIRISI !== 'kapali';

const ANAHTAR = 'dk-lite-deneme-modu';

function oku(): boolean {
  try {
    return window.localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = DENEME_GIRISI && typeof window !== 'undefined' ? oku() : false;

export function denemeAcikMi(): boolean {
  return DENEME_GIRISI && acik;
}

export function denemeAyarla(ac: boolean): void {
  if (!DENEME_GIRISI) return;
  acik = ac;
  try {
    if (ac) window.localStorage.setItem(ANAHTAR, '1');
    else window.localStorage.removeItem(ANAHTAR);
  } catch {
    // saklanamadı: yalnız bu açılışta geçerli
  }
}

// Girilen kod doğru mu: büyük-küçük harf ve baştaki, sondaki boşluk önemsiz.
export function denemeKoduDogruMu(girilen: string, kod: string): boolean {
  return DENEME_GIRISI && girilen.trim().toLocaleLowerCase('tr-TR') === kod.toLocaleLowerCase('tr-TR');
}
