// Telefon yan çevrilince "Telefonu dik tut" ekranı (Kemal, 22 Aralık 2026; tasarım belgesi 1.04).
// Oyun dikeydir; yan duran telefonda ekran sığmaz. Ekran açıkken oyunun saati ve sesi durur (src/oyun.ts),
// telefon dik tutulunca oyun kaldığı yerden sürer.
//
// Yalnız dokunmatik ve dar ekranda: yan duran telefonun boyu 500 pikselden kısadır (en büyük iPhone 440), tabletinki
// en az 600. Bilgisayarda (fare) ve tablette hiç çıkmaz. En / boy şartı, dik telefonda klavye açılınca (ekran kısalır,
// yazısı "yatay" sayılabilir) yanlışlıkla çıkmasın diye. Android paketi zaten dikey kilitli (AndroidManifest.xml).
import { t } from './dil';

const YAN_TELEFON = '(orientation: landscape) and (pointer: coarse) and (max-height: 500px) and (min-aspect-ratio: 3/2)';
const sorgu = typeof matchMedia !== 'undefined' ? matchMedia(YAN_TELEFON) : null;

// Telefon şu an yan mı.
export function telefonYan(): boolean {
  return !!sorgu?.matches;
}

const TELEFON_SVG =
  '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="18" y="5" width="28" height="54" rx="6" fill="#fffaf0" stroke="#5a3a22" stroke-width="3.5"/>' +
  '<rect x="23" y="12" width="18" height="36" rx="2" fill="#ffc928"/><circle cx="32" cy="53.5" r="2" fill="#5a3a22"/></svg>';

// Ekranı kurar; telefon yan çevrilince ve dik tutulunca `degisti` çalışır.
export function dikTutKur(degisti: (yan: boolean) => void): void {
  if (!sorgu) return;
  const el = document.createElement('div');
  el.className = 'dik-tut desenli';
  el.id = 'dik-tut';
  el.setAttribute('role', 'status');
  const simge = document.createElement('div');
  simge.className = 'dik-tut-simge';
  simge.innerHTML = TELEFON_SVG;
  const yazi = document.createElement('div');
  yazi.className = 'dik-tut-yazi';
  yazi.textContent = t('Telefonu dik tut');
  el.append(simge, yazi);
  const uygula = () => {
    if (sorgu.matches) document.body.appendChild(el);
    else el.remove();
    degisti(sorgu.matches);
  };
  sorgu.addEventListener('change', uygula);
  if (sorgu.matches) uygula();
}
