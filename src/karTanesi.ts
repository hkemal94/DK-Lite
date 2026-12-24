// Kar tanesi (Kemal, 24 Aralık 2026: "ok gibi görünüyor, gerçek kar tanesi gibi olsun"; tasarım belgesi 1.20).
// Oyundaki bütün kar taneleri buradan gelir: ay ve etkinlik süsleri (src/ayTemasi.ts), Kış teması (stil.css, --kar-*).
// Kendi çizimimiz: 60° arayla altı eş kol; yan dallar kolun içinden dışa doğru 60° açılır, uca varmaz (ok başı olmasın).

// Bu boya (piksel) kadar sade hâli: her kolda bir çift dal. Büyüğünde iki çift; küçükte iki çift birbirine yapışıyor.
const SADE_BOY = 24;
// [dalın koldaki yeri (merkezden), boyu]; 24x24 kutuda, kolun boyu 10.
const DALLAR = { sade: [[6.2, 3]], tam: [[4.2, 2], [7, 2.6]] };

const yuvarla = (x: number) => Math.round(x * 100) / 100;

// 24x24 kutuda SVG gövdesi. `boy`: ekranda kaç piksel görüneceği; `kalinlik` verilmezse 1,8 (iki çift dalda 1,5).
export function karTanesi(renk: string, boy: number, kalinlik?: number): string {
  const sade = boy <= SADE_BOY;
  const dallar = (sade ? DALLAR.sade : DALLAR.tam)
    .map(([yer, uzun]) => {
      const x = yuvarla(uzun * Math.sin(Math.PI / 3));
      const y = yuvarla(12 - yer - uzun / 2);
      return `M${yuvarla(12 - x)} ${y}L12 ${yuvarla(12 - yer)}L${yuvarla(12 + x)} ${y}`;
    })
    .join('');
  const kollar = [0, 60, 120, 180, 240, 300].map((aci) => `<path transform="rotate(${aci} 12 12)" d="M12 12V2${dallar}"/>`).join('');
  return `<g stroke="${renk}" stroke-width="${kalinlik ?? (sade ? 1.8 : 1.5)}" stroke-linecap="round" stroke-linejoin="round" fill="none">${kollar}</g>`;
}

const svgUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// Kış teması (mağaza): zemin deseni ve mağazadaki örnek. Bir kez, oyun kurulurken; stil.css bu değişkenleri okur.
export function karDegiskenleri(kok: HTMLElement): void {
  const tane = (x: number, y: number, boy: number) => `<g transform="translate(${x - boy / 2} ${y - boy / 2}) scale(${boy / 24})">${karTanesi('#ffffff', boy, 2)}</g>`;
  kok.style.setProperty(
    '--kar-desen',
    svgUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><g opacity="0.9">${tane(30, 34, 28)}${tane(90, 88, 20)}</g><g fill="#ffffff"><circle cx="86" cy="26" r="3"/><circle cx="24" cy="96" r="2.5"/><circle cx="60" cy="62" r="2"/></g></svg>`,
    ),
  );
  kok.style.setProperty('--kar-simge', svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${karTanesi('#5b8fbf', 34)}</svg>`));
}
