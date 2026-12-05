// Kazanılan aylar ("YYYY-AA" listesi; seri.ts bunu okur). Kazanılan pul kaybolmaz.
//
// Kural (Kemal, 1 Aralık 2026; tasarım belgesi 0.49, 0.55): ayın takvimindeki bütün günlerin günlük
// bölümü kazanılınca o ayın pulu gelir; çeyreğin üç pulu tamamlanınca büyük pul (seri.ts). Ayrı pul
// kaydı yok: kazanılan aylar günlük bölümün yıldızlarından hesaplanır (src/gunlukBolum.ts).
import { gunlukYildizlar, tamamlananAylar } from '../gunlukBolum';
import { simdi as telefonTarihi } from '../tarih';

// Telefonun yerel ayı: "YYYY-AA" (denemede taklit edilebilir, src/tarih.ts)
export function buAy(simdi: Date = telefonTarihi()): string {
  return `${simdi.getFullYear()}-${String(simdi.getMonth() + 1).padStart(2, '0')}`;
}

export function kazanilanAylar(): string[] {
  return tamamlananAylar(gunlukYildizlar());
}
