// Dil seçimi (Kemal, 9 Kasım 2026: "ayarlar kısmına İngilizce de eklemek istiyorum";
// seçim "Ayarlarda dil seçimi: Türkçe / English"). Portekizce (Brezilya) 15 Aralık 2026'da eklendi
// (Kemal: yayından önce İngilizce ve Portekizce hazır olsun).
// İlk açılışta telefonun diline bakılır: Türkçe ise Türkçe, Portekizce (pt, pt-BR, pt-PT) ise
// Portekizce, öbür bütün dillerde İngilizce. Seçim telefonda saklanır. Çeviriler ekibin; Kemal görür.
// Türkçe kaynak tek yerde: koddaki t('…') metinleri ve ayar dosyası. Çeviriler ayrı dosyalarda
// (src/ceviri/en.ts, src/ceviri/pt.ts); eksik çeviri derlemede yakalanır (araclar/ceviri-denetimi.mjs).
// Yer adları (Liman, Stadyum ...) ve marka adları özel ad olduğu için çevrilmez. Stadyum bir mahalledir (Stadyum Mahallesi).
import { EN, EN_ETKINLIK_TEMASI } from './ceviri/en';
import { PT, PT_ETKINLIK_TEMASI } from './ceviri/pt';

export type Dil = 'tr' | 'en' | 'pt';
// Ayarlar → Dil'deki sıra; her dil kendi dilinde yazılır.
export const DILLER: { dil: Dil; ad: string }[] = [
  { dil: 'tr', ad: 'Türkçe' },
  { dil: 'en', ad: 'English' },
  { dil: 'pt', ad: 'Português' },
];
const ANAHTAR = 'dk-lite-dil';

// Telefonun dilinden oyunun dili: tr → Türkçe, pt* → Portekizce, öbürleri → İngilizce.
export function cihazDili(tel: string): Dil {
  const d = tel.toLowerCase();
  if (d.startsWith('tr')) return 'tr';
  if (d.startsWith('pt')) return 'pt';
  return 'en';
}

function dilOku(): Dil {
  try {
    const d = window.localStorage.getItem(ANAHTAR);
    if (d === 'tr' || d === 'en' || d === 'pt') return d;
  } catch {
    // okunamadı
  }
  return cihazDili((typeof navigator !== 'undefined' && navigator.language) || 'tr');
}

let dil: Dil = typeof window !== 'undefined' ? dilOku() : 'tr';

export function dilAl(): Dil {
  return dil;
}

// Sayfanın dil etiketi (ekran okuyucu ve tarayıcı için).
export function dilEtiketi(): string {
  return dil === 'pt' ? 'pt-BR' : dil;
}

// Dil değişince oyun yeniden açılır (bütün yazılar yeni dilde kurulur).
export function dilSec(d: Dil): void {
  dil = d;
  try {
    window.localStorage.setItem(ANAHTAR, d);
  } catch {
    // saklanamadı
  }
  if (typeof location !== 'undefined') location.reload();
}

const SOZLUK: Record<Dil, Record<string, string> | null> = { tr: null, en: EN, pt: PT };
const TEMA_SOZLUGU: Record<Dil, Record<string, string> | null> = { tr: null, en: EN_ETKINLIK_TEMASI, pt: PT_ETKINLIK_TEMASI };

// Türkçe metni seçili dile çevirir; {0}, {1} yerine verilen değerler gelir.
export function t(tr: string, ...degerler: (string | number)[]): string {
  let s = SOZLUK[dil]?.[tr] ?? tr;
  degerler.forEach((d, i) => {
    s = s.split(`{${i}}`).join(String(d));
  });
  return s;
}

// Etkinlik temasının adını seçili dile çevirir. Temalar ayrı sözlükte: "19 Mayıs" hem özel günün
// hem temanın adı, çevirileri farklı.
export function tTema(tr: string): string {
  return TEMA_SOZLUGU[dil]?.[tr] ?? tr;
}
