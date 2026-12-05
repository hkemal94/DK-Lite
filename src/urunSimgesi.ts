// Ürün simgeleri: dondurma topları, tatlılar ve içecekler.
// 7. paket (Kemal, 30 Ekim: "Parlak cizgi film iyi"; tasarım belgesi 0.16):
// parlak çizgi film tarzında el çizimi resimler, Canva ile çizildi
// (public/gorseller/urunler/, kaynak: docs/lisanslar.md).

import { URUNLER } from './ayarlar';

// Ürünün resmi. Canva çizimi henüz gelmemiş ürün (ayar dosyasında "resimBekliyor": true; 5 Aralık 2026)
// dosya yerine soluk yer tutucu gösterir: ürün renginde yarı saydam daire, üstünde baş harf. Bu bir resim
// dosyası değildir; çizim gelince dosya eklenir, bayrak kalkar.
export function urunResmi(id: string): string {
  const u = URUNLER.find((x) => x.id === id);
  if (!u?.resimBekliyor) return `gorseller/urunler/${id}.webp`;
  const harf = u.ad.charAt(0).toLocaleUpperCase('tr');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="52" r="44" fill="${u.renk}" fill-opacity="0.45"/><text x="50" y="68" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="46" fill="#0e1c4f" stroke="#fff" stroke-width="3" paint-order="stroke">${harf}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Ürün sırasına (URUNLER) göre simge (yazı olarak; topun yuvarlak yerine oturur).
export function urunSimgesi(cesit: number): string {
  const u = URUNLER[cesit];
  return `<img src="${urunResmi(u.id)}" alt="${u.ad}" draggable="false">`;
}
