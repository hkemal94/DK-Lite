// Ana sayfanın (giriş ekranı) arka planı (Kemal, 9 Aralık 2026: "C'den çapayı kaldırsın. A ve D çok güzel.
// Üçünü de (A, C-çapasız, D) kullanabiliriz, yedekli dursun."). Tasarım belgesi 0.70 ve 0.72.
// Zemin rengi hepsinde aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği (stil.css, data-arka-plan).
//   a: sade; ince nokta dokusu, düz rozet "Lite" (normal günler)
//   c: yalnız dalga çizgileri (çapasız), ince çizgili "Lite"
//   d: desensiz düz; yalnız gradyan, düz rozet "Lite"
// Dönüş (Kemal, 9 Aralık 2026: "Kış ayları D, gerisi A, Kabotaj/Hıdırellez C"). Sıra:
//   1. adreste geçerli ?arkaPlan= varsa o (deneme için),
//   2. o günün etkinliği (src/ayTemasi.ts → etkinlikBul) Kabotaj Bayramı ya da Hıdırellez ise C,
//   3. Aralık, Ocak, Şubat ise D,
//   4. yoksa A (öbür etkinlik günleri dahil).

/** Oyundaki bütün arka planlar; yeni seçenek yalnız buraya (ve stil.css'e) eklenir. */
export const ARKA_PLANLAR = ['a', 'c', 'd'] as const;
export type ArkaPlan = (typeof ARKA_PLANLAR)[number];
export const VARSAYILAN_ARKA_PLAN: ArkaPlan = 'a';

/** C (dalga) alan etkinlikler (ayar dosyası takvim.gunler → tur). Kabotaj Bayramı'nın iç kimliği eski adıyla kaldı. */
const DALGALI_ETKINLIKLER = ['deniz-senligi', 'hidirellez'];
/** D (düz) alan kış ayları. */
const KIS_AYLARI = [12, 1, 2];

function adrestekiArkaPlan(): ArkaPlan | null {
  if (typeof location === 'undefined') return null;
  const deger = new URLSearchParams(location.search).get('arkaPlan')?.toLowerCase() ?? '';
  return (ARKA_PLANLAR as readonly string[]).includes(deger) ? (deger as ArkaPlan) : null;
}

/** Giriş ekranının arka planı. tarih "YYYY-AA-GG" (bugün), etkinlikTuru o günün etkinliğinin türü (yoksa boş). */
export function arkaPlanSec(tarih: string, etkinlikTuru?: string | null): ArkaPlan {
  const adres = adrestekiArkaPlan();
  if (adres) return adres;
  if (etkinlikTuru && DALGALI_ETKINLIKLER.includes(etkinlikTuru)) return 'c';
  if (KIS_AYLARI.includes(Number(tarih.slice(5, 7)))) return 'd';
  return VARSAYILAN_ARKA_PLAN;
}
