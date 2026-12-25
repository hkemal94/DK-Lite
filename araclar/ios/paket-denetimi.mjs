// Gerçek iPhone için derlenen uygulamanın (.app) içine bakar; macOS'ta çalışır (plutil, codesign gerekmez).
//   node araclar/ios/paket-denetimi.mjs <App.app>
// Kimlik ve sürüm Android'le aynı mı, yalnız dik ekran ve iPhone mu, reklam alanları ve gizlilik bildirimleri yerinde mi, takip
// izni istenmiyor mu, simülatörün deneme kapısı pakete girmemiş mi.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { degerler } from './hazirla.mjs';

const APP = process.argv[2];
const plist = (yol) => JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', yol]).toString());
const sorunlar = [];
const ayni = (ad, gelen, beklenen) => {
  if (JSON.stringify(gelen) !== JSON.stringify(beklenen)) sorunlar.push(`${ad}: ${JSON.stringify(gelen)}, beklenen ${JSON.stringify(beklenen)}`);
};
const b = plist(join(APP, 'Info.plist'));
ayni('kimlik', b.CFBundleIdentifier, degerler.PRODUCT_BUNDLE_IDENTIFIER);
ayni('ad', b.CFBundleDisplayName, degerler.UYGULAMA_ADI);
ayni('sürüm', b.CFBundleShortVersionString, degerler.MARKETING_VERSION);
ayni('yapı numarası', b.CFBundleVersion, degerler.CURRENT_PROJECT_VERSION);
ayni('ekran yönü', b.UISupportedInterfaceOrientations, ['UIInterfaceOrientationPortrait']);
ayni('cihaz (1 = iPhone)', b.UIDeviceFamily, [1]);
ayni('AdMob uygulama kimliği', b.GADApplicationIdentifier, degerler.ADMOB_UYGULAMA_KIMLIGI);
ayni('diller', b.CFBundleLocalizations, ['en', 'tr', 'pt-BR']);
if (Number(/iphoneos(\d+)/.exec(b.DTSDKName)?.[1]) < 26) sorunlar.push(`SDK eski: ${b.DTSDKName}; App Store iOS 26 SDK istiyor`);
if (!(b.SKAdNetworkItems?.length > 40)) sorunlar.push('SKAdNetworkItems eksik');
if (b.NSUserTrackingUsageDescription) sorunlar.push('takip izni yazısı var (ATT penceresi istenmiyor; docs/ios.md)');
if (!b.CFBundleIcons?.CFBundlePrimaryIcon) sorunlar.push('uygulama simgesi yok');
for (const y of ['public/index.html', 'Assets.car', 'PrivacyInfo.xcprivacy']) if (!existsSync(join(APP, y))) sorunlar.push(`pakette yok: ${y}`);

// Gizlilik bildirimleri: hepsi okunabilmeli; hiçbiri "izliyorum" dememeli.
const bildirimler = readdirSync(APP, { recursive: true }).filter((y) => y.endsWith('PrivacyInfo.xcprivacy'));
for (const y of bildirimler) {
  const p = plist(join(APP, y));
  const kayit = (p.NSPrivacyAccessedAPITypes ?? []).map((x) => `${x.NSPrivacyAccessedAPIType.replace('NSPrivacyAccessedAPICategory', '')} ${x.NSPrivacyAccessedAPITypeReasons}`);
  console.log(`${y}: izleme ${!!p.NSPrivacyTracking}; toplanan ${(p.NSPrivacyCollectedDataTypes ?? []).map((x) => x.NSPrivacyCollectedDataType.replace('NSPrivacyCollectedDataType', '')).join(', ') || 'yok'}; gerekçeli kayıt ${kayit.join(', ') || 'yok'}`);
  if (p.NSPrivacyTracking) sorunlar.push(`${y}: "izleme var" diyor`);
}
// Apple'ın gerekçe istediği işlevler (developer.apple.com → "Describing use of required reason API"): bizim ve eklentilerin
// derlenmiş parçalarında (.o) kullanılıyorsa bildirimde olmalı. Google'ın kitaplığı uygulamaya karışır ama kendi bildirimini
// getirir; onunki yalnız yazılır.
const URUN = dirname(APP);
const ARA = join(URUN, '../../Intermediates.noindex/App.build/Release-iphoneos/App.build/Objects-normal/arm64');
const parcalar = [URUN, ARA].flatMap((k) => (existsSync(k) ? readdirSync(k).filter((d) => d.endsWith('.o')).map((d) => join(k, d)) : []));
if (parcalar.length < 4) sorunlar.push(`derlenmiş parçalar bulunamadı (${parcalar.length}); gizlilik kayıtları denetlenemedi`);
const GEREKCELI = {
  UserDefaults: /NSUserDefaults/,
  FileTimestamp: /NSFileModificationDate|NSFileCreationDate|contentModificationDateKey|creationDateKey|\x00_(?:f|l)?stat(?:at)?\x00|_getattrlist/,
  SystemBootTime: /systemUptime|_mach_absolute_time/,
  DiskSpace: /NSFileSystemFreeSize|NSFileSystemSize|volumeAvailableCapacity|_statv?fs\x00/,
};
const bizimBildirim = bildirimler.filter((y) => !y.startsWith('Frameworks/')).flatMap((y) => (plist(join(APP, y)).NSPrivacyAccessedAPITypes ?? []).map((x) => x.NSPrivacyAccessedAPIType)).join();
const ikili = readFileSync(join(APP, b.CFBundleExecutable)).toString('latin1');
console.log(`bakılan parçalar: ${parcalar.map((y) => basename(y)).join(', ')}`);
for (const [ad, desen] of Object.entries(GEREKCELI)) {
  const bizde = parcalar.filter((y) => desen.test(readFileSync(y).toString('latin1'))).map((y) => basename(y));
  console.log(`gerekçeli işlev ${ad}: bizde ${bizde.join(', ') || 'yok'}; bütün uygulamada (Google dahil) ${desen.exec(ikili)?.[0].replaceAll('\0', '') ?? 'yok'}`);
  if (bizde.length && !bizimBildirim.includes(ad)) sorunlar.push(`${ad} kullanılıyor (${bizde.join(', ')}) ama gizlilik bildiriminde yok`);
}
if (ikili.includes('DenemeKapisi') || ikili.includes('ust-ekran')) sorunlar.push('simülatörün deneme kapısı telefon paketine girmiş');

if (sorunlar.length) {
  console.error('ios paket-denetimi:\n  - ' + sorunlar.join('\n  - '));
  process.exit(1);
}
console.log(`iPhone paketi: ${b.CFBundleDisplayName} ${b.CFBundleShortVersionString} (${b.CFBundleVersion}), ${b.DTSDKName}, Xcode ${b.DTXcode}, en düşük iOS ${b.MinimumOSVersion}; içi doğru`);
