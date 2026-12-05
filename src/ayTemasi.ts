// Aylık tema ve etkinlik takvimi (tasarım belgesi 0.63; Kemal, 5 Aralık 2026).
//
// Kemal'in kararları: her ay bir tema, yalnız görünüm (oynanış aynı); etkinlik yalnız şenlik aylarında,
// ayın tamamı; takvim mevsimler ve künyedeki hava (yaz, sonbahar lodosu, kış poyrazı, bahar sisi) ile
// gerçek takvimin günleri (yılbaşı, bayramlar). Hangi ayın etkinlik ayı olduğu ve renkler ayar
// dosyasında (`takvim`), DENEME.
//
// Görünüm: oyun ekranının zemini (renk ve soluk süs deseni), bandın renkleri, tentenin altında küçük
// süs dizisi, giriş ekranında küçük süs. Tentenin mor-sarı çizgileri marka rengi, değişmez (Kemal,
// 9 Kasım; tasarım belgesi 0.40). Mağazadan başka tema seçilmişse o tema geçerli; aylık tema yalnız
// "Dükkân" (başlangıç) temasında görünür. Etkinliğin ödül teması seçilmişse onun görünüşü.
import AYAR from './veri/oyun-ayarlari.json';
import { t } from './dil';

export type SusTuru = 'kar' | 'sis' | 'cicek' | 'gunes' | 'yaprak' | 'yildiz' | 'seker' | 'bayrak';

export interface TemaRenkleri {
  zemin: string;
  zeminAcik: string;
  zeminKoyu: string;
  bant: string;
  bant2: string; // bandın açık çizgisi
  bantYan: string; // bandın yan yüzü
  sus: string; // zemindeki soluk süsün rengi
  dizi1: string; // tentenin altındaki süs dizisinin iki rengi
  dizi2: string;
}

export interface AyGorunusu {
  anahtar: string; // "ay-1" … "ay-12" ya da etkinlik teması ("etk-yilbasi")
  sus: SusTuru;
  renk: TemaRenkleri;
}

export type EtkinlikGunu = 'yilbasi' | 'ramazan-bayrami' | 'kurban-bayrami' | 'cumhuriyet-bayrami';

export interface Etkinlik {
  id: string; // "2026-12-yilbasi"
  ay: string; // "YYYY-AA"
  gun: EtkinlikGunu;
  urun: string; // etkinliğin ürünü (URUNLER id)
  tema: string; // etkinliğin teması (etkinlikTemalari id); son bölümün ödülü
}

const TAKVIM = AYAR.takvim;

export const AY_GORUNUSLERI: AyGorunusu[] = TAKVIM.aylar.map((a) => ({ anahtar: `ay-${a.ay}`, sus: a.sus as SusTuru, renk: a.renk }));

export const ETKINLIK_TEMALARI: { id: string; ad: string; sus: SusTuru; renk: TemaRenkleri }[] = TAKVIM.etkinlikTemalari.map((x) => ({
  id: x.id,
  ad: t(x.ad),
  sus: x.sus as SusTuru,
  renk: x.renk,
}));

export const ETKINLIKLER: Etkinlik[] = TAKVIM.etkinlikler.map((e) => ({
  id: `${e.ay}-${e.gun}`,
  ay: e.ay,
  gun: e.gun as EtkinlikGunu,
  urun: e.urun,
  tema: e.tema,
}));

// Etkinlik bölümleri (DENEME): kaç bölüm, her bölümde kaç fazla müşteri, ilk kazanmada para.
export const ETKINLIK_BOLUM_SAYISI: number = TAKVIM.etkinlik.bolumSayisi;
export const ETKINLIK_MUSTERI_ARTIS: number = TAKVIM.etkinlik.musteriArtis;
export const ETKINLIK_PARASI: number = TAKVIM.etkinlik.para;

// Gerçek takvimin günleri: ad değil, takvimdeki adı (çevrilir).
const GUN_ADLARI: Record<EtkinlikGunu, string> = {
  yilbasi: 'Yılbaşı',
  'ramazan-bayrami': 'Ramazan Bayramı',
  'kurban-bayrami': 'Kurban Bayramı',
  'cumhuriyet-bayrami': 'Cumhuriyet Bayramı',
};
export const etkinlikAdi = (e: Etkinlik) => t(GUN_ADLARI[e.gun]);

// O ayın etkinliği ("YYYY-AA"), yoksa null.
export function etkinlikBul(ay: string): Etkinlik | null {
  return ETKINLIKLER.find((e) => e.ay === ay) ?? null;
}

export function etkinlikTemasi(id: string) {
  return ETKINLIK_TEMALARI.find((x) => x.id === id) ?? null;
}

export const etkinlikTemasiMi = (id: string) => ETKINLIK_TEMALARI.some((x) => x.id === id);

// Bir ayın görünüşü: etkinlik ayıysa etkinliğin teması, değilse ayın teması.
export function ayGorunusu(ay: string): AyGorunusu {
  const e = etkinlikBul(ay);
  const et = e ? etkinlikTemasi(e.tema) : null;
  if (et) return { anahtar: et.id, sus: et.sus, renk: et.renk };
  const no = Math.min(12, Math.max(1, Number(ay.slice(5, 7)) || 1));
  return AY_GORUNUSLERI[no - 1];
}

// ---------- Süs çizimleri (ekibin basit şekilleri; ad, yazı, logo yok) ----------

// Tek süsün SVG gövdesi, 24x24 kutuda; `r` dolgu rengi, `r2` ikinci renk.
function susSekli(sus: SusTuru, r: string, r2: string): string {
  switch (sus) {
    case 'kar': // kar tanesi ve poyrazın rüzgâr çizgisi
      return `<g stroke="${r}" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M12 3l-2 2M12 3l2 2M12 21l-2-2M12 21l2-2"/></g>`;
    case 'sis': // üst üste yumuşak sis bantları
      return `<g fill="${r}"><rect x="2" y="6" width="14" height="3" rx="1.5"/><rect x="7" y="11" width="15" height="3" rx="1.5"/><rect x="3" y="16" width="12" height="3" rx="1.5"/></g>`;
    case 'cicek':
      return `<g fill="${r}"><circle cx="12" cy="6.5" r="3.6"/><circle cx="17.2" cy="10.3" r="3.6"/><circle cx="15.2" cy="16.4" r="3.6"/><circle cx="8.8" cy="16.4" r="3.6"/><circle cx="6.8" cy="10.3" r="3.6"/></g><circle cx="12" cy="12" r="2.6" fill="${r2}"/>`;
    case 'gunes': // güneş ve altında dalga
      return `<circle cx="12" cy="9" r="4" fill="${r}"/><g stroke="${r}" stroke-width="1.6" stroke-linecap="round"><path d="M12 1.5v2M12 14.5v2M4.5 9h2M17.5 9h2M6.7 3.7l1.4 1.4M15.9 12.9l1.4 1.4M6.7 14.3l1.4-1.4M15.9 5.1l1.4-1.4"/></g><path d="M2 20.5q2.5-2.5 5 0t5 0 5 0 5 0" fill="none" stroke="${r}" stroke-width="1.8" stroke-linecap="round"/>`;
    case 'yaprak': // yaprak ve lodosun rüzgâr çizgisi
      return `<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z" fill="${r}"/><path d="M5 19L15 9" stroke="${r2}" stroke-width="1.4" stroke-linecap="round"/>`;
    case 'yildiz':
      return `<path d="M12 2.5l2.6 6.1 6.6.6-5 4.4 1.5 6.5L12 16.7l-5.7 3.4 1.5-6.5-5-4.4 6.6-.6z" fill="${r}"/>`;
    case 'seker': // sarılı şeker
      return `<path d="M2.5 8.5l4.5 3.5-4.5 3.5zM21.5 8.5L17 12l4.5 3.5z" fill="${r}"/><ellipse cx="12" cy="12" rx="5.6" ry="4.4" fill="${r}"/><path d="M9.5 9.2c1.2 1.6 1.2 4 0 5.6M13 8.3c1.4 2 1.4 5.4 0 7.4" stroke="${r2}" stroke-width="1.2" fill="none"/>`;
    case 'bayrak': // kırmızı-beyaz flama
      return `<path d="M4 4h16l-8 16z" fill="${r}"/><path d="M8 4h8l-4 8z" fill="${r2}"/>`;
  }
}

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Zemin deseni: 160x160 kutuda dağınık süsler, soluk.
function desen(g: AyGorunusu): string {
  const yerler: [number, number, number, number][] = [
    [22, 26, 1, -14],
    [104, 92, 0.85, 12],
    [118, 14, 0.6, 20],
    [30, 112, 0.7, -6],
    [72, 56, 0.45, 0],
  ];
  const ic = yerler
    .map(([x, y, o, d]) => `<g transform="translate(${x} ${y}) rotate(${d} 12 12) scale(${o * 1.4})">${susSekli(g.sus, g.renk.sus, g.renk.zeminAcik)}</g>`)
    .join('');
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><g opacity="0.16">${ic}</g></svg>`);
}

// Tentenin altındaki süs dizisi: ip ve iki renkle sıralı küçük süsler (yılbaşında ışık, öbürlerinde flama).
function dizi(g: AyGorunusu): string {
  const { dizi1, dizi2 } = g.renk;
  const isik = g.sus === 'yildiz';
  const parca = (x: number, r: string) =>
    isik
      ? `<circle cx="${x}" cy="10" r="4" fill="${r}" stroke="#4a2a12" stroke-width="1"/>`
      : `<path d="M${x - 6} 4.5L${x + 6} 4.5L${x} 17z" fill="${r}" stroke="#4a2a12" stroke-width="1" stroke-linejoin="round"/>`;
  return svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="20" viewBox="0 0 64 20"><path d="M0 3Q16 8 32 3T64 3" fill="none" stroke="#4a2a12" stroke-width="1.4"/>${parca(16, dizi1)}${parca(48, dizi2)}</svg>`,
  );
}

// Giriş ekranındaki küçük süs: tek süs, büyük.
export function susSvg(g: AyGorunusu): string {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${susSekli(g.sus, g.renk.dizi1 === '#ffffff' ? g.renk.bant : g.renk.dizi1, g.renk.dizi2)}</svg>`;
}

// Tema örneği (mağaza, etkinlik penceresi, ödül): üstte bant rengi ve çizgisi, altta zemin, ortada soluk süs
// (mağazadaki öbür temaların örneği gibi; stil.css → .tema-ornek::after).
export function ornekBoya(el: HTMLElement, g: { sus: SusTuru; renk: TemaRenkleri }): void {
  const r = g.renk;
  el.style.background = `linear-gradient(180deg, ${r.bant} 0 22%, ${r.bant2} 22% 30%, ${r.zemin} 30%)`;
  el.style.setProperty('--tema-simge', svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${susSekli(g.sus, r.sus, r.zeminAcik)}</svg>`));
}

// Görünüşü sayfaya uygular (CSS değişkenleri; stil.css → #kok[data-ay-tema]). null: kaldırır.
export function gorunusUygula(kok: HTMLElement, g: AyGorunusu | null): void {
  const s = kok.style;
  if (!g) {
    delete kok.dataset.ayTema;
    for (const ad of ['zemin', 'zemin-acik', 'zemin-koyu', 'bant', 'bant-2', 'bant-yan', 'desen', 'dizi']) s.removeProperty(`--ay-${ad}`);
    return;
  }
  kok.dataset.ayTema = g.anahtar;
  s.setProperty('--ay-zemin', g.renk.zemin);
  s.setProperty('--ay-zemin-acik', g.renk.zeminAcik);
  s.setProperty('--ay-zemin-koyu', g.renk.zeminKoyu);
  s.setProperty('--ay-bant', g.renk.bant);
  s.setProperty('--ay-bant-2', g.renk.bant2);
  s.setProperty('--ay-bant-yan', g.renk.bantYan);
  s.setProperty('--ay-desen', desen(g));
  s.setProperty('--ay-dizi', dizi(g));
}
