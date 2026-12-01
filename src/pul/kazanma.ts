// Kazanılan aylar: telefonda saklanır ("YYYY-AA" listesi; seri.ts bunu okur). Kazanılan pul kaybolmaz.
//
// Pulun nasıl kazanılacağı tasarım belgesinde belli (0.49: ayın pulu o ayın görevi bitince gelir),
// ama ayın görevi henüz kodda yok. O gelene kadar DENEME kuralı (Kemal onaylamadı; 1 Aralık 2026):
// oyun o ay açılınca o ayın pulu kazanılır. Görev paketi gelince yalnız `pulAyiniKazan` çağrılan yer
// değişir (main.ts yerine görevin bittiği yer); bu dosyadaki kayıt aynı kalır.
import { PUL_BASLANGIC } from './pullar';

const ANAHTAR = 'dk-lite-pul';
const AY_BICIMI = /^\d{4}-(0[1-9]|1[0-2])$/;

// Telefonun yerel ayı: "YYYY-AA"
export function buAy(simdi: Date = new Date()): string {
  return `${simdi.getFullYear()}-${String(simdi.getMonth() + 1).padStart(2, '0')}`;
}

export function kazanilanAylar(): string[] {
  try {
    const h = JSON.parse(window.localStorage.getItem(ANAHTAR) ?? 'null') as unknown;
    if (Array.isArray(h)) return [...new Set(h.filter((a): a is string => typeof a === 'string' && AY_BICIMI.test(a)))].sort();
  } catch {
    // Okunamadı; koleksiyon boş görünür.
  }
  return [];
}

// Bir ayın pulunu verir (koleksiyonun ilk ayından önceki aylar sayılmaz). Yeni kazanıldıysa true.
export function pulAyiniKazan(ay: string): boolean {
  if (!AY_BICIMI.test(ay) || ay < PUL_BASLANGIC) return false;
  const liste = kazanilanAylar();
  if (liste.includes(ay)) return false;
  liste.push(ay);
  try {
    window.localStorage.setItem(ANAHTAR, JSON.stringify(liste.sort()));
  } catch {
    // Saklanamadı; oyun sürer.
  }
  return true;
}
