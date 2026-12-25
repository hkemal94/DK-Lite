// iPhone projesinin değişen değerlerini tek kaynaktan yazar: ios/App/Uretilen.xcconfig (depoya girmez).
//   npm run ios:hazirla   (önce npm run build:ios; sonra bu; docs/ios.md)
// Kimlik capacitor.config.json'dan, sürüm ve yapı numarası ile ad Android'den, reklam uygulama kimliği .env.ios'tan. Hiçbiri
// iki yerde yazılmaz, iki mağazada farklı çıkamaz.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '../..');
const oku = (yol) => readFileSync(join(KOK, yol), 'utf8');
const bul = (yol, desen) => {
  const b = desen.exec(oku(yol))?.[1];
  if (!b) throw new Error(`${yol} içinde bulunamadı: ${desen}`);
  return b;
};
const GRADLE = 'android/app/build.gradle';
const kimlik = JSON.parse(oku('capacitor.config.json')).appId;
if (bul(GRADLE, /applicationId "([\w.]+)"/) !== kimlik) throw new Error('capacitor.config.json ile Android paket kimliği farklı');

export const degerler = {
  PRODUCT_BUNDLE_IDENTIFIER: kimlik,
  UYGULAMA_ADI: bul('android/app/src/main/res/values/strings.xml', /<string name="app_name">([^<]+)</),
  MARKETING_VERSION: bul(GRADLE, /versionName "([\d.]+)"/),
  CURRENT_PROJECT_VERSION: bul(GRADLE, /versionCode (\d+)/),
  ADMOB_UYGULAMA_KIMLIGI: bul('.env.ios', /^IOS_ADMOB_UYGULAMA=(\S+)$/m),
};
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const metin = Object.entries(degerler).map(([a, d]) => `${a} = ${d}`).join('\n');
  writeFileSync(join(KOK, 'ios/App/Uretilen.xcconfig'), `// araclar/ios/hazirla.mjs yazar; elle düzenlenmez, depoya girmez.\n${metin}\n`);
  console.log(metin);
}
