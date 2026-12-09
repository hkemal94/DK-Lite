// Pul görsellerinin kaydı (kart oyunundaki src/pul/pullar.ts ile aynı biçim). Anahtar oyundan
// bağımsız: "YYYY-AA" aylık pul, "YYYY-Q1".."YYYY-Q4" çeyreğin büyük pulu. Değer görselin yolu
// (public/ altından, ör. "pullar/2027-10.webp") ya da null. Kayıtta olmayan ya da null olan pul
// yer tutucu çerçeveyle çizilir (pul.ts).
//
// Her pul ayrı tasarlanır (tasarım belgesi 0.49). Görsel pulun tamamıdır: dişli kenar içinde, dışı
// saydam webp; oran pul.ts'teki çerçeveninki (aylık 50:60, büyük 66:80). Yalnız Kemal'in onayladığı
// pullar girer (Kems Ajans kkm/pullar.json'da "onayli"; 1 Aralık 2026: 4 pul). Görselin kaynağı ve
// lisansı docs/lisanslar.md'ye yazılır.
//
// 7 Aralık 2026 (Kemal: "Pullar Ocak 2027 ile başlasın… çizilenler bir sene sonraya ötelenir, yalnız yıl
// değişsin"): onaylı 4 pul 2026'nın son çeyreğinden 2027'nin son çeyreğine taşındı (resimler aynı).
// 9 Aralık 2026 (Kemal: "beğendi, kullanılsın"): 2027'nin 1. çeyreği (Ocak, Şubat, Mart ve büyük pul) girdi.
// Nisan–Eylül 2027 pulları henüz çizilmedi: kayıtta yok, boş çerçeveyle görünür.

// Koleksiyonun ilk ayı (Kemal, 7 Aralık 2026: Ocak 2027). Bundan önceki çeyrekler sayfada görünmez,
// önceki aylar pul vermez. Günlük Bölüm takvimi bundan ayrı, Ekim 2026'dan başlar (src/gunlukBolum.ts).
export const PUL_BASLANGIC = '2027-01';

export const PUL_GORSELLERI: Record<string, string | null> = {
  '2027-01': 'pullar/2027-01.webp',
  '2027-02': 'pullar/2027-02.webp',
  '2027-03': 'pullar/2027-03.webp',
  '2027-Q1': 'pullar/2027-Q1.webp',
  '2027-10': 'pullar/2027-10.webp',
  '2027-11': 'pullar/2027-11.webp',
  '2027-12': 'pullar/2027-12.webp',
  '2027-Q4': 'pullar/2027-Q4.webp',
};

export const pulGorseli = (anahtar: string): string | null => PUL_GORSELLERI[anahtar] ?? null;
