// Hakkında'daki metinler (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65): gizlilik politikası,
// kullanım koşulları, KVKK aydınlatma metni, lisanslar ve emeği geçenler. Metnin tek kaynağı
// src/veri/hukuki.json (Türkçe, İngilizce ve Portekizce birlikte); herkese açık sayfalar da oradan üretilir
// (araclar/hukuki-sayfalari.mjs). Hukuki metinler TASLAK: hukuki kontrol bekliyor.
//
// İki sürüm (15 Aralık 2026; tasarım belgesi 0.87): gizlilik, koşullar ve KVKK'nın web deneme sürümü için reklamsız
// metni ve Google Play sürümü için ödüllü reklamlı metni ("magaza"). Mağaza derlemesi (.env.magaza → VITE_REKLAM=gercek,
// `npm run build:magaza`) ve telefon paketi reklamlıyı gösterir; web sürümünde reklam olmadığı için reklamsız kalır.
// Lisanslar tek sürüm.
import { Capacitor } from '@capacitor/core';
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

// Reklamlı (Play) metin mi: mağaza derlemesinde ya da telefon paketinde (reklam yalnız orada açılır).
export const REKLAMLI_METIN: boolean = import.meta.env.VITE_REKLAM === 'gercek' || Capacitor.isNativePlatform();

type Diller = Record<'tr' | 'en' | 'pt', HukukiSayfa>;

export function hukukiSayfa(id: HukukiSayfaId): HukukiSayfa {
  const kayit = VERI.sayfalar[id] as unknown as Diller & { magaza?: Diller };
  const s = (REKLAMLI_METIN && kayit.magaza ? kayit.magaza : kayit)[dilAl()];
  return {
    baslik: s.baslik,
    taslak: s.taslak,
    bolumler: s.bolumler.map((b) => ({ baslik: doldur(b.baslik), paragraflar: b.paragraflar.map(doldur) })),
    not: s.not,
  };
}
