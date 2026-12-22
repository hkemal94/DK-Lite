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
import { muzikGuncelle, sesiHazirla } from './ses';
import { denetimAdresi } from './denetim';
import { reklamBaslat } from './reklam';
import { trOnayPenceresi } from './reklamOnayiTr';

document.documentElement.lang = dilEtiketi();

const kok = document.getElementById('kok');
if (kok) {
  const oyun = new Oyun(kok);
  // Ekran denetimi (araclar/ekran-denetimi.cjs) yalnız "?denetim" adresinde oyuna erişir;
  // mağaza derlemesinde bu satır paketten çıkar (src/denetim.ts).
  // Türkiye reklam onayı penceresi de yalnız denetimde dışarıdan açılabilir (telefonda reklam akışı açar).
  if (denetimAdresi()) Object.assign(window, { dkLite: oyun, dkLiteTrOnay: trOnayPenceresi });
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
let sonDokunus = 0;
document.addEventListener(
  'touchend',
  (e) => {
    const simdi = e.timeStamp;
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

// Müzik (src/ses.ts): tarayıcı ilk dokunuştan önce ses açmaz; ilk dokunuşta bir kez denenir.
// Müzik dosyası yok (Kemal istemedi, 0.99), hiçbir şey çalmaz.
document.addEventListener('pointerdown', () => muzikGuncelle(), { once: true, capture: true });
// Efekt sesleri: ses yalnız dokunuşla açılır; her dokunuşta bakılır, uyuyan ses geri gelir (arama, ekran kilidi).
// iPhone dokunuşu parmak kalkınca sayar, bu yüzden pointerup ve click.
for (const ad of ['pointerdown', 'pointerup', 'click']) document.addEventListener(ad, () => sesiHazirla(), { capture: true });
