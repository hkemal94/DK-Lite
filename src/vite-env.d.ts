/// <reference types="vite/client" />

// Derleme ayarları (docs/deneme-girisi.md).
interface ImportMetaEnv {
  // "kapali": mağaza derlemesi, gizli deneme girişi yok. Boş: web deneme sürümü, giriş açık.
  readonly VITE_DENEME_GIRISI?: string;
  // "kapali": mağaza derlemesi, "?denetim" kapısı yok (src/denetim.ts). Boş: web sürümü, kapı açık.
  readonly VITE_DENETIM_KAPISI?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
