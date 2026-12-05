// Telefonun tarihi (aylık tema, etkinlik, günlük bölüm, pul). Tasarım belgesi 0.63; Kemal, 5 Aralık 2026.
//
// Oyun telefonun kendi tarihini kullanır. Deneme için tarih taklit edilebilir (ekran görüntüsü ve
// "o ay nasıl görünüyor" denemesi); yalnız iki yerde çalışır, oyuncuya kapalıdır:
// - Deneme modu açıkken (gizli deneme anahtarı, src/deneme.ts): Ayarlar'daki "Deneme tarihi" satırı
//   tarihi bu telefonda saklar; "Bugün" düğmesi taklidi kaldırır.
// - Ekran denetimi adresinde ("?denetim"): adresteki "tarih=YYYY-AA-GG" ya da aynı saklı tarih.
// Taklit yalnız günü değiştirir; saat, can dolumu ve süreler gerçek saatle işler.
import { denemeAcikMi } from './deneme';

const ANAHTAR = 'dk-lite-deneme-tarih';
const BICIM = /^\d{4}-\d{2}-\d{2}$/;

function denetimAdresi(): boolean {
  return typeof location !== 'undefined' && location.search.includes('denetim');
}

// Taklit edilen tarih ("YYYY-AA-GG") ya da yoksa ''.
export function taklitTarih(): string {
  if (typeof window === 'undefined') return '';
  const izinli = denemeAcikMi() || denetimAdresi();
  if (!izinli) return '';
  if (denetimAdresi()) {
    const adres = new URLSearchParams(location.search).get('tarih') ?? '';
    if (BICIM.test(adres)) return adres;
  }
  try {
    const t = window.localStorage.getItem(ANAHTAR) ?? '';
    if (BICIM.test(t)) return t;
  } catch {
    // okunamadı
  }
  return '';
}

// Deneme tarihini saklar ('' taklidi kaldırır).
export function taklitTarihAyarla(tarih: string): void {
  try {
    if (BICIM.test(tarih)) window.localStorage.setItem(ANAHTAR, tarih);
    else window.localStorage.removeItem(ANAHTAR);
  } catch {
    // saklanamadı: taklit olmaz
  }
}

// Şimdi: gerçek saat; taklit varsa gün o güne çekilir (saat aynı kalır).
export function simdi(): Date {
  const d = new Date();
  const t = taklitTarih();
  if (!t) return d;
  const [yil, ay, gun] = t.split('-').map(Number);
  return new Date(yil, ay - 1, gun, d.getHours(), d.getMinutes(), d.getSeconds());
}
