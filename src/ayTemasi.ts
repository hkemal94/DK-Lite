// Aylık tema ve etkinlik takvimi (tasarım belgesi 0.63; Kemal, 5 Aralık 2026).
//
// Kemal'in kararları: her ay bir tema, bütün ay, yalnız görünüm (oynanış aynı); takvim mevsimler ve künyedeki
// hava (yaz, sonbahar lodosu, kış poyrazı, bahar sisi). Etkinlik: her özel gün (resmî, dini, yaygın kutlanan
// günler ve künyedeki ada günleri) kısa bir etkinlik, kendi ürünü ve temasıyla ("her özel günü kendimizce
// kutlayalım"). Günler, süreler ve renkler ayar dosyasında (`takvim`), onaylı (Kemal, 7 Aralık 2026).
//
// 2.0.0 (Kemal, 30 Aralık 2026): etkinlik takvimi sadeleşti. Yalnız Yılbaşı, Sevgililer Günü, Bayram (Ramazan ve Kurban
// ayrı etkinlik, tek tema) ve Anneler Günü kalır. Kalkan etkinliklerin temaları (etkinlikTemalari) kazananda durur;
// kalkan etkinliğin kaydı (src/etkinlik.ts) okunur, silinmez.
//
// Görünüm: oyun ekranının zemini (renk ve soluk süs deseni), bandın renkleri, üst şeridin altında süs dizisi, giriş
// ekranında küçük süs. Tentenin çizgileri ayın renklerini almaz (2.0.0; Kemal, 30 Aralık 2026): tente her yerde aynı,
// çizgiler seçili rengin (stil.css → --tente-1, --tente-2). Mağazadan
// başka tema seçilmişse o tema geçerli; aylık tema yalnız "Dükkân" (başlangıç) temasında görünür (Kemal).
// Etkinliğin teması etkinlik bölümlerinde ve o günün günlük bölümünde; ödül teması seçilmişse onun görünüşü.
import AYAR from './veri/oyun-ayarlari.json';
import { karTanesi } from './karTanesi';
import { t, tTema } from './dil';

export type SusTuru = 'kar' | 'sis' | 'cicek' | 'gunes' | 'yaprak' | 'yildiz' | 'seker' | 'bayrak' | 'kalp' | 'uzum' | 'zeytin' | 'balon';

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

export interface Etkinlik {
  id: string; // "yilbasi-2027-01-01" (tür ve özel günün ilk günü)
  tur: string; // gunler listesindeki tür
  ad: string; // özel günün takvimdeki adı (çevrilmiş)
  gun: string; // özel günün ilk günü "YYYY-AA-GG"
  gunSon: string; // özel günün son günü (bayramlarda birkaç gün)
  baslangic: string; // etkinliğin açıldığı gün
  bitis: string; // etkinliğin son günü
  mevsimlik: boolean; // künyedeki ada dönemi (günü belli değil; bütün dönem)
  urun: string; // etkinliğin ürünü (URUNLER id)
  tema: string; // etkinliğin teması (etkinlikTemalari id); son bölümün ödülü
}

const TAKVIM = AYAR.takvim;

export const AY_GORUNUSLERI: AyGorunusu[] = TAKVIM.aylar.map((a) => ({ anahtar: `ay-${a.ay}`, sus: a.sus as SusTuru, renk: a.renk }));

export const ETKINLIK_TEMALARI: { id: string; ad: string; sus: SusTuru; renk: TemaRenkleri }[] = TAKVIM.etkinlikTemalari.map((x) => ({
  id: x.id,
  ad: tTema(x.ad),
  sus: x.sus as SusTuru,
  renk: x.renk,
}));

// Tarih hesabı ("YYYY-AA-GG"; yerel gün, saat yok).
const iki = (n: number) => String(n).padStart(2, '0');
function gunEkle(tarih: string, n: number): string {
  const [y, a, g] = tarih.split('-').map(Number);
  const d = new Date(y, a - 1, g + n);
  return `${d.getFullYear()}-${iki(d.getMonth() + 1)}-${iki(d.getDate())}`;
}
function gunFarki(a: string, b: string): number {
  const [y1, a1, g1] = a.split('-').map(Number);
  const [y2, a2, g2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, a2 - 1, g2) - Date.UTC(y1, a1 - 1, g1)) / 86400000);
}

// Etkinlik takvimi (ayar dosyası takvim.etkinlikler; onaylı, Kemal 7 Aralık 2026): her özel gün kısa bir etkinlik, özel günün
// `once` gün öncesinden `sonra` gün sonrasına kadar. Künyedeki ada dönemleri (günü yazmayan) bütün dönem.
const VARSAYILAN = TAKVIM.etkinlik;
export const ETKINLIKLER: Etkinlik[] = TAKVIM.etkinlikler.map((e) => {
  const g = TAKVIM.gunler.find((x) => x.tur === e.tur)!;
  const x = e as { tur: string; gun: string; gunSayisi?: number; once?: number; sonra?: number; mevsimlik?: boolean; bitis?: string };
  const gunSon = x.mevsimlik && x.bitis ? x.bitis : gunEkle(x.gun, (x.gunSayisi ?? 1) - 1);
  return {
    id: `${x.tur}-${x.gun}`,
    tur: x.tur,
    ad: t(g.ad),
    gun: x.gun,
    gunSon,
    baslangic: x.mevsimlik ? x.gun : gunEkle(x.gun, -(x.once ?? VARSAYILAN.once)),
    bitis: x.mevsimlik ? gunSon : gunEkle(gunSon, x.sonra ?? VARSAYILAN.sonra),
    mevsimlik: !!x.mevsimlik,
    urun: g.urun,
    tema: g.tema,
  };
});

// Etkinlik bölümleri (onaylı, Kemal 7 Aralık 2026): kaç bölüm, her bölümde kaç fazla müşteri, ilk kazanmada para.
export const ETKINLIK_BOLUM_SAYISI: number = TAKVIM.etkinlik.bolumSayisi;
export const ETKINLIK_MUSTERI_ARTIS: number = TAKVIM.etkinlik.musteriArtis;
export const ETKINLIK_PARASI: number = TAKVIM.etkinlik.para;

export const etkinlikAdi = (e: Etkinlik) => e.ad;
export const etkinlikIdIle = (id: string) => ETKINLIKLER.find((e) => e.id === id) ?? null;

// O günün etkinliği ("YYYY-AA-GG"), yoksa null. Bir anda tek etkinlik. Çakışma kuralı (onaylı, Kemal 7 Aralık 2026):
// belli günü olan etkinlik mevsimlik ada etkinliğine üstün gelir; iki belli günlü etkinlikten özel günü o
// güne yakın olan (özel günün içindeyse uzaklık 0); eşitse özel günü daha sonra olan (ör. 19 Mayıs,
// Kurban Bayramı'nın son gününe denk gelince 19 Mayıs).
export function etkinlikBul(tarih: string): Etkinlik | null {
  const acik = ETKINLIKLER.filter((e) => e.baslangic <= tarih && tarih <= e.bitis);
  if (!acik.length) return null;
  const uzaklik = (e: Etkinlik) => (tarih < e.gun ? gunFarki(tarih, e.gun) : tarih > e.gunSon ? gunFarki(e.gunSon, tarih) : 0);
  const puan = (e: Etkinlik) => (e.mevsimlik ? 100000 : 0) + uzaklik(e);
  return acik.reduce((en, e) => (puan(e) < puan(en) || (puan(e) === puan(en) && e.gun > en.gun) ? e : en));
}

export function etkinlikTemasi(id: string) {
  return ETKINLIK_TEMALARI.find((x) => x.id === id) ?? null;
}

export const etkinlikTemasiMi = (id: string) => ETKINLIK_TEMALARI.some((x) => x.id === id);

// Ayın görünüşü (bütün ay; "YYYY-AA" ya da "YYYY-AA-GG").
export function ayGorunusu(ay: string): AyGorunusu {
  const no = Math.min(12, Math.max(1, Number(ay.slice(5, 7)) || 1));
  return AY_GORUNUSLERI[no - 1];
}

// Etkinliğin görünüşü (etkinlik bölümlerinde ve o günün günlük bölümünde; pencerede).
export function etkinlikGorunusu(e: Etkinlik): AyGorunusu {
  const et = etkinlikTemasi(e.tema);
  return et ? { anahtar: et.id, sus: et.sus, renk: et.renk } : ayGorunusu(e.gun);
}

// ---------- Süs çizimleri (ekibin basit şekilleri; ad, yazı, logo yok) ----------

// Tek süsün SVG gövdesi, 24x24 kutuda; `r` dolgu rengi, `r2` ikinci renk, `boy` ekrandaki boyu (piksel; küçükte sade çizim).
function susSekli(sus: SusTuru, r: string, r2: string, boy: number): string {
  switch (sus) {
    case 'kar': // kar tanesi (src/karTanesi.ts)
      return karTanesi(r, boy);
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
    case 'kalp':
      return `<path d="M12 20.5S3 15 3 8.8A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 9 2.2C21 15 12 20.5 12 20.5z" fill="${r}"/>`;
    case 'uzum': // üzüm salkımı ve yaprak
      return `<path d="M12 4c2-2 5-2 7 0-2 1.5-4.5 1.5-7 0z" fill="${r2}"/><g fill="${r}"><circle cx="9" cy="8" r="2.6"/><circle cx="14" cy="8" r="2.6"/><circle cx="6.8" cy="12.3" r="2.6"/><circle cx="11.5" cy="12.3" r="2.6"/><circle cx="16.2" cy="12.3" r="2.6"/><circle cx="9.2" cy="16.6" r="2.6"/><circle cx="13.9" cy="16.6" r="2.6"/><circle cx="11.5" cy="20.6" r="2.4"/></g>`;
    case 'zeytin': // dal, iki yaprak, iki zeytin
      return `<path d="M3 20C8 15 13 10 21 4" stroke="${r2}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M8 15c-3-1-4-4-3-6 3 0 4 3 3 6zM14 9c0-3 2-5 5-5 0 3-2 5-5 5z" fill="${r2}"/><ellipse cx="12" cy="15" rx="2.6" ry="3.4" transform="rotate(-30 12 15)" fill="${r}"/><ellipse cx="17.5" cy="11" rx="2.4" ry="3.1" transform="rotate(-30 17.5 11)" fill="${r}"/>`;
    case 'balon': // iki balon
      return `<ellipse cx="9" cy="8.5" rx="4.6" ry="5.6" fill="${r}"/><ellipse cx="15.5" cy="10" rx="4.2" ry="5.2" fill="${r2}"/><path d="M9 14c0 3 1 5 2.5 8M15.5 15.2c0 2.5-1 4.5-4 6.8" stroke="#4a2a12" stroke-width="1" fill="none"/>`;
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
    .map(([x, y, o, d]) => `<g transform="translate(${x} ${y}) rotate(${d} 12 12) scale(${o * 1.4})">${susSekli(g.sus, g.renk.sus, g.renk.zeminAcik, o * 1.4 * 24)}</g>`)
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

// Tek süs: giriş ekranında, etkinlik düğmesinde (24 piksel) ve penceresinde (34 piksel).
export function susSvg(g: AyGorunusu, boy: number): string {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${susSekli(g.sus, g.renk.dizi1 === '#ffffff' ? g.renk.bant : g.renk.dizi1, g.renk.dizi2, boy)}</svg>`;
}

// Tema örneği (mağaza, etkinlik penceresi, ödül): üstte bant rengi ve çizgisi, altta zemin, ortada soluk süs
// (mağazadaki öbür temaların örneği gibi; stil.css → .tema-ornek::after). `boy`: süsün ekrandaki boyu.
export function ornekBoya(el: HTMLElement, g: { sus: SusTuru; renk: TemaRenkleri }, boy = 34): void {
  const r = g.renk;
  el.style.background = `linear-gradient(180deg, ${r.bant} 0 22%, ${r.bant2} 22% 30%, ${r.zemin} 30%)`;
  el.style.setProperty('--tema-simge', svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${susSekli(g.sus, r.sus, r.zeminAcik, boy)}</svg>`));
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
