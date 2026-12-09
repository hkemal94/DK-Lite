// Ana sayfanın (giriş ekranı) arka planı (Kemal, 9 Aralık 2026: "C'den çapayı kaldırsın. A ve D çok güzel.
// Üçünü de (A, C-çapasız, D) kullanabiliriz, yedekli dursun."). Tasarım belgesi 0.70.
// Varsayılan A. C ve D yedek: adrese ?arkaPlan=a, c ya da d yazılınca giriş ekranı o arka planla açılır.
// Zemin rengi hepsinde aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği (stil.css, data-arka-plan).
//   a: sade; ince nokta dokusu, düz rozet "Lite" (varsayılan)
//   c: yalnız dalga çizgileri (çapasız), ince çizgili "Lite"
//   d: desensiz düz; yalnız gradyan, düz rozet "Lite"
// Arka planların dönüşü (ör. aya ya da etkinliğe göre) henüz kararlaştırılmadı (tasarım belgesi 7. bölüm);
// karar gelince yalnız arkaPlanSec'teki varsayılan satırı değişir.

/** Oyundaki bütün arka planlar; yeni seçenek yalnız buraya (ve stil.css'e) eklenir. */
export const ARKA_PLANLAR = ['a', 'c', 'd'] as const;
export type ArkaPlan = (typeof ARKA_PLANLAR)[number];
export const VARSAYILAN_ARKA_PLAN: ArkaPlan = 'a';

/** Giriş ekranının arka planı: adreste geçerli ?arkaPlan= varsa o, yoksa varsayılan. */
export function arkaPlanSec(): ArkaPlan {
  if (typeof location === 'undefined') return VARSAYILAN_ARKA_PLAN;
  const deger = new URLSearchParams(location.search).get('arkaPlan')?.toLowerCase() ?? '';
  return (ARKA_PLANLAR as readonly string[]).includes(deger) ? (deger as ArkaPlan) : VARSAYILAN_ARKA_PLAN;
}
