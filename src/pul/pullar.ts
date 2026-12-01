// Pul görsellerinin kaydı (kart oyunundaki src/pul/pullar.ts ile aynı biçim). Anahtar oyundan
// bağımsız: "YYYY-AA" aylık pul, "YYYY-Q1".."YYYY-Q4" çeyreğin büyük pulu. Değer görselin yolu
// (public/ altından, ör. "pullar/2026-10.webp") ya da null. Kayıtta olmayan ya da null olan pul
// yer tutucu çerçeveyle çizilir (pul.ts).
//
// Her pul ayrı tasarlanır (tasarım belgesi 0.49). Görsel pulun tamamıdır: dişli kenar içinde, dışı
// saydam webp; oran pul.ts'teki çerçeveninki (aylık 50:60, büyük 66:80). Yalnız Kemal'in onayladığı
// pullar girer (Kems Ajans kkm/pullar.json'da "onayli"; 1 Aralık 2026: 4 pul). Görselin kaynağı ve
// lisansı docs/lisanslar.md'ye yazılır.

// Koleksiyonun ilk ayı (Kemal onayladı; kkm/pullar.json → dk-lite "baslangic"). Bundan önceki
// çeyrekler sayfada görünmez.
export const PUL_BASLANGIC = '2026-10';

export const PUL_GORSELLERI: Record<string, string | null> = {
  '2026-10': 'pullar/2026-10.webp',
  '2026-11': 'pullar/2026-11.webp',
  '2026-12': 'pullar/2026-12.webp',
  '2026-Q4': 'pullar/2026-Q4.webp',
};

export const pulGorseli = (anahtar: string): string | null => PUL_GORSELLERI[anahtar] ?? null;
