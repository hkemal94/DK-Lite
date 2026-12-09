// Ana sayfanın (giriş ekranı) arka planı (Kemal, 9 Aralık 2026: "C'den çapayı kaldırsın. A ve D çok güzel.
// Üçünü de (A, C-çapasız, D) kullanabiliriz, yedekli dursun."). Tasarım belgesi 0.70 ve 0.72.
// Zemin rengi hepsinde aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği (stil.css, data-arka-plan).
//   a: sade; ince nokta dokusu, düz rozet "Lite" (normal günler)
//   c: yalnız dalga çizgileri (çapasız), ince çizgili "Lite"
//   d: desensiz düz; yalnız gradyan, düz rozet "Lite"
// Dönüş (Kemal, 9 Aralık 2026: "etkinliklere göre"): normalde A; etkinlik günlerinde (src/ayTemasi.ts →
// etkinlikBul) aşağıdaki tablodan C ya da D. Adreste geçerli ?arkaPlan= varsa o öncelikli (deneme için).

/** Oyundaki bütün arka planlar; yeni seçenek yalnız buraya (ve stil.css'e) eklenir. */
export const ARKA_PLANLAR = ['a', 'c', 'd'] as const;
export type ArkaPlan = (typeof ARKA_PLANLAR)[number];
export const VARSAYILAN_ARKA_PLAN: ArkaPlan = 'a';

/**
 * Etkinliğin türüne göre arka plan (ayar dosyası takvim.gunler → tur). DENEME: ajansın önerisi, Kemal
 * onaylayınca kesinleşir (tasarım belgesi 0.72). Deniz ve su ile anılan günler C (dalga); kış, bayram,
 * yılbaşı, anma ve kutlama günleri, karadaki hasat ve kulüp günleri D (düz). Tabloda olmayan tür A.
 */
export const ETKINLIK_ARKA_PLANI: Record<string, ArkaPlan> = {
  yilbasi: 'd',
  'sevgililer-gunu': 'd',
  'kadinlar-gunu': 'd',
  'ramazan-bayrami': 'd',
  'cocuk-bayrami': 'd',
  'emek-gunu': 'd',
  hidirellez: 'c',
  'anneler-gunu': 'd',
  'dirlik-kulup-gunu': 'd',
  'genclik-bayrami': 'd',
  'kurban-bayrami': 'd',
  'babalar-gunu': 'd',
  'deniz-senligi': 'c', // Kabotaj Bayramı (iç kimlik eski adıyla kaldı)
  'zafer-bayrami': 'd',
  'bag-bozumu': 'd',
  'cumhuriyet-bayrami': 'd',
  'zeytin-hasadi': 'd',
  'ogretmenler-gunu': 'd',
  'surek-gelenegi': 'd',
};

function adrestekiArkaPlan(): ArkaPlan | null {
  if (typeof location === 'undefined') return null;
  const deger = new URLSearchParams(location.search).get('arkaPlan')?.toLowerCase() ?? '';
  return (ARKA_PLANLAR as readonly string[]).includes(deger) ? (deger as ArkaPlan) : null;
}

/** Giriş ekranının arka planı: adreste geçerli ?arkaPlan= varsa o; yoksa o günün etkinliğine göre; yoksa A. */
export function arkaPlanSec(etkinlikTuru?: string | null): ArkaPlan {
  return adrestekiArkaPlan() ?? (etkinlikTuru ? ETKINLIK_ARKA_PLANI[etkinlikTuru] : undefined) ?? VARSAYILAN_ARKA_PLAN;
}
