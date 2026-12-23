import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

// Hakkında'daki sürüm mağazadakiyle hep aynı olsun: tek yerden, Android paketinin ayarından okunur.
const surum = /versionName "([\d.]+)"/.exec(readFileSync(new URL('./android/app/build.gradle', import.meta.url), 'utf8'))?.[1];
if (!surum) throw new Error('android/app/build.gradle içinde versionName bulunamadı');

// base './': oyun hangi adreste açılırsa açılsın dosyalarını bulsun
// (GitHub Pages alt klasörü dahil).
export default defineConfig({
  base: './',
  define: { __SURUM__: JSON.stringify(surum) },
});
