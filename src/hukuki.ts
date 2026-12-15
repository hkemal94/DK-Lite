// Hakkında'daki metinler (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65): gizlilik politikası,
// kullanım koşulları, KVKK aydınlatma metni, lisanslar ve emeği geçenler. Metnin tek kaynağı
// src/veri/hukuki.json (Türkçe, İngilizce ve Portekizce birlikte); herkese açık sayfalar da oradan üretilir
// (araclar/hukuki-sayfalari.mjs). Hukuki metinler TASLAK: hukuki kontrol bekliyor.
import VERI from './veri/hukuki.json';
import { dilAl } from './dil';

export type HukukiSayfaId = 'gizlilik' | 'kosullar' | 'kvkk' | 'lisanslar';
// Hakkında'daki sıra.
export const HUKUKI_SAYFALAR: HukukiSayfaId[] = ['gizlilik', 'kosullar', 'kvkk', 'lisanslar'];

export interface HukukiSayfa {
  baslik: string;
  taslak: string | null;
  bolumler: { baslik: string; paragraflar: string[] }[];
  not?: string;
}

// {veriSorumlusu} ve {destek} yerine dosyadaki değer (veri sorumlusu H. Kemal Gündoğdu (Kems Company), 14 Aralık 2026, Kemal).
const doldur = (s: string) => s.split('{veriSorumlusu}').join(VERI.veriSorumlusu).split('{destek}').join(VERI.destek);

export const DESTEK_EPOSTASI: string = VERI.destek;

export function hukukiSayfa(id: HukukiSayfaId): HukukiSayfa {
  const s = (VERI.sayfalar[id] as unknown as Record<'tr' | 'en' | 'pt', HukukiSayfa>)[dilAl()];
  return {
    baslik: s.baslik,
    taslak: s.taslak,
    bolumler: s.bolumler.map((b) => ({ baslik: doldur(b.baslik), paragraflar: b.paragraflar.map(doldur) })),
    not: s.not,
  };
}
