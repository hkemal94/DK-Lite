// Renk körlüğü desteği (Kemal, 8 ve 9 Aralık 2026; tasarım belgesi 1.03): Ayarlar → Görünüm'de kapalı gelir.
// Açıkken her ürünün sol üst köşesinde küçük, yuvarlak bir işaret durur; sütunda, bantta ve müşterinin
// balonunda aynı işaret. Bir ürünün işareti bütün bölümlerde aynıdır.
// 45 ürün: 23 sade şekil × iki zemin (açık: beyaz üstüne koyu, koyu: koyu üstüne beyaz); ilk 35 ürün 18 şekille,
// 1200 bölümün 10 ürünü beş yeni şekil ve boşta kalan "kum saati, koyu" ile (30 Aralık 2026; 1.28). Bütün dondurmalar
// açık zeminde ve hepsinin şekli ayrı; aynı şekli paylaşan iki ürünün zemini de türü de farklıdır (ör. top ile
// pasta dilimi) ve aynı bölüme az düşen çiftler seçildi. Renk kullanılmaz.
// Farklı oldukları her derlemede denetlenir: araclar/isaret-denetimi.mjs. Yeni ürün gelince buraya da eklenir.

export type Nokta = [number, number];
export type Zemin = 'acik' | 'koyu';

// Şekiller 24 × 24'lük alanda, daire rozetin içinde. Her şekil çokgenlerden oluşur (iç içe olan delik açar).
const daire = (x: number, y: number, r: number): Nokta[] =>
  Array.from({ length: 24 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 12), y + r * Math.sin((i * Math.PI) / 12)]);
const kutu = (x: number, y: number, g: number, b: number): Nokta[] => [[x, y], [x + g, y], [x + g, y + b], [x, y + b]];
const dondur = (n: Nokta[], derece: number): Nokta[] => {
  const a = (derece * Math.PI) / 180;
  return n.map(([x, y]) => [12 + (x - 12) * Math.cos(a) - (y - 12) * Math.sin(a), 12 + (x - 12) * Math.sin(a) + (y - 12) * Math.cos(a)]);
};
const ARTI: Nokta[] = [[10.2, 3.5], [13.8, 3.5], [13.8, 10.2], [20.5, 10.2], [20.5, 13.8], [13.8, 13.8], [13.8, 20.5], [10.2, 20.5], [10.2, 13.8], [3.5, 13.8], [3.5, 10.2], [10.2, 10.2]];
const UCGEN: Nokta[] = [[12, 3], [20.6, 17.6], [3.4, 17.6]];
const OK: Nokta[] = [[12, 5], [19.5, 12.5], [16.6, 15.4], [12, 10.8], [7.4, 15.4], [4.5, 12.5]];
const HILAL: Nokta[] = [
  ...Array.from({ length: 17 }, (_, i): Nokta => {
    const a = ((50 + (i * 260) / 16) * Math.PI) / 180;
    return [12.5 + 8 * Math.cos(a), 12 + 8 * Math.sin(a)];
  }),
  ...Array.from({ length: 13 }, (_, i): Nokta => {
    const a = ((-83 - (i * 194) / 12) * Math.PI) / 180;
    return [16.8 + 6.2 * Math.cos(a), 12 + 6.2 * Math.sin(a)];
  }),
];

const KUM_SAATI: Nokta[] = [[5.5, 4.8], [18.5, 4.8], [13, 12], [18.5, 19.2], [5.5, 19.2], [11, 12]];

export const SEKILLER = {
  nokta: [daire(12, 12, 4.2)],
  halka: [daire(12, 12, 8.6), daire(12, 12, 5.4)],
  kare: [kutu(5.2, 5.2, 13.6, 13.6)],
  ucgen: [UCGEN],
  'ters-ucgen': [dondur(UCGEN, 180)],
  arti: [ARTI],
  carpi: [dondur(ARTI, 45)],
  dama: [[[12, 12], [12, 3], [6, 5], [3, 12]] as Nokta[], [[12, 12], [12, 21], [18, 19], [21, 12]] as Nokta[]],
  yarim: [[[3, 12], [21, 12], [18.4, 18.4], [12, 21], [5.6, 18.4]] as Nokta[]],
  'yatik-iki-cizgi': [kutu(5, 6.5, 14, 4), kutu(5, 13.5, 14, 4)],
  'dik-iki-cizgi': [kutu(6.5, 5, 4, 14), kutu(13.5, 5, 4, 14)],
  hilal: [HILAL],
  'kum-saati': [KUM_SAATI],
  'uc-nokta': [daire(12, 7.2, 3.1), daire(7.2, 15.4, 3.1), daire(16.8, 15.4, 3.1)],
  ok: [OK],
  'ters-ok': [dondur(OK, 180)],
  'egik-cizgi': [dondur(kutu(9.6, 3.5, 4.8, 17), 45)],
  'sag-yarim': [[[12, 3], [18.4, 5.6], [21, 12], [18.4, 18.4], [12, 21]] as Nokta[]],
  // Beş yeni şekil (30 Aralık 2026; 1200 bölümün ürünleri). Var olan 36 işaretle ve birbirleriyle küçük boyda ölçüldü.
  'ust-yarim': [[[3, 12], [21, 12], [18.4, 5.6], [12, 3], [5.6, 5.6]] as Nokta[]],
  'yan-kum-saati': [dondur(KUM_SAATI, 90)],
  kose: [[[5, 4.5], [9.8, 4.5], [9.8, 14.7], [19.5, 14.7], [19.5, 19.5], [5, 19.5]] as Nokta[]],
  cerceve: [kutu(4.6, 4.6, 14.8, 14.8), kutu(8.4, 8.4, 7.2, 7.2)],
  'uc-cizgi': [kutu(4.5, 5, 15, 3), kutu(4.5, 10.5, 15, 3), kutu(4.5, 16, 15, 3)],
} satisfies Record<string, Nokta[][]>;
export type Sekil = keyof typeof SEKILLER;

export const URUN_ISARETLERI: Record<string, [Sekil, Zemin]> = {
  // Dondurmalar: hepsi açık zemin, hepsinin şekli ayrı.
  cikolata: ['kare', 'acik'],
  cilek: ['ucgen', 'acik'],
  limon: ['nokta', 'acik'],
  fistik: ['arti', 'acik'],
  vanilya: ['halka', 'acik'],
  sakizli: ['dama', 'acik'],
  karadut: ['ters-ucgen', 'acik'],
  kavun: ['hilal', 'acik'],
  kaymak: ['yatik-iki-cizgi', 'acik'],
  incir: ['yarim', 'acik'],
  uzum: ['uc-nokta', 'acik'],
  'keci-sutlu': ['carpi', 'acik'],
  // İçecekler ve tatlılar.
  gazoz: ['egik-cizgi', 'acik'],
  'kakaolu-sut': ['ok', 'acik'],
  kola: ['dik-iki-cizgi', 'acik'],
  'buzlu-kahve': ['ters-ok', 'acik'],
  kahve: ['kum-saati', 'acik'],
  limonata: ['sag-yarim', 'acik'],
  'seftali-suyu': ['kare', 'koyu'],
  kazandibi: ['ucgen', 'koyu'],
  kunefe: ['nokta', 'koyu'],
  ayva: ['arti', 'koyu'],
  'visne-suyu': ['halka', 'koyu'],
  waffle: ['dama', 'koyu'],
  kek: ['ters-ucgen', 'koyu'],
  sutlac: ['hilal', 'koyu'],
  baklava: ['yatik-iki-cizgi', 'koyu'],
  lokma: ['yarim', 'koyu'],
  cay: ['uc-nokta', 'koyu'],
  'muzlu-sut': ['carpi', 'koyu'],
  'sicak-tahin-helvasi': ['egik-cizgi', 'koyu'],
  profiterol: ['ok', 'koyu'],
  pasta: ['dik-iki-cizgi', 'koyu'],
  meyve: ['ters-ok', 'koyu'],
  'cam-bali': ['sag-yarim', 'koyu'],
  // 1200 bölümün 10 ürünü. Dondurma türündekiler (kâğıt helva ve meyveli buz dahil) açık zeminde, şekilleri ayrı.
  karpuz: ['yan-kum-saati', 'acik'],
  'nane-cikolata': ['kose', 'acik'],
  'meyveli-buz': ['uc-cizgi', 'acik'],
  'yaban-mersini': ['ust-yarim', 'acik'],
  'kagit-helva': ['cerceve', 'acik'],
  milkshake: ['cerceve', 'koyu'],
  trilece: ['kum-saati', 'koyu'],
  krep: ['kose', 'koyu'],
  salep: ['uc-cizgi', 'koyu'],
  'elmali-turta': ['ust-yarim', 'koyu'],
};

// Ürünün işareti: topun köşesine konan küçük resim (yazısı yok; ürünün adını topun kendisi taşır).
export function isaretSvg(urunId: string): string {
  const isaret = URUN_ISARETLERI[urunId];
  if (!isaret) return '';
  const [sekil, zemin] = isaret;
  const parcalar: Nokta[][] = SEKILLER[sekil];
  const yol = parcalar.map((p) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'Z').join('');
  return `<svg class="isaret ${zemin}" data-isaret="${sekil}-${zemin}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.2"/><path fill-rule="evenodd" d="${yol}"/></svg>`;
}
