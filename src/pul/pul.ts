// Bir posta pulu (tasarım belgesi 0.49): tırtıklı kenar, krem zemin, ince çizgi; pul yazısızdır.
// Kart oyunundaki Pul.tsx'in DOM hâli (DK Lite React kullanmaz). Renkler stil.css'ten (.pul).
// - Kazanılmış pulun görseli varsa (pullar.ts) görsel pulun tamamıdır (dişli kenarı, kâğıdı,
//   çerçevesi içinde; dışı saydam); yer tutucu çerçeve çizilmez.
// - Görseli yoksa içi boş yer tutucu çerçeve. Büyük pul (çeyreğin 4. pulu) çift çerçeve ve köşe süsü.
// - Kazanılmamış pul soluk; gelecek ayın pulu çok soluk ve kilitli.
// - Soluk pul (Kemal, 1 Aralık 2026: "pul deseni gidiyor"): soluklaştırma yalnız resme uygulanır; pulun
//   biçimi (tırtıklı kenar, kâğıt kenarı) her durumda tam ve net. Görselli pul soluk çizilince kâğıdı
//   görselin kendi kenarından kesilir, resmi neredeyse tek renk, çok düşük kontrastlı bir siluet olur
//   (sürpriz). Renkler CSS'ten (.pul-kagit-renk, .pul-siluet-renk). Görselsiz soluk pul: aynı kâğıt,
//   içi siluet renginde düz.
// - Açılış (acilis.ts): pul kazanılınca onu ilk gösteren ekranda soluk hâlin üstünde renkli hâl belirir,
//   pul hafifçe büyüyüp yerine oturur (stil.css: .pul.pul-acilis); ses yok.
import type { PulDurumu } from './seri';
import { pulGorseli } from './pullar';
import { acilisAl } from './acilis';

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

// Resmin kâğıt payı (pulun eninin oranı): soluk pulda siluet bunun içinde kalır
const RESIM_PAYI = 0.072;

export interface PulSecenegi {
  onizleme?: boolean; // takvimdeki ayın pulu: görseli varsa kazanılmadan da (siluet) çizilir
  acilabilir?: boolean; // açılışı henüz gösterilmediyse bir kez oynar (acilis.ts)
  acilis?: boolean; // pulun kazanıldığı an (gün sonu penceresi): her durumda oynar
}

export function pulCiz(anahtar: string, durum: PulDurumu, buyuk: boolean, etiket: string, secenek: PulSecenegi = {}): SVGSVGElement {
  const o = buyuk ? OLCU.buyuk : OLCU.kucuk;
  const kazanildi = durum === 'kazanildi';
  const acilis = kazanildi && (secenek.acilis || secenek.acilabilir) ? acilisAl(anahtar, !!secenek.acilis) : false;
  const gorsel = kazanildi || secenek.onizleme ? pulGorseli(anahtar) : null;
  const svg = svgOge('svg', { class: `pul ${buyuk ? 'buyuk' : ''} ${durum}`, viewBox: `0 0 ${o.en} ${o.boy}`, role: 'img' });
  if (etiket) svg.setAttribute('aria-label', etiket);
  else svg.setAttribute('aria-hidden', 'true');
  if (gorsel) svg.classList.add('resimli');
  if (acilis) svg.classList.add('pul-acilis');
  const id = `pul-${++sayac}`;
  const defs = svgOge('defs', {});
  const maske = svgOge('mask', { id: `${id}-tirtik` });
  maske.append(svgOge('rect', { width: o.en, height: o.boy, fill: '#fff' }), ...delikler(o.en, o.boy, o.delik, o.aralik));
  defs.appendChild(maske);
  svg.appendChild(defs);
  const ic = { x: o.pay, y: o.pay, w: o.en - 2 * o.pay, h: o.boy - 2 * o.pay };
  const resim = (nitelik: Record<string, string | number> = {}) =>
    svgOge('image', { href: gorsel!, width: o.en, height: o.boy, preserveAspectRatio: 'xMidYMid meet', ...nitelik });

  // Yer tutucu çerçeve: tırtıklı kâğıt, ince çizgi, büyük pulda çift çerçeve ve köşe süsü
  const cerceve = (dolu: boolean): SVGElement[] => {
    const l: SVGElement[] = [svgOge('rect', { class: 'pul-zemin', width: o.en, height: o.boy, mask: `url(#${id}-tirtik)` })];
    if (!dolu) l.push(svgOge('rect', { class: 'pul-bos-ic', x: ic.x, y: ic.y, width: ic.w, height: ic.h }));
    l.push(svgOge('rect', { class: 'pul-cizgi', x: ic.x, y: ic.y, width: ic.w, height: ic.h }));
    if (buyuk) {
      const sus = 3.2; // ikinci çerçevenin içe payı
      l.push(svgOge('rect', { class: 'pul-cizgi', x: ic.x + sus, y: ic.y + sus, width: ic.w - 2 * sus, height: ic.h - 2 * sus }));
      for (const [x, y] of [
        [ic.x, ic.y],
        [ic.x + ic.w, ic.y],
        [ic.x, ic.y + ic.h],
        [ic.x + ic.w, ic.y + ic.h],
      ]) {
        l.push(svgOge('path', { class: 'pul-sus', d: `M${x} ${y - 2.2} L${x + 2.2} ${y} L${x} ${y + 2.2} L${x - 2.2} ${y} Z` }));
      }
    }
    return l;
  };

  // Soluk hâl: kâğıt ve kenar tam, resim siluet
  const soluk = (): SVGElement[] => {
    if (!gorsel) return cerceve(false);
    // Kâğıt: görselin biçimi (tırtıklar dahil) tek renk
    const kagit = svgOge('filter', { id: `${id}-kagit`, x: 0, y: 0, width: 1, height: 1 });
    kagit.append(svgOge('feFlood', { class: 'pul-kagit-renk' }), svgOge('feComposite', { in2: 'SourceAlpha', operator: 'in' }));
    // Siluet: gri tona çevrilir, hafif bulanır, kontrastı çok düşürülür, siluet rengiyle boyanır
    const siluet = svgOge('filter', { id: `${id}-siluet`, x: 0, y: 0, width: 1, height: 1, 'color-interpolation-filters': 'sRGB' });
    const donuk = svgOge('feComponentTransfer', { in: 'bulanik', result: 'donuk' });
    for (const k of ['feFuncR', 'feFuncG', 'feFuncB'] as const) donuk.appendChild(svgOge(k, { type: 'linear', slope: 0.08, intercept: 0.92 }));
    siluet.append(
      svgOge('feColorMatrix', { type: 'matrix', values: '0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0', result: 'gri' }),
      svgOge('feGaussianBlur', { in: 'gri', stdDeviation: o.en * 0.02, result: 'bulanik' }),
      donuk,
      svgOge('feFlood', { class: 'pul-siluet-renk', result: 'renk' }),
      svgOge('feBlend', { in: 'donuk', in2: 'renk', mode: 'multiply', result: 'boyali' }),
      svgOge('feComposite', { in: 'boyali', in2: 'SourceAlpha', operator: 'in' }),
    );
    const pay = o.en * RESIM_PAYI;
    const kirp = svgOge('clipPath', { id: `${id}-resim` });
    kirp.appendChild(svgOge('rect', { x: pay, y: pay, width: o.en - 2 * pay, height: o.boy - 2 * pay }));
    defs.append(kagit, siluet, kirp);
    return [resim({ class: 'pul-kagit', filter: `url(#${id}-kagit)` }), resim({ filter: `url(#${id}-siluet)`, 'clip-path': `url(#${id}-resim)` })];
  };
  // Renkli hâl: görsel pulun tamamı; görseli yoksa dolu yer tutucu
  const renkli = (): SVGElement[] => (gorsel ? [resim()] : cerceve(true));

  if (!kazanildi) svg.append(...soluk());
  else if (acilis) {
    const g1 = svgOge('g', { class: 'pul-soluk' });
    g1.append(...soluk());
    const g2 = svgOge('g', { class: 'pul-renk' });
    g2.append(...renkli());
    svg.append(g1, g2);
  } else svg.append(...renkli());

  if (durum === 'gelecek') {
    // Kilit: gelecek ayın pulu henüz açılmadı
    const kilit = svgOge('g', { class: 'pul-kilit', transform: `translate(${o.en / 2} ${o.boy / 2})` });
    kilit.append(svgOge('path', { d: 'M-3.2 -1 V-3.4 A3.2 3.2 0 0 1 3.2 -3.4 V-1' }), svgOge('rect', { x: -4.6, y: -1, width: 9.2, height: 7, rx: 1.2 }));
    svg.appendChild(kilit);
  }
  return svg;
}
