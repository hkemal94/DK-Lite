// Telefonda başka bir uygulama müzik çalıyor mu (Kemal, 22 Aralık 2026; tasarım belgesi 1.09): çalıyorsa oyunun arka
// müziği hiç başlamaz. Yalnız Android paketinde bilinir (MuzikBilgisiPlugin.java → AudioManager.isMusicActive); oyunun
// kendi sesi de sayıldığı için yalnız oyun sessizken sorulur: açılışta ve arka plandan dönünce, ses uyanmadan önce.
// Web'de (iPhone, Android tarayıcısı) tarayıcı bunu söylemez: false döner, oyunun müziği öbürüyle birlikte çalar.
import { Capacitor, registerPlugin } from '@capacitor/core';

const eklenti = registerPlugin<{ caliyorMu(): Promise<{ caliyor: boolean }> }>('MuzikBilgisi');

export async function baskaMuzikCaliyor(): Promise<boolean> {
  if (Capacitor.getPlatform() !== 'android') return false;
  try {
    return (await eklenti.caliyorMu()).caliyor;
  } catch {
    return false;
  }
}
