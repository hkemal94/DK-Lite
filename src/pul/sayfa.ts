// Pul koleksiyonu sayfası (tasarım belgesi 0.49), Albüm'ün "Pullar" sekmesi. Kart oyunundaki
// KoleksiyonSayfasi.tsx'in DOM hâli. Her yıl bir bölüm (yeniden eskiye); her çeyrek bir satır:
// üç aylık pul ve yanında büyük 4. pul, altında çeyreğin ayları ve yılı. Pullar yazısız.
// Koleksiyonun ilk ayından (pullar.ts → PUL_BASLANGIC) önce biten çeyrekler görünmez.
// Burada ilk kez görünen yeni pul açılışını bir kez oynar (acilis.ts).
import { t } from '../dil';
import { pulCiz } from './pul';
import { PUL_BASLANGIC } from './pullar';
import { ceyreginAylari, pulDurumu, ayAnahtari, type PulDurumu } from './seri';

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const ayAdi = (ay: number) => t(AYLAR[ay - 1]);

const DURUM_ADI: Record<PulDurumu, string> = { kazanildi: 'Kazanıldı', eksik: 'Henüz yok', gelecek: 'Kilitli' };

export interface PulSayfasi {
  el: HTMLDivElement;
  kazanilan: number; // aylık + büyük
  toplam: number; // sayfada görünen pul sayısı
}

export function pulSayfasiCiz(kazanilanAylar: string[], bugun: string): PulSayfasi {
  const ilkYil = Number(PUL_BASLANGIC.slice(0, 4));
  const k = pulDurumu(kazanilanAylar, bugun, ilkYil);
  const el = document.createElement('div');
  el.className = 'pul-koleksiyonu';
  let kazanilan = 0;
  let toplam = 0;
  for (const y of [...k.yillar].reverse()) {
    const ceyrekler = y.ceyrekler.filter((c) => ayAnahtari(c.yil, ceyreginAylari(c.ceyrek)[2]) >= PUL_BASLANGIC);
    if (!ceyrekler.length) continue;
    const bolum = document.createElement('section');
    bolum.className = 'pul-yil';
    bolum.dataset.yil = String(y.yil);
    const baslik = document.createElement('h3');
    baslik.textContent = String(y.yil);
    bolum.appendChild(baslik);
    for (const c of ceyrekler) {
      const [ilk, , son] = ceyreginAylari(c.ceyrek);
      const ceyrekAdi = `${ayAdi(ilk)}–${ayAdi(son)} ${c.yil}`;
      const satir = document.createElement('figure');
      satir.className = 'pul-ceyrek';
      satir.dataset.ceyrek = c.anahtar;
      const seri = document.createElement('div');
      seri.className = 'pul-seri';
      for (const a of c.aylar) {
        toplam++;
        if (a.durum === 'kazanildi') kazanilan++;
        seri.appendChild(pulCiz(a.anahtar, a.durum, false, `${ayAdi(a.ay)} ${a.yil} · ${t(DURUM_ADI[a.durum])}`, { acilabilir: true }));
      }
      toplam++;
      if (c.buyuk === 'kazanildi') kazanilan++;
      seri.appendChild(pulCiz(c.anahtar, c.buyuk, true, `${t('Büyük pul')} · ${ceyrekAdi} · ${t(DURUM_ADI[c.buyuk])}`, { acilabilir: true }));
      const alt = document.createElement('figcaption');
      alt.textContent = ceyrekAdi;
      satir.append(seri, alt);
      bolum.appendChild(satir);
    }
    el.appendChild(bolum);
  }
  const not = document.createElement('p');
  not.className = 'pul-not';
  not.textContent = t('Bir ayın bütün günlük bölümleri kazanılınca o ayın pulu gelir. Bir çeyreğin üç pulu tamamlanınca büyük pul gelir.');
  el.appendChild(not);
  return { el, kazanilan, toplam };
}
