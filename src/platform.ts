// iPhone paketi mi (derleme anında sabitlenir; .env.ios → VITE_PLATFORM). Android ve web paketinde false olur, iPhone'a
// özel kod o paketlere hiç girmez.
import { registerPlugin } from '@capacitor/core';

export const IPHONE: boolean = import.meta.env.VITE_PLATFORM === 'ios';

// iPhone'un içindeki tarayıcıda navigator.vibrate yok; titreşimi TitresimPlugin.swift yapar. Desen milisaniye:
// titreşim, ara, titreşim …
const titresim = IPHONE ? registerPlugin<{ cal(d: { desen: number[] }): Promise<void> }>('Titresim') : null;
export function iphoneTitret(desen: number[]): void {
  void titresim?.cal({ desen }).catch(() => {});
}
