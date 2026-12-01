// Pulun açılışı (Kemal, 1 Aralık 2026; kart oyunundaki src/pul/acilis.ts'in React'siz hâli): pul
// kazanılınca onu ilk gösteren ekranda bir kez soluktan renkliye açılır, hafifçe büyüyüp yerine
// oturur (pul.ts, stil.css: .pul.pul-acilis). DK Lite'ta bu ekran çoğunlukla gün sonundaki "Ayın pulu!"
// penceresidir; orada görülmeyen pul (ör. takvimden ya da Albüm → Pullar'dan önce) oralarda bir kez oynar.
// Hangi pulların açılışı gösterildi, bu cihazda saklanır; ikinci açılışta oynamaz.
// İlk kurulum: kayıt hiç yokken o ana kadar kazanılan bütün pullar "gösterildi" sayılır (güncellemeden
// önce kazanılmış pullarda açılış oynamaz).
import { kazanilanAylar } from './kazanma';
import { ayinCeyregi, ceyrekAnahtari, ceyrekTamamMi } from './seri';

const ANAHTAR = 'dk-lite-pul-acilislari';

function oku(): string[] | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    return Array.isArray(v) ? v.filter((a): a is string => typeof a === 'string') : null;
  } catch {
    return null;
  }
}

function yaz(liste: string[]) {
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify([...new Set(liste)].sort()));
  } catch {
    // Saklanamadı; açılış bir kez daha oynayabilir, oyun sürer.
  }
}

// Kazanılan aylar → kazanılan bütün pulların anahtarları (aylık ve büyük)
export function kazanilanPullar(aylar: string[]): string[] {
  const buyuk = aylar.filter((a) => ceyrekTamamMi(aylar, a)).map((a) => ceyrekAnahtari(Number(a.slice(0, 4)), ayinCeyregi(Number(a.slice(5, 7)))));
  return [...new Set([...aylar, ...buyuk])];
}

function kayit(): string[] {
  const l = oku();
  if (l) return l;
  const ilk = kazanilanPullar(kazanilanAylar());
  yaz(ilk);
  return ilk;
}

// Bu pulun açılışı şimdi oynasın mı; oynayacaksa "gösterildi" olur. `zorla`: pulun kazanıldığı an
// (gün sonu penceresi): kayıtta olsa da oynar.
export function acilisAl(anahtar: string, zorla = false): boolean {
  const l = kayit();
  const bekliyor = !!anahtar && !l.includes(anahtar);
  if (bekliyor) yaz([...l, anahtar]);
  return bekliyor || zorla;
}
