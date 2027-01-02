// 2.0.0 ekran düzeni (tasarım belgesi 2.00; denemede, Kemal onaylamadı): üç kalıbın ortak parçaları.
//   Sahne: resim ekranı kaplar (Ana ekran, Kaybettin).
//   Kâğıt: arkadaki ekran kararır, alttan mor-sarı tenteli krem kâğıt çıkar (Mola, Ayarlar, Baştan mı?, Ayrıntı).
//   Sayfa: krem düz zemin, sol üstte geri (Günlük, Mağaza, Albüm).
// Büyük düğme her kalıpta aynı yerde ve aynı biçimde: üstte küçük yazı, altında büyük yazı.
// Renkler stil.css'te "--m-" ile başlayan değişkenlerde; görünüş orada.
import { t } from './dil';

const CIZGI = (ic: string) =>
  `<svg class="m2-simge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg>`;

// Çizgi simgeler: ekibin kendi sade çizimleri (docs/lisanslar.md).
export const SIMGE = {
  geri: CIZGI('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
  bolumler: CIZGI('<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>'),
  gunluk: CIZGI('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'),
  magaza: CIZGI('<path d="M4 10v9.5h16V10"/><path d="M3 6.5 4.5 4h15L21 6.5v1.2a2.3 2.3 0 0 1-4.5.6 2.3 2.3 0 0 1-4.5 0 2.3 2.3 0 0 1-4.5 0A2.3 2.3 0 0 1 3 7.7z"/><path d="M9.5 19.5v-5h5v5"/>'),
  album: CIZGI('<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M9 4v16M12.5 8.5h4"/>'),
  ayarlar: CIZGI('<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.5 2.4 2.7-.6.9 2.6 2.6.9-.6 2.7 2.4 1.2-2.4 1.5.6 2.7-2.6.9-.9 2.6-2.7-.6L12 21.2l-1.5-2.1-2.7.6-.9-2.6-2.6-.9.6-2.7L2.5 12l2.4-1.5-.6-2.7 2.6-.9.9-2.6 2.7.6z"/>'),
  bastan: CIZGI('<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 4.5v4.2h4.2"/>'),
  ev: CIZGI('<path d="M4 11 12 4l8 7"/><path d="M6 9.8V20h12V9.8"/><path d="M10 20v-5.5h4V20"/>'),
  ayrinti: CIZGI('<rect x="4" y="4" width="16" height="16" rx="2.5"/><path d="M8 4v16M11.5 9h5M11.5 13h5"/>'),
  yildiz: CIZGI('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>'),
  kapat: CIZGI('<path d="M6 6l12 12M18 6 6 18"/>'),
};

// Büyük düğme: üstte küçük yazı (iş), altında büyük yazı (ne). Üst yazı boşsa tek satır.
export function buyukDugme(id: string, ust: string, alt: string, renk: 'mor' | 'sari', is: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = `m2-buyuk ${renk}`;
  if (id) d.id = id;
  buyukDugmeYaz(d, ust, alt);
  d.addEventListener('click', is);
  return d;
}

export function buyukDugmeYaz(d: HTMLButtonElement, ust: string, alt: string): void {
  d.textContent = '';
  if (ust) {
    const u = document.createElement('span');
    u.className = 'm2-buyuk-ust';
    u.textContent = ust;
    d.appendChild(u);
  }
  const a = document.createElement('span');
  a.className = 'm2-buyuk-alt';
  a.textContent = alt;
  d.appendChild(a);
  d.classList.toggle('tek', !ust);
}

// Üçlü sıradaki küçük düğme: üstte çizgi simge, altında yazı.
export function kucukDugme(id: string, simge: string, yazi: string, is: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'm2-kucuk';
  if (id) d.id = id;
  d.innerHTML = simge;
  const y = document.createElement('span');
  y.className = 'm2-kucuk-yazi';
  y.textContent = yazi;
  d.appendChild(y);
  d.addEventListener('click', is);
  return d;
}

export function uclu(...dugmeler: HTMLElement[]): HTMLDivElement {
  const s = document.createElement('div');
  s.className = 'm2-uclu';
  s.append(...dugmeler);
  return s;
}

// Yuvarlak mor geri düğmesi (Sayfa) ya da çizgi geri oku (Kâğıt). Telefonun geri tuşu da buna basar ([data-geri]).
export function geriDugme(id: string, is: () => void, cizgi = false): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = cizgi ? 'm2-geri cizgi' : 'm2-geri';
  if (id) d.id = id;
  d.dataset.geri = '';
  d.setAttribute('aria-label', t('Geri'));
  d.innerHTML = SIMGE.geri;
  d.addEventListener('click', is);
  return d;
}

export interface Sayfa {
  ort: HTMLDivElement;
  kutu: HTMLDivElement;
  // Başlığın sağındaki yer (para, sayaç).
  sag: HTMLDivElement;
  // Kayan içerik.
  govde: HTMLDivElement;
  // Altta sabit duran yer (büyük düğme).
  alt: HTMLDivElement;
}

// Sayfa kalıbı. `ort` bugünkü pencerelerle aynı sınıfı taşır (.odul-ortu): geri tuşu ve denetimler onu tanır.
export function sayfaKur(id: string, baslik: string, geriId: string, geri: () => void): Sayfa {
  const ort = document.createElement('div');
  ort.className = 'odul-ortu m2-sayfa';
  ort.id = id;
  const kutu = document.createElement('div');
  kutu.className = 'm2-sayfa-kutu';
  const ust = document.createElement('div');
  ust.className = 'm2-sayfa-ust';
  const b = document.createElement('div');
  b.className = 'm2-sayfa-baslik';
  b.setAttribute('role', 'heading');
  b.textContent = baslik;
  const sag = document.createElement('div');
  sag.className = 'm2-sayfa-sag';
  ust.append(geriDugme(geriId, geri), b, sag);
  const govde = document.createElement('div');
  govde.className = 'm2-sayfa-govde';
  const alt = document.createElement('div');
  alt.className = 'm2-sayfa-alt';
  kutu.append(ust, govde, alt);
  ort.appendChild(kutu);
  return { ort, kutu, sag, govde, alt };
}

// Hap biçimli sekmeler (Mağaza, Albüm).
export function sekmeler<T extends string>(liste: [T, string][], secili: T, sec: (s: T) => void): HTMLDivElement {
  const s = document.createElement('div');
  s.className = 'm2-sekmeler album-sekmeler' + (liste.length >= 5 ? ' bes' : '');
  s.style.setProperty('--sekme', String(liste.length));
  for (const [kod, ad] of liste) {
    const d = document.createElement('button');
    d.className = 'm2-sekme album-sekme' + (kod === secili ? ' secili' : '');
    d.dataset.sekme = kod;
    d.textContent = ad;
    d.setAttribute('aria-pressed', String(kod === secili));
    d.addEventListener('click', () => sec(kod));
    s.appendChild(d);
  }
  return s;
}

// Kâğıt kalıbının kâğıdı: üstte mor-sarı tente, ortada başlık (solunda isteğe bağlı geri oku), altında içerik.
export function kagitKur(baslik: string, sinif = ''): { kagit: HTMLDivElement; ust: HTMLDivElement; baslikEl: HTMLDivElement } {
  const kagit = document.createElement('div');
  kagit.className = ('m2-kagit ' + sinif).trim();
  const tente = document.createElement('div');
  tente.className = 'm2-tente';
  tente.setAttribute('aria-hidden', 'true');
  const ust = document.createElement('div');
  ust.className = 'm2-kagit-ust';
  const baslikEl = document.createElement('div');
  baslikEl.className = 'm2-kagit-baslik';
  baslikEl.setAttribute('role', 'heading');
  baslikEl.textContent = baslik;
  ust.appendChild(baslikEl);
  kagit.append(tente, ust);
  return { kagit, ust, baslikEl };
}

// Altı çizili yazı düğmesi (ikinci, daha az istenen iş: "Yine de baştan başla").
export function yaziDugme(id: string, yazi: string, is: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'm2-yazi-dugme';
  if (id) d.id = id;
  d.textContent = yazi;
  d.addEventListener('click', is);
  return d;
}
