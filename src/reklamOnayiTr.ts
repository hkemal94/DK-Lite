// Türkiye'de reklam onayı (Kemal, 15 Aralık 2026: "Türkiye'de de reklam onayı sorulsun"; seçenek A;
// tasarım belgesi 0.86). Kişiselleştirilmiş reklam yalnız açık rızayla; rıza yoksa reklam
// kişiselleştirilmemiş istenir (AdMob'a "npa"). Reklamlar yine isteğe bağlı, yalnız ödül için.
//
// Neden kendi penceremiz: Google'ın onay aracının (UMP, AdMob → Privacy & messaging) mesaj türleri
// yalnız Avrupa (AEA, Birleşik Krallık, İsviçre), ABD eyaletleri ve iOS IDFA için; Türkiye için hazır mesaj
// yok (15 Aralık 2026'da Google'ın "Available user message types" sayfasına bakıldı). Avrupa akışı aynen
// kalır: Avrupa'daki oyuncuya Google'ın formu çıkar, bu pencere çıkmaz.
//
// Yalnız Play paketinde (telefonda) çalışır; web deneme sürümünde reklam yok, pencere de yok (src/reklam.ts).
// Cevap telefonda saklanır; Ayarlar → Hakkında → "Gizlilik seçenekleri" pencereyi yeniden açar.
//
// Yazılar burada, oyunun üç dilinde (Türkçe, İngilizce, Portekizce; tasarım belgesi 0.84). METIN her dil için dolu
// olmak zorunda: yeni dil eklenince (Dil türü genişleyince) çevirisi yoksa derleme hata verir.

import { dilAl, type Dil } from './dil';

const ANAHTAR = 'dk-lite-reklam-onayi-tr';
export type TrOnay = 'izin' | 'yok';

interface Metin {
  baslik: string;
  govde: string[];
  izinVer: string;
  izinVerme: string;
}
const METIN: Record<Dil, Metin> = {
  tr: {
    baslik: 'Reklam tercihin',
    govde: [
      'Oyundaki reklamlar isteğe bağlı; yalnız ödül için izlersin. Reklamları Google (AdMob) gösterir.',
      'Reklamların ilgi alanlarına göre seçilmesine (kişiselleştirilmiş reklam) izin verir misin? İzin vermezsen de reklam izleyebilirsin; reklamlar kişiselleştirilmez.',
      'Seçimini Ayarlar → Hakkında → Gizlilik seçenekleri\'nden değiştirebilirsin. Ayrıntı: Gizlilik politikası.',
    ],
    izinVer: 'İzin ver',
    izinVerme: 'İzin verme',
  },
  en: {
    baslik: 'Your ad choice',
    govde: [
      'Ads in the game are optional; you watch them only for rewards. Ads are shown by Google (AdMob).',
      'Do you allow ads to be chosen based on your interests (personalised ads)? If you do not, you can still watch ads; they will not be personalised.',
      'You can change your choice in Settings → About → Privacy options. Details: Privacy policy.',
    ],
    izinVer: 'Allow',
    izinVerme: 'Don\'t allow',
  },
  pt: {
    baslik: 'Sua escolha de anúncios',
    govde: [
      'Os anúncios no jogo são opcionais; você só assiste para ganhar prêmios. Os anúncios são exibidos pelo Google (AdMob).',
      'Você permite que os anúncios sejam escolhidos com base nos seus interesses (anúncios personalizados)? Se não permitir, ainda pode assistir a anúncios; eles não serão personalizados.',
      'Você pode mudar sua escolha em Ajustes → Sobre → Opções de privacidade. Detalhes: Política de privacidade.',
    ],
    izinVer: 'Permitir',
    izinVerme: 'Não permitir',
  },
};

// Türkiye'deki oyuncu mu: telefonun saat dilimi İstanbul (adının eski yazımları dahil). Dile bakılmaz (22 Aralık 2026;
// tasarım belgesi 1.04): telefonu Türkçe ama Brezilya'da ya da Hindistan'da olan oyuncuya soru çıkmaz, reklamı
// kişiselleştirilmez. Saat dilimi okunamazsa ülke bilinmiyor sayılır: yine kişiselleştirilmez.
export function turkiyede(): boolean {
  try {
    return ['Europe/Istanbul', 'Asia/Istanbul', 'Turkey'].includes(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

export function trOnayOku(): TrOnay | null {
  try {
    const d = window.localStorage.getItem(ANAHTAR);
    return d === 'izin' || d === 'yok' ? d : null;
  } catch {
    return null;
  }
}

function trOnayYaz(d: TrOnay): void {
  try {
    window.localStorage.setItem(ANAHTAR, d);
  } catch {
    // saklanamadı: bu açılış boyunca geçerli, bir sonraki açılışta yine sorulur
  }
}

// Pencere ekranda mı: açıkken oyunun saati durur (src/reklam.ts → oyununUstuKapali).
export function trOnayAcik(): boolean {
  return typeof document !== 'undefined' && document.getElementById('reklam-onayi-tr') !== null;
}

// Pencereyi açar, oyuncunun cevabını saklar ve döndürür. Geri tuşu pencereyi kapatmaz (karar gerekir).
// İki düğme aynı görünüşte: biri öbürüne itilmez.
export function trOnayPenceresi(): Promise<TrOnay> {
  const m = METIN[dilAl()];
  const kok = document.getElementById('kok') ?? document.body;
  kok.querySelector('#reklam-onayi-tr')?.remove();
  return new Promise((bitti) => {
    const ort = document.createElement('div');
    ort.className = 'odul-ortu';
    ort.id = 'reklam-onayi-tr';
    const kutu = document.createElement('div');
    kutu.className = 'son-kutu pencere odul-kutu reklam-onayi-kutu';
    kutu.setAttribute('role', 'dialog');
    kutu.setAttribute('aria-modal', 'true');
    const baslik = document.createElement('div');
    baslik.className = 'pencere-baslik';
    baslik.textContent = m.baslik;
    kutu.appendChild(baslik);
    for (const p of m.govde) {
      const e = document.createElement('p');
      e.className = 'reklam-onayi-yazi';
      e.textContent = p;
      kutu.appendChild(e);
    }
    const sira = document.createElement('div');
    sira.className = 'son-dugmeler';
    const sec = (d: TrOnay) => {
      trOnayYaz(d);
      ort.remove();
      bitti(d);
    };
    const yok = document.createElement('button');
    yok.className = 'dugme krem';
    yok.id = 'reklam-onayi-yok';
    yok.textContent = m.izinVerme;
    yok.addEventListener('click', () => sec('yok'));
    const izin = document.createElement('button');
    izin.className = 'dugme krem';
    izin.id = 'reklam-onayi-izin';
    izin.textContent = m.izinVer;
    izin.addEventListener('click', () => sec('izin'));
    sira.append(yok, izin);
    kutu.appendChild(sira);
    ort.appendChild(kutu);
    kok.appendChild(ort);
  });
}
