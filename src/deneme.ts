// Gizli deneme anahtarı (Kemal, 5 Aralık 2026: "deneme sürecinde bana tüm bölümler açık olsun,
// ben olduğumu anla"; seçim "gizli deneme anahtarı"). Ayarlar'daki sürüm satırına 7 kez art arda
// dokununca kod penceresi açılır; doğru kod girilince bu telefon "deneme" olur ve bu telefonda
// hatırlanır. Deneme modunda bütün bölümler ve lokasyonlar kilitsiz; kazanma, yıldız, pul
// normal işler (kilit açmak ilerlemeyi doldurmaz). Kod: src/ayarlar.ts → DENEME_KODU.
// Mağaza sürümünden önce kalkar (yol haritası, "yayından önce").

const ANAHTAR = 'dk-lite-deneme-modu';

function oku(): boolean {
  try {
    return window.localStorage.getItem(ANAHTAR) === '1';
  } catch {
    return false;
  }
}

let acik = typeof window !== 'undefined' ? oku() : false;

export function denemeAcikMi(): boolean {
  return acik;
}

export function denemeAyarla(ac: boolean): void {
  acik = ac;
  try {
    if (ac) window.localStorage.setItem(ANAHTAR, '1');
    else window.localStorage.removeItem(ANAHTAR);
  } catch {
    // saklanamadı: yalnız bu açılışta geçerli
  }
}

// Sürüm satırına art arda dokunuş sayacı: dokunuşlar arası en çok DOKUNUS_ARASI ms.
export const GEREKEN_DOKUNUS = 7;
const DOKUNUS_ARASI = 1500;
let sayac = 0;
let son = 0;
// Yedinci dokunuşta true döner (sayaç sıfırlanır).
export function surumDokunusu(simdi = Date.now()): boolean {
  sayac = simdi - son <= DOKUNUS_ARASI ? sayac + 1 : 1;
  son = simdi;
  if (sayac >= GEREKEN_DOKUNUS) {
    sayac = 0;
    return true;
  }
  return false;
}
