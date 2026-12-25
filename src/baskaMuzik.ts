// Telefonda başka bir uygulama müzik çalıyor mu (Kemal, 22 Aralık 2026; tasarım belgesi 1.09): çalıyorsa oyunun arka
// müziği hiç başlamaz. Yalnız telefon paketinde bilinir (Android: MuzikBilgisiPlugin.java, iPhone: MuzikBilgisiPlugin.swift); oyunun
// kendi sesi de sayıldığı için yalnız oyun sessizken sorulur: açılışta ve arka plandan dönünce, ses uyanmadan önce.
// Web'de (telefonun tarayıcısında) tarayıcı bunu söylemez: false döner, oyunun müziği öbürüyle birlikte çalar.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { IPHONE } from './platform';

const eklenti = registerPlugin<{ caliyorMu(): Promise<{ caliyor: boolean }> }>('MuzikBilgisi');

export async function baskaMuzikCaliyor(): Promise<boolean> {
  if (!IPHONE && Capacitor.getPlatform() !== 'android') return false;
  try {
    return (await eklenti.caliyorMu()).caliyor;
  } catch {
    return false;
  }
}
