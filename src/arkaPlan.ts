// Ana sayfanın (giriş ekranı) arka planı için deneme anahtarı (Kemal, 8 Aralık 2026: "filigranlar falan
// çok kötü, Lite yazısı özensiz"; seçtiği yol: ajans 2–3 taslak hazırlar, Kemal seçer).
// Adrese ?arkaPlan=a, b, c ya da d yazılınca giriş ekranı o taslakla açılır; yazılmazsa bugünkü hâl.
// Zemin rengi hepsinde aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği (stil.css).
// Kemal seçince seçilen taslak varsayılan olur, bu anahtar ve öbür taslaklar silinir.
//   a: sade; ince nokta dokusu, düz rozet "Lite"
//   b: seyrek dondurma ve kepçe çizgileri, düz rozet "Lite"
//   c: dalga çizgileri ve seyrek çapa (liman), ince çizgili "Lite"
//   d: desensiz düz; yalnız gradyan, düz rozet "Lite" (9 Aralık 2026, Kemal: "Ben bir fark göremiyorum";
//      aynı gün a, b, c'nin desenleri belirginleşti)

export type ArkaPlan = 'a' | 'b' | 'c' | 'd';

export function arkaPlanOku(): ArkaPlan | null {
  if (typeof location === 'undefined') return null;
  const deger = new URLSearchParams(location.search).get('arkaPlan')?.toLowerCase() ?? '';
  return deger === 'a' || deger === 'b' || deger === 'c' || deger === 'd' ? deger : null;
}
