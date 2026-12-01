// Bir posta pulu (tasarım belgesi 0.49): tırtıklı kenar, krem zemin, ince çizgi; pul yazısızdır.
// Kart oyunundaki Pul.tsx'in DOM hâli (DK Lite React kullanmaz). Renkler stil.css'ten (.pul).
// - Kazanılmış pulun görseli varsa (pullar.ts) görsel pulun tamamıdır (dişli kenarı, kâğıdı,
//   çerçevesi içinde; dışı saydam); yer tutucu çerçeve çizilmez.
// - Görseli yoksa içi boş yer tutucu çerçeve. Büyük pul (çeyreğin 4. pulu) çift çerçeve ve köşe süsü.
// - Kazanılmamış pul soluk; gelecek ayın pulu çok soluk ve kilitli.
import type { PulDurumu } from './seri';
import { pulGorseli } from './pullar';

const NS = 'http://www.w3.org/2000/svg';

// Ölçüler pul biriminde (viewBox); ekrandaki boyutu CSS verir
const OLCU = {
  kucuk: { en: 50, boy: 60, delik: 2.1, aralik: 6.2, pay: 6.5 },
  buyuk: { en: 66, boy: 80, delik: 2.1, aralik: 6.2, pay: 7 },
};

let sayac = 0;

function svgOge<K extends keyof SVGElementTagNameMap>(ad: K, nitelik: Record<string, string | number>): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, ad);
  for (const [a, d] of Object.entries(nitelik)) e.setAttribute(a, String(d));
  return e;
}

// Kenar boyunca eşit aralıklı yarım daire oyuklar (tırtık)
function delikler(en: number, boy: number, r: number, aralik: number): SVGCircleElement[] {
  const d: { x: number; y: number }[] = [];
  const yatay = Math.max(2, Math.round(en / aralik));
  const dikey = Math.max(2, Math.round(boy / aralik));
  for (let i = 0; i < yatay; i++) {
    const x = ((i + 0.5) * en) / yatay;
    d.push({ x, y: 0 }, { x, y: boy });
  }
  for (let i = 0; i < dikey; i++) {
    const y = ((i + 0.5) * boy) / dikey;
    d.push({ x: 0, y }, { x: en, y });
  }
  return d.map((p) => svgOge('circle', { cx: p.x, cy: p.y, r, fill: '#000' }));
}

export function pulCiz(anahtar: string, durum: PulDurumu, buyuk: boolean, etiket: string): SVGSVGElement {
  const o = buyuk ? OLCU.buyuk : OLCU.kucuk;
  const svg = svgOge('svg', { class: `pul ${buyuk ? 'buyuk' : ''} ${durum}`, viewBox: `0 0 ${o.en} ${o.boy}`, role: 'img' });
  if (etiket) svg.setAttribute('aria-label', etiket);
  else svg.setAttribute('aria-hidden', 'true');
  const gorsel = durum === 'kazanildi' ? pulGorseli(anahtar) : null;
  if (gorsel) {
    svg.classList.add('resimli');
    svg.appendChild(svgOge('image', { href: gorsel, width: o.en, height: o.boy, preserveAspectRatio: 'xMidYMid meet' }));
    return svg;
  }
  const id = `pul-tirtik-${++sayac}`;
  const defs = svgOge('defs', {});
  const maske = svgOge('mask', { id });
  maske.append(svgOge('rect', { width: o.en, height: o.boy, fill: '#fff' }), ...delikler(o.en, o.boy, o.delik, o.aralik));
  defs.appendChild(maske);
  const ic = { x: o.pay, y: o.pay, w: o.en - 2 * o.pay, h: o.boy - 2 * o.pay };
  svg.append(
    defs,
    svgOge('rect', { class: 'pul-zemin', width: o.en, height: o.boy, mask: `url(#${id})` }),
    svgOge('rect', { class: 'pul-cizgi', x: ic.x, y: ic.y, width: ic.w, height: ic.h }),
  );
  if (buyuk) {
    const sus = 3.2; // ikinci çerçevenin içe payı
    svg.appendChild(svgOge('rect', { class: 'pul-cizgi', x: ic.x + sus, y: ic.y + sus, width: ic.w - 2 * sus, height: ic.h - 2 * sus }));
    for (const [x, y] of [
      [ic.x, ic.y],
      [ic.x + ic.w, ic.y],
      [ic.x, ic.y + ic.h],
      [ic.x + ic.w, ic.y + ic.h],
    ]) {
      svg.appendChild(svgOge('path', { class: 'pul-sus', d: `M${x} ${y - 2.2} L${x + 2.2} ${y} L${x} ${y + 2.2} L${x - 2.2} ${y} Z` }));
    }
  }
  if (durum === 'gelecek') {
    // Kilit: gelecek ayın pulu henüz açılmadı
    const kilit = svgOge('g', { class: 'pul-kilit', transform: `translate(${o.en / 2} ${o.boy / 2})` });
    kilit.append(svgOge('path', { d: 'M-3.2 -1 V-3.4 A3.2 3.2 0 0 1 3.2 -3.4 V-1' }), svgOge('rect', { x: -4.6, y: -1, width: 9.2, height: 7, rx: 1.2 }));
    svg.appendChild(kilit);
  }
  return svg;
}
