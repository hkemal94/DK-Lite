// Görünüm ayarları (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65): yazı boyu ve animasyonları azalt.
// Sayfanın köküne sınıf koyar; stil.css bu sınıflara göre menü ve bilgi yazılarını büyütür, hareketi azaltır.
// Oyun alanı (sütunlar, bant, müşteriler) yazı boyundan etkilenmez.
import type { Ayarlar } from './kayit';

const sistemAzaltiyorMu = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function gorunumUygula(a: Ayarlar): void {
  const k = document.documentElement.classList;
  k.toggle('yazi-buyuk', a.yaziBoyu === 'buyuk');
  // "Sistem": telefonun "hareketi azalt" ayarına uyar; "Açık": her zaman azaltır; "Kapalı": hiç azaltmaz.
  const azalt = a.animasyon === 'azalt' || (a.animasyon === 'sistem' && sistemAzaltiyorMu());
  k.toggle('hareket-az', azalt);
}

