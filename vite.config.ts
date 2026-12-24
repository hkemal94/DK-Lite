import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

// Hakkında'daki sürüm mağazadakiyle hep aynı olsun: tek yerden, Android paketinin ayarından okunur.
const surum = /versionName "([\d.]+)"/.exec(readFileSync(new URL('./android/app/build.gradle', import.meta.url), 'utf8'))?.[1];
if (!surum) throw new Error('android/app/build.gradle içinde versionName bulunamadı');

// Ayar dosyalarındaki iç notlar ("aciklama", "durum", "not": kim, ne zaman, neden) kaynakta kalır, pakete girmez
// (tasarım belgesi 1.18). Hukuki metinlerde yalnız dosyanın başındaki "aciklama" nottur; "not" ekranda yazar.
// index.html'deki notlar da çıkar. Denetim: araclar/paket-denetimi.mjs.
const NOTLAR: Record<string, (d: Record<string, unknown>) => unknown> = {
  'oyun-ayarlari.json': (d) => JSON.parse(JSON.stringify(d, (ad, x) => (['aciklama', 'durum', 'not'].includes(ad) ? undefined : x))),
  'hukuki.json': ({ aciklama: _, ...kalan }) => kalan,
};
const icNotlariCikar: Plugin = {
  name: 'ic-notlari-cikar',
  enforce: 'pre',
  transform(kod, id) {
    const temizle = NOTLAR[/\/src\/veri\/([\w-]+\.json)$/.exec(id)?.[1] ?? ''];
    return temizle ? { code: JSON.stringify(temizle(JSON.parse(kod))), map: null } : undefined;
  },
  transformIndexHtml: (html) => html.replace(/[ \t]*<!--[\s\S]*?-->\n?/g, ''),
};

// En eski tarayıcı: Chrome 80 (Android'in içindeki tarayıcı da odur). 24 Aralık 2026'da gerçek eski Chromium'larla denendi:
// 79'da ekran boş, 80'de oyun açılıp oynanıyor. index.html'deki bakış bu sınırla aynı olmalı. Öbürleri Vite'ın kendi sınırı.
const TARAYICILAR = ['es2020', 'chrome80', 'edge88', 'firefox78', 'safari14'];

// base './': oyun hangi adreste açılırsa açılsın dosyalarını bulsun
// (GitHub Pages alt klasörü dahil).
export default defineConfig({
  base: './',
  plugins: [icNotlariCikar],
  build: { target: TARAYICILAR },
  define: { __SURUM__: JSON.stringify(surum) },
});
