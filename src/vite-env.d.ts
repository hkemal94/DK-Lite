/// <reference types="vite/client" />

// Oyunun sürümü, ör. "1.0.2" (vite.config.ts, android/app/build.gradle'dan).
declare const __SURUM__: string;

// Derleme ayarları (docs/deneme-girisi.md).
interface ImportMetaEnv {
  // "ios": iPhone derlemesi (src/platform.ts). Boş: web ve Android.
  readonly VITE_PLATFORM?: string;
  // "kapali": mağaza derlemesi, gizli deneme girişi yok. Boş: web deneme sürümü, giriş açık.
  readonly VITE_DENEME_GIRISI?: string;
  // "kapali": mağaza derlemesi, "?denetim" kapısı yok (src/denetim.ts). Boş: web sürümü, kapı açık.
  readonly VITE_DENETIM_KAPISI?: string;
  // "gercek": mağaza derlemesi, gerçek AdMob reklam birimleri (aşağıdaki dördü). Boş: Google'ın test birimi (src/reklam.ts).
  readonly VITE_REKLAM?: string;
  readonly VITE_ADMOB_ODUL_YARDIMCI?: string;
  readonly VITE_ADMOB_ODUL_PARA?: string;
  readonly VITE_ADMOB_ODUL_CAN?: string;
  readonly VITE_ADMOB_ODUL_EK_HAMLE?: string;
  // Yalnız geliştirme derlemesinde: "ab" telefonu AB'deymiş gibi gösterir (onay formu denemesi), test cihazı kimliğiyle.
  readonly VITE_UMP_DENEME?: string;
  readonly VITE_UMP_TEST_CIHAZI?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
