// Ana sayfanın (giriş ekranı) arka planı için deneme anahtarı (Kemal, 8 Aralık 2026: "filigranlar falan
// çok kötü, Lite yazısı özensiz"; seçtiği yol: ajans 2–3 taslak hazırlar, Kemal seçer).
// Adrese ?arkaPlan=a, b ya da c yazılınca giriş ekranı o taslakla açılır; yazılmazsa bugünkü hâl.
// Zemin rengi üçünde de aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği (stil.css).
// Kemal seçince seçilen taslak varsayılan olur, bu anahtar ve öbür taslaklar silinir.
//   a: sade; çok ince nokta dokusu, düz rozet "Lite"
//   b: seyrek dondurma ve kepçe çizgileri, düz rozet "Lite"
//   c: dalga çizgileri ve seyrek çapa (liman), ince çizgili "Lite"

export type ArkaPlan = 'a' | 'b' | 'c';

export function arkaPlanOku(): ArkaPlan | null {
  if (typeof location === 'undefined') return null;
  const deger = new URLSearchParams(location.search).get('arkaPlan')?.toLowerCase() ?? '';
  return deger === 'a' || deger === 'b' || deger === 'c' ? deger : null;
}
