// Giriş noktası: oyunu sayfaya kurar.
// Yazı tipi: Poppins (açık lisanslı, OFL; Kemal 5 Kasım 2026: "ilk adımla" eklensin).
// Yalnız Latin ve Türkçe harfler; kullanılan kalınlıklar.
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-ext-400.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-ext-600.css';
import '@fontsource/poppins/latin-700.css';
import '@fontsource/poppins/latin-ext-700.css';
import '@fontsource/poppins/latin-800.css';
import '@fontsource/poppins/latin-ext-800.css';
import './stil.css';
import { Oyun } from './oyun';
import { dilEtiketi } from './dil';
import { sesiHazirla, sesKur } from './ses';
import { denetimAdresi } from './denetim';
import { reklamBaslat } from './reklam';
import { IPHONE } from './platform';

document.documentElement.lang = dilEtiketi();

const kok = document.getElementById('kok');
if (kok) {
  const oyun = new Oyun(kok);
  // Ekran denetimi (araclar/ekran-denetimi.cjs) yalnız "?denetim" adresinde oyuna erişir;
  // mağaza derlemesinde bu satır paketten çıkar (src/denetim.ts).
  if (denetimAdresi()) Object.assign(window, { dkLite: oyun });
  // Ödüllü reklam (tasarım belgesi 0.81): yalnız Play paketinde; önce onay formu (AB), sonra reklam.
  // İlk ekran çizildikten sonra başlar, açılış görüntüsünün üstünde takılı kalmaz. Web'de hiçbir şey yapmaz.
  requestAnimationFrame(() => void reklamBaslat());
}
// iPhone'da düğmenin basılı görünümü (:active) ancak sayfada bir dokunma dinleyicisi
// varsa çalışır; bu boş dinleyici yalnız onu açar, hiçbir şey yapmaz.
document.addEventListener('touchstart', () => {}, { passive: true });

// iPhone Safari "yakınlaştırma kapalı" ayarını dinlemiyor (Kemal, 9 Kasım: kardeşinin iPhone'unda
// 2. bölümde oyun büyüdü, ekran kaydı). İki parmakla büyütme ve hızlı çift dokunuşla büyütme kapatılır.
for (const ad of ['gesturestart', 'gesturechange', 'gestureend']) {
  document.addEventListener(ad, (e) => e.preventDefault(), { passive: false });
}
// Kaydırma dokunuş sayılmaz (tasarım belgesi 1.23): parmağı KAYMA_SINIRI'ndan çok oynayan hareket ne tıklama verir ne de
// çift dokunuşun ilki olur; yoksa Bölümler'de iki hızlı kaydırma bölüm açar, Mağaza'da satın aldırır.
const KAYMA_SINIRI = 10; // piksel (teknik değer; tarayıcıların dokunuş payı kadar)
const parmaklar = new Map<number, { x: number; y: number; kaydi: boolean }>();
document.addEventListener(
  'touchstart',
  (e) => {
    for (const p of e.changedTouches) parmaklar.set(p.identifier, { x: p.clientX, y: p.clientY, kaydi: false });
  },
  { passive: true, capture: true },
);
const kaymaBak = (e: TouchEvent) => {
  for (const p of e.changedTouches) {
    const b = parmaklar.get(p.identifier);
    if (b && Math.hypot(p.clientX - b.x, p.clientY - b.y) > KAYMA_SINIRI) b.kaydi = true;
  }
};
document.addEventListener('touchmove', kaymaBak, { passive: true, capture: true });
document.addEventListener('touchcancel', (e) => {
  for (const p of e.changedTouches) parmaklar.delete(p.identifier);
}, { passive: true, capture: true });
let sonDokunus = -Infinity;
document.addEventListener(
  'touchend',
  (e) => {
    const simdi = e.timeStamp;
    kaymaBak(e);
    let kaydi = false;
    for (const p of e.changedTouches) {
      if (parmaklar.get(p.identifier)?.kaydi) kaydi = true;
      parmaklar.delete(p.identifier);
    }
    if (kaydi) {
      sonDokunus = -Infinity;
      return;
    }
    if (IPHONE && e.touches.length === 0) {
      // iPhone'un tarayıcısı, dokunuş biterken ekranda bir şey değişirse (ör. her saniye yenilenen can sayacı) dokunuşu "fareyle
      // üstüne gelme" sayar ve tıklama üretmez: oyuncunun ilk dokunuşu boşa gider (25 Aralık 2026, simülatörde 16 ilk dokunuşun
      // 2'si). Bu yüzden iPhone paketinde düğmenin tıklaması tarayıcıdan beklenmez, burada verilir.
      const dugme = (e.target as HTMLElement | null)?.closest<HTMLElement>('button, [role="button"], a');
      if (dugme) {
        e.preventDefault();
        sonDokunus = simdi;
        dugme.click();
        return;
      }
    }
    if (simdi - sonDokunus < 350 && e.touches.length === 0) {
      // Çift dokunuşun ikincisi: büyütmeyi engelle. Engellenince tarayıcı "tıklama" üretmez;
      // düğmeye hızlı ikinci dokunuş boşa gitmesin diye tıklama elle verilir.
      e.preventDefault();
      const hedef = e.target as HTMLElement | null;
      hedef?.closest<HTMLElement>('button, [role="button"], a')?.click();
    }
    sonDokunus = simdi;
  },
  { passive: false },
);
document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });

// Sesler ve arka müzik (src/ses.ts): dosyalar ilk dokunuşta iner, ses yalnız dokunuşla açılır; her dokunuşta bakılır,
// uyuyan ses geri gelir (arama, ekran kilidi).
// iPhone dokunuşu parmak kalkınca sayar, bu yüzden pointerup ve click.
sesKur();
for (const ad of ['pointerdown', 'pointerup', 'click']) document.addEventListener(ad, () => sesiHazirla(), { capture: true });
