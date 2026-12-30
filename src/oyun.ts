// Oyunun kendisi. Diziliş (Kemal, 29 Ekim: "Resimdeki gibi"; tasarım belgesi 0.14):
// üstte mor-sarı tente ve dükkândan dışarısı; müşteriler tezgâhın arkasında;
// ortada tezgâh, ortasında dondurmacı, çevresinde dönen bant; tezgâhın önünde
// mor-sarı çizgiler ve dükkânın logosu; altta sütunlar.
// Görseller (7. paket; Kemal, 30 Ekim: "Parlak cizgi film iyi"): müşteriler,
// dondurmacı, ürünler ve arka plan parlak çizgi film tarzında el çizimi (Canva).
// Tente, bant ve tezgâh aynı tarzda: canlı renkler, koyu kahverengi kalın hat.

import { arkaPlanSec } from './arkaPlan';
import { dikTutKur, telefonYan } from './dikTut';
import { EK_HAMLE_BOLUMDE, gizlilikSecenegiGerekli, gizlilikSecenekleriAc, odulAlinabilir, odulIste, oyununUstuKapali, REKLAM_PARASI, reklamDinle, TELEFONDA, type OdulTuru } from './reklam';
import { tarihDegerleri, yuzde, t, dilAl, dilSec, dilEtiketi, DILLER } from './dil';
import {
  ACELECI_EK_PUAN_ORANI,
  ACELECI_SABIR_ORANI,
  KILIT_ACAN_MUSTERI,
  KILITLI_BANT_BOLUMU,
  BOZULAN_BANT_KATI,
  BOZULAN_SUTUN_KATI,
  YON_UYARI_TURU,
  bagliSutunMusteri,
  BAGLI_SUTUN_BOLUMU,
  kilitliBantYeri,
  KISI_SESI,
  KISI_YAS,
  CAN_FIYATI,
  KOSTUMLER,
  KOSTUM_ADLARI,
  KOSTUM_FIYATI,
  type Kostum,
  HEDIYE_CAN_EN_COK,
  GUNLUK_7_PARA,
  GUNLUK_PARA,
  ESKI_ROZETLER,
  SANDIK_PARA,
  AY_TEMALI,
  ESKI_TEMALAR,
  TEMALAR,
  TEMA_ADLARI,
  TEMA_FIYATI,
  YARDIMCI_FIYATI,
  YILDIZ_PARASI,
  KART_PARASI,
  LOKASYONLAR,
  lokasyonAdi,
  type Tema,
  bolumMahallesi,
  mahalleAcikMi,
  mahalleGereken,
  toplamYildiz,
  mahalleYildizi,
  SAYFADA_BOLUM,
  YAS_EGILIM_KATI,
  YAS_SEVDIKLERI,
  BOLUMDE_YARDIMCI_EN_COK,
  FAZLA_BANT_YERI,
  GUNLUK_ODULLER,
  GUNLUK_SINIRSIZ_DK,
  SABIR_DURDUR_SN,
  SERI_YARDIMCI_ARALIGI,
  YARDIMCI_ADLARI,
  YARDIMCI_IDLERI,
  SERITTEKI_YARDIMCILAR,
  BOSA_TOP_CEZASI,
  ISABET_ESIKLERI,
  EK_HAMLE,
  HAMLE_IKI_YILDIZ_KATI,
  HAMLE_SINIRI_BOLUMU,
  HAMLE_SINIRI_KATI,
  seriYardimi,
  type GunlukOdul,
  type Yardimci,
  bolumdeTanitilanOge,
  type YeniOge,
  AYNI_ANDA_MUSTERI,
  BANT_TUR_SANIYE,
  bolumBantKati,
  SONSUZ_BANT_KATI,
  BASTA_MUSTERI,
  BOLUM_SAYISI,
  URUNLER,
  ERIME_BICIMLERI,
  ERIME_MS,
  ERIME_VARSAYILAN,
  GEC_TOP_PUAN_ORANI,
  GEC_TOP_SOLUKLUK,
  GEC_TOP_TURU,
  GONDERME_BICIMI,
  HIZ_KATI,
  KACAN_EN_COK,
  SABIR_KIRMIZI,
  SABIR_SARI,
  SABIR_SN,
  bolumSabri,
  SONSUZ_OGE_NO,
  SERI_BASLANGIC,
  SERI_EK_PUAN,
  MUSTERI_GELIS_ARALIGI_SN,
  SUTUNDA_GORUNEN_TOP,
  TOP_PUANI,
  TUTMA_MS,
  YILDIZ_ESIKLERI,
} from './ayarlar';
import { bolumKur, etkinlikBolumKur, gidecekTopSayisi, gunlukBolumKur, istekAdedi, sonsuzBolumKur, type Bolum, type TopOzel } from './bolum';
import {
  ayGorunusu,
  ETKINLIK_BOLUM_SAYISI,
  ETKINLIK_PARASI,
  ETKINLIK_TEMALARI,
  etkinlikAdi,
  etkinlikBul,
  etkinlikGorunusu,
  etkinlikIdIle,
  etkinlikTemasi,
  gorunusUygula,
  ornekBoya,
  susSvg,
  type AyGorunusu,
  type Etkinlik,
} from './ayTemasi';
import { karDegiskenleri } from './karTanesi';
import { etkinlikBittiMi, etkinlikKazanildi, etkinlikKazanilan, tamamlananEtkinlikSayisi } from './etkinlik';
import { KARSILIKSIZ_ESKI_ROZETLER, YENI_ROZETLER, gunSerisiIsle, rozetAdi, rozetOdulu, rozetResmi, yeniKazanilanlar, yeniRozetMi, type RozetSayaclari } from './rozet';
import { taklitTarih, taklitTarihAyarla } from './tarih';
import { isaretSvg } from './isaretler';
import { urunSimgesi } from './urunSimgesi';
import { efektCal, geriBildirim, musteriSesi, muzikGuncelle, sesAyarlariniBagla, sesBeklet, titret } from './ses';
import { gorunumUygula } from './gorunum';
import { DESTEK_EPOSTASI, hukukiSayfa, HUKUKI_SAYFALAR, type HukukiSayfaId } from './hukuki';
import { ayarOku, ayarYaz, bolumKazanildi, hepsiBitti, kayitOku, nasilGosterildi, nasilGosterildiMi, ogreticiBitti, ogreticiBittiMi, sonsuzKazanildi, sonsuzOku, sonsuzSeriBitti, type Ayarlar, type Kayit } from './kayit';
import { ayAdi, pulSayfasiCiz } from './pul/sayfa';
import { buAy, kazanilanAylar } from './pul/kazanma';
import { pulCiz } from './pul/pul';
import { PUL_BASLANGIC } from './pul/pullar';
import { ceyrekTamamMi, ayinCeyregi, ceyrekAnahtari } from './pul/seri';
import {
  aydakiYildizlar,
  ayinGunSayisi,
  ayTamamMi,
  bugunTarih,
  gunDurumu,
  gunlukYildizEkle,
  gunlukYildizlar,
  oncekiAy,
  oncekiAyaGidilirMi,
  oynanabilirMi,
  sonrakiAy,
  takvimHucreleri,
  tamamlananAylar,
  tarihOku,
  tarihYaz,
} from './gunlukBolum';
import { haritaCiz } from './harita';
import { SIMGE, buyukDugme, buyukDugmeYaz, geriDugme, kagitKur, kucukDugme, sayfaKur, sekmeler, uclu, yaziDugme } from './ekran';
import { kaydet as koleksiyonKaydet, koleksiyon, paraEkle, paraHarca } from './koleksiyon';
import { gunlukAcildi, gunlukAcildiMi, gunlukAlindi, gunlukBugun, gunlukSonSira, rastgeleYardimci, seriGuncelle, seriOku, yardimciAdet, yardimciEkle, yardimciHarca } from './yardim';
import { BASLANGIC_URUNLERI, DENEME_KODU, HEDIYE_SIRASI, hediyeBolumu, urunSirasi } from './ayarlar';
import { DENEME_GIRISI, denemeAcikMi, denemeAyarla, denemeKoduDogruMu } from './deneme';
import { bolumdeYeniUrunler, CAN_DOLUM_DK, CAN_EN_COK, GUNLUK_CESIT, GUNLUK_HAMLE_SINIRI, SANDIK_ARALIGI, sandikOdulSec, SINIRSIZ_CAN_DK, SONSUZ_SANDIK_ARALIGI, sonsuzKatsayi, type SandikOdulu } from './ayarlar';
import {
  canDurumu,
  canEkle,
  canKaybet,
  canlariDoldur,
  canReklamla,
  canVar,
  sinirsizMi,
  sinirsizVer,
  sonrakiCanaKalan,
  sureYazisi,
} from './can';

// Müşteriler (2.0.0; Kemal onayladı, 30 Aralık 2026): 24 kişi, Ada'nın çizgisiyle yeni çizim. 01–21 önceki aynı
// numaralı kişiler, 22–24 yeni. Eski renk ve desen çeşitleri kalktı: her kişi tek hâliyle gelir.
// Gelen müşterinin görünüşü bunlardan rastgele seçilir; ekranda olan kişi bir daha gelmez.
const KISI_SAYISI = 24;
const MUSTERI_RESIMLERI = Array.from({ length: KISI_SAYISI }, (_, i) => `gorseller/musteriler/musteri-${String(i + 1).padStart(2, '0')}.webp`);
// Resimdeki kişinin sesi (dosya adındaki numaradan).
const kisiSesi = (yol: string) => KISI_SESI[Number(yol.match(/musteri-(\d+)/)?.[1])];
// Müşteri resimlerinin önceden yüklenmesi (16 Aralık 2026, iPhone denemesi: balon ve sabır çubuğu çıktı, müşteri
// geç geldi; tasarım belgesi 0.96). Önceden her resim müşteri gelince indiriliyordu; yavaş bağlantıda balon önce,
// kişi saniyeler sonra görünüyordu. Oyun açılınca resimler arka planda dörder dörder yüklenir; gelen müşteriye
// mümkünse yüklenmiş bir resim seçilir. Yüklenen resimler bellekte tutulur ki telefon onları atmasın.
const YUKLU_MUSTERI = new Set<string>();
const MUSTERI_RESIM_TUTUCU: HTMLImageElement[] = [];
function musteriResimleriniYukle() {
  let sira = 0;
  const sonraki = () => {
    if (sira >= MUSTERI_RESIMLERI.length) return;
    const yol = MUSTERI_RESIMLERI[sira++];
    const r = new Image();
    r.decoding = 'async';
    r.onload = () => {
      // Çözülmüş hâli de hazır olsun (Safari ilk çizimde çözmeyi geciktirebilir).
      void (r.decode?.() ?? Promise.resolve()).catch(() => {}).then(() => {
        YUKLU_MUSTERI.add(yol);
        sonraki();
      });
    };
    r.onerror = sonraki;
    r.src = yol;
    MUSTERI_RESIM_TUTUCU.push(r);
  };
  // Oyunun kendi açılış dosyaları önce gelsin: sayfa yüklenince başlar.
  const basla = () => {
    for (let i = 0; i < 4; i++) sonraki();
  };
  if (document.readyState === 'complete') basla();
  else window.addEventListener('load', basla, { once: true });
}
// Tezgâhın üstü: ortada dondurmacı (dükkân renkleri: sarı tişört, mor önlük, mor kasket),
// iki yanında tezgâhta duran ürünler.
// Bar (Kemal, 30 Ekim: "bantın ortasını bir bar gibi tasarla"; "Ahşap kafe barı";
// yan ürünler "Raflara gitsin"): arkada iki ahşap raf, rafların iki yanında kafe
// eşyaları ve tatlılar; ortada dondurmacı; önde ahşap bar tezgâhı.
const DONDURMACI_RESMI = 'gorseller/tezgah/dondurmaci.webp';
const LOGO_RESMI = 'gorseller/logo-yazi.webp';
// 2.0.0: "Lite" hapı resmin içinde olan yeni logo; Ada'nın temiz çizimleri (gülen: ana ekran, şaşkın: Kaybettin).
const LOGO_LITE_RESMI = 'gorseller/logo-lite.webp';
const ADA_GULEN_RESMI = 'gorseller/ada-gulen.webp';
// Ana ekranın arkası: gün batımlı liman (Kemal onayladı, 30 Aralık 2026). Geniş ekranda (tablet) tam resim.
// Dükkân sahnesi: arka resim ve Ada'nın önüne gelen tezgâh şeridi (aynı resmin alt %20'si).
const DUKKAN_ARKA_RESMI = 'gorseller/dukkan/normal.webp';
const DUKKAN_ON_RESMI = 'gorseller/dukkan/normal-on.webp';
const LIMAN_RESMI = 'gorseller/liman.webp';
const LIMAN_TAM_RESMI = 'gorseller/liman-tam.webp';
const ADA_SEVINEN_RESMI = 'gorseller/ada-sevinen.webp';
const ADA_SASKIN_RESMI = 'gorseller/ada-saskin.webp';
const DUZADA_GAMES_RESMI = 'gorseller/duzada-games-yatay-ters.svg';
// Arka planlar artık resim değil, desenli mor zemin (Kemal, 5 Kasım: "Desenli mor zemin");
// desen stil.css'te (.desenli).
// Bantta dondurma topunun altındaki külah (Canva, parlak çizgi film).
const KULAH_RESMI = 'gorseller/kulah.webp';
// Müşteri kartındaki kişi resminin boyu (px). Kemal, 30 Ekim: "Musteriler boyunlarindan
// yukari gorunuyor boylari daha cok gorunmeli": resim büyüdü, barın arkasında kalan kısmı azaldı.
// Ekran yüksekliğine göre: tam boy resimle (aşağıda) büyük telefonda 110 piksele kadar;
// kısa ekranda (360x640) bar sıkışmasın diye 64.
function kisiBoyu(ekranYuksekligi: number): number {
  return Math.round(Math.min(110, Math.max(64, 64 + (ekranYuksekligi - 640) * 0.2)));
}
// Müşterinin alt kısmı tezgâhın (bandın) arkasında kalır: bu kadarı görünmez (px).
const KISI_ORTUSME = 10;
// Müşteriler tam boy çizili (Kemal, 30 Ekim: "insanlari tam boy olarak ciz"): resmin
// üstten bu kadarı barın üstünde görünür, gerisi (bacaklar) barın arkasında kalır.
// Bandın yuvarlak köşesinde kalan boşlukta artık kesik gövde değil bacaklar görünür.
const KISI_GORUNEN_ORAN = 0.62;

// Bant köşeleri yuvarlatılmış bir dikdörtgen (Kemal, 30 Ekim: "Insanlar barin arkasina
// sığmıyor"): üst düz kenarı uzun olsun ki müşterilerin hepsi barın arkasında dursun.
// Bandın orta çizgisinin köşe yarıçapı, bandın yüksekliğine göre.
function koseYaricapi(bh: number): number {
  return Math.min(bh / 2, Math.max(24, bh * 0.3));
}

// Bandın orta çizgisinin çevresi (köşeleri yuvarlatılmış dikdörtgen).
function bantCevresi(bg: number, bh: number): number {
  const rk = koseYaricapi(bh);
  return 2 * (bg - 2 * rk) + 2 * (bh - 2 * rk) + 2 * Math.PI * rk;
}
// Müşterinin balonunun altındaki sabır çubuğunun kalınlığı (px).
const SABIR_BOY = 6;
// Alttaki yardımcı şeridinin yüksekliği (sütunlar bu kadar yukarıda biter).
// Kemal, 6 Kasım: "ince şerit". Düğmeler 26 px, dokunma alanı 44 px (stil.css);
// şerit 58'den 32'ye indi, kazanılan yer sütunlara gitti.
const YARDIM_SERIDI = 32;
// Uçan yazıların (puan, seri, kalp) ekranda kalma süresi (ms).
const UCAN_MS = 900;
// Reklam sorusu açıldıktan sonra bu kadar süre "Reklam izle" dokunuşu sayılmaz (yanlış dokunuş; teknik değer).
const YANLIS_DOKUNUS_MS = 400;
// Galibiyet serisi afişinin ekranda kalma süresi (ms). DENEME: onaysız; Kemal (9 Aralık 2026) "afiş daha
// kısa görünsün" dedi, kesin süreyi o onaylar. Eskisi 3200.
const SERI_AFISI_MS = 1800;
// Bölüm başındaki "3 yıldız için" afişinin ekranda kalma süresi (tasarım belgesi 0.98; yalnız gösterim süresi).
const UC_YILDIZ_AFISI_MS = 3500;
// İsteği tamamlanan müşterinin başında çıkan kalp ve sabrı biten müşterinin
// üzgün yüzü (çizgi film tarzı, kalın hat).
// Üst şeritteki sayaçların simgeleri (yuvarlak, dolu, kalın; arayüz dili 5 Kasım).
// Hamle sayacının simgesi: dokunan parmak.
const HAMLE_SIMGE_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v4.5c0 3.3-2.2 5.5-5.5 5.5h-.8c-1.9 0-3.3-.8-4.4-2.3L5 15.6a1.5 1.5 0 0 1 2.3-1.9L9 15.5" fill="#fff" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MUSTERI_SIMGE_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2" fill="currentColor"/><path d="M4.5 21c0-4.4 3.4-7.5 7.5-7.5s7.5 3.1 7.5 7.5Z" fill="currentColor"/></svg>';
const PUAN_SIMGE_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const BANT_SIMGE_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="5" fill="currentColor"/><path d="M7.2 11.5h9.6L12 22Z" fill="currentColor" opacity="0.75"/></svg>';
// Pencere köşesindeki kapat işareti ve düğmelerdeki küçük ikonlar.
const KAPAT_SVG =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg>';
// Ayarlar → Hakkında: satır sonundaki ok ve alt sayfanın geri oku (8 Aralık 2026).
const SAG_OK_SVG =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Tek seçim listesinde seçilinin tiki.
const TIK_SVG =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ILERI_SVG =
  '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// Aceleci müşterinin şimşeği ve kilitli sütunun kilidi (ekibin basit çizimleri).
const SIMSEK_SVG =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M13.5 2 4.5 13.5h6L9.5 22l9-11.5h-6z" fill="#ffd23f" stroke="#4a2a12" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const KILIT_SVG =
  '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#4a2a12" stroke-width="2.6"/><rect x="4.5" y="10.5" width="15" height="11" rx="3" fill="#ffc83d" stroke="#4a2a12" stroke-width="1.8"/><circle cx="12" cy="15.5" r="1.8" fill="#4a2a12"/></svg>';
// Yön değiştiren bandın yön oku (ekibin basit çizimi): saat yönünde dönen ok; bant ters dönünce aynası.
const YON_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.2A6.8 6.8 0 1 1 5.2 12" fill="none" stroke="#4a2a12" stroke-width="5.2" stroke-linecap="round"/><path d="M12 5.2A6.8 6.8 0 1 1 5.2 12" fill="none" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/><path d="M1.6 12.6h7.2L5.2 7z" fill="#ffd23f" stroke="#4a2a12" stroke-width="1.6" stroke-linejoin="round"/></svg>';
// Bağlı sütunların bağı (ekibin basit çizimi): iki halkalı kısa zincir.
const BAG_SVG =
  '<svg viewBox="0 0 48 20" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="4" width="20" height="12" rx="6" fill="none" stroke="#4a2a12" stroke-width="5.2"/><rect x="26" y="4" width="20" height="12" rx="6" fill="none" stroke="#4a2a12" stroke-width="5.2"/><rect x="2" y="4" width="20" height="12" rx="6" fill="none" stroke="#ffd23f" stroke-width="2.4"/><rect x="26" y="4" width="20" height="12" rx="6" fill="none" stroke="#ffd23f" stroke-width="2.4"/><rect x="15" y="7" width="18" height="6" rx="3" fill="#ffd23f" stroke="#4a2a12" stroke-width="1.6"/></svg>';
// Yeni öğe pencerelerinde ne yaptığını anlatan tek satır (ad değil; adlar [Kemal]).
const TANITIM_YAZISI: Record<YeniOge, string> = {
  buzlu: t('Buzlu topa iki kez dokun: buz çözülür, sonra gönderebilirsin.'),
  gizli: t('Bu topun ne olduğu sütunun en üstüne gelince görünür.'),
  aceleci: t('Şimşekli müşterinin acelesi var: sabrı kısa, ama ek puan verir.'),
  kilitli: t('Kilitli sütun {0} müşteri karşılanınca açılır.', KILIT_ACAN_MUSTERI),
  'uc-cesit': t('Her şeyden biraz tatmak ister: üç çeşit ister, üçü de tamamlanınca gider.'),
  // Kilitli bant yeri (Kemal, 5 Aralık 2026); iki açılma biçimi, iki ayrı tanıtım. Adı [Kemal].
  'kilitli-bant': t('Kilitli bant yerine top konmaz; {0} müşteri karşılanınca açılır.', kilitliBantYeri(KILITLI_BANT_BOLUMU)?.musteri ?? 1),
  'kilitli-bant-tur': t('Kilitli bant yerine top konmaz; bant her tur döndüğünde bir kilit açılır.'),
  // Çabuk bozulan ürün (Kemal, 5 Aralık 2026). Adı [Kemal].
  'cabuk-bozulan': t('Halkalı top çabuk bozulur: bantta öbürlerinden hızlı erir, sütunun en üstünde beklerken de süresi işler.'),
  // Yön değiştiren bant (Kemal, 5 Aralık 2026). Adı [Kemal].
  'yon-bant': t('Bant arada yön değiştirir; ok yanıp sönünce bant az sonra öbür yöne döner.'),
  // Bağlı sütunlar (Kemal, 5 Aralık 2026). Adı [Kemal].
  // Sıralı sipariş (Kemal, 5 Aralık 2026). Adı [Kemal].
  'sirali-siparis': t('Oklu siparişi olan müşteri sırayla alır: önce ilk çeşidi, o bitince sonrakini. Sırası gelmeyen top önünden geçer.'),
  'bagli-sutun': t('Bağlı sütunlar birlikte gider: birine dokununca ikisinin de en üstteki topu banda gider. Bağ {0} müşteri karşılanınca kopar.', bagliSutunMusteri(BAGLI_SUTUN_BOLUMU) ?? 1),
};
// Yardımcı simgeleri (ekibin basit çizimleri; koyu kahve hat, canlı dolgu).
const YARDIMCI_SVG: Record<Yardimci, string> = {
  // Bandı boşalt: dönen ok ve boş bant
  'bant-bosalt':
    '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="11" width="24" height="12" rx="6" fill="#e9d6ff" stroke="#4a2a12" stroke-width="2.2"/><path d="M16 4v9m-4-4 4 4 4-4" fill="none" stroke="#4a2a12" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="rotate(180 16 8.5)"/><circle cx="10" cy="17" r="2" fill="#4a2a12" opacity=".35"/><circle cx="16" cy="17" r="2" fill="#4a2a12" opacity=".35"/><circle cx="22" cy="17" r="2" fill="#4a2a12" opacity=".35"/></svg>',
  // Sütunları karıştır: çapraz iki ok
  karistir:
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9h5c6 0 6 14 12 14h4M5 23h5c6 0 6-14 12-14h4" fill="none" stroke="#4a2a12" stroke-width="5" stroke-linecap="round"/><path d="M5 9h5c6 0 6 14 12 14h4M5 23h5c6 0 6-14 12-14h4" fill="none" stroke="#7fd36b" stroke-width="2.4" stroke-linecap="round"/><path d="m23 5 4 4-4 4m0 6 4 4-4 4" fill="none" stroke="#4a2a12" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  // Sabrı durdur: saat ve duraklat çizgileri
  'sabir-durdur':
    '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="17" r="11" fill="#bfe6ff" stroke="#4a2a12" stroke-width="2.4"/><rect x="13" y="2.5" width="6" height="4" rx="1.5" fill="#4a2a12"/><rect x="11.5" y="12" width="3" height="10" rx="1.5" fill="#2f7fbf"/><rect x="17.5" y="12" width="3" height="10" rx="1.5" fill="#2f7fbf"/></svg>',
  // Fazla bant yeri: bant ve +2
  'fazla-bant':
    '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="13" width="26" height="12" rx="6" fill="#ffe08a" stroke="#4a2a12" stroke-width="2.2"/><circle cx="10" cy="19" r="3" fill="none" stroke="#4a2a12" stroke-width="1.6" stroke-dasharray="2 1.6"/><circle cx="22" cy="19" r="3" fill="none" stroke="#4a2a12" stroke-width="1.6" stroke-dasharray="2 1.6"/><text x="16" y="10.5" text-anchor="middle" font-size="10" font-weight="800" font-family="Poppins, sans-serif" fill="#4a2a12">+2</text></svg>',
  // +1 sütun: raf ve artı
  'ek-sutun':
    '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="9" y="4" width="14" height="24" rx="4" fill="#f3d9b1" stroke="#4a2a12" stroke-width="2.2"/><circle cx="16" cy="11" r="3.2" fill="#ff9fb8" stroke="#4a2a12" stroke-width="1.4"/><circle cx="16" cy="20" r="3.2" fill="#c08850" stroke="#4a2a12" stroke-width="1.4"/><circle cx="25" cy="25" r="5.5" fill="#7fd36b" stroke="#4a2a12" stroke-width="1.8"/><path d="M25 22v6m-3-3h6" stroke="#4a2a12" stroke-width="2" stroke-linecap="round"/></svg>',
  // +5 hamle: dokunan el ve +5
  'ek-hamle':
    '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#ffd23f" stroke="#4a2a12" stroke-width="2.2"/><text x="16" y="21" text-anchor="middle" font-size="13" font-weight="800" font-family="Poppins, sans-serif" fill="#4a2a12">+5</text></svg>',
};
const GUNLUK_YAZISI: Record<GunlukOdul, string> = {
  'bir-can': t('+1 can'),
  yardimci: t('Yardımcı'),
  sinirsiz: t('{0} dk ∞', GUNLUK_SINIRSIZ_DK),
  sandik: t('Sandık'),
};
// Mahalle adları (künyedeki yerler; harita.ts'deki sırayla).
const MAHALLE_ADLARI = LOKASYONLAR.map((_, m) => lokasyonAdi(m));
const KALP_SVG =
  '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 21 C5 15 2 12 2 8 C2 5 4.5 3 7 3 C9 3 11 4.5 12 6 C13 4.5 15 3 17 3 C19.5 3 22 5 22 8 C22 12 19 15 12 21 Z" fill="#e2475b" stroke="#5a3a22" stroke-width="2" stroke-linejoin="round"/></svg>';
const UZGUN_SVG =
  '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#9fc3e6" stroke="#5a3a22" stroke-width="2"/><circle cx="8.5" cy="10" r="1.4" fill="#5a3a22"/><circle cx="15.5" cy="10" r="1.4" fill="#5a3a22"/><path d="M8 17 Q12 13.5 16 17" fill="none" stroke="#5a3a22" stroke-width="2" stroke-linecap="round"/></svg>';
// Tezgâhın önündeki mor-sarı çizgili yüzün bandın altından görünen boyu (px).
const ONU_BOY = 40;
// Bandın üç boyutlu görünen koyu yan yüzünün kalınlığı (px; stil.css'teki .bant gölgesiyle aynı).
const BANT_YAN = 15;

const UCUS_MS = 220; // sütundan banda uçuş
const ALIS_MS = 320; // banttan müşteriye uçuş
const GIDIS_MS = 600; // işi biten müşterinin yerine yenisinin gelmesi
const KAYMA_MS = 200; // top gidince sütundakilerin yukarı kayması

interface Nokta {
  x: number;
  y: number;
}

interface Top {
  el: HTMLDivElement;
  cesit: number;
  durum: 'ucuyor' | 'bantta' | 'aliniyor' | 'eriyor';
  yuva: number; // banttaki yeri
  baslangic: number; // uçuşun (ya da erimenin) başladığı an
  tur: number; // bantta alınmadan geçirdiği tur (1 = bant bir kez döndü)
  gec: boolean; // GEC_TOP_TURU'nu geçti: alınırsa puanı düşük
  nereden: Nokta;
  musteri: number; // alınıyorsa hangi müşteri yerine
  bozulan: boolean; // çabuk bozulan çeşit (451'den): bantta BOZULAN_BANT_KATI kat hızlı erir
}

interface MusteriYeri {
  parcalar: { cesit: number; kalan: number; ilk: number }[]; // bir, iki ya da üç çeşit; her birinden kalan adet (ilk: istediği adet)
  durum: 'bekliyor' | 'bitti' | 'gitti'; // gitti: sabrı bitti, istediğini alamadan gitti
  bittigiAn: number;
  gelisAn: number; // geldiği an (oyunun saatiyle); sabır buradan sayılır
  resim: string; // müşterinin görünüşü (kişi resmi)
  aceleci: boolean; // sabrı kısa, karşılanınca ek puan (91. bölümden)
  sirali: boolean; // sıralı sipariş (571'den): parçaları sırayla alır
}

interface Yerlesim {
  genislik: number;
  yukseklik: number;
  bantX: number; // bant orta çizgisinin sol üst köşesi
  bantY: number;
  bantG: number;
  bantY2: number; // bant orta çizgisinin yüksekliği
  bantKalinlik: number;
  cevre: number;
  topBoyu: number;
  musteriNoktalari: Nokta[];
  musteriYolu: number[]; // her müşterinin banttaki alma noktası
  sutunlarUst: number;
  sutunlarAlt: number;
  sutunGenislik: number;
  sutunTopBoyu: number;
  kartG: number; // müşteri kartının eni
  kartUst: number; // müşteri kartlarının üst kenarı
  kisiBoy: number; // müşteri resminin boyu
  istekBoy: number; // istek balonundaki topun boyu
}

// 'yildizsiz': bütün müşteriler bitti ama giden müşteriler yıldızı 0'a indirdi (tasarım belgesi 0.95).
type Sonuc = 'kazandin' | 'doldu' | 'kalmadi' | 'kacti' | 'hamle' | 'yildizsiz';
// Haritada "Geri" nereye döner.
type HaritaDonus = 'giris' | 'duraklat' | 'yerinde';

// Oyunun Türkçe adı kesin: "Dondurmacı Kızlar Lite" (Kemal, 23 Aralık 2026; tasarım belgesi 1.12). Giriş ekranında
// dükkânın logosu ve "Lite". Telefonda ikonun altındaki kısa ad "DK Lite" kalır (uzun ad kesilir).
const OYUN_ADI = 'Dondurmacı Kızlar Lite';

// Son bölüm de kazanılınca görünen basit durum yazısı (kurgu metni değil).
const HEPSI_BITTI_YAZISI = t('Bütün bölümler bitti');

// Bölüm sonunda görünen basit durum yazısı (kurgu metni değil).
const SONUC_YAZISI: Record<Sonuc, string> = {
  kazandin: t('Bölüm tamamlandı'),
  hamle: t('Hamle bitti'),
  doldu: t('Bant doldu'),
  kalmadi: t('Top kalmadı'),
  kacti: t('Müşteriler gitti'),
  yildizsiz: t('Yıldız kalmadı'),
};

function rastgeleArasi(enAz: number, enCok: number): number {
  return enAz + Math.random() * (enCok - enAz);
}

// Bir müşteri yeri boşalınca yenisinin gelmesine kadar geçen süre (ms).
function gelisBeklemesi(): number {
  return rastgeleArasi(MUSTERI_GELIS_ARALIGI_SN.enAz, MUSTERI_GELIS_ARALIGI_SN.enCok) * 1000;
}

export class Oyun {
  private kok: HTMLElement;
  private sahne!: HTMLDivElement;
  private bantEl!: HTMLDivElement;
  private yuvaEller: HTMLDivElement[] = [];
  private musteriEller: HTMLDivElement[] = [];
  private sutunEller: HTMLDivElement[] = [];
  private ustEl!: HTMLDivElement; // üst şerit: erime düğmesi ve sayaçlar
  private karsilananEl!: HTMLSpanElement;
  private puanEl!: HTMLSpanElement;
  private doluEl!: HTMLDivElement; // bant doluluğu çubuğunun dolu kısmı
  private doluKutuEl!: HTMLDivElement;
  private sonEl!: HTMLDivElement;
  private erimeEl!: HTMLButtonElement;
  private gidenEl!: HTMLDivElement; // üst şeritte giden müşteri sayacı (tasarım belgesi 0.95)
  private bolumNoEl!: HTMLButtonElement; // üst şeritte "Bölüm 3"; dokununca bölüm haritası
  private listeEl!: HTMLDivElement; // bölüm haritası ("Bölümler"; 5. paket)
  private girisEl!: HTMLDivElement; // giriş ekranı (oyun açılınca ilk o gelir)
  private duraklatEl!: HTMLButtonElement; // köşedeki duraklatma düğmesi
  private hizEl!: HTMLButtonElement; // hızlandırma düğmesi (basınca HIZ_KATI kat, tekrar basınca normal)
  private duraklatMenuEl!: HTMLDivElement; // duraklatınca çıkan seçenekler

  // Telefonda saklanan kayıt: kaldığı bölüm ve yıldızlar.
  private kayit: Kayit = kayitOku();
  private listeAcik = false;
  // Haritada "Geri"ye basınca nereye dönülür: giriş ekranı, duraklatma
  // seçenekleri ya da haritanın açıldığı yer (oyun ya da bölüm sonu).
  private haritaDonus: HaritaDonus = 'yerinde';
  private girisAcik = false;
  // Geri tuşuyla giriş ekranına dönülen bölüm arkada bekliyor mu (8 Aralık 2026); girişte "Başla" yerine "Devam Et".
  private askida = false;
  private girisBaslaEl!: HTMLButtonElement;
  private gunlukDugmeEl!: HTMLButtonElement;
  // Aylık tema ve etkinlik (tasarım belgesi 0.63): giriş ekranındaki etkinlik düğmesi ve küçük süs.
  private etkinlikDugmeEl!: HTMLButtonElement;
  private girisSusEl!: HTMLDivElement;
  private tenteSusEl!: HTMLDivElement; // üst şeridin altındaki süs dizisi
  private oyunGorunusu: AyGorunusu | null = null; // oynanan bölüm etkinlikse etkinliğin görünüşü
  private duraklatildi = false;
  // Hızlandırma açık mı. Bölüm değişince de kalır; sayfa yenilenince normale döner.
  private hizli = false;
  // Oyunun kendi saati (milisaniye). Yalnız oyun akarken ilerler; duraklatınca,
  // giriş ekranında ve bölüm haritasında durur. Uçuşlar, erime, müşteri
  // gelişleri hep bu saate göre; böylece duraklatınca hiçbir şey kaçmaz.
  private oyunAn = 0;

  private bolum!: Bolum;
  private sutunlar: number[][] = [];
  // Ortak saklı sıradan bir sonraki gelecek topun yeri (sıra bölüm verisinde, sabit).
  private sakliSira = 0;
  // Sütunlardaki topların buzu ve gizliliği (sutunlar ile aynı biçimde).
  private ozel: TopOzel[][] = [];
  // Bölümün saklı sırası ve bant yeri bu oyunda değişebilir (yardımcılar, seri).
  private sakli: number[] = [];
  private sakliOzel: TopOzel[] = [];
  private bantYeri = 0;
  // Yardımcılar (tasarım belgesi 0.34): alttaki şerit, bu bölümde kullanılanlar,
  // sabrın durduğu aralıklar (oyunun saatiyle).
  private yardimEl!: HTMLDivElement;
  private kullanilan = new Map<Yardimci, number>();
  private sabirDurgun: [number, number][] = [];
  private seriAfisi = 0;
  // Bölüm başındaki "3 yıldız için" afişinin oyun saatinde çıkacağı an (tasarım belgesi 0.98); Infinity: yok.
  private ucYildizAfisAn = Infinity;
  private duraklatUcYildizEl!: HTMLDivElement; // duraklatmadaki 3 yıldız şartları
  private duraklatDevamEl!: HTMLButtonElement; // Mola'daki büyük düğme (altında bölümün adı)
  private ucYildizAfisEl: HTMLDivElement | null = null;
  // Hamle (tasarım belgesi 0.37): yapılan hamle, boşa giden top, sınır (yoksa Infinity).
  private hamle = 0;
  private bosaTop = 0;
  private hamleSiniri = Infinity;
  private hamleEl!: HTMLSpanElement; // bölüm başında gösterilecek seri (0: yok)
  private musteriYerleri: (MusteriYeri | null)[] = [];
  private manzaraEl!: HTMLDivElement;
  private onuEl!: HTMLDivElement;
  private sonResim = ''; // en son gelen müşterinin görünüşü (art arda aynı kişi gelmesin)
  // Boş müşteri yerine yenisinin geleceği an (dolu yerde kullanılmaz).
  private gelisAnlari: number[] = [];
  // Seçili erime biçiminin sırası; bölüm değişince de kalır.
  private erimeSirasi = ERIME_VARSAYILAN; // ayarlardan okunur (kurucuda)
  private siradaki = 0;
  private karsilanan = 0; // işi biten müşteri sayısı
  private kacan = 0; // sabrı bitip giden müşteri sayısı
  private satilan: number[] = []; // her üründen kaç tane satıldı (bölüm sonu fişi için)
  private seri = 0; // art arda doğru gönderim sayısı
  private seriPuani = 0; // seriden gelen ek puan (yıldız hesabına girmez)
  private puan = 0;
  private ayarlar!: Ayarlar;
  private dondurmaciEl!: HTMLImageElement;
  private sabirEller: (HTMLDivElement | null)[] = [];
  private ayarlarEl!: HTMLDivElement;
  private ayarDuraktan = false; // Ayarlar duraklatma menüsünden açıldı: kapanınca menü geri gelir (tasarım belgesi 1.07)
  private yuvalar: (Top | null)[] = [];
  // Kilitli bant yerleri (tasarım belgesi 0.56): kilitli yuvaların sırası (açılan çıkar) ve bölüm
  // başından beri bandın kaç tur döndüğü ('tur' biçiminde her turda bir kilit açılır).
  private kilitliYuvalar: number[] = [];
  private kilitliIlk = 0; // bölüm başında kaç yer kilitliydi
  private bantTuru = 0;
  // Yön değiştiren bant (tasarım belgesi 0.60): 1 saat yönü, -1 ters; son yön değişiminden beri dönülen tur.
  private bantYonu = 1;
  private yonTuru = 0;
  private yonEller: HTMLDivElement[] = []; // tezgâhın önündeki iki yön oku
  // Bağlı sütunlar (tasarım belgesi 0.61): iki sütunun arasındaki bağ (bağ yoksa ya da koptuysa null).
  private bagEl: HTMLDivElement | null = null;
  private toplar: Top[] = [];
  private kayma = 0; // bandın dönüşü (çevre boyunca)
  private sonAn = 0;
  private bitti: Sonuc | null = null;
  private y!: Yerlesim;
  private tutmaZamanlayici: number | null = null;
  // Oyuncu bu bölüme kendi başladı mı (can için: kaybedince ya da yarıda
  // bırakınca 1 can gider). Açılışta arkada hazır duran bölüm sayılmaz.
  private basladi = false;
  private ipucuEl!: HTMLDivElement;
  // Bu bölümde ödüllü reklamla alınan "+5 hamle" (bölümde en çok EK_HAMLE_BOLUMDE).
  private ekHamleReklam = 0;

  constructor(kok: HTMLElement) {
    this.kok = kok;
    karDegiskenleri(kok);
    this.ayarlar = ayarOku(ERIME_VARSAYILAN, ERIME_BICIMLERI.length);
    sesAyarlariniBagla(this.ayarlar);
    gorunumUygula(this.ayarlar);
    this.erimeSirasi = this.ayarlar.erime;
    // 0. bölüm eklenmeden önce oynamaya başlayanlarda "0. bölüm bitti" kaydı yok; ilerisi
    // açıksa bitmiş sayılır (Kemal, 9 Kasım: "devam et diyince 0. bölümden başlıyor").
    if (!ogreticiBittiMi() && (this.kayit.acik > 1 || this.kayit.yildizlar.some((y) => y > 0))) ogreticiBitti();
    // Para gelmeden önce toplanan yıldızlar için bir kerelik para (Kemal, 9 Kasım: "Bir kerelik ver").
    const kol = koleksiyon();
    if (!kol.eskiYildizParasi) {
      kol.eskiYildizParasi = true;
      kol.para += this.kayit.yildizlar.reduce((a, y) => a + (y > 0 ? y : 0), 0) * YILDIZ_PARASI;
      koleksiyonKaydet();
    }
    // Lokasyon kartları gelmeden önce bitirilen lokasyonların kartı ve parası (sessizce).
    this.kartBak();
    // 2.0.0 rozetleri: sayısı zaten dolmuş yeni rozet ilk açılışta ödülüyle gelir (sessizce; Albüm'de açık görünür).
    this.rozetBak();
    this.iskeletKur();
    musteriResimleriniYukle();
    // Oyun açılınca önce giriş ekranı gelir (Kemal, 22 Ekim). Arkada kaldığı
    // bölüm hazır durur ama başlamaz; "Başla" ile başlar.
    this.yenidenBasla(this.kayit.acik);
    this.girisAc(true);
    // Yeni oyuncuya ilk açılışta bir kez Nasıl oynanır (Kemal, 16 Aralık 2026; 0.96). Öğretici bölümden önce,
    // giriş ekranının üstünde; kapanınca giriş ekranı, "Başla" öğretici bölümü açar. Gösterildiği saklanır.
    if (!ogreticiBittiMi() && !nasilGosterildiMi()) {
      nasilGosterildi();
      this.nasilOynanirAc('acilis');
    }
    this.geriTusuKur();
    const yenidenYerles = () => {
      // Telefon yanken yerleşim değişmez; dik tutulunca bir kez hesaplanır.
      if (telefonYan()) return;
      this.yerlesimHesapla();
      this.sabitleriCiz();
    };
    window.addEventListener('resize', yenidenYerles);
    dikTutKur((yan) => {
      sesBeklet('yan', yan);
      yenidenYerles();
    });
    requestAnimationFrame((an) => this.kare(an));
    // Can göstergeleri her saniye yenilenir (dolum süresi, sınırsız can süresi).
    this.canCiz();
    window.setInterval(() => this.canCiz(), 1000);
    // 0. bölümde ipucu eli: hangi sütuna dokunulacağını gösterir.
    this.ipucuEl = document.createElement('div');
    this.ipucuEl.className = 'ipucu-el gizli';
    this.ipucuEl.innerHTML = EL_SVG;
    this.sahne.appendChild(this.ipucuEl);
    window.setInterval(() => this.ipucuGuncelle(), 300);
    // Ödüllü reklam hazır olunca (telefonda) yardımcı şeridindeki reklam işaretleri yenilenir.
    reklamDinle(() => {
      if (this.bolum) this.yardimCiz();
    });
  }

  // 0. bölüm (Kemal: "İpuçlu kolay bölüm"): bir müşterinin istediği ürün hangi sütunun
  // en üstündeyse el işareti o sütunu gösterir. Başka bölümde görünmez.
  private ipucuGuncelle() {
    const el = this.ipucuEl;
    if (!this.bolum || this.bolum.no !== 0 || !this.oynuyor()) {
      el.classList.add('gizli');
      return;
    }
    const ihtiyac = new Map<number, number>();
    for (const m of this.musteriYerleri) {
      if (!m || m.durum !== 'bekliyor') continue;
      for (const p of m.parcalar) ihtiyac.set(p.cesit, (ihtiyac.get(p.cesit) ?? 0) + p.kalan);
    }
    for (const t of this.toplar) {
      if (t.durum === 'bantta' || t.durum === 'ucuyor') ihtiyac.set(t.cesit, (ihtiyac.get(t.cesit) ?? 0) - 1);
    }
    const hedef = this.sutunlar.findIndex((s) => s.length > 0 && (ihtiyac.get(s[s.length - 1]) ?? 0) > 0);
    if (hedef < 0) {
      el.classList.add('gizli');
      return;
    }
    const s = this.sutunEller[hedef];
    el.style.left = `${s.offsetLeft + s.offsetWidth / 2}px`;
    el.style.top = `${s.offsetTop + 8}px`;
    el.classList.remove('gizli');
  }

  // ---------- kurulum ----------

  private iskeletKur() {
    this.sahne = document.createElement('div');
    this.sahne.className = 'sahne';
    this.kok.appendChild(this.sahne);
    this.yardimEl = document.createElement('div');
    this.yardimEl.className = 'yardim-serit';
    this.sahne.appendChild(this.yardimEl);

    // Üst şerit: solda erime düğmesi, sağda sayaçlar (karşılanan müşteri, puan, bant).
    this.ustEl = document.createElement('div');
    this.ustEl.className = 'ust';
    this.sahne.appendChild(this.ustEl);
    const sayaclar = document.createElement('div');
    sayaclar.className = 'sayaclar';
    // Her sayaç bir hap: solda dışa taşan yuvarlak simge, sağda değer (arayüz dili,
    // 5 Kasım). Eski küçük yazı etiketi ("Müşteri", "Puan", "Bant") ekranda değil,
    // yalnız ekran okuyucu için.
    const sayac = (etiket: string, id: string, simge: string) => {
      const k = document.createElement('div');
      k.className = 'sayac';
      k.id = id;
      k.setAttribute('aria-label', etiket);
      k.title = etiket;
      const s = document.createElement('span');
      s.className = 'sayac-simge';
      s.innerHTML = simge;
      k.appendChild(s);
      sayaclar.appendChild(k);
      return k;
    };
    this.karsilananEl = document.createElement('span');
    this.karsilananEl.className = 'sayac-deger';
    sayac(t('Müşteri'), 'sayac-musteri', MUSTERI_SIMGE_SVG).appendChild(this.karsilananEl);
    this.puanEl = document.createElement('span');
    this.puanEl.className = 'sayac-deger';
    sayac(t('Puan'), 'sayac-puan', PUAN_SIMGE_SVG).appendChild(this.puanEl);
    this.hamleEl = document.createElement('span');
    this.hamleEl.className = 'sayac-deger';
    sayac(t('Hamle'), 'sayac-hamle', HAMLE_SIMGE_SVG).appendChild(this.hamleEl);
    this.doluKutuEl = sayac(t('Bant'), 'sayac-bant', BANT_SIMGE_SVG) as HTMLDivElement;
    const cubuk = document.createElement('div');
    cubuk.className = 'cubuk';
    this.doluEl = document.createElement('div');
    this.doluEl.className = 'cubuk-dolu';
    cubuk.appendChild(this.doluEl);
    this.doluKutuEl.appendChild(cubuk);

    // Arkada dükkândan dışarısı (gök ve deniz), en üstte mor-sarı tente.
    this.manzaraEl = document.createElement('div');
    this.manzaraEl.className = 'manzara desenli';
    this.sahne.prepend(this.manzaraEl);
    const tente = document.createElement('div');
    tente.className = 'tente';
    this.sahne.prepend(tente);
    // Tentenin koyu kahve kenarı: dilimler mor şeride karışmasın (Kemal, 9 Kasım).
    const tenteKenar = document.createElement('div');
    tenteKenar.className = 'tente tente-kenar';
    this.sahne.prepend(tenteKenar);
    // Aylık temanın süs dizisi (tasarım belgesi 0.63): üst şeridin altında, yalnız aylık temada görünür.
    // Tentenin mor-sarı çizgileri marka rengi, değişmez (0.40).
    this.tenteSusEl = document.createElement('div');
    this.tenteSusEl.className = 'tente-sus';
    this.tenteSusEl.setAttribute('aria-hidden', 'true');
    this.manzaraEl.after(this.tenteSusEl);

    // Tezgâhın önü: mor-sarı çizgiler, ortada dükkânın logosu. Bandın altında kalır.
    this.onuEl = document.createElement('div');
    this.onuEl.className = 'tezgah-onu';
    const logo = document.createElement('img');
    logo.src = LOGO_RESMI;
    logo.alt = 'Dondurmacı Kızlar'; // özel ad: dükkânın adı çevrilmez
    logo.draggable = false;
    this.onuEl.appendChild(logo);
    // Yön değiştiren bandın yön oku (tasarım belgesi 0.60): logonun iki yanında; yalnız o bölümlerde görünür.
    this.yonEller = ['sol', 'sag'].map((yan) => {
      const ok = document.createElement('div');
      ok.className = `bant-yon bant-yon-${yan} gizli`;
      ok.setAttribute('aria-label', t('Bandın yönü'));
      ok.innerHTML = YON_SVG;
      this.onuEl.appendChild(ok);
      return ok;
    });
    this.sahne.appendChild(this.onuEl);

    this.bantEl = document.createElement('div');
    this.bantEl.className = 'bant';
    this.sahne.appendChild(this.bantEl);
    // Bandın ortası ahşap kafe barı: arkada raflar, ortada dondurmacı, önde bar tezgâhı.
    const resim = (yol: string, sinif = '') => {
      const r = document.createElement('img');
      r.src = yol;
      r.alt = '';
      r.draggable = false;
      if (sinif) r.className = sinif;
      return r;
    };
    const bar = document.createElement('div');
    bar.className = 'bar';
    // Dükkân sahnesi (2.0.0; Kemal onayladı, 30 Aralık 2026): arkada sahne resmi, ortada Ada, önde tezgâh şeridi.
    // Önceki raflar ve üstlerindeki eşyalar kalktı; hepsi sahne resminin içinde.
    bar.style.backgroundImage = `url("${DUKKAN_ARKA_RESMI}")`;
    this.dondurmaciEl = resim(dondurmaciResmi(), 'dondurmaci');
    bar.appendChild(this.dondurmaciEl);
    const barTezgah = document.createElement('div');
    barTezgah.className = 'bar-tezgah';
    barTezgah.style.backgroundImage = `url("${DUKKAN_ON_RESMI}")`;
    bar.appendChild(barTezgah);
    this.bantEl.appendChild(bar);

    for (let i = 0; i < AYNI_ANDA_MUSTERI; i++) {
      const m = document.createElement('div');
      m.className = 'musteri';
      this.sahne.appendChild(m);
      this.musteriEller.push(m);
    }

    // Erime biçimi düğmesi: küçük, köşede; dokundukça sıradaki biçime geçer.
    this.erimeEl = document.createElement('button');
    this.erimeEl.className = 'erime-dugme';
    this.erimeEl.id = 'erime';
    this.erimeEl.addEventListener('click', () => {
      this.erimeSec((this.erimeSirasi + 1) % ERIME_BICIMLERI.length);
    });
    // Bölüm numarası (ad yok). Dokununca bölüm haritası açılır.
    this.bolumNoEl = document.createElement('button');
    this.bolumNoEl.className = 'bolum-no';
    this.bolumNoEl.id = 'bolum-no';
    this.bolumNoEl.addEventListener('click', () => this.listeAc('yerinde'));
    const sol = document.createElement('div');
    sol.className = 'ust-sol';
    // Bölüm numarasının yanında can (Kemal, 5 Kasım: "can barı olması lazım").
    const solUst = document.createElement('div');
    solUst.className = 'ust-sol-ust';
    solUst.append(this.bolumNoEl, canGostergesi(true));
    // Bozulma düğmesinin yanında giden müşteri sayacı (Kemal, 16 Aralık 2026; tasarım belgesi 0.95):
    // üzgün yüz ve "giden / sınır". Her giden müşteri 1 yıldız götürür.
    this.gidenEl = document.createElement('div');
    this.gidenEl.className = 'giden-sayac';
    this.gidenEl.id = 'giden';
    this.gidenEl.innerHTML = UZGUN_SVG;
    this.gidenEl.appendChild(document.createElement('span'));
    const solAlt = document.createElement('div');
    solAlt.className = 'ust-sol-alt';
    solAlt.append(this.erimeEl, this.gidenEl);
    sol.append(solUst, solAlt);
    // Sayaçlar 2 üstte, 2 altta (Kemal, 9 Kasım: "2 2 yap altlı üstlü"):
    // üstte müşteri ve puan, altta hamle ve bant.
    // Sağ köşede duraklatma düğmesi (iki dik çizgi). Basınca oyun durur, seçenekler çıkar.
    this.duraklatEl = document.createElement('button');
    this.duraklatEl.className = 'kose-dugme duraklat-dugme yuvarlak mor';
    this.duraklatEl.id = 'duraklat';
    this.duraklatEl.setAttribute('aria-label', t('Duraklat'));
    this.duraklatEl.append(document.createElement('span'), document.createElement('span'));
    this.duraklatEl.addEventListener('click', () => this.duraklat());
    // Hızlandırma düğmesi: basınca oyun HIZ_KATI kat hızlanır, tekrar basınca normale döner.
    this.hizEl = document.createElement('button');
    this.hizEl.className = 'kose-dugme hiz-dugme yuvarlak mor';
    this.hizEl.id = 'hiz';
    this.hizEl.setAttribute('aria-label', t('Hızlandır'));
    this.hizEl.textContent = `${HIZ_KATI}×`;
    this.hizEl.addEventListener('click', () => {
      this.hizli = !this.hizli;
      this.hizYazisi();
    });
    this.hizYazisi();
    const sag = document.createElement('div');
    sag.className = 'ust-sag';
    sag.append(sayaclar, this.hizEl, this.duraklatEl);
    this.ustEl.append(sol, sag);
    this.erimeYazisi();

    this.sonEl = document.createElement('div');
    this.sonEl.className = 'son gizli';
    this.sonEl.id = 'son';
    this.kok.appendChild(this.sonEl);

    this.listeEl = document.createElement('div');
    this.listeEl.className = 'liste harita-ekran desenli gizli';
    this.listeEl.id = 'liste';
    this.kok.appendChild(this.listeEl);

    // Mola (2.0.0 ekran düzeni; tasarım belgesi 2.00): Kâğıt kalıbı. Oyun arkada kararır, alttan tenteli kâğıt çıkar.
    // Büyük düğme "Devam et"; altında Baştan, Ayarlar, Ana sayfa. Bölümler burada yok; Nasıl oynanır Ayarlar'da.
    this.duraklatMenuEl = document.createElement('div');
    this.duraklatMenuEl.className = 'son m2-kagit-ortu gizli';
    this.duraklatMenuEl.id = 'duraklat-menu';
    const mola = kagitKur(t('Mola'), 'duraklat-kutu');
    const menuKutu = mola.kagit;
    // 3 yıldızın şartları, kısa hâli (Kemal, 19 Aralık 2026; tasarım belgesi 0.98); duraklatınca bölümün gerçek sınırlarıyla doldurulur.
    this.duraklatUcYildizEl = document.createElement('div');
    this.duraklatUcYildizEl.className = 'uc-yildiz-kisa gizli';
    this.duraklatUcYildizEl.id = 'menu-uc-yildiz';
    this.duraklatDevamEl = buyukDugme('menu-devam', t('Devam et'), '', 'mor', () => this.devamEt());
    // Ana sayfa (Kemal, 16 Aralık 2026): geri tuşu gibi, bölüm giriş ekranının arkasında bekler; can ve seri gitmez, soru sorulmaz.
    menuKutu.append(
      this.duraklatUcYildizEl,
      this.duraklatDevamEl,
      uclu(
        kucukDugme('menu-bastan', SIMGE.bastan, t('Baştan'), () => this.bastanBasla()),
        // Ayarlar (Kemal, 22 Aralık 2026; 1.07): ana ekrandakiyle aynı sayfa; oyun duraklı kalır, kapanınca Mola geri gelir.
        kucukDugme('menu-ayarlar', SIMGE.ayarlar, t('Ayarlar'), () => {
          this.duraklatMenuKapat();
          this.ayarDuraktan = true;
          this.ayarlarAc();
        }),
        kucukDugme('menu-ana-sayfa', SIMGE.ev, t('Ana sayfa'), () => this.anaSayfayaDonSor()),
      ),
    );
    this.duraklatMenuEl.appendChild(menuKutu);
    this.kok.appendChild(this.duraklatMenuEl);

    // Ana ekran (2.0.0 ekran düzeni; tasarım belgesi 2.00): Sahne kalıbı. Sol üstte can ve para, sağ üstte Albüm ve
    // Ayarlar; ortada yeni logo ve Ada; altta büyük "Oyna" düğmesi, onun altında Bölümler, Günlük, Mağaza; en altta imza.
    this.girisEl = document.createElement('div');
    this.girisEl.className = 'giris desenli gizli';
    this.girisEl.id = 'giris';
    // Arka plan: Kabotaj ve Hıdırellez C, kış ayları D, gerisi A; ?arkaPlan=a|c|d öncelikli (src/arkaPlan.ts,
    // tasarım belgesi 0.72). Giriş ekranı her çizildiğinde etkinlikDugmesiCiz yeniden seçer.
    this.girisEl.dataset.arkaPlan = arkaPlanSec(bugunTarih(), etkinlikBul(bugunTarih())?.tur);
    // Arkada liman resmi, üstünde aşağıda mora geçen gölge (düğmeler okunsun diye). Geniş ekranda resim ve gölge
    // bütün ekranı kaplar (stil.css).
    const arka = document.createElement('picture');
    arka.className = 'giris-arka';
    arka.setAttribute('aria-hidden', 'true');
    const arkaGenis = document.createElement('source');
    arkaGenis.media = '(min-width: 481px)';
    arkaGenis.srcset = LIMAN_TAM_RESMI;
    const arkaResmi = document.createElement('img');
    arkaResmi.src = LIMAN_RESMI;
    arkaResmi.alt = '';
    arkaResmi.draggable = false;
    arka.append(arkaGenis, arkaResmi);
    // Resim gelmezse (bağlantı koptu, dosya eksik): geniş ekranın resmi yerine önce dar resim denenir; o da gelmezse
    // resim gizlenir, arkada katmanın düz zemini kalır (stil.css → .giris-arka). Kırık resim simgesi ve oyun ekranı görünmez.
    resimGelmezseGizle(arkaResmi, () => {
      if (!arkaGenis.isConnected) return false;
      arkaGenis.remove();
      return true;
    });
    const golge = document.createElement('div');
    golge.className = 'giris-golge';
    golge.setAttribute('aria-hidden', 'true');
    // Üst sıra: solda can ve para hapları, sağda Albüm ve Ayarlar.
    const girisUst = document.createElement('div');
    girisUst.className = 'giris-ust';
    const girisSol = document.createElement('div');
    girisSol.className = 'giris-ust-sol';
    const girisCan = canGostergesi(false);
    girisCan.classList.add('giris-can', 'm2-hap');
    const girisPara = paraGostergesi();
    girisPara.classList.add('giris-para', 'm2-hap');
    girisSol.append(girisCan, girisPara);
    const girisSag = document.createElement('div');
    girisSag.className = 'giris-ust-sag';
    const koseDugme = (id: string, ad: string, simge: string, is: () => void) => {
      const d = document.createElement('button');
      d.className = 'm2-kose';
      d.id = id;
      d.setAttribute('aria-label', ad);
      d.innerHTML = simge;
      d.addEventListener('click', is);
      return d;
    };
    girisSag.append(
      koseDugme('giris-album', t('Albüm'), SIMGE.album, () => this.albumAc()),
      koseDugme('ayarlar-ac', t('Ayarlar'), SIMGE.ayarlar, () => this.ayarlarAc()),
    );
    girisUst.append(girisSol, girisSag);
    // Etkinlik (tasarım belgesi 0.63): yalnız etkinlik sürerken, sağ üstte küçük rozet; etkinlik penceresini açar.
    this.etkinlikDugmeEl = document.createElement('button');
    this.etkinlikDugmeEl.className = 'm2-hap giris-etkinlik gizli';
    this.etkinlikDugmeEl.id = 'giris-etkinlik';
    this.etkinlikDugmeEl.addEventListener('click', () => this.etkinlikAc());
    // Logo: yeni külahlı logo, "Lite" hapı resmin içinde (Kemal, 30 Aralık 2026).
    const ad = document.createElement('div');
    ad.className = 'giris-ad';
    ad.setAttribute('role', 'img');
    ad.setAttribute('aria-label', OYUN_ADI);
    const adLogo = document.createElement('img');
    adLogo.src = LOGO_LITE_RESMI;
    adLogo.alt = '';
    adLogo.draggable = false;
    resimGelmezseGizle(adLogo);
    // Ayın küçük süsü (tasarım belgesi 0.63): logonun sol üstünde; aylık tema yoksa boş.
    this.girisSusEl = document.createElement('div');
    this.girisSusEl.className = 'giris-sus';
    this.girisSusEl.setAttribute('aria-hidden', 'true');
    ad.append(adLogo, this.girisSusEl);
    // Ada (temiz çizim): logonun altından ekranın altına iner; alt yanı düğmelerin arkasında kalır.
    const ada = document.createElement('div');
    ada.className = 'giris-ada';
    ada.setAttribute('aria-hidden', 'true');
    const adaResmi = document.createElement('img');
    adaResmi.src = ADA_GULEN_RESMI;
    adaResmi.alt = '';
    adaResmi.draggable = false;
    resimGelmezseGizle(adaResmi);
    ada.appendChild(adaResmi);
    // Büyük düğme: kaldığı bölüm (açılan en ileri bölüm) baştan başlar; bekleyen bölüm varsa sürer; oynanmamış
    // numaralı bölüm kalmadıysa sonsuz bölümler açılır (tasarım belgesi 0.50).
    const basla = buyukDugme('giris-basla', t('Oyna'), '', 'sari', () => {
      if (this.askida) return this.bekleyeneDon();
      if (hepsiBitti(this.kayit)) this.sonsuzBaslat();
      else this.bolumBaslat(ogreticiBittiMi() ? this.kayit.acik : 0);
    });
    this.girisBaslaEl = basla;
    // Günlük (tasarım belgesi 0.55): Günlük sayfasını açar. Bugün kazanıldıysa küçük yıldız, ödül bekliyorsa işaret.
    this.gunlukDugmeEl = kucukDugme('giris-gunluk-bolum', SIMGE.gunluk, t('Günlük'), () => this.gunlukTakvimAc());
    const girisAlt = document.createElement('div');
    girisAlt.className = 'giris-alt';
    girisAlt.append(
      basla,
      uclu(
        kucukDugme('giris-bolumler', SIMGE.bolumler, t('Bölümler'), () => this.listeAc('giris')),
        this.gunlukDugmeEl,
        kucukDugme('giris-magaza', SIMGE.magaza, t('Mağaza'), () => this.magazaAc()),
      ),
    );
    // En altta küçük "Düzada Games" imzası (Kemal, 22 Aralık 2026); yalnız görünür, dokunulmaz.
    girisAlt.appendChild(imzaCiz());
    this.girisEl.append(arka, girisUst, this.etkinlikDugmeEl, ad, ada, girisAlt, golge);
    this.kok.appendChild(this.girisEl);
    this.girisBaslaYaz();
    this.gunlukDugmesiCiz();
    // Seçili arka plan teması ya da ayın teması.
    this.temaUygula();

    this.ayarlarEl = document.createElement('div');
    this.ayarlarEl.className = 'son ayarlar m2-kagit-ortu gizli';
    this.ayarlarEl.id = 'ayarlar';
    this.kok.appendChild(this.ayarlarEl);
  }

  // Ayarlar (Kemal, 30 Ekim; sadeleşti 8 Aralık 2026, tasarım belgesi 0.65): ilk ekranda üç anahtar
  // (Müzik, Efekt sesi, Titreşim), sonra Görünüm, Bozulma, Dil birer satır (dokununca alt sayfa),
  // en altta Hakkında. Alt sayfa en çok bir seviye; Hakkında'nın metin sayfaları onun altında.
  private ayarlarAc() {
    const acikti = this.ayarAcikti();
    this.ayarlarEl.className = 'son ayarlar m2-kagit-ortu';
    this.ayarlarEl.innerHTML = '';
    // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Kâğıt kalıbı; ana ekrandan da Mola'dan da aynı sayfa. Sol üstteki ok kapatır.
    const { kagit: kutu, ust: kagitUst } = kagitKur(t('Ayarlar'), 'ayar-kutu');
    if (acikti) kutu.classList.add('yerinde');
    kagitUst.prepend(geriDugme('ayarlar-kapat', () => this.ayarlarKapat(), true));
    // İçerik kendi içinde kayar (küçük telefonda, büyük yazıda); başlık ve geri oku yerinde kalır.
    const icerik = document.createElement('div');
    icerik.className = 'ayar-icerik';
    kutu.appendChild(icerik);
    const kaydet = () => {
      ayarYaz(this.ayarlar);
      gorunumUygula(this.ayarlar);
      muzikGuncelle();
    };
    const ust = document.createElement('div');
    ust.className = 'ayar-liste';
    ust.append(
      ayarAnahtari('ayar-muzik', t('Müzik'), this.ayarlar.muzik, (acik) => { this.ayarlar.muzik = acik; kaydet(); }),
      ayarAnahtari('ayar-efekt', t('Efekt sesi'), this.ayarlar.efekt, (acik) => { this.ayarlar.efekt = acik; kaydet(); }),
      // Ses seviyesi (Kemal, 8 Aralık 2026: "müzik ve efekt ayrı aç-kapa + ses seviyesi"; sesler gelince geri geldi,
      // tasarım belgesi 1.03). Bütün sesler bu seviyeyle çalar (src/ses.ts); bırakınca kısa bir örnek duyulur.
      ayarSeviye('ayar-ses-seviyesi', t('Ses seviyesi'), this.ayarlar.sesSeviyesi, (deger) => { this.ayarlar.sesSeviyesi = deger; }, () => {
        kaydet();
        efektCal('dokunma');
      }),
      ayarAnahtari('ayar-titresim', t('Titreşim'), this.ayarlar.titresim, (acik) => {
        this.ayarlar.titresim = acik;
        kaydet();
        if (acik) titret('eslesme'); // açınca küçük bir örnek (sipariş titreşimi)
        // Not yalnız web'de: Android paketinde titreşim çalışır, orada bu söz yersiz (2.0.0).
      }, TELEFONDA ? undefined : t("Web'de iPhone (Safari) titreşimi desteklemez.")),
    );
    const orta = document.createElement('div');
    orta.className = 'ayar-liste';
    orta.append(
      // Nasıl oynanır (0.66) 2.0.0'da Ayarlar'ın ilk sayfasında (önceden Hakkında'da ve Mola'da).
      ayarGit('ayarlar-nasil', t('Nasıl oynanır'), '', () => this.nasilOynanirAc()),
      ayarGit('ayarlar-gorunum', t('Görünüm'), '', () => this.gorunumAc()),
      ayarGit('ayarlar-bozulma', t('Bozulma'), ERIME_BICIMLERI[this.erimeSirasi]?.yazi ?? '', () => this.bozulmaAc()),
    );
    // Dil (Kemal, 9 Kasım): seçince oyun yeni dilde yeniden açılır. Süren bölüm silineceği için duraklatmada görünmez (1.07).
    if (!this.ayarDuraktan) orta.append(ayarGit('ayarlar-dil', t('Dil'), DILLER.find((x) => x.dil === dilAl())?.ad ?? '', () => this.dilAc()));
    // Hakkında aynı listenin son satırı (hukuki metinler ve lisanslar onun içinde).
    orta.append(ayarGit('ayarlar-hakkinda', t('Hakkında'), '', () => this.hakkindaAc()));
    icerik.append(ust, orta);
    // Gizli deneme anahtarı açıksa küçük satır (Kemal, 5 Aralık 2026; src/deneme.ts).
    // Duraklatmada yok: deneme modu ve tarihi süren bölümün altından kilidi, günü değiştirir (1.07).
    if (denemeAcikMi() && !this.ayarDuraktan) {
      const d = document.createElement('div');
      d.className = 'deneme-satir';
      const yazi = document.createElement('span');
      yazi.textContent = t('Deneme modu açık');
      const kapatD = document.createElement('button');
      kapatD.className = 'deneme-kapat';
      kapatD.textContent = t('Kapat');
      kapatD.addEventListener('click', () => {
        denemeAyarla(false);
        // Deneme tarihi de geçersiz olur: tema ve düğmeler telefonun tarihine döner.
        this.temaUygula();
        this.gunlukDugmesiCiz();
        this.etkinlikDugmesiCiz();
        this.ayarlarAc();
      });
      d.append(yazi, kapatD);
      icerik.appendChild(d);
      // Deneme tarihi (tasarım belgesi 0.63): aylık temayı ve etkinliği başka bir günde görmek için.
      // Yalnız günü değiştirir; "Bugün" telefonun tarihine döner (src/tarih.ts).
      const tr = document.createElement('div');
      tr.className = 'deneme-satir deneme-tarih';
      const tYazi = document.createElement('span');
      tYazi.textContent = t('Deneme tarihi');
      const giris = document.createElement('input');
      giris.type = 'date';
      giris.className = 'deneme-tarih-giris';
      giris.id = 'deneme-tarih';
      giris.value = bugunTarih();
      giris.setAttribute('aria-label', t('Deneme tarihi'));
      const yenile = () => {
        this.temaUygula();
        this.gunlukDugmesiCiz();
        this.etkinlikDugmesiCiz();
        this.ayarlarAc();
      };
      giris.addEventListener('change', () => {
        taklitTarihAyarla(giris.value);
        yenile();
      });
      const bugunD = document.createElement('button');
      bugunD.className = 'deneme-kapat';
      bugunD.textContent = t('Bugün');
      bugunD.disabled = !taklitTarih();
      bugunD.addEventListener('click', () => {
        taklitTarihAyarla('');
        yenile();
      });
      tr.append(tYazi, giris, bugunD);
      icerik.appendChild(tr);
    }
    this.ayarlarEl.appendChild(kutu);
  }

  // Ayarlar'ı (ve alt sayfalarını) kapatır; duraklatma menüsünden açıldıysa menü geri gelir, oyun duraklı kalır.
  private ayarlarKapat() {
    this.ayarlarEl.className = 'son ayarlar m2-kagit-ortu gizli';
    this.ayarlarEl.innerHTML = '';
    if (this.ayarDuraktan && this.duraklatildi) this.duraklatMenuEl.className = 'son m2-kagit-ortu';
    this.ayarDuraktan = false;
  }

  // Görünüm alt sayfası: Yazı boyu ve Animasyonları azalt (seçenekler yan yana).
  private gorunumAc() {
    const icerik = this.altSayfa(t('Görünüm'), () => this.ayarlarAc(), 'gorunum-kutu');
    const kaydet = () => {
      ayarYaz(this.ayarlar);
      gorunumUygula(this.ayarlar);
      this.gorunumAc(); // seçimi göstermek için yeniden çizilir
    };
    const liste = document.createElement('div');
    liste.className = 'ayar-liste';
    liste.append(
      ayarSecim(t('Yazı boyu'), [t('Normal'), t('Büyük')], this.ayarlar.yaziBoyu === 'buyuk' ? 1 : 0, (i) => {
        this.ayarlar.yaziBoyu = i === 1 ? 'buyuk' : 'normal';
        kaydet();
      }),
      ayarSecim(t('Animasyonları azalt'), [t('Sistem'), t('Açık'), t('Kapalı')], ['sistem', 'azalt', 'normal'].indexOf(this.ayarlar.animasyon), (i) => {
        this.ayarlar.animasyon = (['sistem', 'azalt', 'normal'] as const)[i];
        kaydet();
      }),
      // Renk körlüğü desteği (Kemal, 8 ve 9 Aralık 2026; tasarım belgesi 1.03): kapalı gelir.
      ayarAnahtari('ayar-isaretler', t('Renk körlüğü desteği'), this.ayarlar.isaretler, (acik) => {
        this.ayarlar.isaretler = acik;
        ayarYaz(this.ayarlar);
        this.isaretleriGuncelle();
      }, t('Her ürüne ayrı bir işaret koyar.')),
    );
    icerik.appendChild(liste);
  }

  // Bozulma alt sayfası: erime biçimi (oyun ayarı; bugünkü seçenekler aynı).
  private bozulmaAc() {
    const icerik = this.altSayfa(t('Bozulma'), () => this.ayarlarAc(), 'bozulma-kutu');
    icerik.appendChild(ayarTekSecim('bozulma', ERIME_BICIMLERI.map((b) => b.yazi), this.erimeSirasi, (i) => {
      this.erimeSec(i);
      this.bozulmaAc();
    }));
  }

  // Dil alt sayfası: seçince oyun yeni dilde yeniden açılır.
  private dilAc() {
    const icerik = this.altSayfa(t('Dil'), () => this.ayarlarAc(), 'dil-kutu');
    const secili = DILLER.findIndex((x) => x.dil === dilAl());
    icerik.appendChild(ayarTekSecim('dil', DILLER.map((x) => x.ad), secili, (i) => {
      const yeni = DILLER[i].dil;
      if (yeni === dilAl()) return;
      // "Devam Et" ile bekleyen bölüm varken önce sorulur: oyun yeniden açılınca bölüm silinir (22 Aralık 2026; 1.08).
      if (this.askida) this.birakSor(t('Değiştir'), () => dilSec(yeni), t('Yarım kalan bölümün silinir. Can ve seri gitmez.'));
      else dilSec(yeni);
    }));
  }

  // Sürüm satırı. Web deneme sürümünde dokununca Sürüm sayfası açılır (gizli deneme girişinin ilk
  // aşaması; src/deneme.ts); mağaza derlemesinde düz yazıdır, dokunulmaz.
  private surumSatiri(): HTMLElement {
    const acilir = DENEME_GIRISI && !this.ayarDuraktan; // duraklatmada deneme kodu yok (1.07)
    const d = document.createElement(acilir ? 'button' : 'div');
    d.className = 'surum-satir';
    d.id = 'hakkinda-surum';
    const ad = document.createElement('span');
    ad.textContent = t('Sürüm');
    const deger = document.createElement('b');
    deger.textContent = __SURUM__; // mağazadakiyle aynı (Kemal, 23 Aralık 2026)
    d.append(ad, deger);
    if (acilir) {
      d.classList.add('surum-git');
      d.insertAdjacentHTML('beforeend', SAG_OK_SVG);
      d.addEventListener('click', () => this.surumAc());
    }
    return d;
  }

  // Sürüm sayfası (yalnız web deneme sürümünde; Kemal, 13 Aralık 2026): sürüm ve "Deneme kodu" düğmesi.
  // Düğmeye basınca kod alanı açılır; doğru kodla bu telefon deneme olur, yanlış kodda alan sessizce
  // kapanır (hata yazısı yok). Deneme modu zaten açıksa düğme yerine "Deneme modu açık · Kapat".
  private surumAc() {
    if (!DENEME_GIRISI) return;
    const icerik = this.altSayfa(t('Sürüm'), () => this.hakkindaAc(), 'surum-kutu');
    const liste = document.createElement('div');
    liste.className = 'ayar-liste';
    const satir = document.createElement('div');
    satir.className = 'ayar-satir';
    const ad = document.createElement('span');
    ad.className = 'ayar-satir-ad';
    ad.textContent = t('Sürüm');
    const deger = document.createElement('span');
    deger.className = 'ayar-deger';
    deger.textContent = __SURUM__;
    satir.append(ad, deger);
    liste.appendChild(satir);
    icerik.appendChild(liste);
    const yenile = () => {
      this.temaUygula();
      this.gunlukDugmesiCiz();
      this.etkinlikDugmesiCiz();
    };
    if (denemeAcikMi()) {
      const d = document.createElement('div');
      d.className = 'deneme-satir';
      const yazi = document.createElement('span');
      yazi.textContent = t('Deneme modu açık');
      const kapatD = document.createElement('button');
      kapatD.className = 'deneme-kapat';
      kapatD.textContent = t('Kapat');
      kapatD.addEventListener('click', () => {
        denemeAyarla(false);
        yenile();
        this.surumAc();
      });
      d.append(yazi, kapatD);
      icerik.appendChild(d);
      return;
    }
    const alan = document.createElement('div');
    alan.className = 'deneme-alan';
    const dugme = document.createElement('button');
    dugme.className = 'deneme-dugme';
    dugme.id = 'deneme-kodu-dugme';
    dugme.textContent = t('Deneme kodu');
    const koduSor = () => {
      alan.innerHTML = '';
      const not = document.createElement('div');
      not.className = 'deneme-not';
      not.textContent = t('Kodu girince bu telefonda bütün bölümler açılır.');
      const sira = document.createElement('div');
      sira.className = 'deneme-sira';
      const giris = document.createElement('input');
      giris.className = 'deneme-giris';
      giris.id = 'deneme-kodu';
      giris.type = 'password';
      giris.autocomplete = 'off';
      giris.autocapitalize = 'off';
      giris.spellcheck = false;
      giris.setAttribute('aria-label', t('Deneme kodu'));
      const ac = document.createElement('button');
      ac.className = 'dugme yesil deneme-ac';
      ac.id = 'deneme-kodu-ac';
      ac.textContent = t('Aç');
      const dene = () => {
        if (denemeKoduDogruMu(giris.value, DENEME_KODU)) {
          denemeAyarla(true);
          yenile();
          this.ayarlarAc(); // Ayarlar'da "Deneme modu açık" ve "Deneme tarihi" satırları görünür
        } else {
          // Yanlış kod: alan sessizce kapanır, düğme geri gelir.
          alan.innerHTML = '';
          alan.appendChild(dugme);
        }
      };
      ac.addEventListener('click', dene);
      giris.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') dene();
      });
      sira.append(giris, ac);
      alan.append(not, sira);
      giris.focus();
    };
    dugme.addEventListener('click', koduSor);
    alan.appendChild(dugme);
    icerik.appendChild(alan);
  }

  // Ayarlar kâğıdı zaten açıksa (alt sayfaya geçiş, anahtar değişimi) kâğıt yeniden alttan çıkmaz.
  private ayarAcikti(): boolean {
    return !this.ayarlarEl.classList.contains('gizli') && this.ayarlarEl.querySelector('.m2-kagit') !== null;
  }

  // Alt sayfa kabı: Ayarlar'ın yerine açılır; köşede geri (bir üst sayfa) ve ✕ (Ayarlar kapanır).
  // geri yoksa (Nasıl oynanır ilk açılışta ya da duraklatmadan; 0.96) yalnız ✕ durur; kapanınca sonra() çalışır.
  private altSayfa(baslik: string, geri: (() => void) | null, ekSinif: string, sonra?: () => void): HTMLDivElement {
    const acikti = this.ayarAcikti();
    this.ayarlarEl.className = 'son ayarlar m2-kagit-ortu';
    this.ayarlarEl.innerHTML = '';
    const { kagit: kutu, ust, baslikEl } = kagitKur(baslik, `ayar-kutu ${ekSinif}`);
    if (acikti) kutu.classList.add('yerinde');
    if (baslik.length > 16) baslikEl.classList.add('uzun');
    const kapat = () => {
      this.ayarlarKapat();
      sonra?.();
    };
    if (geri) {
      // Solda bir üst sayfaya dönen ok, sağda Ayarlar'ı tümden kapatan küçük ✕.
      ust.prepend(geriDugme('ayarlar-geri', geri, true));
      const x = document.createElement('button');
      x.className = 'm2-geri cizgi m2-kapat';
      x.id = 'ayarlar-kapat';
      x.setAttribute('aria-label', t('Kapat'));
      x.innerHTML = SIMGE.kapat;
      x.addEventListener('click', kapat);
      ust.appendChild(x);
    } else ust.prepend(geriDugme('ayarlar-kapat', kapat, true));
    const icerik = document.createElement('div');
    icerik.className = 'ayar-icerik';
    kutu.appendChild(icerik);
    this.ayarlarEl.appendChild(kutu);
    return icerik;
  }

  // Hakkında (çıkışa hazırlık, 8 Aralık 2026; tasarım belgesi 0.65): sürüm, Kems Company, hukuki
  // metinler, lisanslar, destek e-postası. Sürüm satırı gizli deneme girişinin ilk aşaması (yalnız web sürümünde).
  private hakkindaAc() {
    const kutu = this.altSayfa(t('Hakkında'), () => this.ayarlarAc(), 'hakkinda-kutu');
    const sirket = document.createElement('div');
    sirket.className = 'hakkinda-sirket';
    sirket.textContent = 'Kems Company'; // özel ad
    const liste = document.createElement('div');
    liste.className = 'ayar-liste hakkinda-liste';
    for (const id of HUKUKI_SAYFALAR) liste.appendChild(ayarGit(`hakkinda-${id}`, hukukiSayfa(id).baslik, '', () => this.metinSayfasiAc(id)));
    // Reklam onayını değiştirme (yalnız Play paketinde ve Google'ın formu gerekiyorsa, Avrupa'da; tasarım belgesi 0.81).
    if (gizlilikSecenegiGerekli())
      liste.appendChild(ayarGit('hakkinda-gizlilik-secenekleri', t('Gizlilik seçenekleri'), '', () => void gizlilikSecenekleriAc()));
    // Destek e-postası Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal); dokununca e-posta uygulaması açılır.
    const destek = document.createElement('div');
    destek.className = 'destek-satir';
    const dAd = document.createElement('span');
    dAd.textContent = t('Destek');
    const dDeger = document.createElement('a');
    dDeger.href = `mailto:${DESTEK_EPOSTASI}`;
    dDeger.textContent = DESTEK_EPOSTASI;
    destek.append(dAd, dDeger);
    kutu.append(sirket, liste, destek, this.surumSatiri());
  }

  // Nasıl oynanır (mağaza hazırlığı, 8 Aralık 2026; tasarım belgesi 0.66): oyunun kuralları 5 kısa
  // maddede (README ve tasarım belgesi 0.8, 0.9, 0.26, 0.37'deki kurallar; kurgu yok). Üstte bantta
  // giden üç dondurma topu küçük görsel olarak durur. Öğretici bölüme (0. bölüm) dokunulmadı.
  // Üç yerden açılır (Kemal, 16 Aralık 2026; 0.96): Hakkında (geri Hakkında'ya), ilk açılışta bir kez kendiliğinden
  // ve duraklatma menüsünden. Son ikisinde geri düğmesi yok; ✕ ya da altta "Tamam" kapatır, duraklatmadan
  // açıldıysa menü geri gelir (oyun bu sırada duraklı kalır).
  private nasilOynanirAc(nereden: 'ayarlar' | 'acilis' = 'ayarlar') {
    // 2.0.0: Ayarlar'ın satırı (geri Ayarlar'a döner; Mola'dan gelindiyse Ayarlar kapanınca Mola geri gelir) ya da
    // ilk açılışta bir kez kendiliğinden (geri oku ve "Tamam" kapatır).
    const kutu = this.altSayfa(t('Nasıl oynanır'), nereden === 'ayarlar' ? () => this.ayarlarAc() : null, 'nasil-kutu');
    const gorsel = document.createElement('div');
    gorsel.className = 'nasil-gorsel';
    gorsel.setAttribute('aria-hidden', 'true');
    for (const ad of ['cilek', 'vanilya', 'cikolata']) {
      const k = document.createElement('img');
      k.src = `gorseller/urunler/${ad}.webp`;
      k.alt = '';
      gorsel.appendChild(k);
    }
    const liste = document.createElement('ol');
    liste.className = 'nasil-liste';
    for (const madde of [
      t('Üstte müşteriler bekler; balonda ne istediği ve kaç tane istediği yazar.'),
      t('Bir sütuna dokun: en üstteki top banda gider.'),
      t('Bant döner; müşteri istediği topu önünden geçerken alır.'),
      t('Üstteki "Bozulma: 2 tur": bantta kimsenin almadığı top, bant iki tur dönünce erir ve gider. "Bozulma yok"ta hiç erimez. Ayarlar\'dan değiştirebilirsin.'),
      t('Müşteriler bitince bölüm biter. Yıldızlar puana, hamleye ve boşa giden topa göre gelir; sabrı bitip giden her müşteri 1 yıldız götürür. Yıldız kalmazsa, {0} müşteri giderse ya da bant dolarsa bölüm kaybedilir ve 1 can gider.', KACAN_EN_COK),
    ]) {
      const li = document.createElement('li');
      li.textContent = madde;
      liste.appendChild(li);
    }
    kutu.append(gorsel, liste);
    if (nereden !== 'ayarlar') {
      const tamam = odulTamam();
      tamam.id = 'nasil-tamam';
      tamam.addEventListener('click', () => this.ayarlarEl.querySelector<HTMLButtonElement>('#ayarlar-kapat')?.click());
      kutu.appendChild(tamam);
    }
  }

  // Hukuki metin ya da lisanslar: kaydırılan düz metin; Geri Hakkında'ya döner.
  private metinSayfasiAc(id: HukukiSayfaId) {
    const sayfa = hukukiSayfa(id);
    const kutu = this.altSayfa(sayfa.baslik, () => this.hakkindaAc(), 'metin-kutu');
    kutu.parentElement!.dataset.sayfa = id;
    const govde = document.createElement('div');
    govde.className = 'metin-govde';
    if (sayfa.taslak) {
      const isaret = document.createElement('div');
      isaret.className = 'metin-taslak';
      isaret.textContent = sayfa.taslak;
      govde.appendChild(isaret);
    }
    for (const b of sayfa.bolumler) {
      if (b.baslik) {
        const h = document.createElement('h3');
        h.textContent = b.baslik;
        govde.appendChild(h);
      }
      for (const p of b.paragraflar) {
        const e = document.createElement('p');
        e.textContent = p;
        govde.appendChild(e);
      }
    }
    if (sayfa.not) {
      const n = document.createElement('p');
      n.className = 'metin-not';
      n.textContent = sayfa.not;
      govde.appendChild(n);
    }
    kutu.appendChild(govde);
  }

  // Kilitsiz son bölüm: deneme modunda hepsi, değilse kayıttaki açılan en ileri bölüm.
  private acikSinir(): number {
    return denemeAcikMi() ? BOLUM_SAYISI : this.kayit.acik;
  }

  // Hızlıyken düğme sarı dolu görünür.
  private hizYazisi() {
    this.hizEl.classList.toggle('acik', this.hizli);
    this.hizEl.setAttribute('aria-pressed', String(this.hizli));
    this.hizEl.dataset.kat = String(this.hizli ? HIZ_KATI : 1);
  }

  // Telefonun geri tuşu (Kemal, 9 Kasım: "Geri tuşuna basınca komple sayfada geri gidiyor onu istemiyorum,
  // bir önceki menüye dönebileyim"; 8 Aralık 2026: "geri hiçbir zaman oyunu kapatmaz", Cards Club ile aynı düzen).
  // Geçmişe tek bir ara kayıt konur; geri tuşu bu kaydı alınca oyun içindeki "geri" işi çalışır ve oyun ara kayda
  // yeniden ileri gider (art arda hızlı basışta da oyun kapanmaz). Bütün geri işleri tek dinleyicide, geriTusu()'nda.
  // Geçmişte bizden en çok bir ara kayıt durur; "Çıkmak istiyor musun?" sorusunda "Evet" bunu bilerek geri alır.
  //
  // 16 Aralık 2026 (Ajan Kolu'nun web denemesi: masaüstü Chrome'da geri oyundan çıkıyordu): ara kayıt eskiden geri
  // tuşundan sonra yeniden "konuyordu". Chrome (Android'deki oyunun içindeki tarayıcı da) dokunuş olmadan konan
  // kaydın altındaki sayfayı geri tuşunda atlar; bu yüzden ikinci geri (ör. bölüm → giriş → soru) oyunun sayfasını
  // atlayıp önceki siteye gidiyordu. Artık kayıt yeniden konmaz, var olan ara kayda ileri gidilir; ileri gitmek
  // sayfayı "atlanacak" yapmaz. Yeni kayıt yalnız ara kayıt yoksa konur, mümkünse oyuncunun dokunuşunda.
  //
  // 16 Aralık 2026 (Kemal, telefon denemesi 7. madde: "Play'de gerçekten kapansın, web'de soru çıkmasın"; tasarım
  // belgesi 0.94): Play paketinde (Capacitor) geçmiş kaydı kullanılmaz; telefonun geri tuşu doğrudan geriTusu()'na
  // gelir (MainActivity.java, "telefonGeri"), girişte "Çıkmak istiyor musun?" → Evet uygulamayı kapatır. Web'de girişte
  // soru çıkmaz: geri tuşu tarayıcıya bırakılır (önceki sayfa varsa oraya gider, yoksa tarayıcı ne yapıyorsa o).
  private araKayit = false; // şu an geçmişte bizim koyduğumuz ara kayıttayız (ya da oraya dönülüyor)
  private cikiliyor = false; // web'de geri tarayıcıya bırakıldıktan sonra gelen geri olayları oyun içinde işlenmez
  // Bu açılışın ara kaydının işareti: dil değişince sayfa yeniden yüklenir, eski açılışın kaydı geçmişte kalır;
  // o kayda geri gelmek "geri" sayılır, yalnız bu açılışın kaydına gelmek "ileri dönüş"tür.
  private readonly araKayitIsareti = `${Date.now()}-${Math.random()}`;

  private geriTusuKur() {
    if (TELEFONDA) {
      // Play paketi: telefonun geri tuşu oyunun kendi geri işine gelir; uygulama kendiliğinden kapanmaz.
      // Haberi MainActivity.java verir; Capacitor'ın "backButton"ı bazı açılışlarda kayboluyordu (tasarım belgesi 1.24).
      window.addEventListener('telefonGeri', () => this.geriTusu());
      return;
    }
    this.araKayitKoy();
    window.addEventListener('popstate', (e) => {
      if (this.cikiliyor) return;
      // Ara kayda ileri dönüş (ya da tarayıcının ileri tuşu): oyun içinde bir şey olmaz.
      if ((e.state as { dkLite?: unknown } | null)?.dkLite === this.araKayitIsareti) {
        this.araKayit = true;
        return;
      }
      // Geri tuşu ara kaydı geçti: oyunun "geri" işi çalışır, sonra ara kayda ileri dönülür. Girişte (üstte pencere
      // yokken) geri tarayıcıya bırakılır; ara kayda dönülmez.
      this.araKayit = false;
      if (this.geriTusu()) this.araKaydaDon();
    });
    // Ara kayıt yoksa (ör. girişte geri tarayıcıya bırakıldı ama gidilecek sayfa yoktu) ilk dokunuşta ya da tuşta
    // yeniden konur. Dokunuşla konan kayıt Chrome'da atlanmaz.
    const dokunus = () => {
      if (!this.cikiliyor) this.araKayitKoy();
    };
    for (const olay of ['pointerdown', 'pointerup', 'keydown']) document.addEventListener(olay, dokunus, true);
    // Önceki sayfaya gidip tarayıcının ileri tuşuyla oyuna dönülürse (sayfa bellekten gelir) geri tuşu yeniden işler.
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) this.cikiliyor = false;
    });
  }

  private araKayitKoy() {
    if (this.araKayit) return;
    history.pushState({ dkLite: this.araKayitIsareti }, '');
    this.araKayit = true;
  }

  // Geri tuşundan sonra: ara kayıt hâlâ ileride durur, oraya ileri gidilir (yeni kayıt konmaz). İleri gidilemezse
  // (ara kayıt yoksa) kısa süre sonra yeni kayıt konur.
  private araKaydaDon() {
    history.forward();
    window.setTimeout(() => {
      if (this.cikiliyor || this.araKayit) return;
      this.araKayitKoy();
    }, 500);
  }

  // Web, girişte geri tuşu: soru çıkmaz, tarayıcının kendi geri davranışı olur. Ara kayıt geri tuşuyla zaten
  // geçildi; bir adım daha geri gidilir: önceki sayfa varsa oraya. Yoksa oyun açık kalır (ara kayıt yok); telefonun bir
  // sonraki geri tuşu tarayıcının bildiği gibi davranır, oyuncu dokununca ara kayıt yeniden konur.
  private tarayiciyaBirak() {
    if (TELEFONDA) return;
    this.cikiliyor = true;
    this.araKayit = false;
    history.back();
    window.setTimeout(() => {
      if (document.visibilityState === 'hidden') return;
      this.cikiliyor = false;
    }, 400);
  }

  // Play paketinde giriş ekranında geri tuşu: küçük bir soru çıkar (Evet / Hayır); Evet uygulamayı kapatır
  // (tasarım belgesi 0.94). Geri tuşu soruda "Hayır" gibidir. Web'de bu soru çıkmaz.
  private cikisSor() {
    const ort = odulOrtusu('cikis-onay', t('Çıkmak istiyor musun?'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    kutu.classList.add('cikis-kutu');
    const sira = document.createElement('div');
    sira.className = 'son-dugmeler';
    const hayir = document.createElement('button');
    hayir.className = 'dugme yesil';
    hayir.id = 'cikis-hayir';
    hayir.textContent = t('Hayır');
    hayir.addEventListener('click', () => ort.remove());
    const evet = document.createElement('button');
    evet.className = 'dugme krem';
    evet.id = 'cikis-evet';
    evet.textContent = t('Evet');
    evet.addEventListener('click', () => {
      ort.remove();
      if (TELEFONDA) void import('@capacitor/app').then(({ App }) => App.exitApp());
    });
    sira.append(hayir, evet);
    kutu.appendChild(sira);
    this.kok.appendChild(ort);
  }

  // Geri tuşu bir önceki ekrana döner, oyunu hiç kapatmaz: en üstteki pencere kapanır (ödül penceresinde "Tamam",
  // sorularda "Vazgeç" / "Hayır" gibi); Ayarlar'ın alt sayfasından bir üst sayfaya; Bölümler ekranından geldiği yere;
  // duraklatma menüsü kapanır, oyun sürer; bölüm sonunda ana sayfaya. Bölüm oynanırken giriş ekranına döner: bölüm
  // olduğu gibi bekler, can ya da seri gitmez; girişte "Devam Et" kaldığı yerden sürdürür (8 Aralık 2026).
  // Giriş ekranında: Play paketinde "Çıkmak istiyor musun?" sorusu çıkar; web'de geri tarayıcıya bırakılır (0.94).
  // Dönen değer: geri oyunun içinde işlendiyse true; tarayıcıya bırakıldıysa false.
  private geriTusu(): boolean {
    const pencereler = [...this.kok.querySelectorAll<HTMLElement>('.odul-ortu')];
    const ust = pencereler[pencereler.length - 1];
    if (ust) {
      if (ust.id === 'cikis-onay') {
        ust.remove();
        return true;
      }
      // Pencere geri tuşunun işini kendisi seçebilir: [data-geri] düğmesi (ör. Günlük Ödül'de "Al": ödül kaybolmasın);
      // yoksa köşedeki ✕, o da yoksa "Tamam".
      const dugme =
        ust.querySelector<HTMLButtonElement>('[data-geri]') ??
        ust.querySelector<HTMLButtonElement>('.kapat-x') ??
        ust.querySelector<HTMLButtonElement>('.odul-tamam');
      if (dugme) dugme.click();
      return true;
    }
    if (!this.ayarlarEl.classList.contains('gizli')) {
      // Alt sayfada (Hakkında, metin sayfası) geri tuşu bir üst sayfaya döner.
      this.ayarlarEl.querySelector<HTMLButtonElement>('#ayarlar-geri, #ayarlar-kapat')?.click();
      return true;
    }
    if (this.listeAcik) {
      this.haritaGeri();
      return true;
    }
    if (this.girisAcik) {
      if (!TELEFONDA) {
        this.tarayiciyaBirak();
        return false;
      }
      this.cikisSor();
      return true;
    }
    if (this.duraklatildi) {
      this.devamEt();
      return true;
    }
    if (this.bitti) {
      // Kaybettin'de Ayrıntı kâğıdı açıksa önce o kapanır.
      const ayrinti = this.sonEl.querySelector<HTMLElement>('.ayrinti-ortu:not(.gizli) [data-geri]');
      if (ayrinti) ayrinti.click();
      else this.anaSayfayaDon();
      return true;
    }
    this.bolumuBeklet();
    return true;
  }

  // Bölüm giriş ekranının arkasında olduğu gibi bekler (oyunun saati giriş ekranında durur); can, seri gitmez.
  private bolumuBeklet() {
    this.askida = true;
    this.girisAc();
  }

  // Girişte "Devam Et": bekleyen bölüm kaldığı yerden sürer.
  private bekleyeneDon() {
    this.askida = false;
    this.girisKapat();
    this.temaUygula();
  }

  // Oyun sırasında duraklatır; bölüm bittiyse ya da üstte başka ekran varsa bir şey yapmaz.
  private duraklat() {
    if (!this.oynuyor()) return;
    this.duraklatildi = true;
    // Bölüm başındaki galibiyet serisi afişi menünün üstünde kalmasın (1.08).
    this.sahne.querySelector('.seri-afis:not(.uc-yildiz-afis)')?.remove();
    this.ucYildizKisaDoldur(this.duraklatUcYildizEl);
    buyukDugmeYaz(this.duraklatDevamEl, t('Devam et'), this.bolumAdi());
    this.duraklatMenuEl.className = 'son m2-kagit-ortu';
  }

  private devamEt() {
    this.duraklatildi = false;
    this.duraklatMenuKapat();
  }

  private duraklatMenuKapat() {
    this.duraklatMenuEl.className = 'son m2-kagit-ortu gizli';
  }

  // `ilk`: uygulama yeni açılıyor. Giriş ekranı belirmeden, ilk karede dolu gelir; yoksa saydamken arkada bekleyen
  // bölüm görünür (Kemal, 26 Aralık 2026; tasarım belgesi 1.27). Oyundan dönüşte yumuşak belirme kalır.
  private girisAc(ilk = false) {
    this.girisAcik = true;
    this.girisBaslaYaz();
    this.girisEl.className = 'giris desenli' + (ilk ? ' ilk' : '');
    this.temaUygula();
    this.gunlukDugmesiCiz();
    this.etkinlikDugmesiCiz();
    this.gunlukBak();
  }

  // Büyük düğmelerin alt yazısı: oynanan bölümün kısa adı.
  private bolumAdi(): string {
    const b = this.bolum;
    if (this.sonsuz) return t('Aşama {0}', b.no);
    if (b.gunluk) return kisaTarih(b.gunluk);
    if (b.etkinlik) return t('Etkinlik {0}', b.etkinlik.sira);
    return t('Bölüm {0}', b.no);
  }

  // Ana ekrandaki büyük düğme: "Oyna / Bölüm N"; bekleyen bölüm varsa "Devam et / (o bölüm)"; numaralı bölümler
  // bittiyse sıradaki aşama.
  private girisBaslaYaz() {
    if (!this.girisBaslaEl) return;
    if (this.askida && this.bolum) return buyukDugmeYaz(this.girisBaslaEl, t('Devam et'), this.bolumAdi());
    const alt = hepsiBitti(this.kayit) ? t('Aşama {0}', sonsuzOku().asama) : t('Bölüm {0}', ogreticiBittiMi() ? Math.min(this.kayit.acik, BOLUM_SAYISI) : 0);
    buyukDugmeYaz(this.girisBaslaEl, t('Oyna'), alt);
  }

  private girisKapat() {
    this.girisAcik = false;
    this.girisEl.className = 'giris desenli gizli';
  }

  // Kilitli mahalle penceresi (Kemal, 6 Kasım): adı "?"; kaç yıldız kaldığı ve yıldızı
  // düşük bölümler (dokununca o bölüm başlar; "geri dönsün yeniden oynasın").
  private mahalleKilitPenceresi(m: number) {
    this.kok.querySelector('#mahalle-kilit')?.remove();
    const yildiz = toplamYildiz(this.kayit.yildizlar);
    const gereken = mahalleGereken(m);
    const ort = odulOrtusu('mahalle-kilit', t('Mahalle kilitli'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    kutu.classList.add('mahalle-kilit-kutu');
    kutu.appendChild(kapatDugme('mahalle-kilit-kapat', () => ort.remove()));
    const simge = document.createElement('div');
    simge.className = 'mahalle-kilit-simge';
    simge.innerHTML = KILIT_SVG;
    const sonraki = document.createElement('div');
    sonraki.className = 'odul-ad mahalle-sonraki';
    sonraki.textContent = t('Sonraki mahalle: ?');
    const cubuk = document.createElement('div');
    cubuk.className = 'mahalle-cubuk';
    const dolu = document.createElement('div');
    dolu.className = 'mahalle-cubuk-dolu';
    dolu.style.width = `${Math.min(100, (100 * yildiz) / gereken)}%`;
    const yazi = document.createElement('span');
    yazi.textContent = `★ ${yildiz} / ${gereken}`;
    cubuk.append(dolu, yazi);
    const not = document.createElement('div');
    not.className = 'odul-not mahalle-not';
    const kalan = Math.max(0, gereken - yildiz);
    not.textContent = t('{0} yıldız daha topla. Yıldızı az olan bölümleri yeniden oyna:', kalan);
    const liste = document.createElement('div');
    liste.className = 'mahalle-bolumler';
    // Açık mahallelerin hepsinden yıldızı az olan bölümler.
    const adaylar: { no: number; y: number }[] = [];
    for (let no = 1; no <= Math.min(m * SAYFADA_BOLUM, this.kayit.acik, BOLUM_SAYISI); no++) {
      const y = this.kayit.yildizlar[no - 1] ?? 0;
      if (y < YILDIZ_ESIKLERI.length) adaylar.push({ no, y });
    }
    adaylar.sort((a, b) => a.y - b.y || a.no - b.no);
    for (const { no, y } of adaylar.slice(0, 8)) {
      const d = document.createElement('button');
      d.className = 'mahalle-bolum';
      d.dataset.no = String(no);
      d.innerHTML = `<b>${no}</b><span>${'★'.repeat(y)}${'☆'.repeat(YILDIZ_ESIKLERI.length - y)}</span>`;
      d.addEventListener('click', () => {
        ort.remove();
        this.bolumBaslat(no);
      });
      liste.appendChild(d);
    }
    kutu.append(simge, sonraki, cubuk, not, liste);
    this.kok.appendChild(ort);
  }

  // Ana sayfaya dönüş (duraklatma menüsü ve Bölümler ekranındaki ev düğmesi). Bölüm sürüyorsa geri tuşundaki gibi
  // bekler: giriş ekranında "Devam Et" kaldığı yerden sürdürür; can ve seri gitmez (Kemal, 16 Aralık 2026;
  // önceden "Bölümü bırak?" sorusu ve 1 can).
  private anaSayfayaDonSor() {
    const suruyor = this.basladi && !this.bitti;
    if (!suruyor) {
      this.anaSayfayaDon();
      return;
    }
    this.listeKapat();
    this.duraklatildi = false;
    this.duraklatMenuKapat();
    this.bolumuBeklet();
  }

  // Bölümü yarıda bırakmadan önce sorar (sonsuz bölümden başka bölüme geçerken, bölüm sürerken Sürekli Mod'a geçerken).
  // Sonsuz bölümde yarıda bırakmak kaybetmektir: seri biter. Ana Sayfa artık sormaz, bölüm bekler (16 Aralık 2026).
  // `yazi` verilirse o yazar (dil değişince can ve seri gitmez, yalnız bölüm silinir).
  // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Kâğıt kalıbı. Büyük düğme vazgeçer, bırakma işi altta yazı düğmesidir.
  // `bastan`: Mola'daki "Baştan" sorusu ("Baştan mı?"; "1 can gider, N canın kalır").
  private birakSor(evetYazisi: string, evet: () => void, yazi?: string, bastan = false) {
    this.kok.querySelector('#birak-onay')?.remove();
    const ort = document.createElement('div');
    ort.className = 'odul-ortu m2-kagit-ortu';
    ort.id = 'birak-onay';
    const { kagit: kutu } = kagitKur(bastan ? t('Baştan mı?') : t('Bölümü bırak?'), 'birak-kutu');
    const not = document.createElement('div');
    not.className = 'm2-not birak-not';
    const sinirsiz = sinirsizMi();
    const satir = (metin: string, kalpli = false) => {
      const d = document.createElement('div');
      if (kalpli) d.insertAdjacentHTML('afterbegin', KALP_DUZ_SVG);
      d.append(metin);
      not.appendChild(d);
    };
    if (yazi) satir(yazi);
    else if (this.sonsuz) satir(sinirsiz ? t('Seri biter, yeni seri Aşama 1\'den başlar. Sınırsız canın var, can gitmez.') : t('Seri biter, yeni seri Aşama 1\'den başlar. 1 can gider.'), true);
    else if (bastan) {
      satir(sinirsiz ? t('Sınırsız canın var, can gitmez.') : t('1 can gider, {0} canın kalır.', Math.max(0, canDurumu().can - 1)), true);
      // Bugünkü kural değişmedi: yarıda kalan bölüm galibiyet serisini de sıfırlar; seri varsa söylenir.
      if (seriOku() > 0) satir(t('Galibiyet serisi sıfırlanır.'));
    } else satir(sinirsiz ? t('Bölüm yarıda kalır. Sınırsız canın var, can gitmez; galibiyet serisi sıfırlanır.') : t('Bölüm yarıda kalır: 1 can gider ve galibiyet serisi sıfırlanır.'), true);
    // Soru Mola'nın üstünde açıldıysa Mola kâğıdı arkada görünmez; vazgeçince geri gelir.
    this.duraklatMenuEl.classList.add('arkada');
    const kapat = () => {
      ort.remove();
      this.duraklatMenuEl.classList.remove('arkada');
    };
    const vazgec = buyukDugme('birak-vazgec', bastan && this.duraklatildi ? t('Vazgeç') : '', bastan && this.duraklatildi ? t('Oyuna dön') : t('Vazgeç'), 'mor', kapat);
    vazgec.dataset.geri = ''; // telefonun geri tuşu "Vazgeç" gibidir
    const git = yaziDugme('birak-evet', evetYazisi, () => {
      kapat();
      evet();
    });
    kutu.append(not, vazgec, git);
    ort.appendChild(kutu);
    this.kok.appendChild(ort);
  }

  // Mola'daki "Baştan Başla" önce sorar: bölüm yarıda kalmış sayılır, 1 can gider (Kemal, 29 Aralık 2026; tasarım
  // belgesi 1.27). Vazgeç Mola'ya döner. Sürekli Mod kendisi sorar; 0. bölüm can harcamaz, sormaz.
  private bastanBasla() {
    if (this.sonsuz) return this.sonsuzBaslat();
    const { no, gunluk, etkinlik } = this.bolum;
    const basla = () => (gunluk ? this.gunlukBaslat(gunluk) : etkinlik ? this.etkinlikBaslat(etkinlik.sira) : this.bolumBaslat(no));
    if (this.basladi && !this.bitti) this.birakSor(t('Yine de baştan başla'), basla, undefined, true);
    else basla();
  }

  private anaSayfayaDon() {
    if (this.basladi && !this.bitti) this.yaridaBirak();
    this.basladi = false;
    for (const o of this.kok.querySelectorAll('#tanitim, #birak-onay')) o.remove();
    // Arkada kaldığı bölüm hazır durur (açılıştaki gibi); giriş ekranı açılır.
    this.yenidenBasla(Math.min(this.kayit.acik, BOLUM_SAYISI));
    this.canCiz();
    this.girisAc();
  }

  // Oyuncunun başlattığı bölüm (Başla, Bölümler, Tekrar oyna, Devam et, Baştan başla).
  // Can: bölüm yarıda bırakılıyorsa 1 can gider; can yoksa bölüm başlamaz,
  // "Can yok" penceresi çıkar (Kemal, 5 Kasım).
  private bolumBaslat(no: number, onayli = false) {
    if (no < 0 || no > BOLUM_SAYISI || no > this.acikSinir()) return;
    // Mahalle kilidi: önceki mahallede yeterli yıldız yoksa bölüm başlamaz.
    const mahalle = bolumMahallesi(no);
    if (!mahalleAcikMi(this.kayit.yildizlar, mahalle)) {
      this.mahalleKilitPenceresi(mahalle);
      return;
    }
    // Sonsuz bölüm sürerken başka bölüme geçmek seriyi bitirir: önce sorar.
    if (this.sonsuz && this.basladi && !this.bitti && !onayli) {
      this.birakSor(t('Bölüm {0}', no), () => this.bolumBaslat(no, true));
      return;
    }
    this.suruyorsaBirak();
    // 0. bölüm can istemez ve can harcatmaz.
    if (no > 0 && !canVar()) {
      this.canYokGoster();
      return;
    }
    this.yenidenBasla(no);
    this.basladi = no > 0;
    // Mahallenin ilk bölümü: yeni öğe "Yeni!" penceresiyle tanıtılır (bölüm henüz geçilmediyse).
    const oge = bolumdeTanitilanOge(no);
    if (oge && (this.kayit.yildizlar[no - 1] ?? 0) === 0) this.tanitimGoster(oge);
    if (this.seriAfisi > 0) this.seriAfisiGoster(this.seriAfisi);
  }

  // Oynanan bölüm sonsuz bölüm mü (tasarım belgesi 0.50).
  private get sonsuz(): boolean {
    return (this.bolum?.asama ?? 0) > 0;
  }

  // Günlük bölüm (tasarım belgesi 0.55): bugün ya da geçmiş bir gün. Numaralı bölüm gibi can ister;
  // kaybedince ya da yarıda bırakınca 1 can gider. Numaralı kayda, galibiyet serisine, sandığa ve
  // yıldız parasına girmez.
  private gunlukBaslat(tarih: string, onayli = false) {
    if (!oynanabilirMi(tarih, bugunTarih()) || this.acikUrunler().length < GUNLUK_CESIT) return;
    if (this.sonsuz && this.basladi && !this.bitti && !onayli) {
      this.birakSor(t('Günlük Bölüm'), () => this.gunlukBaslat(tarih, true));
      return;
    }
    this.kok.querySelector('#gunluk-bolum')?.remove();
    this.suruyorsaBirak();
    if (!canVar()) {
      this.canYokGoster();
      return;
    }
    this.yenidenBasla(-1, false, tarih);
    this.basladi = true;
  }

  // Etkinlik bölümü (tasarım belgesi 0.63): yalnız etkinliğin ayında; bölümler sırayla açılır. Günlük bölüm
  // gibi can ister, kaybedince ya da yarıda bırakınca 1 can gider; numaralı kayda, seriye girmez.
  private etkinlikBaslat(sira: number, onayli = false) {
    const e = etkinlikBul(bugunTarih());
    if (!e || sira < 1 || sira > ETKINLIK_BOLUM_SAYISI || sira > etkinlikKazanilan(e.id) + 1) return;
    if (this.acikUrunler().length < GUNLUK_CESIT) return;
    if (this.sonsuz && this.basladi && !this.bitti && !onayli) {
      this.birakSor(etkinlikAdi(e), () => this.etkinlikBaslat(sira, true));
      return;
    }
    this.kok.querySelector('#etkinlik')?.remove();
    this.suruyorsaBirak();
    if (!canVar()) {
      this.canYokGoster();
      return;
    }
    this.yenidenBasla(-1, false, '', { e, sira });
    this.basladi = true;
  }

  // Yarıda bırakma: 1 can gider, galibiyet serisi bozulur; sonsuz bölümde seri biter.
  private yaridaBirak() {
    canKaybet();
    seriGuncelle(false);
    if (this.sonsuz) sonsuzSeriBitti();
    this.basladi = false;
    this.canCiz();
  }

  // Yeni bölüme geçerken süren bölüm yarıda kalır; can bittiyse giriş ekranına dönülür.
  private suruyorsaBirak() {
    if (!this.basladi || this.bitti) return;
    this.yaridaBirak();
    if (!canVar()) {
      this.listeKapat();
      this.duraklatMenuKapat();
      this.duraklatildi = false;
      this.askida = false; // bekleyen bölüm bitti: girişte "Devam Et" değil "Başla" (tasarım belgesi 1.23)
      this.girisAc();
    }
  }

  // Sonsuz bölümler (tasarım belgesi 0.50): yalnız oynanmamış numaralı bölüm kalmayınca açılır
  // (sigorta; yeni yıldız kilidi yok). Kayıttaki aşama kurulur; seri sürüyorsa kaldığı aşamadan.
  // Sonsuz bölüm sürerken çağrılırsa (Baştan başla) önce sorar; evet denirse seri biter.
  private sonsuzBaslat(onayli = false) {
    if (!hepsiBitti(this.kayit)) return;
    if (this.basladi && !this.bitti && !onayli) {
      this.birakSor(t('Yine de baştan başla'), () => this.sonsuzBaslat(true), undefined, true);
      return;
    }
    this.suruyorsaBirak();
    if (!canVar()) {
      this.canYokGoster();
      return;
    }
    this.yenidenBasla(0, true);
    this.basladi = true;
    if (this.seriAfisi > 0) this.seriAfisiGoster(this.seriAfisi);
  }

  // Bölüm başında galibiyet serisinin verdiği yardımı gösteren kısa afiş.
  private seriAfisiGoster(seri: number) {
    const yardim = seriYardimi(seri);
    const parcalar = [t('+{0} bant yeri', yardim.bant)];
    if (yardim.sabir) parcalar.push(t('sabır {0} sn durur', SABIR_DURDUR_SN));
    const afis = document.createElement('div');
    afis.className = 'seri-afis';
    afis.innerHTML = `<b>${t('Galibiyet serisi {0}', seri)}</b><span>${parcalar.map((p) => `<i>${p}</i>`).join(' · ')}</span>`;
    // Bandın içindeki boşluğun ortasında durur (Kemal, 9 Aralık 2026: "balonların üstüne binmesin"):
    // müşteriler ve balonları her ekran boyunda bandın üstünde kaldığı için afiş onlara binmez.
    const y = this.y;
    const icEn = y.bantG - y.bantKalinlik - 12;
    afis.style.left = `${y.bantX + y.bantG / 2}px`;
    afis.style.top = `${y.bantY + y.bantY2 / 2}px`;
    afis.style.maxWidth = `${Math.max(160, icEn)}px`;
    afis.style.animationDuration = `${SERI_AFISI_MS}ms`;
    this.sahne.appendChild(afis);
    window.setTimeout(() => afis.remove(), SERI_AFISI_MS);
  }

  // ---------- 3 yıldızın şartları (Kemal, 19 Aralık 2026; tasarım belgesi 0.98) ----------
  // Yeni sayı yok: sınırlar bugünkü kuraldan, bölümün kendi sayılarından hesaplanır (YILDIZ_ESIKLERI,
  // hedef hamle, ISABET_ESIKLERI; 0.95: giden müşteri). Puan şartı ürünlerden gelen puana göredir (seri ek puanı
  // yıldızı kolaylaştırmaz); ekrandaki puan seri ek puanını da içerdiği için sınıra o ana kadarki seri puanı eklenir.
  private ucYildizSinirlari() {
    const enUst = YILDIZ_ESIKLERI[YILDIZ_ESIKLERI.length - 1];
    return {
      puan: Math.ceil(enUst * this.enYuksekPuan() - 1e-9) + this.seriPuani,
      hamle: this.bolum.hedefHamle,
      bosa: Math.round(ISABET_ESIKLERI[0] * 100),
    };
  }

  // Kısa hâl (bölüm başındaki afiş, duraklatma): "3 yıldız için" ve dört şart, " · " ile.
  private ucYildizKisaDoldur(el: HTMLElement) {
    el.classList.toggle('gizli', !this.bolum || this.bolum.no === 0);
    if (!this.bolum || this.bolum.no === 0) return;
    const s = this.ucYildizSinirlari();
    const sartlar = [
      `${t('Puan')} ≥ ${s.puan}`,
      `${t('Hamle')} ≤ ${s.hamle}`,
      `${t('Boşa giden top')} ≤ ${yuzde(s.bosa)}`,
      t('Giden müşteri yok'),
    ];
    el.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = t('3 yıldız için');
    const sira = document.createElement('span');
    // Ayraç önceki şartla aynı parçada: satır " · " ile başlamaz.
    sartlar.forEach((yazi, i) => {
      if (i > 0) sira.append(' ');
      const sart = document.createElement('i');
      sart.textContent = yazi;
      // Ayraç ayrı parçada: Mola kâğıdında (2.0.0) şartlar aralıkla ayrılır, satır sonunda asılı nokta kalmaz.
      if (i < sartlar.length - 1) {
        const ayrac = document.createElement('em');
        ayrac.className = 'ayrac';
        ayrac.textContent = ' ·';
        sart.appendChild(ayrac);
      }
      sira.appendChild(sart);
    });
    el.append(b, sira);
  }

  // Bölüm başında kısa süre bandın içinde "3 yıldız için" afişi; seri afişi duruyorsa o bitince.
  private ucYildizAfisiGoster() {
    if (this.sahne.querySelector('.seri-afis:not(.uc-yildiz-afis)')) {
      this.ucYildizAfisAn = this.oyunAn + 300;
      return;
    }
    this.ucYildizAfisAn = Infinity;
    this.ucYildizAfisiKaldir();
    const afis = document.createElement('div');
    afis.className = 'seri-afis uc-yildiz-afis';
    afis.id = 'uc-yildiz-afis';
    this.ucYildizKisaDoldur(afis);
    const y = this.y;
    const icEn = y.bantG - y.bantKalinlik - 12;
    afis.style.left = `${y.bantX + y.bantG / 2}px`;
    afis.style.top = `${y.bantY + y.bantY2 / 2}px`;
    afis.style.maxWidth = `${Math.max(160, icEn)}px`;
    afis.style.animationDuration = `${UC_YILDIZ_AFISI_MS}ms`;
    this.sahne.appendChild(afis);
    this.ucYildizAfisEl = afis;
    window.setTimeout(() => {
      if (this.ucYildizAfisEl === afis) this.ucYildizAfisiKaldir();
    }, UC_YILDIZ_AFISI_MS);
  }

  private ucYildizAfisiKaldir() {
    this.ucYildizAfisEl?.remove();
    this.ucYildizAfisEl = null;
  }

  // ---------- yardımcılar ----------

  // Alttaki şerit: beş yardımcı, her birinin elde kaç tane olduğu. 0. bölümde yok.
  private yardimCiz() {
    const el = this.yardimEl;
    el.innerHTML = '';
    el.classList.toggle('gizli', !this.bolum || this.bolum.no === 0);
    if (!this.bolum || this.bolum.no === 0) return;
    for (const y of SERITTEKI_YARDIMCILAR) {
      const d = document.createElement('button');
      const adet = yardimciAdet(y);
      const kullanildi = (this.kullanilan.get(y) ?? 0) >= BOLUMDE_YARDIMCI_EN_COK;
      const olmaz = y === 'ek-sutun' && this.sakliSira >= this.sakli.length;
      // Sayısı 0 olan yardımcı ödüllü reklamla alınabilir (tasarım belgesi 0.81; web'de reklamsız).
      const reklamli = adet <= 0 && !kullanildi && !olmaz && odulAlinabilir('yardimci');
      d.className = 'yardim-dugme' + (reklamli ? ' reklamli' : adet <= 0 || kullanildi || olmaz ? ' kapali' : '');
      d.dataset.yardim = y;
      const ad = reklamli && TELEFONDA ? t('Reklam izle: {0}', YARDIMCI_ADLARI[y]) : YARDIMCI_ADLARI[y];
      d.setAttribute('aria-label', ad);
      d.title = ad;
      d.innerHTML = reklamli
        ? `${YARDIMCI_SVG[y]}<span class="yardim-adet yardim-odul">${TELEFONDA ? REKLAM_SVG : '+1'}</span>`
        : `${YARDIMCI_SVG[y]}<span class="yardim-adet">${adet}</span>`;
      // Telefonda reklam sormadan açılmaz: önce küçük pencere (tasarım belgesi 1.17). Soru parmak kalkınca açılır ki
      // aynı dokunuş penceredeki düğmeye gitmesin.
      if (reklamli && TELEFONDA) d.addEventListener('click', () => this.yardimciReklamSor(y));
      else
        d.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          if (reklamli) void this.yardimciReklamla(y);
          else this.yardimKullan(y);
        });
      el.appendChild(d);
    }
  }

  // Reklamdan önceki soru (yalnız telefonda): yardımcının adı ve simgesi, "Reklam izle, 1 tane al" ve "Vazgeç". Oyun
  // durur; Vazgeç'te ve geri tuşunda (data-geri) kaldığı yerden sürer. Reklam istenince iki düğme de kapanır.
  private yardimciReklamSor(y: Yardimci) {
    if (!this.oynuyor() || this.bolum.no === 0) return;
    this.duraklatildi = true;
    const acildi = performance.now();
    const ort = odulOrtusu('yardimci-reklam', YARDIMCI_ADLARI[y]);
    ort.dataset.yardim = y;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const simge = document.createElement('div');
    simge.className = 'yardim-buyuk hamle-simge';
    simge.innerHTML = YARDIMCI_SVG[y];
    const sira = document.createElement('div');
    sira.className = 'son-dugmeler';
    const izle = document.createElement('button');
    izle.className = 'dugme yesil odul-reklam';
    izle.id = 'yardimci-reklam-izle';
    izle.innerHTML = `${REKLAM_SVG}<span>${t('Reklam izle, 1 tane al')}</span>`;
    const vazgec = document.createElement('button');
    vazgec.className = 'dugme krem';
    vazgec.id = 'yardimci-reklam-vazgec';
    vazgec.dataset.geri = '';
    vazgec.textContent = t('Vazgeç');
    vazgec.addEventListener('click', () => {
      ort.remove();
      this.duraklatildi = false;
    });
    izle.addEventListener('click', async () => {
      // Pencere açılırken gelen hızlı ikinci dokunuş reklamı açmaz.
      if (izle.disabled || performance.now() - acildi < YANLIS_DOKUNUS_MS) return;
      izle.disabled = vazgec.disabled = true;
      await this.yardimciReklamla(y, ort);
    });
    sira.append(izle, vazgec);
    kutu.append(simge, sira);
    this.kok.appendChild(ort);
  }

  // Ödüllü reklamla 1 yardımcı (web'de reklamsız): reklam süresince oyun durur; ödül gelince yardımcı hemen kullanılır.
  // `soru`: telefonda reklamdan önceki pencere; reklam bitince kapanır, oyun sürer.
  private async yardimciReklamla(y: Yardimci, soru?: HTMLElement) {
    if (!soru && (!this.oynuyor() || this.bolum.no === 0)) return;
    this.duraklatildi = true;
    const tamam = await odulIste('yardimci');
    soru?.remove();
    this.duraklatildi = false;
    if (tamam) {
      yardimciEkle(y, 1);
      this.yardimKullan(y);
    }
    this.yardimCiz();
  }

  private yardimKullan(y: Yardimci) {
    if (!this.oynuyor() || this.bolum.no === 0) return;
    if ((this.kullanilan.get(y) ?? 0) >= BOLUMDE_YARDIMCI_EN_COK) return;
    if (y === 'ek-sutun' && this.sakliSira >= this.sakli.length) return;
    if (y === 'bant-bosalt' && !this.toplar.some((t) => t.durum === 'bantta')) return;
    if (!yardimciHarca(y)) return;
    this.kullanilan.set(y, (this.kullanilan.get(y) ?? 0) + 1);
    const an = this.oyunAn;
    if (y === 'bant-bosalt') {
      // Banttaki toplar kalkar ve ortak saklı sıranın başına döner (kaybolmaz).
      const donen: number[] = [];
      this.toplar = this.toplar.filter((t) => {
        if (t.durum !== 'bantta') return true;
        if (this.yuvalar[t.yuva] === t) this.yuvalar[t.yuva] = null;
        donen.push(t.cesit);
        t.el.classList.add('bant-kalkti');
        window.setTimeout(() => t.el.remove(), 350);
        return false;
      });
      this.sakli.splice(this.sakliSira, 0, ...donen);
      this.sakliOzel.splice(this.sakliSira, 0, ...donen.map(() => ({ buz: 0, gizli: false })));
    } else if (y === 'karistir') {
      // Sütunlardaki bütün toplar (buzları ve gizlilikleriyle) karışır; sütun boyları aynı kalır.
      const hepsi: { c: number; o: TopOzel }[] = [];
      this.sutunlar.forEach((s, i) => s.forEach((c, k) => hepsi.push({ c, o: this.ozel[i][k] })));
      for (let i = hepsi.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [hepsi[i], hepsi[j]] = [hepsi[j], hepsi[i]];
      }
      let k = 0;
      this.sutunlar.forEach((s, i) => {
        for (let m = 0; m < s.length; m++, k++) {
          s[m] = hepsi[k].c;
          this.ozel[i][m] = hepsi[k].o;
        }
      });
      this.sutunlariCiz();
      for (const el of this.sutunEller) {
        el.classList.remove('karisti');
        void el.offsetWidth;
        el.classList.add('karisti');
      }
    } else if (y === 'sabir-durdur') {
      const son = this.sabirDurgun.reduce((a, [, d1]) => Math.max(a, d1), an);
      this.sabirDurgun.push([son, son + SABIR_DURDUR_SN * 1000]);
    } else if (y === 'fazla-bant') {
      this.bantYeri += FAZLA_BANT_YERI;
      for (let i = 0; i < FAZLA_BANT_YERI; i++) {
        this.yuvalar.push(null);
        const yv = document.createElement('div');
        yv.className = 'yuva';
        this.bantEl.after(yv);
        this.yuvaEller.push(yv);
      }
      this.yerlesimHesapla();
      this.sabitleriCiz();
    } else if (y === 'ek-sutun') {
      // Yeni sütun ortak saklı sıradan dolar.
      const sutun: number[] = [];
      const ozel: TopOzel[] = [];
      for (let k = 0; k < SUTUNDA_GORUNEN_TOP && this.sakliSira < this.sakli.length; k++) {
        sutun.unshift(this.sakli[this.sakliSira]);
        ozel.unshift({ ...this.sakliOzel[this.sakliSira++] });
      }
      this.sutunlar.push(sutun);
      this.ozel.push(ozel);
      this.sutunEller.push(this.sutunElKur(this.sutunlar.length - 1));
      this.yerlesimHesapla();
      this.sabitleriCiz();
      this.sutunlariCiz();
      this.musterileriCiz();
    }
    this.sayaclariCiz();
    this.yardimCiz();
  }

  // Yeni öğe tanıtımı: oyun durur, öğenin küçük resmi ve ne yaptığı; "Tamam" ile sürer.
  // Öğelerin adı [Kemal]; pencerede ad yok, yalnız ne yaptığı yazar.
  private tanitimGoster(oge: YeniOge) {
    this.duraklatildi = true;
    const ort = odulOrtusu('tanitim', t('Yeni!'));
    ort.dataset.oge = oge;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'tanitim-sahne';
    const boy = 84;
    const ilk = this.bolum.urunler[0];
    if (oge === 'buzlu') {
      const t = this.topElKur(ilk, boy);
      t.classList.add('buzlu');
      const buz = document.createElement('span');
      buz.className = 'buz';
      t.appendChild(buz);
      sahne.appendChild(t);
    } else if (oge === 'gizli') {
      sahne.appendChild(this.gizliTopElKur(boy));
    } else if (oge === 'aceleci') {
      const balon = document.createElement('div');
      balon.className = 'istek tanitim-balon';
      const satir = document.createElement('div');
      satir.className = 'istek-satir';
      satir.appendChild(this.topElKur(ilk, 40));
      const adet = document.createElement('span');
      adet.className = 'adet';
      adet.textContent = '×3';
      satir.appendChild(adet);
      const rozet = document.createElement('span');
      rozet.className = 'aceleci-rozet';
      rozet.innerHTML = SIMSEK_SVG;
      balon.append(satir, rozet);
      sahne.appendChild(balon);
    } else if (oge === 'uc-cesit') {
      // Üç çeşit isteyen müşterinin balonu: bölümün ilk üç ürünü yan yana, adetleri köşede.
      const balon = document.createElement('div');
      balon.className = 'istek coklu kalabalik tanitim-balon tanitim-uc';
      this.bolum.urunler.slice(0, 3).forEach((c, i) => {
        const satir = document.createElement('div');
        satir.className = 'istek-satir';
        satir.appendChild(this.topElKur(c, 44));
        const adet = document.createElement('span');
        adet.className = 'adet adet-kose';
        adet.textContent = `×${[1, 2, 1][i]}`;
        satir.appendChild(adet);
        balon.appendChild(satir);
      });
      sahne.appendChild(balon);
    } else if (oge === 'cabuk-bozulan') {
      // Halkalı top: halkanın bir kısmı boşalmış (süresi işliyor).
      const t = this.topElKur(this.bolum.bozulanCesit ?? ilk, boy);
      t.classList.add('bozulan');
      t.style.setProperty('--tazelik', '0.6');
      sahne.appendChild(t);
    } else if (oge === 'yon-bant') {
      // Bandın bir parçası: iki top, ortada yanıp sönen yön oku (bir saat yönünde, bir ters döner).
      const bant = document.createElement('div');
      bant.className = 'tanitim-bant';
      [0, 1, 2].forEach((j) => {
        const yv = document.createElement('div');
        yv.className = 'yuva tanitim-yuva';
        if (j === 1) {
          const ok = document.createElement('div');
          ok.className = 'bant-yon tanitim-yon yakinda';
          ok.innerHTML = YON_SVG;
          yv.appendChild(ok);
        } else {
          yv.appendChild(this.topElKur(this.bolum.urunler[j === 0 ? 0 : 1] ?? ilk, 40));
        }
        bant.appendChild(yv);
      });
      sahne.appendChild(bant);
    } else if (oge === 'sirali-siparis') {
      // Sıralı siparişin balonu: iki çeşit, aralarında ok; ilki parlak, ikincisi soluk.
      const balon = document.createElement('div');
      balon.className = 'istek coklu sirali tanitim-balon tanitim-uc';
      this.bolum.urunler.slice(0, 2).forEach((c, i) => {
        const satir = document.createElement('div');
        satir.className = 'istek-satir' + (i > 0 ? ' sonra' : '');
        satir.appendChild(this.topElKur(c, 44));
        const adet = document.createElement('span');
        adet.className = 'adet adet-kose';
        adet.textContent = `×${[2, 1][i]}`;
        satir.appendChild(adet);
        balon.appendChild(satir);
      });
      sahne.appendChild(balon);
    } else if (oge === 'bagli-sutun') {
      // İki küçük sütun, en üstlerinde birer top; aralarında bağ ve kopmasına kalan müşteri.
      const ikili = document.createElement('div');
      ikili.className = 'tanitim-bagli';
      [0, 1].forEach((j) => {
        const sut = document.createElement('div');
        sut.className = 'tanitim-sutun';
        sut.appendChild(this.topElKur(this.bolum.urunler[j] ?? ilk, 46));
        ikili.appendChild(sut);
      });
      const bag = document.createElement('div');
      bag.className = 'sutun-bag tanitim-bag';
      bag.innerHTML = `${BAG_SVG}<span>${bagliSutunMusteri(BAGLI_SUTUN_BOLUMU) ?? 1}</span>`;
      ikili.appendChild(bag);
      sahne.appendChild(ikili);
    } else if (oge === 'kilitli-bant' || oge === 'kilitli-bant-tur') {
      // Bandın bir parçası: iki dolu yer, ortada kilitli yer (rozetinde müşteri sayısı ya da tur halkası).
      const bant = document.createElement('div');
      bant.className = 'tanitim-bant';
      const kb = kilitliBantYeri(this.bolum.no);
      [0, 1, 2].forEach((j) => {
        const yv = document.createElement('div');
        yv.className = 'yuva tanitim-yuva';
        if (j === 1) {
          yv.classList.add('kilitli-yuva');
          const kilit = document.createElement('div');
          kilit.className = 'yuva-kilit';
          kilit.dataset.acilis = oge === 'kilitli-bant' ? 'musteri' : 'tur';
          kilit.innerHTML = `${KILIT_SVG}<span>${oge === 'kilitli-bant' ? (kb?.musteri ?? 1) : ''}</span>`;
          if (oge === 'kilitli-bant-tur') kilit.style.setProperty('--ilerleme', '0.6');
          yv.appendChild(kilit);
        } else {
          yv.appendChild(this.topElKur(this.bolum.urunler[j === 0 ? 0 : 1] ?? ilk, 40));
        }
        bant.appendChild(yv);
      });
      sahne.appendChild(bant);
    } else {
      const k = document.createElement('div');
      k.className = 'sutun-kilit tanitim-kilit';
      k.innerHTML = `${KILIT_SVG}<span>${KILIT_ACAN_MUSTERI}</span>`;
      sahne.appendChild(k);
    }
    const not = document.createElement('div');
    not.className = 'odul-not tanitim-not';
    not.textContent = TANITIM_YAZISI[oge];
    // Üç çeşit isteyen müşterinin adı: "Meraklı müşteri" (Kemal, 1 Aralık 2026).
    kutu.appendChild(sahne);
    if (oge === 'uc-cesit') {
      const ad = document.createElement('div');
      ad.className = 'tanitim-ad';
      ad.textContent = t('Meraklı müşteri');
      kutu.appendChild(ad);
    }
    const tamam = odulTamam();
    tamam.addEventListener('click', () => {
      ort.remove();
      this.duraklatildi = false;
    });
    kutu.append(not, tamam);
    this.kok.appendChild(ort);
  }

  // Numaralı bölümü baştan kurar. Aynı numara her zaman aynı dizilimi getirir
  // (Tekrar oyna da budur). Kilitli bölüm başlamaz.
  // `sonsuz`: kayıttaki aşamanın sonsuz bölümü kurulur (no kullanılmaz).
  // `gunluk`: o günün günlük bölümü kurulur (tasarım belgesi 0.55; no -1 olur).
  // `etkinlik`: etkinliğin o bölümü kurulur (tasarım belgesi 0.63; no -1 olur).
  yenidenBasla(no: number, sonsuz = false, gunluk = '', etkinlik: { e: Etkinlik; sira: number } | null = null) {
    if (!sonsuz && !gunluk && !etkinlik && (no < 0 || no > BOLUM_SAYISI || no > this.acikSinir())) return;
    this.listeKapat();
    this.askida = false;
    this.girisKapat();
    this.duraklatildi = false;
    this.duraklatMenuKapat();
    if (sonsuz) {
      const k = sonsuzOku();
      this.bolum = sonsuzBolumKur(k.asama, k.seriTohumu);
      no = k.asama;
      this.bolumNoEl.textContent = t('Aşama {0}', no);
    } else if (gunluk) {
      // Etkinlik ayındaki gün: günün bölümü o günün etkinlik bölümü (etkinliğin ürünüyle; 0.63).
      this.bolum = gunlukBolumKur(gunluk, this.acikUrunler(), etkinlikBul(gunluk)?.urun ?? '');
      no = this.bolum.no;
      this.bolumNoEl.textContent = kisaTarih(gunluk);
    } else if (etkinlik) {
      this.bolum = etkinlikBolumKur(etkinlik.e.id, etkinlik.sira, this.acikUrunler(), etkinlik.e.urun);
      no = this.bolum.no;
      this.bolumNoEl.textContent = t('Etkinlik {0}/{1}', etkinlik.sira, ETKINLIK_BOLUM_SAYISI);
    } else {
      this.bolum = bolumKur(no);
      this.bolumNoEl.textContent = t('Bölüm {0}', no);
    }
    this.bolumNoEl.dataset.no = String(no);
    this.bolumNoEl.dataset.sonsuz = sonsuz ? '1' : '';
    this.bolumNoEl.dataset.gunluk = gunluk;
    this.bolumNoEl.dataset.etkinlik = etkinlik ? `${etkinlik.e.id}#${etkinlik.sira}` : '';
    // Etkinlik bölümü ya da etkinlik günündeki günlük bölüm: ekran etkinliğin temasıyla (0.63).
    const gunEtkinligi = etkinlik ? etkinlik.e : gunluk ? etkinlikBul(gunluk) : null;
    this.oyunGorunusu = gunEtkinligi ? etkinlikGorunusu(gunEtkinligi) : null;
    this.temaUygula();
    this.sutunlar = this.bolum.sutunlar.map((s) => s.slice());
    this.ozel = this.bolum.sutunOzel.map((s) => s.map((t) => ({ ...t })));
    this.sakli = this.bolum.sakli.slice();
    this.sakliOzel = this.bolum.sakliOzel.map((t) => ({ ...t }));
    this.kullanilan.clear();
    this.ekHamleReklam = 0;
    this.sabirDurgun = [];
    // Galibiyet serisi (0. bölüm hariç): sonraki bölümde fazla bant yeri ve sabrın durması.
    const seri = no > 0 ? seriYardimi(seriOku()) : { bant: 0, sabir: false };
    this.bantYeri = this.bolum.bantYeri + seri.bant;
    if (seri.sabir) this.sabirDurgun.push([this.oyunAn, this.oyunAn + SABIR_DURDUR_SN * 1000]);
    this.seriAfisi = no > 0 && seriOku() > 0 ? seriOku() : 0;
    // "3 yıldız için" afişi (0. bölüm hariç; tasarım belgesi 0.98): bölüm başında, seri afişi varsa ondan sonra.
    this.ucYildizAfisiKaldir();
    this.ucYildizAfisAn = this.bolum.no !== 0 ? this.oyunAn + 300 : Infinity;
    this.sakliSira = 0;
    this.siradaki = 0;
    this.karsilanan = 0;
    this.kacan = 0;
    this.satilan = new Array(URUNLER.length).fill(0);
    this.seri = 0;
    this.seriPuani = 0;
    this.hamle = 0;
    this.bosaTop = 0;
    this.hamleSiniri = sonsuz || (gunluk || etkinlik ? GUNLUK_HAMLE_SINIRI : no >= HAMLE_SINIRI_BOLUMU) ? Math.ceil(this.bolum.hedefHamle * HAMLE_SINIRI_KATI) : Infinity;
    this.puan = 0;
    // Bölüm birkaç müşteriyle başlar (rastgele yerlerde); ötekiler teker teker gelir.
    const an = this.oyunAn;
    this.musteriYerleri = new Array(AYNI_ANDA_MUSTERI).fill(null);
    this.gelisAnlari = new Array(AYNI_ANDA_MUSTERI).fill(Infinity);
    const yerler = Array.from({ length: AYNI_ANDA_MUSTERI }, (_, i) => i);
    for (let i = yerler.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [yerler[i], yerler[j]] = [yerler[j], yerler[i]];
    }
    const basta = Math.min(
      AYNI_ANDA_MUSTERI,
      BASTA_MUSTERI.enAz + Math.floor(Math.random() * (BASTA_MUSTERI.enCok - BASTA_MUSTERI.enAz + 1)),
    );
    let sonraki = an;
    yerler.forEach((yer, k) => {
      if (k < basta) {
        this.musteriYerleri[yer] = this.siradakiMusteri();
      } else {
        sonraki += gelisBeklemesi();
        this.gelisAnlari[yer] = sonraki;
      }
    });
    for (const t of this.toplar) t.el.remove();
    this.toplar = [];
    this.yuvalar = new Array(this.bantYeri).fill(null);
    // Bant yerleri bölüme göre (zorluk tablosu).
    for (const el of this.yuvaEller) el.remove();
    this.yuvaEller = [];
    for (let i = 0; i < this.bantYeri; i++) {
      const y = document.createElement('div');
      y.className = 'yuva';
      this.bantEl.after(y);
      this.yuvaEller.push(y);
    }
    this.bantKilitKur();
    this.bantYonu = 1;
    this.yonTuru = 0;
    this.yonCiz();
    this.bitti = null;
    this.sonEl.className = 'son gizli';
    this.sonEl.innerHTML = '';

    for (const el of this.sutunEller) el.remove();
    this.sutunEller = this.sutunlar.map((_, i) => this.sutunElKur(i));
    this.bagEl?.remove();
    this.bagEl = null;
    if (this.bolum.bagliSutun) {
      this.bagEl = document.createElement('div');
      this.bagEl.className = 'sutun-bag';
      this.bagEl.innerHTML = `${BAG_SVG}<span></span>`;
      this.sahne.appendChild(this.bagEl);
    }
    this.kilitGuncelle();

    this.yerlesimHesapla();
    this.sabitleriCiz();
    this.sayaclariCiz();
    this.yardimCiz();
  }

  // Bölümün en yüksek olası puanı: her istenen top tam puanla alınırsa
  // (her erime biçiminde aynı; "Erime yok"ta her top zaten tam puan getirir).
  private enYuksekPuan(): number {
    return this.bolum.musteriler.reduce((a, m) => a + istekAdedi(m), 0) * TOP_PUANI;
  }

  // Kazanınca yıldız sayısı (onaylı, Kemal 7 Aralık 2026).
  private yildizSayisi(): number {
    const puanYildizi = this.puanYildizi();
    // Alınan yıldız: hamle yıldızı ile puan yıldızının düşük olanı (Kemal, 9 Kasım).
    // Her giden müşteri 1 yıldız götürür; 0'a inerse bölüm kaybedilir (Kemal, 16 Aralık 2026; tasarım belgesi 0.95).
    // 0. bölüm (öğretici) bu kurala girmez.
    const giden = this.bolum.no === 0 ? 0 : this.kacan;
    return Math.max(0, Math.min(puanYildizi, this.hamleYildizi(), this.isabetYildizi()) - giden);
  }

  // Puana göre yıldız. Seri ek puanı yıldızı kolaylaştırmasın: yıldız yalnız ürünlerden gelen puana göre.
  private puanYildizi(): number {
    const oran = (this.puan - this.seriPuani) / Math.max(1, this.enYuksekPuan());
    return YILDIZ_ESIKLERI.filter((e) => oran >= e - 1e-9).length;
  }

  // Üst şeritteki giden müşteri sayacı: "1/3"; 1 giden sarı, sınıra bir kala kırmızı.
  private gidenCiz() {
    if (!this.gidenEl) return;
    const yazi = `${this.kacan}/${KACAN_EN_COK}`;
    this.gidenEl.lastElementChild!.textContent = yazi;
    this.gidenEl.dataset.giden = String(this.kacan);
    this.gidenEl.setAttribute('aria-label', t('Giden müşteri: {0}', yazi));
    this.gidenEl.title = t('Giden müşteri: {0}', yazi);
    this.gidenEl.classList.toggle('uyari', this.kacan > 0 && this.kacan < KACAN_EN_COK - 1);
    this.gidenEl.classList.toggle('tehlike', this.kacan >= KACAN_EN_COK - 1);
  }

  // İsabet yıldızı: boşa giden topun hamleye oranına göre (ISABET_ESIKLERI).
  private isabetYildizi(): number {
    if (this.hamle === 0) return 3;
    const oran = this.bosaTop / this.hamle;
    if (oran <= ISABET_ESIKLERI[0]) return 3;
    if (oran <= ISABET_ESIKLERI[1]) return 2;
    return 1;
  }

  // Hamleye göre yıldız: hedefe kadar 3, hedefin 1,5 katına kadar 2, fazlası 1.
  private hamleYildizi(): number {
    const h = this.bolum.hedefHamle;
    if (this.hamle <= h) return 3;
    if (this.hamle <= Math.floor(h * HAMLE_IKI_YILDIZ_KATI)) return 2;
    return 1;
  }

  // Üst şeritteki hamle sayacı: "23/39"; hedef aşılınca turuncu, 1 yıldıza düşünce kırmızı;
  // sınırlı bölümde son 10 hamlede kalan hamle yazar.
  private hamleCiz() {
    if (!this.hamleEl || !this.bolum) return;
    const kalan = this.hamleSiniri - this.hamle;
    this.hamleEl.textContent = kalan <= 10 ? t('Son {0}', Math.max(0, kalan)) : `${this.hamle}/${this.bolum.hedefHamle}`;
    const k = this.hamleEl.parentElement!;
    k.dataset.hamle = String(this.hamle);
    k.dataset.hedef = String(this.bolum.hedefHamle);
    const y = this.hamleYildizi();
    k.classList.toggle('iki-yildiz', y === 2);
    k.classList.toggle('bir-yildiz', y === 1 || kalan <= 10);
  }

  // Hamle sayılır; sınıra gelindiyse hamle yapılamaz, "Hamle bitti" penceresi açılır.
  private hamleVarMi(): boolean {
    if (this.hamle < this.hamleSiniri) return true;
    this.hamleBittiGoster();
    return false;
  }

  private hamleBittiGoster() {
    if (this.kok.querySelector('#hamle-bitti')) return;
    this.duraklatildi = true;
    const ort = odulOrtusu('hamle-bitti', t('Hamle bitti'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    const adet = yardimciAdet('ek-hamle');
    const not = document.createElement('div');
    not.className = 'odul-not hamle-not';
    // Elinde "+5 hamle" yoksa ikinci şans ödüllü reklamla (bölümde bir kez; tasarım belgesi 0.81).
    const reklamla = adet <= 0 && this.ekHamleReklam < EK_HAMLE_BOLUMDE && odulAlinabilir('ekHamle');
    not.textContent = adet > 0
      ? t('"+{0} hamle" yardımcısıyla devam edebilirsin (elinde {1}).', EK_HAMLE, adet)
      : t('Hamlen kalmadı. Bölümü bitirirsen 1 can gider.');
    const simge = document.createElement('div');
    simge.className = 'yardim-buyuk hamle-simge';
    simge.innerHTML = YARDIMCI_SVG['ek-hamle'];
    const sira = document.createElement('div');
    sira.className = 'son-dugmeler';
    const bitir = document.createElement('button');
    bitir.className = 'dugme ' + (adet > 0 || reklamla ? 'krem' : 'kirmizi');
    bitir.id = 'hamle-bitir';
    bitir.textContent = t('Bitir');
    bitir.addEventListener('click', () => {
      ort.remove();
      this.duraklatildi = false;
      this.bitir('hamle');
    });
    sira.appendChild(bitir);
    if (adet > 0) {
      const ek = document.createElement('button');
      ek.className = 'dugme yesil';
      ek.id = 'hamle-ek';
      ek.textContent = t('+{0} hamle', EK_HAMLE);
      ek.addEventListener('click', () => {
        if (!yardimciHarca('ek-hamle')) return;
        this.hamleSiniri += EK_HAMLE;
        ort.remove();
        this.duraklatildi = false;
        this.hamleCiz();
      });
      sira.appendChild(ek);
    } else if (reklamla) {
      const ek = odulDugmesi('hamle-reklam', t('+{0} hamle', EK_HAMLE), 'ekHamle', () => {
        this.ekHamleReklam++;
        this.hamleSiniri += EK_HAMLE;
        ort.remove();
        this.duraklatildi = false;
        this.hamleCiz();
      });
      sira.appendChild(ek);
    }
    kutu.append(simge, not, sira);
    this.kok.appendChild(ort);
  }

  private sayaclariCiz() {
    this.hamleCiz();
    this.gidenCiz();
    const toplam = this.bolum.musteriler.length;
    this.karsilananEl.textContent = `${this.karsilanan} / ${toplam}`;
    this.karsilananEl.dataset.karsilanan = String(this.karsilanan);
    this.karsilananEl.dataset.toplam = String(toplam);
    this.puanEl.textContent = String(Math.round(this.puan * 10) / 10);
    this.puanEl.dataset.puan = String(this.puan);
    const dolu = this.yuvalar.filter((t) => t !== null).length;
    const yer = this.bantYeri - this.kilitliYuvalar.length; // kilitli yerler sayılmaz
    this.doluEl.style.width = `${(100 * dolu) / yer}%`;
    this.doluKutuEl.dataset.dolu = String(dolu);
    this.doluKutuEl.dataset.yer = String(yer);
    this.doluKutuEl.classList.toggle('dolu', dolu >= yer);
  }

  private siradakiMusteri(): MusteriYeri | null {
    if (this.siradaki >= this.bolum.musteriler.length) return null;
    const aceleci = this.bolum.aceleci[this.siradaki] ?? false;
    const m = this.bolum.musteriler[this.siradaki++];
    // Rastgele bir görünüş; ekranda şu an olan kişiler (rengi ne olursa olsun) gelmez.
    const kisi = (yol: string) => yol.match(/musteri-(\d+)/)?.[1] ?? yol;
    const ekranda = new Set(this.musteriYerleri.filter((y) => y !== null).map((y) => kisi(y!.resim)));
    if (this.sonResim) ekranda.add(kisi(this.sonResim));
    const adaylar = MUSTERI_RESIMLERI.filter((r) => !ekranda.has(kisi(r)));
    const uygun = adaylar.length > 0 ? adaylar : MUSTERI_RESIMLERI;
    // Resmi yüklenmiş olanlar önce (0.96): balon ile kişi birlikte görünsün.
    const yuklu = uygun.filter((r) => YUKLU_MUSTERI.has(r));
    const havuz = yuklu.length > 0 ? yuklu : uygun;
    // Yaşa göre eğilim: istekte bu kişinin yaş grubunun sevdiği ürün varsa daha sık gelir.
    const istenen = m.parcalar.map((p) => URUNLER[p.cesit].id);
    const agirlik = (r: string) => {
      const yas = KISI_YAS[Number(kisi(r))];
      return yas && istenen.some((id) => YAS_SEVDIKLERI[yas].includes(id)) ? YAS_EGILIM_KATI : 1;
    };
    const toplam = havuz.reduce((a, r) => a + agirlik(r), 0);
    let zar = Math.random() * toplam;
    let resim = havuz[havuz.length - 1];
    for (const r of havuz) {
      zar -= agirlik(r);
      if (zar < 0) {
        resim = r;
        break;
      }
    }
    this.sonResim = resim;
    const parcalar = m.parcalar.map((p) => ({ cesit: p.cesit, kalan: p.adet, ilk: p.adet }));
    return { parcalar, durum: 'bekliyor', bittigiAn: 0, gelisAn: this.oyunAn, resim, aceleci, sirali: !!m.sirali };
  }

  private erimeTuru(): number {
    return ERIME_BICIMLERI[this.erimeSirasi].tur;
  }

  // Erime biçimini seçer: üst şeritteki düğme ve ayarlar aynı seçimi kullanır; telefonda saklanır.
  private erimeSec(sira: number) {
    this.erimeSirasi = sira;
    this.ayarlar.erime = sira;
    ayarYaz(this.ayarlar);
    this.erimeYazisi();
  }

  private erimeYazisi() {
    this.erimeEl.textContent = ERIME_BICIMLERI[this.erimeSirasi].kisa;
    this.erimeEl.dataset.tur = String(this.erimeTuru());
  }

  private sutunElKur(i: number): HTMLDivElement {
    const el = document.createElement('div');
    el.className = 'sutun';
    el.dataset.sutun = String(i);
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      // Dokunuş görünsün: sütunda kısa bir sarı parıltı (yalnız görünüm, 4 Kasım 2026).
      el.classList.remove('dokunuldu');
      void el.offsetWidth;
      el.classList.add('dokunuldu');
      if (GONDERME_BICIMI === 'dokun') {
        this.gonder(i);
        return;
      }
      el.classList.add('basili');
      this.tutmaZamanlayici = window.setTimeout(() => {
        el.classList.remove('basili');
        this.tutmaZamanlayici = null;
        this.gonder(i);
      }, TUTMA_MS);
    });
    const birak = () => {
      el.classList.remove('basili');
      if (this.tutmaZamanlayici !== null) {
        clearTimeout(this.tutmaZamanlayici);
        this.tutmaZamanlayici = null;
      }
    };
    el.addEventListener('pointerup', birak);
    el.addEventListener('pointerleave', birak);
    el.addEventListener('pointercancel', birak);
    this.sahne.appendChild(el);
    return el;
  }

  // ---------- yerleşim ----------

  // Yukarıdan aşağı sırayla: üst şerit, müşteri kartları, bant, sütunlar.
  // Her parça bir öncekinin altından başlar; kısa ekranda (ör. 360x640) bant
  // basıklaşır ki sütunlara yer kalsın ve hiçbir şey birbirine binmesin.
  private yerlesimHesapla() {
    const g = this.sahne.clientWidth;
    const h = this.sahne.clientHeight;
    const kalinlik = Math.round(Math.min(48, g * 0.12));
    const bantX = 18 + kalinlik / 2;
    const bantG = g - 2 * bantX;

    const ustAlt = this.ustEl.offsetTop + this.ustEl.offsetHeight;
    // Kartlar bandın dış enine sığar (müşteriler barın arkasında durur).
    const kartG = Math.min(110, (bantG + kalinlik) / AYNI_ANDA_MUSTERI - 4);
    const dar = kartG < 72;
    const istekBoy = Math.max(20, Math.min(30, Math.floor(kartG - 46)));
    // Kart: istek balonu (tek satır: top + iç boşluk) + aralık + kişi resmi.
    // Kemal, 6 Kasım: "siparişler yan yana". Birden çok çeşit isteyen müşterinin
    // siparişleri balonda yan yana durur; balonun yüksekliği herkeste aynı, böylece
    // bütün müşteriler aynı boyda görünür.
    // Balonun altında sabır çubuğu (SABIR_BOY + aralık).
    const kisiBoy = kisiBoyu(h);
    const kartYuk = istekBoy + (dar ? 8 : 12) + 4 + SABIR_BOY + 3 + kisiBoy;
    const kartUst = ustAlt + 4;
    const kartAlt = kartUst + kartYuk;

    // Müşterilerin alt kısmı tezgâhın arkasında kalır: bant onların üstüne biner.
    const bantY = kartAlt - KISI_ORTUSME + kalinlik / 2;
    // Sütunlara en az bu kadar yer kalsın: görünen toplar için 36 px'lik yer.
    const sutunEnAz = SUTUNDA_GORUNEN_TOP * 36 + 20;
    const bantY2 = Math.max(
      40,
      Math.min(h * 0.26, bantG * 0.62, h - 16 - sutunEnAz - 14 - BANT_YAN - ONU_BOY - kalinlik / 2 - bantY),
    );
    const cevre = bantCevresi(bantG, bantY2);

    // Müşteriler barın arkasında: bandın dış eni boyunca eşit aralıkla.
    const musteriNoktalari: Nokta[] = [];
    const musteriYolu: number[] = [];
    const disSol = bantX - kalinlik / 2;
    const disEn = bantG + kalinlik;
    for (let i = 0; i < AYNI_ANDA_MUSTERI; i++) {
      const x = disSol + (disEn * (i + 0.5)) / AYNI_ANDA_MUSTERI;
      musteriNoktalari.push({ x, y: kartUst + istekBoy / 2 + 4 });
      musteriYolu.push(this.enYakinYol({ x, y: bantY - 40 }, bantX, bantY, bantG, bantY2));
    }

    const sutunlarUst = bantY + bantY2 + kalinlik / 2 + BANT_YAN + ONU_BOY + 14;
    const sutunlarAlt = h - 16 - YARDIM_SERIDI;
    const sutunGenislik = (g - 24) / this.sutunlar.length;
    // Top boyu sütunun boyuna değil, sütunda görünen top sayısına göre.
    // Üst sınır 54'ten 68'e çıktı (Kemal, 6 Kasım: sütunlardaki dondurmalar büyüsün).
    const sutunTopBoyu = Math.min(
      sutunGenislik * 0.7,
      68,
      (sutunlarAlt - sutunlarUst - 12) / Math.max(1, SUTUNDA_GORUNEN_TOP),
    );

    this.y = {
      genislik: g,
      yukseklik: h,
      bantX,
      bantY,
      bantG,
      bantY2,
      bantKalinlik: kalinlik,
      cevre,
      topBoyu: Math.min(kalinlik - 8, (cevre / this.bantYeri) * 0.8),
      musteriNoktalari,
      musteriYolu,
      sutunlarUst,
      sutunlarAlt,
      sutunGenislik,
      sutunTopBoyu,
      kartG,
      kartUst,
      kisiBoy,
      istekBoy,
    };
  }

  // Bandın orta çizgisinde, çevre boyunca s uzaklığındaki nokta.
  // s=0 üst düz kısmın sol ucu; saat yönünde ilerler.
  // Bant köşeleri yuvarlatılmış bir dikdörtgendir; s=0 üst düz kenarın sol ucu, saat yönünde.
  private yoldakiNokta(s: number, bx = this.y.bantX, by = this.y.bantY, bg = this.y.bantG, bh = this.y.bantY2): Nokta {
    const rk = koseYaricapi(bh);
    const yatay = bg - 2 * rk;
    const dikey = bh - 2 * rk;
    const yay = (Math.PI / 2) * rk;
    const cevre = bantCevresi(bg, bh);
    s = ((s % cevre) + cevre) % cevre;
    const kose = (cx: number, cy: number, bas: number, t: number): Nokta => {
      const a = bas + t / rk;
      return { x: cx + rk * Math.cos(a), y: cy + rk * Math.sin(a) };
    };
    if (s < yatay) return { x: bx + rk + s, y: by };
    s -= yatay;
    if (s < yay) return kose(bx + bg - rk, by + rk, -Math.PI / 2, s);
    s -= yay;
    if (s < dikey) return { x: bx + bg, y: by + rk + s };
    s -= dikey;
    if (s < yay) return kose(bx + bg - rk, by + bh - rk, 0, s);
    s -= yay;
    if (s < yatay) return { x: bx + bg - rk - s, y: by + bh };
    s -= yatay;
    if (s < yay) return kose(bx + rk, by + bh - rk, Math.PI / 2, s);
    s -= yay;
    if (s < dikey) return { x: bx, y: by + bh - rk - s };
    s -= dikey;
    return kose(bx + rk, by + rk, Math.PI, s);
  }

  private enYakinYol(p: Nokta, bx: number, by: number, bg: number, bh: number): number {
    const cevre = bantCevresi(bg, bh);
    let enIyi = 0;
    let enAz = Infinity;
    for (let i = 0; i < 400; i++) {
      const s = (cevre * i) / 400;
      const q = this.yoldakiNokta(s, bx, by, bg, bh);
      const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (d < enAz) {
        enAz = d;
        enIyi = s;
      }
    }
    return enIyi;
  }

  // Sütunda görünen k'ıncı topun yeri; k=0 gidecek top, sütunun banda yakın üst ucunda.
  // Öbürleri onun altına sıralanır.
  private sutunTopNoktasi(sutun: number, k: number): Nokta {
    const { sutunGenislik, sutunlarUst, sutunTopBoyu } = this.y;
    return {
      x: 12 + sutunGenislik * (sutun + 0.5),
      y: sutunlarUst + 8 + sutunTopBoyu * (k + 0.5),
    };
  }

  // ---------- çizim ----------

  private topElKur(cesit: number, boy: number): HTMLDivElement {
    const el = document.createElement('div');
    el.className = 'top';
    el.style.width = el.style.height = `${boy}px`;
    el.innerHTML = urunSimgesi(cesit);
    if (this.ayarlar.isaretler) isaretKoy(el, cesit);
    el.dataset.cesit = String(cesit);
    el.dataset.tur = URUNLER[cesit].tur;
    el.title = URUNLER[cesit].ad;
    return el;
  }

  // Renk körlüğü desteği açılıp kapanınca bekleyen bölümün toplarında da işaretler belirir / kalkar.
  private isaretleriGuncelle() {
    this.kok.querySelectorAll<HTMLElement>('.top[data-cesit]').forEach((el) => {
      el.classList.remove('isaretli');
      el.querySelector('.isaret')?.remove();
      if (this.ayarlar.isaretler) isaretKoy(el, Number(el.dataset.cesit));
    });
  }

  private sabitleriCiz() {
    // Aylık temanın süs dizisi üst şeridin hemen altında (müşterilerin arkasında kalır).
    this.tenteSusEl.style.top = `${this.ustEl.offsetTop + this.ustEl.offsetHeight}px`;
    const y = this.y;
    const b = this.bantEl.style;
    b.left = `${y.bantX - y.bantKalinlik / 2}px`;
    b.top = `${y.bantY - y.bantKalinlik / 2}px`;
    b.width = `${y.bantG + y.bantKalinlik}px`;
    b.height = `${y.bantY2 + y.bantKalinlik}px`;
    b.borderWidth = `${y.bantKalinlik}px`;
    b.setProperty('--bant-kalinlik', `${y.bantKalinlik}px`);
    // Dış köşe = orta çizginin köşesi + bandın yarı kalınlığı; iç köşe CSS'te kendiliğinden.
    const disKose = koseYaricapi(y.bantY2) + y.bantKalinlik / 2;
    b.borderRadius = `${disKose}px`;
    // İç alan (bar) bandın iç köşesi kadar yuvarlak: dış köşe eksi bant kalınlığı.
    b.setProperty('--ic-kose', `${Math.max(6, disKose - y.bantKalinlik)}px`);

    // Tezgâhın önü bandın alt düz kısmının altında (arka plan bütün sayfaya yayılır, CSS).
    const onu = this.onuEl.style;
    const r = disKose;
    const altKenar = y.bantY + y.bantY2 + y.bantKalinlik / 2;
    onu.left = `${y.bantX - y.bantKalinlik / 2 + r * 0.45}px`;
    onu.width = `${y.bantG + y.bantKalinlik - r * 0.9}px`;
    // Bandın altındaki koyu yan yüz (BANT_YAN, CSS'teki gölge) logoyu örtmesin.
    onu.top = `${altKenar - r}px`;
    onu.height = `${r + BANT_YAN + ONU_BOY}px`;
    onu.paddingTop = `${r + BANT_YAN}px`;

    for (const el of this.yuvaEller) {
      el.style.width = el.style.height = `${y.topBoyu}px`;
    }
    for (const t of this.toplar) {
      t.el.style.width = t.el.style.height = `${y.topBoyu}px`;
    }
    this.musterileriCiz();
    this.sutunlariCiz();
  }

  private musterileriCiz() {
    const y = this.y;
    const { kartG, istekBoy } = y;
    // Dar kartta (5 müşteri, 360 px) balonun iç boşluğu ve yazısı küçülür;
    // istek balonundaki top da küçülür ki "×4" yazısı taşmasın.
    const dar = kartG < 72 ? ' dar' : '';
    this.musteriYerleri.forEach((m, i) => {
      const el = this.musteriEller[i];
      const p = y.musteriNoktalari[i];
      el.style.left = `${p.x - kartG / 2}px`;
      el.style.top = `${y.kartUst}px`;
      el.style.width = `${kartG}px`;
      // Aynı müşterinin resmi yeniden yaratılmaz, yerinde kalır (yeniden çizimde yanıp sönmesin; 0.96).
      const eskiKisi = el.querySelector<HTMLImageElement>('img.kisi');
      el.innerHTML = '';
      this.sabirEller[i] = null;
      if (!m) {
        el.className = 'musteri bos' + dar;
        delete el.dataset.istek;
        return;
      }
      el.className = 'musteri' + dar + (m.durum === 'bitti' ? ' bitti' : m.durum === 'gitti' ? ' gitti' : '') + (m.aceleci ? ' aceleci' : '');
      el.dataset.istek = m.parcalar.map((p) => `${URUNLER[p.cesit].id}:${p.kalan}`).join(',');
      // İstek balonu, hep tek satır ve aynı yükseklikte (Kemal, 6 Kasım: "siparişler yan yana").
      // Tek çeşit: simge ve yanında kalan adet. Birden çok çeşit: simgeler yan yana,
      // kalan adet simgenin köşesinde küçük rozet; simge balona sığacak kadar küçülür.
      // Biten çeşitte ✓.
      const istek = document.createElement('div');
      const coklu = m.parcalar.length > 1;
      istek.className = 'istek' + (coklu ? ' coklu' : '') + (m.parcalar.length > 2 ? ' kalabalik' : '') + (m.sirali ? ' sirali' : '');
      // Sıralı sipariş (0.62): sıradaki çeşit parlak, sonrakiler soluk; aralarında küçük ok (CSS).
      const siradakiParca = m.sirali ? m.parcalar.findIndex((p) => p.kalan > 0) : -1;
      istek.style.height = `${istekBoy + (dar ? 8 : 12) + 4}px`;
      const n = m.parcalar.length;
      // Balonun iç eni: kart eni - iç boşluk (2 x 5 ya da 2 x 8) - çerçeve (2 x 2); aralık 3 px.
      const icEn = kartG - (dar ? 10 : 16) - 4;
      const cokluBoy = Math.max(12, Math.min(istekBoy, Math.floor((icEn - 3 * (n - 1)) / n)));
      m.parcalar.forEach((p, pi) => {
        const satir = document.createElement('div');
        satir.className = 'istek-satir' + (p.kalan === 0 ? ' tamam' : '') + (siradakiParca >= 0 && pi > siradakiParca ? ' sonra' : '');
        satir.appendChild(this.topElKur(p.cesit, coklu ? cokluBoy : istekBoy));
        const adet = document.createElement('span');
        adet.className = coklu ? 'adet adet-kose' : 'adet';
        adet.textContent = p.kalan === 0 ? '✓' : `×${p.kalan}`;
        satir.appendChild(adet);
        istek.appendChild(satir);
      });
      const kisi = eskiKisi && eskiKisi.getAttribute('src') === m.resim ? eskiKisi : document.createElement('img');
      if (kisi !== eskiKisi) {
        kisi.className = 'kisi';
        kisi.alt = '';
        kisi.draggable = false;
        kisi.src = m.resim;
      }
      // Resmi henüz gelmediyse balon ve sabır çubuğu da resimle birlikte görünür (0.96; önyükleme bitmeden gelen müşteri).
      if (!kisi.complete) {
        el.classList.add('resim-bekliyor');
        const goster = () => {
          if (el.contains(kisi)) el.classList.remove('resim-bekliyor');
        };
        kisi.addEventListener('load', goster, { once: true });
        kisi.addEventListener('error', goster, { once: true });
      }
      // Tam boy resim: kartta kisiBoy kadar yer kaplar, kalanı aşağı, barın arkasına uzar.
      const tamBoy = Math.round(y.kisiBoy / KISI_GORUNEN_ORAN);
      kisi.style.height = `${tamBoy}px`;
      kisi.style.marginBottom = `${y.kisiBoy - tamBoy}px`;
      // Sabır çubuğu: yavaşça azalır, yeşilden sarıya, sonra kırmızıya döner (her karede güncellenir).
      const sabir = document.createElement('div');
      sabir.className = 'sabir';
      sabir.style.height = `${SABIR_BOY}px`;
      const dolu = document.createElement('div');
      dolu.className = 'sabir-dolu';
      sabir.appendChild(dolu);
      if (m.durum === 'bekliyor') this.sabirEller[i] = dolu;
      else sabir.style.visibility = 'hidden';
      if (m.aceleci) {
        // Aceleci müşteri: balonun köşesinde küçük şimşek.
        const rozet = document.createElement('span');
        rozet.className = 'aceleci-rozet';
        rozet.innerHTML = SIMSEK_SVG;
        istek.appendChild(rozet);
      }
      el.append(istek, sabir, kisi);
    });
  }

  // Sütunda en çok SUTUNDA_GORUNEN_TOP kadar top durur, hepsi görünür; saklı toplar
  // ortak sıradadır. kayanSutun: o sütundan az önce `giden` kadar top gitti; kalanlar
  // yukarı kayar, ortak sıradan gelen alttan belirerek gelir.
  private sutunlariCiz(kayanSutun = -1, giden = 0, oncekiUst = 0) {
    const y = this.y;
    const boy = y.sutunTopBoyu - 4;
    this.sutunlar.forEach((sutun, i) => {
      if (kayanSutun >= 0 && i !== kayanSutun) return; // gönderişte yalnız o sütun yenilenir
      const el = this.sutunEller[i];
      const solX = 12 + y.sutunGenislik * i + 4;
      el.style.left = `${solX}px`;
      el.style.top = `${y.sutunlarUst}px`;
      el.style.width = `${y.sutunGenislik - 8}px`;
      el.style.height = `${y.sutunlarAlt - y.sutunlarUst}px`;
      el.innerHTML = '';
      const ustBoy = Math.max(Math.min(1, sutun.length), this.gidecek(i)); // yalnız gidecek top öne çıkar
      const gorunen = Math.min(sutun.length, SUTUNDA_GORUNEN_TOP);
      const ozel = this.ozel[i];
      for (let k = 0; k < gorunen; k++) {
        const o = ozel[ozel.length - 1 - k];
        // Gizli top en üste gelince açılır; buzlu top buzuyla çizilir.
        const gizli = o.gizli && k > 0;
        const t = gizli ? this.gizliTopElKur(boy) : this.topElKur(sutun[sutun.length - 1 - k], boy);
        if (o.buz > 0 && !gizli) {
          t.classList.add('buzlu');
          t.dataset.buz = String(o.buz);
          const buz = document.createElement('span');
          buz.className = 'buz';
          t.appendChild(buz);
        }
        const p = this.sutunTopNoktasi(i, k);
        t.style.left = `${p.x - solX - boy / 2}px`;
        t.style.top = `${p.y - y.sutunlarUst - boy / 2}px`;
        if (k < ustBoy) t.classList.add('ustte');
        // Çabuk bozulan top (451'den): halkası kalan süresini gösterir (yalnız üstteki topun süresi işler).
        if (!gizli && sutun[sutun.length - 1 - k] === this.bolum.bozulanCesit) {
          t.classList.add('bozulan');
          t.dataset.k = String(k);
          t.style.setProperty('--tazelik', String(this.tazelik(o.yas ?? 0)));
        }
        el.appendChild(t);
        if (i === kayanSutun && giden > 0) this.kaydir(t, k, giden, oncekiUst);
      }
    });
    this.kilitGuncelle();
  }

  // Top gidince kalanların bir önceki yerlerinden yukarı kayması (kısa, sakin).
  // oncekiUst: gönderişten önce sütunda öne çıkan (soluk olmayan) top sayısı.
  private kaydir(t: HTMLDivElement, k: number, giden: number, oncekiUst: number) {
    if (typeof t.animate !== 'function') return;
    // Konumla kaydırılır (transform değil): telefonda top katmanlara ayrılıp
    // komşu sütunlarda köşeli gölge bırakmasın diye.
    const yer = parseFloat(t.style.top);
    const asagi = `${yer + this.y.sutunTopBoyu * giden}px`;
    const hedef = getComputedStyle(t).opacity;
    // Önceden gizli olan (alttan gelen) belirerek gelir; öbürleri önceki solukluğuyla kayar.
    const once = k + giden; // bu topun gönderişten önceki yeri
    const baslangic = once >= SUTUNDA_GORUNEN_TOP ? '0'
      : once < oncekiUst ? '1'
      : getComputedStyle(document.documentElement).getPropertyValue('--soluk').trim() || hedef;
    t.animate(
      [
        { top: asagi, opacity: baslangic },
        { top: `${yer}px`, opacity: hedef },
      ],
      { duration: KAYMA_MS, easing: 'ease-out' },
    );
  }

  // Bir dokunuşta bu sütundan gidecek top sayısı: üstteki aynı çeşitler, ama
  // buzlu topa gelince durur (buzlu top önce çözülmeli).
  private gidecek(sutunNo: number): number {
    const sutun = this.sutunlar[sutunNo];
    const ozel = this.ozel[sutunNo];
    let acik = 0;
    for (let k = ozel.length - 1; k >= 0 && ozel[k].buz === 0; k--) acik++;
    return Math.min(gidecekTopSayisi(sutun), acik);
  }

  private kilitliMi(sutunNo: number): boolean {
    return sutunNo === this.bolum.kilitliSutun && this.karsilanan < KILIT_ACAN_MUSTERI;
  }

  // Kilitli sütunun görünüşü: kilit ve kaç müşteri kaldığı; açılınca kilit uçar.
  private kilitGuncelle() {
    this.bagGuncelle();
    this.sutunEller.forEach((el, i) => {
      const kilitli = this.kilitliMi(i);
      const vardi = el.classList.contains('kilitli-sutun');
      if (kilitli) {
        el.classList.add('kilitli-sutun');
        let k = el.querySelector<HTMLDivElement>('.sutun-kilit');
        if (!k) {
          k = document.createElement('div');
          k.className = 'sutun-kilit';
          el.appendChild(k);
        }
        k.innerHTML = `${KILIT_SVG}<span>${KILIT_ACAN_MUSTERI - this.karsilanan}</span>`;
      } else if (vardi) {
        el.classList.remove('kilitli-sutun');
        const k = el.querySelector('.sutun-kilit');
        k?.classList.add('acildi');
        window.setTimeout(() => k?.remove(), 700);
      }
    });
  }

  // ---------- Bağlı sütunlar (tasarım belgesi 0.61; Kemal, 5 Aralık 2026) ----------
  // Bağ kopmadıysa bağlı sütunun eşi (yoksa -1).
  private bagEsi(sutunNo: number): number {
    const b = this.bolum.bagliSutun;
    if (!b || this.karsilanan >= b.musteri) return -1;
    return sutunNo === b.sutunlar[0] ? b.sutunlar[1] : sutunNo === b.sutunlar[1] ? b.sutunlar[0] : -1;
  }

  // Bağ iki sütunun üst kenarında, aralarında durur; ortasındaki rozette kopmasına kalan müşteri. Kopunca uçar.
  private bagGuncelle() {
    const b = this.bolum?.bagliSutun;
    const el = this.bagEl;
    if (!b || !el || !this.y) return;
    const bagli = this.karsilanan < b.musteri;
    b.sutunlar.forEach((i) => this.sutunEller[i]?.classList.toggle('bagli-sutun', bagli));
    if (!bagli) {
      if (!el.classList.contains('koptu')) {
        el.querySelector('span')!.textContent = '0';
        el.classList.add('koptu');
        window.setTimeout(() => el.remove(), 700);
        this.bagEl = null;
      }
      return;
    }
    const { sutunGenislik, sutunlarUst } = this.y;
    const [a, c] = b.sutunlar;
    const sol = 12 + sutunGenislik * (a + 0.5);
    const sag = 12 + sutunGenislik * (c + 0.5);
    el.style.left = `${sol}px`;
    el.style.width = `${sag - sol}px`;
    el.style.top = `${sutunlarUst - 9}px`;
    el.querySelector('span')!.textContent = String(Math.max(0, b.musteri - this.karsilanan));
  }

  // ---------- Kilitli bant yeri (tasarım belgesi 0.56; Kemal, 5 Aralık 2026) ----------
  // Kilitli yuvalar bandın çevresine eşit aralıkla dağılır; üstlerinde kilit durur, top konmaz.
  private bantKilitKur() {
    const k = this.bolum.kilitliYer;
    this.bantTuru = 0;
    this.kilitliYuvalar = [];
    this.kilitliIlk = 0;
    if (!k) return;
    const n = Math.min(k.adet, this.bantYeri - 1);
    this.kilitliIlk = n;
    for (let j = 0; j < n; j++) this.kilitliYuvalar.push(Math.floor(((j + 0.5) * this.bantYeri) / n));
    for (const i of this.kilitliYuvalar) {
      const el = this.yuvaEller[i];
      el.classList.add('kilitli-yuva');
      const kilit = document.createElement('div');
      kilit.className = 'yuva-kilit';
      kilit.dataset.acilis = k.acilis;
      kilit.innerHTML = `${KILIT_SVG}<span></span>`;
      el.appendChild(kilit);
    }
    this.bantKilitGuncelle();
  }

  private yuvaKilitliMi(i: number): boolean {
    return this.kilitliYuvalar.includes(i);
  }

  // Kilidin üstündeki küçük rozet: 'musteri' biçiminde kaç müşteri kaldığı; 'tur' biçiminde sıradaki
  // kilidin çevresinde bandın turunu gösteren halka. Açılma zamanı gelen kilit uçar.
  private bantKilitGuncelle() {
    const k = this.bolum.kilitliYer;
    if (!k || this.kilitliYuvalar.length === 0) return;
    let acilacak = 0;
    if (k.acilis === 'musteri') {
      if (this.karsilanan >= k.musteri) acilacak = this.kilitliYuvalar.length;
    } else {
      // Bölüm başından beri dönülen tam tur kadar kilit açılmış olmalı.
      acilacak = Math.max(0, Math.min(this.kilitliYuvalar.length, Math.floor(this.bantTuru) - (this.kilitliIlk - this.kilitliYuvalar.length)));
    }
    for (let j = 0; j < acilacak; j++) {
      const i = this.kilitliYuvalar.shift()!;
      const el = this.yuvaEller[i];
      el.classList.remove('kilitli-yuva');
      const kilit = el.querySelector('.yuva-kilit');
      kilit?.classList.add('acildi');
      window.setTimeout(() => kilit?.remove(), 700);
    }
    if (acilacak > 0) this.sayaclariCiz();
    this.kilitliYuvalar.forEach((i, j) => {
      const kilit = this.yuvaEller[i].querySelector<HTMLDivElement>('.yuva-kilit');
      if (!kilit) return;
      const rozet = kilit.querySelector('span')!;
      if (k.acilis === 'musteri') {
        rozet.textContent = String(Math.max(0, k.musteri - this.karsilanan));
      } else {
        // Yalnız sıradaki kilidin halkası dolar; ötekiler boş bekler.
        kilit.style.setProperty('--ilerleme', j === 0 ? String(this.bantTuru % 1) : '0');
      }
    });
  }

  // ---------- Yön değiştiren bant (tasarım belgesi 0.60; Kemal, 5 Aralık 2026) ----------
  // Tezgâhın önündeki iki ok bandın yönünü gösterir (ters dönerken aynası); yön değişmeden YON_UYARI_TURU
  // kadar önce yanıp söner. Yön değiştirmeyen bölümde görünmez.
  private yonCiz() {
    const her = this.bolum?.yonDegisim ?? 0;
    const yakinda = her > 0 && her - this.yonTuru <= YON_UYARI_TURU;
    for (const ok of this.yonEller) {
      ok.classList.toggle('gizli', !(her > 0));
      ok.classList.toggle('ters', this.bantYonu < 0);
      ok.classList.toggle('yakinda', yakinda);
      ok.dataset.yon = this.bantYonu < 0 ? 'ters' : 'saat';
    }
  }

  // ---------- Çabuk bozulan ürün (tasarım belgesi 0.57; Kemal, 5 Aralık 2026) ----------
  // Kalan süre (1: taze, 0: bozuldu). `yas` tur cinsinden; ömür seçili erime biçiminin turu.
  // "Bozulma yok"ta bozulmaz: halka dolu durur.
  private tazelik(yas: number): number {
    const omur = this.erimeTuru();
    return omur > 0 ? Math.max(0, Math.min(1, 1 - yas / omur)) : 1;
  }

  // Sütunun en üstünde (parlak) bekleyen çabuk bozulan topların süresi işler; süresi biten en üstteki
  // top sütunda erir, ortak saklı sıradan sıradaki top alta gelir. Kilitli sütunda süre işlemez.
  private sutunBozulmasi(dTur: number): boolean {
    const b = this.bolum.bozulanCesit;
    const omur = this.erimeTuru();
    if (b === undefined || omur <= 0 || dTur <= 0) return false;
    let eridi = false;
    this.sutunlar.forEach((sutun, i) => {
      if (sutun.length === 0 || this.kilitliMi(i)) return;
      const ozel = this.ozel[i];
      const ust = Math.min(sutun.length, Math.max(1, this.gidecek(i)));
      for (let k = 0; k < ust; k++) {
        const j = sutun.length - 1 - k;
        if (sutun[j] !== b) continue;
        ozel[j].yas = (ozel[j].yas ?? 0) + dTur * BOZULAN_SUTUN_KATI;
        this.sutunEller[i]
          .querySelector<HTMLDivElement>(`.top.bozulan[data-k="${k}"]`)
          ?.style.setProperty('--tazelik', String(this.tazelik(ozel[j].yas!)));
      }
      const j = sutun.length - 1;
      if (sutun[j] === b && (ozel[j].yas ?? 0) >= omur) {
        this.sutundaErit(i);
        eridi = true;
      }
    });
    return eridi;
  }

  private sutundaErit(i: number) {
    const sutun = this.sutunlar[i];
    const ozel = this.ozel[i];
    const boy = this.y.sutunTopBoyu - 4;
    const p = this.sutunTopNoktasi(i, 0);
    const cesit = sutun.pop()!;
    ozel.pop();
    // Eriyen top yerinde solup küçülerek kaybolur (bantta erimeyle aynı süre).
    const el = this.topElKur(cesit, boy);
    el.classList.add('bozulan', 'sutunda-eriyor');
    el.style.setProperty('--tazelik', '0');
    el.style.left = `${p.x - boy / 2}px`;
    el.style.top = `${p.y - boy / 2}px`;
    el.style.animationDuration = `${ERIME_MS}ms`;
    this.sahne.appendChild(el);
    window.setTimeout(() => el.remove(), ERIME_MS);
    if (this.sakliSira < this.sakli.length) {
      ozel.unshift({ ...this.sakliOzel[this.sakliSira] });
      sutun.unshift(this.sakli[this.sakliSira++]);
    }
    this.sutunlariCiz(i, 1, 1);
    this.sayaclariCiz();
  }

  private gizliTopElKur(boy: number): HTMLDivElement {
    const el = document.createElement('div');
    el.className = 'top gizli-top';
    el.style.width = el.style.height = `${boy}px`;
    el.style.fontSize = `${Math.round(boy * 0.55)}px`;
    el.innerHTML = '<span>?</span>';
    return el;
  }

  // ---------- oynanış ----------

  private gonder(sutunNo: number) {
    if (!this.oynuyor()) return;
    const sutun = this.sutunlar[sutunNo];
    if (sutun.length === 0) return;
    // Kilitli sütun: açılana dek sallanır.
    if (this.kilitliMi(sutunNo)) {
      this.sutunEller[sutunNo].classList.remove('sars');
      void this.sutunEller[sutunNo].offsetWidth;
      this.sutunEller[sutunNo].classList.add('sars');
      return;
    }
    // Bağlı sütunlar (tasarım belgesi 0.61): bağ kopmadıysa eşi de birlikte gider (önce dokunulan, sonra eşi).
    const es = this.bagEsi(sutunNo);
    const grup = es >= 0 && this.sutunlar[es].length > 0 ? [sutunNo, es] : [sutunNo];
    // En üstteki top buzluysa dokunuş buzu kırar (BUZ_DOKUNUS dokunuşta çözülür). Bağlı sütunlarda
    // ikisinin buzu birlikte çatlar; ikisi de buzsuz olunca ikisi birlikte gider.
    const buzlu = grup.filter((i) => this.ozel[i][this.ozel[i].length - 1].buz > 0);
    if (buzlu.length > 0) {
      if (!this.hamleVarMi()) return;
      this.hamle++;
      this.hamleCiz();
      for (const i of buzlu) {
        const ust = this.ozel[i][this.ozel[i].length - 1];
        ust.buz--;
        ust.gizli = false;
        this.sutunlariCiz(i);
        const t = this.sutunEller[i].querySelector('.top');
        t?.classList.add(ust.buz > 0 ? 'catladi' : 'cozuldu');
      }
      return;
    }
    const bosYuvalar: number[] = [];
    this.yuvalar.forEach((t, i) => {
      if (!t && !this.yuvaKilitliMi(i)) bosYuvalar.push(i);
    });
    // Her sütundan kaç top gider: bantta yer kaldıkça.
    let yer = bosYuvalar.length;
    const gidenler = grup.map((i) => {
      const g = Math.min(this.gidecek(i), yer);
      yer -= g;
      return g;
    });
    if (gidenler[0] === 0) {
      this.sutunEller[sutunNo].classList.remove('sars');
      void this.sutunEller[sutunNo].offsetWidth;
      this.sutunEller[sutunNo].classList.add('sars');
      return;
    }
    if (!this.hamleVarMi()) return;
    this.hamle++;
    // Dondurmacı kısa bir tepki verir; dokunma titreşimsiz (Kemal, 8 Aralık 2026), yalnız ses.
    this.dondurmaciEl.classList.remove('tepki');
    void this.dondurmaciEl.offsetWidth;
    this.dondurmaciEl.classList.add('tepki');
    efektCal('dokunma');
    grup.forEach((i, j) => {
      if (gidenler[j] > 0) this.sutundanBanda(i, gidenler[j], bosYuvalar);
    });
    this.sayaclariCiz();
  }

  // Bir sütunun en üstündeki `giden` top banda uçar: sütunun önüne en yakın boş yuvalara (seçilen yuvalar
  // `bosYuvalar`dan çıkar). Doğru gönderim seriyi büyütür, boşa giden top puan götürür (her sütun için ayrı).
  private sutundanBanda(sutunNo: number, giden: number, bosYuvalar: number[]) {
    const sutun = this.sutunlar[sutunNo];
    const ozel = this.ozel[sutunNo];
    const obek = this.gidecek(sutunNo);
    // Sütunun önüne en yakın boş yuvalar seçilir.
    const giris = this.enYakinYol(
      { x: this.sutunTopNoktasi(sutunNo, 0).x, y: this.y.bantY + this.y.bantY2 + 40 },
      this.y.bantX, this.y.bantY, this.y.bantG, this.y.bantY2,
    );
    const aralik = this.y.cevre / this.bantYeri;
    const uzaklik = (i: number) => {
      const s = (((this.kayma + i * aralik - giris) % this.y.cevre) + this.y.cevre) % this.y.cevre;
      return Math.min(s, this.y.cevre - s);
    };
    bosYuvalar.sort((a, b) => uzaklik(a) - uzaklik(b));
    const secilen = bosYuvalar.splice(0, giden);

    const an = this.oyunAn;
    // Doğru mu: gönderilen şeyi görünen bir müşteri hâlâ istiyor mu (bantta ve
    // havada olanlar düşüldükten sonra)? Art arda doğrular ek puan getirir.
    const ilkCesit = sutun[sutun.length - 1];
    let ihtiyac = 0;
    for (const m of this.musteriYerleri) {
      if (m && m.durum === 'bekliyor') for (const p of m.parcalar) if (p.cesit === ilkCesit) ihtiyac += p.kalan;
    }
    for (const t of this.toplar) {
      if ((t.durum === 'bantta' || t.durum === 'ucuyor') && t.cesit === ilkCesit) ihtiyac--;
    }
    const sutunUstu = this.sutunTopNoktasi(sutunNo, 0);
    if (ihtiyac > 0) {
      this.seri++;
      if (this.seri >= SERI_BASLANGIC) {
        this.puan += SERI_EK_PUAN;
        this.seriPuani += SERI_EK_PUAN;
        this.ucanYazi(sutunUstu.x, sutunUstu.y - 20, t('Seri ×{0} +{1}', this.seri, SERI_EK_PUAN), 'ucan-seri');
      }
    } else {
      this.seri = 0;
      // Boşa giden top (hiçbir müşteri istemiyor): puan düşer (Kemal, 9 Kasım).
      this.bosaTop++;
      this.puan = Math.max(0, this.puan - BOSA_TOP_CEZASI);
      this.ucanYazi(sutunUstu.x, sutunUstu.y - 20, `−${BOSA_TOP_CEZASI}`, 'ucan-ceza');
    }
    for (let k = 0; k < giden; k++) {
      const cesit = sutun.pop()!;
      const yas = ozel.pop()?.yas ?? 0; // çabuk bozulan topun sütunda geçen süresi bantta sürer
      const bozulan = cesit === this.bolum.bozulanCesit;
      const nereden = this.sutunTopNoktasi(sutunNo, k); // sütundaki yerinden kalkar
      const el = this.topElKur(cesit, this.y.topBoyu);
      el.classList.add('bantta');
      // Bantta dondurma topu külahın üstünde döner (Kemal, 30 Ekim: "Bantta").
      // Sütunlarda ve istek balonunda çıplak top kalır.
      if (URUNLER[cesit].tur === 'dondurma') {
        el.classList.add('kulahli');
        const kulah = document.createElement('img');
        kulah.className = 'kulah';
        kulah.src = KULAH_RESMI;
        kulah.alt = '';
        kulah.draggable = false;
        el.prepend(kulah);
      }
      if (bozulan) {
        el.classList.add('bozulan');
        el.style.setProperty('--tazelik', String(this.tazelik(yas)));
      }
      this.sahne.appendChild(el);
      const top: Top = {
        el,
        cesit,
        durum: 'ucuyor',
        yuva: secilen[k],
        baslangic: an,
        nereden,
        musteri: -1,
        tur: bozulan ? yas : 0,
        gec: false,
        bozulan,
      };
      this.yuvalar[top.yuva] = top;
      this.toplar.push(top);
    }
    // Giden her topun yerine ortak saklı sıradan sıradaki top bu sütunun en altına gelir.
    // Sıra bittiyse sütun kısalır.
    for (let k = 0; k < giden && this.sakliSira < this.sakli.length; k++) {
      ozel.unshift({ ...this.sakliOzel[this.sakliSira] });
      sutun.unshift(this.sakli[this.sakliSira++]);
    }
    this.sutunlariCiz(sutunNo, giden, obek);
  }

  // Ekranda kısa süre yukarı uçup kaybolan yazı ya da simge (puan, seri, kalp, üzgün yüz).
  private ucanYazi(x: number, y: number, icerik: string, sinif: string) {
    const el = document.createElement('div');
    el.className = 'ucan ' + sinif;
    el.innerHTML = icerik;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.sahne.appendChild(el);
    window.setTimeout(() => el.remove(), UCAN_MS);
  }

  // Bandın hız katı (tasarım belgesi 0.77): numaralı bölüm kendi noktasını, Sürekli Mod son bölümünkini alır;
  // Günlük Bölüm, etkinlik bölümleri ve 0. bölüm bugünkü hızda (1).
  private bantKati(): number {
    const b = this.bolum;
    return b.asama ? SONSUZ_BANT_KATI : b.no > 0 ? bolumBantKati(b.no) : 1;
  }

  // Oyun şu an akıyor mu (bölüm bitmedi, üstünde liste ya da giriş ekranı yok).
  private oynuyor(): boolean {
    return !this.bitti && !this.listeAcik && !this.girisAcik && !this.duraklatildi && !telefonYan() && !oyununUstuKapali();
  }

  // Her karede oyunun saati, geçen gerçek süre kadar (hızlıyken HIZ_KATI katı) ilerler (duraklatınca,
  // giriş ekranında ve bölüm haritasında durur). Bölüm bitince de saat akar
  // ki havadaki toplar yerine varsın; oynanış (ilerlet) o zaman zaten durur.
  private kare(an: number) {
    const gercekDt = this.sonAn ? Math.min(0.05, (an - this.sonAn) / 1000) : 0;
    this.sonAn = an;
    const durdu = this.duraklatildi || this.girisAcik || this.listeAcik;
    // Oyun durunca (duraklatma, giriş, bölüm haritası) "3 yıldız için" afişi kalkar; şartlar duraklatmada da yazar.
    if (durdu && this.ucYildizAfisEl) this.ucYildizAfisiKaldir();
    // Telefon yanken, reklam ya da reklam onayı sorusu ekrandayken de saat durur; afiş kalkmaz, dik tutulunca kalan süresi sürer.
    const dt = durdu || telefonYan() || oyununUstuKapali() ? 0 : gercekDt * (this.hizli ? HIZ_KATI : 1);
    this.oyunAn += dt * 1000;
    this.ilerlet(dt, this.oyunAn);
    this.topCiz(this.oyunAn);
    requestAnimationFrame((a) => this.kare(a));
  }

  private ilerlet(dt: number, an: number) {
    if (!this.oynuyor()) return;
    if (an >= this.ucYildizAfisAn) this.ucYildizAfisiGoster();
    const y = this.y;
    const aralik = y.cevre / this.bantYeri;
    const once = this.kayma;
    // Bandın bu karede aldığı yol (hep pozitif); yön değiştiren bantta (0.60) ters dönerken kayma azalır.
    // Bandın hızı bölüme göre (tasarım belgesi 0.77): kolay bölümde hızlı, zorlaştıkça yavaş.
    const adim = (y.cevre / BANT_TUR_SANIYE) * this.bantKati() * dt;
    this.kayma = (((this.kayma + adim * this.bantYonu) % y.cevre) + y.cevre) % y.cevre;
    if (this.kilitliYuvalar.length > 0) {
      this.bantTuru += adim / y.cevre;
      if (this.bolum.kilitliYer?.acilis === 'tur') this.bantKilitGuncelle();
    }

    let musteriDegisti = false;

    // Uçuşu biten toplar banda oturur.
    for (const t of this.toplar) {
      if (t.durum === 'ucuyor' && an - t.baslangic >= UCUS_MS) t.durum = 'bantta';
    }

    // Erime: bantta alınmadan seçili tur sayısı kadar dönen top erimeye başlar.
    const erimeTuru = this.erimeTuru();
    for (const t of this.toplar) {
      if (t.durum !== 'bantta') continue;
      t.tur += (adim / y.cevre) * (t.bozulan ? BOZULAN_BANT_KATI : 1);
      if (t.bozulan) t.el.style.setProperty('--tazelik', String(this.tazelik(t.tur)));
      if (erimeTuru > 0 && t.tur >= erimeTuru) {
        t.durum = 'eriyor';
        t.baslangic = an;
        t.el.classList.add('eriyor');
      } else {
        // 1 turu geçti: artık yarım puanlı; hafif solup biraz erimiş görünür.
        // Yalnız erime açıkken (Kemal, 22 Ekim: "Hayır, yalnız erime açıkken").
        // Biçim oyun ortasında değişirse görünüm de ona uyar.
        const gec = erimeTuru > 0 && t.tur >= GEC_TOP_TURU;
        if (gec !== t.gec) {
          t.gec = gec;
          t.el.classList.toggle('gec', gec);
          t.el.style.opacity = gec ? String(GEC_TOP_SOLUKLUK) : '';
        }
      }
    }

    // Çabuk bozulan top sütunun en üstünde beklerken de bozulur; süresi biterse sütunda erir.
    const sutundaEridi = this.sutunBozulmasi(adim / y.cevre);

    // İstediği çeşit önünden geçen müşteri onu alır.
    if (adim > 0) {
      for (let i = 0; i < this.bantYeri; i++) {
        const t = this.yuvalar[i];
        if (!t || t.durum !== 'bantta') continue;
        const sOnce = once + i * aralik;
        for (let m = 0; m < this.musteriYerleri.length; m++) {
          const my = this.musteriYerleri[m];
          if (!my || my.durum !== 'bekliyor') continue;
          // Sıralı müşteri (0.62) yalnız sıradaki çeşidi alır; sırası gelmeyen top önünden geçer.
          const parca = my.sirali ? my.parcalar.find((p) => p.kalan > 0) : my.parcalar.find((p) => p.cesit === t.cesit && p.kalan > 0);
          if (!parca || parca.cesit !== t.cesit) continue;
          // Top müşterinin önünden bu karede geçti mi (bandın yönüne göre).
          const ara = this.bantYonu > 0 ? y.musteriYolu[m] - sOnce : sOnce - y.musteriYolu[m];
          const fark = ((ara % y.cevre) + y.cevre) % y.cevre;
          if (fark < adim) {
            parca.kalan--;
            // Puan: tam puan; erime açıkken bantta 1 turdan uzun kaldıysa yarısı (Kemal, 22 Ekim).
            // "Erime yok"ta her top tam puan.
            const yarim = erimeTuru > 0 && t.tur >= GEC_TOP_TURU;
            const kazanilan = yarim ? TOP_PUANI * GEC_TOP_PUAN_ORANI : TOP_PUANI;
            this.puan += kazanilan;
            this.satilan[t.cesit]++;
            const mp = y.musteriNoktalari[m];
            // Kazanılan puan küçük bir yazıyla yukarı uçar (Kemal, 30 Ekim: "İkisi de").
            this.ucanYazi(mp.x, mp.y - 6, `+${kazanilan}`, 'ucan-puan');
            if (my.parcalar.every((p) => p.kalan === 0)) {
              my.durum = 'bitti';
              my.bittigiAn = an;
              this.karsilanan++;
              // Eşleşme: sipariş tamamen doldu (bütün parçalar 0); ses ve ayarda açıksa kısa titreşim.
              // Kısmi teslimde buraya gelinmez; müşteri 'bitti' olduğu için ikinci kez de çalmaz (Kemal, 8 Aralık 2026).
              geriBildirim('eslesme');
              // İsteği tamam: başının üstünde kalp.
              this.ucanYazi(mp.x, mp.y + 24, KALP_SVG, 'ucan-kalp');
              // Aceleci müşteri ek puan getirir (yıldız hesabına girmez, seri ek puanı gibi).
              if (my.aceleci) {
                const adet = my.parcalar.reduce((a, p) => a + p.ilk, 0);
                const ek = Math.round(adet * TOP_PUANI * ACELECI_EK_PUAN_ORANI);
                this.puan += ek;
                this.seriPuani += ek;
                this.ucanYazi(mp.x, mp.y - 30, `${SIMSEK_SVG}+${ek}`, 'ucan-seri ucan-aceleci');
              }
              this.kilitGuncelle();
              this.bantKilitGuncelle();
            }
            this.yuvalar[i] = null;
            t.durum = 'aliniyor';
            t.baslangic = an;
            t.nereden = this.yoldakiNokta(this.kayma + i * aralik);
            t.musteri = m;
            musteriDegisti = true;
            break;
          }
        }
      }
    }

    // Yön değiştiren bant: yeterince tur dönünce yön değişir (alım bu kare eski yönle yapıldı).
    if (this.bolum.yonDegisim) {
      this.yonTuru += adim / y.cevre;
      if (this.yonTuru >= this.bolum.yonDegisim) {
        this.yonTuru -= this.bolum.yonDegisim;
        this.bantYonu = -this.bantYonu;
      }
      this.yonCiz();
    }

    // Alınan toplar müşteriye varınca, eriyenler solup bitince kaybolur.
    let eridi = false;
    this.toplar = this.toplar.filter((t) => {
      if (t.durum === 'aliniyor' && an - t.baslangic >= ALIS_MS) {
        t.el.remove();
        return false;
      }
      if (t.durum === 'eriyor' && an - t.baslangic >= ERIME_MS) {
        if (this.yuvalar[t.yuva] === t) this.yuvalar[t.yuva] = null; // yeri açılır
        t.el.remove();
        eridi = true;
        return false;
      }
      return true;
    });

    // Sabır durduysa çubuklar maviye döner.
    this.sahne.classList.toggle('sabir-durgun', this.sabirDurgun.some(([d0, d1]) => an >= d0 && an < d1));
    // Sabır (Kemal, 30 Ekim): her bekleyen müşterinin çubuğu bölümün sabrı içinde azalır;
    // bitince müşteri istediğini alamadan gider (puanı alınamaz), kaçan sayısı artar.
    // İleri bölümlerde sabır kısalır (tasarım belgesi 0.74): numaralı bölüm kendi dilimini, Sürekli Mod son
    // dilimi alır; Günlük Bölüm ve etkinlik bölümleri SABIR_SN.
    const bolumSabirSn = this.bolum.asama ? bolumSabri(SONSUZ_OGE_NO) : this.bolum.no > 0 ? bolumSabri(this.bolum.no) : SABIR_SN;
    for (let m = 0; m < this.musteriYerleri.length; m++) {
      const my = this.musteriYerleri[m];
      if (!my || my.durum !== 'bekliyor') continue;
      const sabir = bolumSabirSn * (my.aceleci ? ACELECI_SABIR_ORANI : 1);
      // Sabrın durduğu süreler sayılmaz (yardımcı ya da galibiyet serisi).
      let durgun = 0;
      for (const [d0, d1] of this.sabirDurgun) durgun += Math.max(0, Math.min(an, d1) - Math.max(my.gelisAn, d0));
      const oran = 1 - (an - my.gelisAn - durgun) / (sabir * 1000);
      const cubuk = this.sabirEller[m];
      if (cubuk) {
        cubuk.style.width = `${Math.max(0, oran) * 100}%`;
        cubuk.className = 'sabir-dolu' + (oran < SABIR_KIRMIZI ? ' kirmizi' : oran < SABIR_SARI ? ' sari' : '');
      }
      if (oran <= 0) {
        my.durum = 'gitti';
        my.bittigiAn = an;
        musteriSesi(kisiSesi(my.resim), 'gitti');
        this.kacan++;
        const mp = y.musteriNoktalari[m];
        this.ucanYazi(mp.x, mp.y + 24, UZGUN_SVG, 'ucan-uzgun');
        musteriDegisti = true;
      }
    }

    // İşi biten müşteri gider; yeri boş kalır, yenisi rastgele bir bekleyişten sonra gelir.
    for (let m = 0; m < this.musteriYerleri.length; m++) {
      const my = this.musteriYerleri[m];
      if (my && (my.durum === 'bitti' || my.durum === 'gitti') && an - my.bittigiAn >= GIDIS_MS) {
        // Memnun ayrılan müşterinin sesi (son müşteride kazanma sesi onun yerine geçer).
        if (my.durum === 'bitti') musteriSesi(kisiSesi(my.resim), 'memnun');
        this.musteriYerleri[m] = null;
        this.gelisAnlari[m] = an + gelisBeklemesi();
        musteriDegisti = true;
      }
      if (!this.musteriYerleri[m] && an >= this.gelisAnlari[m]) {
        this.gelisAnlari[m] = Infinity;
        this.musteriYerleri[m] = this.siradakiMusteri();
        if (this.musteriYerleri[m]) musteriDegisti = true;
      }
    }
    if (musteriDegisti) this.musterileriCiz();
    if (musteriDegisti || eridi) this.sayaclariCiz();

    this.sonucBak(eridi || sutundaEridi);
  }

  // Sütunda, ortak saklı sırada ve bantta kalan toplar kalan istekleri karşılayabiliyor mu?
  private toplarYetiyorMu(): boolean {
    const eldeki: number[] = new Array(URUNLER.length).fill(0);
    for (const s of this.sutunlar) for (const c of s) eldeki[c]++;
    for (let i = this.sakliSira; i < this.sakli.length; i++) eldeki[this.sakli[i]]++;
    for (const t of this.toplar) if (t.durum === 'ucuyor' || t.durum === 'bantta') eldeki[t.cesit]++;
    const istek: number[] = new Array(URUNLER.length).fill(0);
    for (const m of this.musteriYerleri) {
      if (m && m.durum === 'bekliyor') for (const p of m.parcalar) istek[p.cesit] += p.kalan;
    }
    for (let i = this.siradaki; i < this.bolum.musteriler.length; i++) {
      for (const p of this.bolum.musteriler[i].parcalar) istek[p.cesit] += p.adet;
    }
    return istek.every((n, c) => eldeki[c] >= n);
  }

  private sonucBak(eridi: boolean) {
    // Kazanma: bütün müşteriler karşılandı; bantta ya da sütunda artan top kalabilir.
    // Bir bölümde KACAN_EN_COK müşteri sabrı bitip giderse bölüm hemen kaybedilir (son müşteri de olsa).
    if (this.kacan >= KACAN_EN_COK) {
      this.bitir('kacti');
      return;
    }

    const herkesGitti = this.musteriYerleri.every((m) => m === null) &&
      this.siradaki >= this.bolum.musteriler.length;
    if (herkesGitti && !this.toplar.some((t) => t.durum === 'aliniyor')) {
      // Giden müşteriler yıldızı 0'a indirdiyse bölüm kazanılmış sayılmaz (tasarım belgesi 0.95).
      // 0. bölüm (öğretici) bu kurala girmez: orada kayıp sessizce baştan başlatır.
      this.bitir(this.bolum.no !== 0 && this.yildizSayisi() <= 0 ? 'yildizsiz' : 'kazandin');
      return;
    }

    // Top kalmadı: bir top eridi ve kalanlar (sütun + bant) kalan istekleri artık karşılayamıyor.
    if (eridi && !this.toplarYetiyorMu()) {
      this.bitir('kalmadi');
      return;
    }

    // Bant doldu: bütün yerler dolu, hareket yok ve bantta olanı kimse istemiyor.
    // Erime açıkken bant kendiliğinden boşalır; o zaman bölüm bununla bitmez.
    if (this.erimeTuru() > 0) return;
    const dolu = this.yuvalar.every((t, i) => t !== null || this.yuvaKilitliMi(i));
    if (!dolu) return;
    // 'tur' biçiminde kilit bant dönünce açılacak: bant dolmuş sayılmaz.
    if (this.kilitliYuvalar.length > 0 && this.bolum.kilitliYer?.acilis === 'tur') return;
    if (this.toplar.some((t) => t.durum !== 'bantta')) return;
    if (this.musteriYerleri.some((m) => m && m.durum !== 'bekliyor')) return;
    // Boş bir müşteri yerine yenisi gelecekse beklenir (o, bantta olanı isteyebilir).
    if (this.musteriYerleri.some((m) => !m) && this.siradaki < this.bolum.musteriler.length) return;
    const istenen = new Set(
      this.musteriYerleri
        .filter((m): m is MusteriYeri => !!m && m.durum === 'bekliyor')
        .flatMap((m) => (m.sirali ? m.parcalar.filter((p) => p.kalan > 0).slice(0, 1) : m.parcalar.filter((p) => p.kalan > 0)).map((p) => p.cesit)),
    );
    if (this.yuvalar.some((t) => t && istenen.has(t.cesit))) return;
    this.bitir('doldu');
  }

  // Bölüm sonu: dükkân fişi gibi (Kemal, 30 Ekim: "Bir receipt ekrani olabilir bolum sonu gibi").
  // Üstte logo ve bölüm numarası; satılan ürünler ve adetleri; hizmet edilen ve
  // giden müşteri; en altta toplam puan ve yıldızlar. Teşekkür satırı yok (Kemal, 7 Aralık 2026).
  // Kazanınca yıldızlar teker teker parlar, konfeti saçılır. Sevinen dondurmacı kız kalktı (Kemal, 8 Aralık 2026).
  private bitir(sonuc: Sonuc) {
    this.bitti = sonuc;
    this.sayaclariCiz();
    // Bölüm başındaki "3 yıldız için" afişi sonuç ekranının üstünde kalmasın.
    this.ucYildizAfisiKaldir();
    this.sonEl.className = 'son';
    this.sonEl.dataset.sonuc = sonuc;
    this.sonEl.innerHTML = '';
    const kazandi = sonuc === 'kazandin';
    const no = this.bolum.no;
    // Kazanma: ses ve ayarda açıksa kutlama titreşimi (onaylı, Kemal 8 Aralık 2026). Kayıpta titreşim yok.
    if (kazandi) geriBildirim('kazanma');
    // Sonsuz bölüm (tasarım belgesi 0.50): no aşamadır; numaralı kayda, yıldız parasına ve kilide girmez.
    const sonsuz = this.sonsuz;
    // Günlük bölüm (tasarım belgesi 0.55): no -1; numaralı kayda, seriye, sandığa ve paraya girmez.
    const gunluk = this.bolum.gunluk ?? '';
    // Etkinlik bölümü (tasarım belgesi 0.63): no -1; numaralı kayda, seriye girmez. Pul vermez.
    const etk = this.bolum.etkinlik ?? null;
    const etkE = etk ? etkinlikIdIle(etk.id) : null;
    // Günlük bölüm etkinlik ayındaysa o günün etkinlik bölümüdür (yalnız yazı için).
    const gunlukEtkinlik = gunluk ? etkinlikBul(gunluk) : null;
    // 0. bölüm kaybedilmez: kaybederse sonuç penceresi çıkmadan sessizce yeniden başlar.
    if (no === 0 && !kazandi) {
      this.sonEl.className = 'son gizli';
      this.yenidenBasla(0);
      return;
    }
    const ogreticiIlkKez = no === 0 && kazandi && !ogreticiBittiMi();
    if (no === 0 && kazandi) ogreticiBitti();
    const yildiz = kazandi ? this.yildizSayisi() : 0;
    // Kayıt: en iyi yıldız saklanır, sonraki bölüm açılır.
    // Yeni ürün (kazanç, 5 Kasım): bu bölüm ilk kez kazanılıyorsa ve sonraki
    // bölümde ilk kez gelen ürün varsa, fişten önce "Yeni ürün!" penceresi çıkar.
    const ilkKez = sonsuz ? false : no === 0 ? ogreticiIlkKez : kazandi && this.kayit.acik < no + 1 && no + 1 <= BOLUM_SAYISI;
    const yeniUrunler = ilkKez ? bolumdeYeniUrunler(no + 1) : [];
    // Sandık (5 Kasım): 10., 20., 30. ... bölüm ilk kez kazanılınca.
    // Galibiyet serisi (0. bölüm sayılmaz); her SERI_YARDIMCI_ARALIGI kazançta bir yardımcı.
    let seri = 0;
    let seriOdulu: Yardimci | null = null;
    if (no > 0) {
      seri = seriGuncelle(kazandi);
      if (kazandi && seri % SERI_YARDIMCI_ARALIGI === 0) {
        seriOdulu = rastgeleYardimci();
        yardimciEkle(seriOdulu);
      }
    }
    const ilkKazanma = !sonsuz && kazandi && no > 0 && (this.kayit.yildizlar[no - 1] ?? 0) === 0;
    // Para: yeni kazanılan her yıldız (tekrar oynayınca yalnız artış sayılır). Sonsuzda yıldız para getirmez.
    const eskiYildiz = !sonsuz && no > 0 ? this.kayit.yildizlar[no - 1] ?? 0 : 0;
    // Etkinlik: her bölüm ilk kez kazanılınca para; son bölüm ilk kez kazanılınca sandık ve etkinliğin teması.
    const etkSonuc = etk && kazandi ? etkinlikKazanildi(etk.id, etk.sira) : null;
    const etkTema = etkSonuc?.sonBolum && etkE ? etkE.tema : '';
    if (etkTema && !koleksiyon().temalar.includes(etkTema)) {
      koleksiyon().temalar.push(etkTema);
      koleksiyonKaydet();
    }
    const kazanilanPara = (!sonsuz && kazandi && no > 0 ? Math.max(0, yildiz - eskiYildiz) * YILDIZ_PARASI : 0) + (etkSonuc?.ilkKez ? ETKINLIK_PARASI : 0);
    if (kazanilanPara > 0) paraEkle(kazanilanPara);
    // Rozet sayaçları.
    const kol = koleksiyon();
    kol.musteri += this.karsilanan;
    kol.enUzunSeri = Math.max(kol.enUzunSeri, seri);
    koleksiyonKaydet();
    // Sonsuzda her SONSUZ_SANDIK_ARALIGI aşamada sandık (Kemal, S6).
    const sandikVar = sonsuz ? kazandi && no % SONSUZ_SANDIK_ARALIGI === 0 : (ilkKazanma && no % SANDIK_ARALIGI === 0) || !!etkSonuc?.sonBolum;
    const sandik: SandikOdulu | null = sandikVar ? sandikOdulSec(Math.random()) : null;
    const sandikCanYerine = sandik ? this.sandikCanVer(sandik) : null;
    // Sandıktan can ödülüyle birlikte bir yardımcı da çıkar (onaylı, Kemal 7 Aralık 2026).
    const sandikYardimci = sandik ? rastgeleYardimci() : null;
    const sandikParasi = sandik ? sandikParaSec() : 0;
    if (sandikParasi > 0) paraEkle(sandikParasi);
    if (sandikYardimci) yardimciEkle(sandikYardimci);
    // Can: kaybedince 1 can gider (sınırsızken gitmez).
    let canGitti = false;
    if (!kazandi && this.basladi) canGitti = canKaybet();
    this.basladi = false;
    this.canCiz();
    if (kazandi && no > 0 && !sonsuz) this.kayit = bolumKazanildi(this.kayit, no, yildiz);
    // Sonsuz seri: kazanınca puan aşama katsayısıyla eklenir, aşama artar; kaybedince seri biter.
    const seriOncesi = sonsuz ? { ...sonsuzOku() } : null;
    let seriEklenen = 0;
    if (sonsuz && kazandi) seriEklenen = sonsuzKazanildi(this.puan);
    else if (sonsuz) sonsuzSeriBitti();
    const seriSonrasi = sonsuz ? sonsuzOku() : null;
    // Günlük bölüm kazanılınca o güne yıldız; ay tamamlandıysa ayın pulu, çeyrek de tamamsa büyük pul.
    const gunlukSonuc = gunluk && kazandi ? gunlukYildizEkle(gunluk) : null;
    const pulAyi = gunlukSonuc?.ayTamam ? gunluk.slice(0, 7) : '';
    const buyukPul = !!pulAyi && ceyrekTamamMi(tamamlananAylar(gunlukYildizlar()), pulAyi);
    // Yeni rozetler (kayıt güncellendikten sonra bakılır).
    // Boşa top göndermeden bitirilen bölüm sayılır (2.0.0 rozeti; sayaç 2.0.0'da sıfırdan başlar).
    if (kazandi && no > 0 && this.bosaTop === 0) {
      koleksiyon().temizBolum += 1;
      koleksiyonKaydet();
    }
    const yeniRozetler = this.rozetBak();
    const yeniKartlar = this.kartBak();

    // Sonuç penceresi (Kemal, 5 Kasım akşamı: fiş "olmamış"; "Sonuç penceresi"):
    // ayarlar gibi krem pencere, üstte mor şeritte bölüm numarası; büyük yıldızlar,
    // sonuç yazısı, puan, satılan ürünler tek sıra, müşteri sayıları, kazanılanlar.
    const bolumBasligi = sonsuz ? t('Aşama {0}', no) : gunluk ? uzunTarih(gunluk) : etk && etkE ? `${etkinlikAdi(etkE)} · ${etk.sira}/${ETKINLIK_BOLUM_SAYISI}` : t('Bölüm {0}', no);
    // Bölüm sonu (2.0.0 ekran düzeni; tasarım belgesi 2.00): kazanınca da kaybedince de Sahne kalıbı. Tek cümle ve Ada;
    // eski sonuç penceresinin bütün satırları "Ayrıntı" kâğıdında (Kâğıt kalıbı).
    const ayrinti = kagitKur(bolumBasligi, `sonuc-kutu ${kazandi ? 'kazandi' : 'kaybetti'} ayrinti-kagit`);
    const kutu = document.createElement('div');
    kutu.className = 'ayrinti-govde';
    if (bolumBasligi.length > 18) ayrinti.baslikEl.classList.add('uzun');
    let yildizSirasi: HTMLDivElement | null = null;
    if (kazandi) {
      const yildizlar = document.createElement('div');
      yildizlar.className = 'yildizlar sonuc-yildizlar';
      yildizlar.dataset.yildiz = String(yildiz);
      for (let k = 0; k < YILDIZ_ESIKLERI.length; k++) {
        const y = yildizCiz(k < yildiz);
        y.style.animationDelay = `${0.25 + k * 0.35}s`;
        yildizlar.appendChild(y);
      }
      yildizSirasi = yildizlar;
    }
    const baslik = document.createElement('div');
    baslik.className = 'son-baslik sonuc-yazi';
    baslik.textContent = SONUC_YAZISI[sonuc];
    // Puan: içe gömük kutuda büyük.
    const puanKutu = document.createElement('div');
    puanKutu.className = 'sonuc-puan';
    puanKutu.dataset.puan = String(this.puan);
    puanKutu.dataset.enYuksek = String(this.enYuksekPuan());
    const puanEtiket = document.createElement('span');
    puanEtiket.className = 'sonuc-etiket';
    puanEtiket.textContent = t('Puan');
    const puanDeger = document.createElement('span');
    puanDeger.className = 'sonuc-puan-deger';
    puanDeger.textContent = String(Math.round(this.puan * 10) / 10);
    puanKutu.append(puanEtiket, puanDeger);
    kutu.appendChild(puanKutu);
    // 3 yıldızın şartları (Kemal, 19 Aralık 2026; tasarım belgesi 0.98): bütün müşteriler bittiyse (kazanınca ya da
    // "Yıldız kalmadı"da) puan, giden müşteri, hamle ve boşa giden top satırının yanında "3★" sınırı ve ✓ / ✗.
    const ucYildizGoster = no !== 0 && (kazandi || sonuc === 'yildizsiz');
    const sinir = this.ucYildizSinirlari();
    const ucYildiz = (sinirYazi: string, tuttu: boolean, okunan: string) => {
      if (!ucYildizGoster) return null;
      const u = document.createElement('span');
      u.className = 'sonuc-uc ' + (tuttu ? 'tuttu' : 'tutmadi');
      u.textContent = `3★ ${sinirYazi} ${tuttu ? '✓' : '✗'}`;
      const aciklama = tuttu ? t('3 yıldız için {0}: tuttu', okunan) : t('3 yıldız için {0}: tutmadı', okunan);
      u.setAttribute('aria-label', aciklama);
      u.title = aciklama;
      return u;
    };
    const puanUc = ucYildiz(`≥ ${sinir.puan}`, this.puanYildizi() >= YILDIZ_ESIKLERI.length, `${t('Puan')} ≥ ${sinir.puan}`);
    if (puanUc) {
      puanKutu.classList.add('uc-yildizli');
      const grup = document.createElement('span');
      grup.className = 'sonuc-uc-grup';
      grup.appendChild(puanUc);
      // Sınır kazanılan seri puanını da içerir, bölüm başındakinden büyük çıkar: kısa not (Kemal, 22 Aralık 2026; 0.99).
      if (this.seriPuani > 0) {
        const not = document.createElement('span');
        not.className = 'sonuc-uc-not';
        not.textContent = t('seri puanı dahil');
        grup.appendChild(not);
      }
      puanKutu.appendChild(grup);
    }
    // Satılan ürünler: simge ve adet, tek sıra.
    const urunler = document.createElement('div');
    urunler.className = 'sonuc-urunler';
    for (const c of this.bolum.urunler) {
      const u = document.createElement('span');
      u.className = 'sonuc-urun';
      u.title = URUNLER[c].ad;
      const simge = document.createElement('span');
      simge.className = 'sonuc-simge';
      simge.innerHTML = urunSimgesi(c);
      const adet = document.createElement('span');
      adet.textContent = `×${this.satilan[c] ?? 0}`;
      u.append(simge, adet);
      urunler.appendChild(u);
    }
    kutu.appendChild(urunler);
    // Müşteri sayıları ve (kaybedince) can.
    const bilgi = document.createElement('div');
    bilgi.className = 'sonuc-bilgi';
    const bilgiSatir = (sol: string, sag: string, sinif = '', uc: HTMLSpanElement | null = null) => {
      const d = document.createElement('div');
      d.className = 'sonuc-satir ' + sinif;
      const a = document.createElement('span');
      a.className = 'sonuc-sol';
      a.textContent = sol;
      const b = document.createElement('span');
      b.className = 'sonuc-sag';
      b.textContent = sag;
      d.append(a, b);
      if (uc) d.appendChild(uc);
      bilgi.appendChild(d);
    };
    bilgiSatir(t('Hizmet edilen müşteri'), `${this.karsilanan} / ${this.bolum.musteriler.length}`);
    // Bütün müşteriler bittiyse giden her müşterinin götürdüğü yıldız da yazar: "2 (−2 ★)" (tasarım belgesi 0.95).
    const yildizGitti = this.kacan > 0 && (kazandi || sonuc === 'yildizsiz') && no !== 0;
    bilgiSatir(t('Giden müşteri'), yildizGitti ? `${this.kacan} (−${this.kacan} ★)` : String(this.kacan), this.kacan > 0 ? 'uyari giden-satir' : 'giden-satir',
      ucYildiz('= 0', this.kacan === 0, t('Giden müşteri yok')));
    if (no > 0 || this.hamle > 0) {
      bilgiSatir(t('Hamle'), `${this.hamle} / ${this.bolum.hedefHamle}`, this.hamle > this.bolum.hedefHamle ? 'uyari hamle-satir' : 'hamle-satir',
        ucYildiz(`≤ ${sinir.hamle}`, this.hamleYildizi() >= 3, `${t('Hamle')} ≤ ${sinir.hamle}`));
      bilgiSatir(t('Boşa giden top'), this.hamle > 0 ? `${this.bosaTop} (${yuzde(Math.round((100 * this.bosaTop) / this.hamle))})` : '0', this.bosaTop > 0 ? 'uyari bosa-satir' : 'bosa-satir',
        ucYildiz(`≤ ${yuzde(sinir.bosa)}`, this.isabetYildizi() >= 3, `${t('Boşa giden top')} ≤ ${yuzde(sinir.bosa)}`));
    }
    if (kazanilanPara > 0) bilgiSatir(t('Para'), `+${kazanilanPara}`, 'para-satir');
    if (no > 0) bilgiSatir(t('Galibiyet serisi'), String(seri), seri === 0 ? 'seri-satir sifir' : 'seri-satir');
    // Sonsuz: seri puanı (kazanınca eklenen ve aşama katsayısı), en iyi seri ve en iyi puan.
    if (seriOncesi && seriSonrasi) {
      if (kazandi) {
        bilgiSatir(t('Seri puanı'), `${seriSonrasi.seriPuani} (+${seriEklenen}, ×${dilAl() !== 'en' ? String(sonsuzKatsayi(no)).replace('.', ',') : sonsuzKatsayi(no)})`, 'seri-puan-satir');
      } else {
        bilgiSatir(t('Seri puanı'), t('{0} · seri bitti', seriOncesi.seriPuani), 'uyari seri-puan-satir');
      }
      bilgiSatir(t('En iyi seri'), t('{0} aşama · {1} puan', seriSonrasi.enIyiSeri, seriSonrasi.enIyiPuan), 'en-iyi-satir');
    }
    // Günlük: bu ayın takvimindeki yıldızlar.
    if (gunluk) {
      const { yil, ay } = tarihOku(gunluk);
      bilgiSatir(t('Takvim'), `★ ${aydakiYildizlar(gunlukYildizlar(), yil, ay)} / ${ayinGunSayisi(yil, ay)}`, 'takvim-satir');
      if (gunlukEtkinlik) bilgiSatir(t('Etkinlik'), etkinlikAdi(gunlukEtkinlik), 'etkinlik-satir');
    }
    // Etkinlik: kaç bölüm kazanıldı.
    if (etk) bilgiSatir(t('Etkinlik'), `${etkinlikKazanilan(etk.id)} / ${ETKINLIK_BOLUM_SAYISI}`, 'etkinlik-satir');
    if (!kazandi) {
      const kalan = canDurumu().can;
      if (canGitti) bilgiSatir(t('Can'), t('−1 (kalan {0})', kalan), 'uyari can-satir');
      else bilgiSatir(t('Can'), t('gitmedi (sınırsız)'), 'can-satir');
    }
    kutu.appendChild(bilgi);
    // Kazanılanlar: yeni ürün ve sandık (ayrıca kendi pencereleriyle de gösterilir).
    if (sandik || yeniUrunler.length > 0) {
      const kaz = document.createElement('div');
      kaz.className = 'sonuc-kazanilan';
      if (sandik) {
        const k = document.createElement('span');
        k.className = 'sonuc-kazanc';
        k.innerHTML = KALP_BUYUK_SVG;
        k.append(sandik === 'bir-can' ? t('+1 can') : sandik === 'canlar-dolu' ? t('Canlar doldu') : t('{0} saat sınırsız can', SINIRSIZ_CAN_DK / 60));
        kaz.appendChild(k);
      }
      for (const id of yeniUrunler) {
        const u = URUNLER.find((x) => x.id === id);
        if (!u) continue;
        const k = document.createElement('span');
        k.className = 'sonuc-kazanc';
        k.innerHTML = `<img src="gorseller/urunler/${u.id}.webp" alt="" draggable="false">`;
        k.append(t('Yeni: {0}', u.ad));
        kaz.appendChild(k);
      }
      kutu.appendChild(kaz);
    }
    if (kazandi && no >= BOLUM_SAYISI && !sonsuz) {
      const durum = document.createElement('div');
      durum.className = 'son-durum';
      durum.textContent = HEPSI_BITTI_YAZISI;
      kutu.appendChild(durum);
    }

    // Düğmeler. Büyük düğme: kaybedince bugünkü "Tekrar Oyna"nın, kazanınca bugünkü "Devam Et"in işini yapar
    // (günlükte Takvim; etkinlikte sıradaki etkinlik bölümü ya da Etkinlik penceresi; son bölümde Bölümler).
    // Altında küçük düğmeler: kazanınca Tekrar, Ana sayfa, Bölümler; kaybedince ikinci yol, Ana sayfa, Ayrıntı.
    const takvim = () => {
      if (!gunluk) return;
      const { yil, ay } = tarihOku(gunluk);
      this.gunlukTakvimAc(yil, ay, gunluk);
    };
    const etkSurer = etk ? etkinlikBul(bugunTarih())?.id === etk.id : true;
    const tekrar = etk ? (etkSurer ? () => this.etkinlikBaslat(etk.sira) : null) : gunluk ? () => this.gunlukBaslat(gunluk) : sonsuz ? () => this.sonsuzBaslat() : () => this.bolumBaslat(no);
    const ad = sonsuz ? t('Aşama {0}', sonsuzOku().asama) : this.bolumAdi();
    const ayrintiOrt = document.createElement('div');
    ayrintiOrt.className = 'm2-kagit-ortu ayrinti-ortu gizli';
    ayrintiOrt.id = 'sonuc-ayrinti-kagit';
    ayrinti.ust.prepend(geriDugme('ayrinti-geri', () => ayrintiOrt.classList.add('gizli'), true));
    const ayrintiAc = () => ayrintiOrt.classList.remove('gizli');
    let buyuk: (renk: 'mor' | 'sari', id: string) => HTMLButtonElement;
    let kucukler: HTMLButtonElement[];
    if (kazandi) {
      const etkSonraki = etk ? etk.sira + 1 : 0;
      const etkDevam = !!etk && etkSurer && etkSonraki <= ETKINLIK_BOLUM_SAYISI && etkSonraki <= etkinlikKazanilan(etk.id) + 1;
      const sonBolum = !sonsuz && !gunluk && !etk && no >= BOLUM_SAYISI;
      buyuk = (renk, id) =>
        etk
          ? etkDevam && etkE
            ? buyukDugme(id, t('Sıradaki'), `${etkinlikAdi(etkE)} ${etkSonraki}/${ETKINLIK_BOLUM_SAYISI}`, renk, () => this.etkinlikBaslat(etkSonraki))
            : buyukDugme(id, '', t('Etkinlik'), renk, () => this.etkinlikAc())
          : gunluk
            ? buyukDugme(id, '', t('Takvim'), renk, takvim)
            : sonsuz
              ? buyukDugme(id, t('Sıradaki'), t('Aşama {0}', sonsuzOku().asama), renk, () => this.sonsuzBaslat())
              : sonBolum
                ? buyukDugme(id, '', t('Bölümler'), renk, () => this.listeAc('yerinde'))
                : buyukDugme(id, t('Sıradaki'), t('Bölüm {0}', no + 1), renk, () => this.bolumBaslat(no + 1));
      // Tekrar: numaralı bölümde ve günlükte aynı bölüm baştan (bugün de var). Etkinlikte yerinde Etkinlik penceresi;
      // sonsuzda kazanılan aşama yeniden oynanmaz (bugünkü kural), o düğme yok.
      kucukler = [];
      if (etk) {
        if (etkDevam) kucukler.push(kucukDugme('sonuc-yan', SIMGE.yildiz, t('Etkinlik'), () => this.etkinlikAc()));
      } else if (!sonsuz && tekrar) kucukler.push(kucukDugme('sonuc-yan', SIMGE.bastan, t('Tekrar'), tekrar));
      kucukler.push(
        kucukDugme('sonuc-ana-sayfa', SIMGE.ev, t('Ana sayfa'), () => this.anaSayfayaDon()),
        kucukDugme('sonuc-bolumler', SIMGE.bolumler, t('Bölümler'), () => this.listeAc('yerinde')),
      );
    } else {
      // Süresi biten etkinlikte tekrar yok: büyük düğme Etkinlik.
      buyuk = (renk, id) => (tekrar ? buyukDugme(id, t('Tekrar dene'), ad, renk, tekrar) : buyukDugme(id, '', t('Etkinlik'), renk, () => this.etkinlikAc()));
      const yan =
        etk && tekrar
          ? kucukDugme('sonuc-yan', SIMGE.yildiz, t('Etkinlik'), () => this.etkinlikAc())
          : gunluk
            ? kucukDugme('sonuc-yan', SIMGE.gunluk, t('Takvim'), takvim)
            : kucukDugme('sonuc-yan', SIMGE.bolumler, t('Bölümler'), () => this.listeAc('yerinde'));
      kucukler = [
        yan,
        kucukDugme('sonuc-ana-sayfa', SIMGE.ev, t('Ana sayfa'), () => this.anaSayfayaDon()),
        kucukDugme('sonuc-ayrinti', SIMGE.ayrinti, t('Ayrıntı'), ayrintiAc),
      ];
    }
    this.sonEl.className = 'son kayip-sahne' + (kazandi ? ' kazanc-sahne' : '');
    const ust = document.createElement('div');
    ust.className = 'kayip-ust';
    const canG = canGostergesi(false);
    canG.classList.add('m2-hap');
    const paraG = paraGostergesi();
    paraG.classList.add('m2-hap');
    ust.append(canG, paraG);
    baslik.classList.add('kayip-baslik');
    baslik.setAttribute('role', 'heading');
    // Başlığın altı: kaybedince tek cümle; kazanınca sayılara giden "Ayrıntı" yazı düğmesi (çizimde üç küçük düğme
    // Tekrar, Ana sayfa, Bölümler olduğu için Ayrıntı buraya geldi).
    let altYazi: HTMLElement;
    if (kazandi) {
      altYazi = yaziDugme('sonuc-ayrinti', t('Ayrıntı'), ayrintiAc);
      altYazi.classList.add('kazanc-ayrinti');
    } else {
      altYazi = document.createElement('div');
      altYazi.className = 'kayip-alt-yazi';
      altYazi.textContent = t('Bir daha deneyelim');
    }
    const ada = document.createElement('div');
    ada.className = 'kayip-ada';
    ada.setAttribute('aria-hidden', 'true');
    const adaResmi = document.createElement('img');
    adaResmi.src = kazandi ? ADA_SEVINEN_RESMI : ADA_SASKIN_RESMI;
    adaResmi.alt = '';
    adaResmi.draggable = false;
    resimGelmezseGizle(adaResmi);
    ada.appendChild(adaResmi);
    // Ayrıntı kâğıdı: sahnenin üstünde, alttan çıkar; sol üstteki ok ve telefonun geri tuşu kapatır.
    ayrinti.kagit.append(kutu, buyuk('mor', ''));
    ayrintiOrt.appendChild(ayrinti.kagit);
    const alt = document.createElement('div');
    alt.className = 'kayip-alt';
    const kucukSira = uclu(...kucukler);
    if (kucukler.length === 2) kucukSira.classList.add('iki');
    alt.append(buyuk('sari', kazandi ? 'sonuc-devam' : 'sonuc-tekrar'), kucukSira, imzaCiz());
    if (yildizSirasi) this.sonEl.append(ust, yildizSirasi, baslik, altYazi, ada, alt, ayrintiOrt);
    else this.sonEl.append(ust, baslik, altYazi, ada, alt, ayrintiOrt);
    this.canCiz();
    if (kazandi) this.konfeti();
    const oduller: (() => HTMLDivElement)[] = [];
    if (sandik) oduller.push(() => paraSatiri(this.sandikPenceresi(sandik, sandikYardimci, sandikCanYerine), sandikParasi));
    if (etkTema) oduller.push(() => this.temaOdulPenceresi(etkTema));
    if (seriOdulu) oduller.push(() => this.yardimciPenceresi(t('Seri ödülü!'), seriOdulu!));
    if (pulAyi) oduller.push(() => this.pulPenceresi(pulAyi, buyukPul));
    if (yeniUrunler.length > 0) oduller.push(() => this.yeniUrunPenceresi(yeniUrunler));
    for (const r of yeniRozetler) oduller.push(() => this.rozetPenceresi(r));
    for (const m of yeniKartlar) oduller.push(() => this.kartPenceresi(m));
    this.odulSirasi(oduller, true);
  }

  // Ödül pencereleri sırayla: "Tamam" deyince sıradaki gelir. İlki yıldızlardan sonra açılır.
  private odulSirasi(adimlar: (() => HTMLDivElement)[], gecikmeli: boolean, kap: HTMLElement = this.sonEl) {
    const ilk = adimlar.shift();
    if (!ilk) return;
    const ort = ilk();
    if (gecikmeli) ort.classList.add('gecikmeli');
    const tamam = ort.querySelector<HTMLButtonElement>('.odul-tamam');
    tamam?.addEventListener('click', () => {
      ort.remove();
      this.odulSirasi(adimlar, false, kap);
    });
    kap.appendChild(ort);
  }

  // Bir yardımcı kazanılınca: büyük simge ve ne olduğu.
  private yardimciPenceresi(baslik: string, y: Yardimci): HTMLDivElement {
    const ort = odulOrtusu('yardimci-odul', baslik);
    ort.dataset.yardim = y;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne yardim-odul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    const simge = document.createElement('div');
    simge.className = 'yardim-buyuk';
    simge.innerHTML = YARDIMCI_SVG[y];
    sahne.append(isik, simge);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = t('Yardımcı: {0}', YARDIMCI_ADLARI[y]);
    kutu.append(sahne, ad, odulTamam());
    return ort;
  }

  // Kalp simgeli basit ödül penceresi (günlük ödülde can ve sınırsız can).
  private canOdulPenceresi(yazi: string, simge: string): HTMLDivElement {
    const ort = odulOrtusu('can-odul', t('Günlük Ödül'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    const kalp = document.createElement('div');
    kalp.className = 'sandik-kalp gunluk-kalp';
    kalp.innerHTML = KALP_BUYUK_SVG;
    const sayi = document.createElement('span');
    sayi.textContent = simge;
    kalp.appendChild(sayi);
    sahne.append(isik, kalp);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = yazi;
    kutu.append(sahne, ad, odulTamam());
    return ort;
  }

  // Bugünün günlük ödülü bekliyor mu. Yeni oyuncu önce 0. bölümü oynar; günlük ödül ondan sonra başlar.
  private gunlukOdulBekliyor(): boolean {
    return ogreticiBittiMi() && gunlukBugun() !== null;
  }

  // Giriş ekranında, bugün alınmadıysa günde bir kez kendiliğinden açılır (Kemal, 29 Aralık 2026; tasarım belgesi 1.27;
  // 8 Aralık'taki "her dönüşte yeniden açılır" kuralının yerine). Kapatılırsa Günlük Bölüm takviminin üstünde bekler.
  private gunlukBak() {
    if (!this.gunlukOdulBekliyor() || gunlukAcildiMi()) return;
    gunlukAcildi();
    this.gunlukDugmesiCiz();
    this.gunlukOdulAc();
  }

  // Günlük ödül penceresi (Kemal: "7 günlük takvim").
  private gunlukOdulAc() {
    const sira = gunlukBugun();
    if (sira === null || this.kok.querySelector('#gunluk')) return;
    const ort = odulOrtusu('gunluk', t('Günlük Ödül'));
    ort.dataset.gun = String(sira + 1);
    const kutu = ort.firstElementChild as HTMLDivElement;
    kutu.classList.add('gunluk-kutu');
    // Kapatma (8 Aralık 2026): köşede ✕ ve pencerenin dışına dokunma. Ödül kaybolmaz; gün bitene kadar
    // Günlük Bölüm takviminin üstündeki satırdan alınır (29 Aralık 2026).
    // Geri tuşu da ✕ gibi kapatır ([data-geri]; ödül kaybolmaz).
    const kapat = () => ort.remove();
    const kapatD = kapatDugme('gunluk-kapat', kapat);
    kapatD.dataset.geri = '';
    kutu.appendChild(kapatD);
    ort.addEventListener('click', (e) => { if (e.target === ort) kapat(); });
    const izgara = document.createElement('div');
    izgara.className = 'gunluk-izgara';
    // Can hediye sınırındayken (6) bugünün "+1 can"ı yerine 1 yardımcı (Kemal, 16 Aralık 2026); takvimde bugünün
    // kutusu da yardımcı görünür, altında kısa not.
    const canYerineYardimci = GUNLUK_ODULLER[sira] === 'bir-can' && canDurumu().can >= HEDIYE_CAN_EN_COK;
    GUNLUK_ODULLER.forEach((o0, i) => {
      const o: GunlukOdul = i === sira && canYerineYardimci ? 'yardimci' : o0;
      const g = document.createElement('div');
      g.className = 'gunluk-gun' + (i < sira ? ' alindi' : i === sira ? ' bugun' : '') + (o === 'sandik' ? ' sandikli' : '');
      const ust = document.createElement('div');
      ust.className = 'gunluk-ad';
      ust.textContent = t('{0}. gün', i + 1);
      const simge = document.createElement('div');
      simge.className = 'gunluk-simge';
      simge.innerHTML = gunlukSimgesi(o);
      const alt = document.createElement('div');
      alt.className = 'gunluk-yazi';
      alt.textContent = GUNLUK_YAZISI[o];
      g.append(ust, simge, alt);
      if (i < sira) {
        const tik = document.createElement('span');
        tik.className = 'gunluk-tik';
        tik.textContent = '✓';
        g.appendChild(tik);
      }
      izgara.appendChild(g);
    });
    const not = document.createElement('div');
    not.className = 'odul-not';
    not.textContent = t('Her gün gir, ödül büyüsün. Bir gün atlarsan 1. güne dönülür.');
    if (canYerineYardimci) not.textContent = t('Canların dolu: bugün can yerine 1 yardımcı.') + ' ' + not.textContent;
    const al = odulTamam();
    al.textContent = t('Al');
    al.classList.add('gunluk-al');
    al.addEventListener('click', () => {
      ort.remove();
      gunlukAlindi(sira);
      // Günlük sayfası açıksa şeridi yenilenir ("Al" yerine ✓).
      this.kok.querySelector('.gunluk-serit')?.replaceWith(this.gunlukSeridi());
      this.gunlukDugmesiCiz();
      const kol = koleksiyon();
      kol.gunlukSeri = Math.max(kol.gunlukSeri, sira + 1);
      gunSerisiIsle(kol, bugunTarih()); // art arda gün rozeti (src/rozet.ts)
      koleksiyonKaydet();
      const para = GUNLUK_PARA + (sira === GUNLUK_ODULLER.length - 1 ? GUNLUK_7_PARA : 0);
      paraEkle(para);
      // Can bu arada sınırın altına indiyse can verilir; hâlâ sınırdaysa yardımcı (pencerede yazdığı gibi).
      const o = GUNLUK_ODULLER[sira] === 'bir-can' && canDurumu().can >= HEDIYE_CAN_EN_COK ? 'yardimci' : GUNLUK_ODULLER[sira];
      const pencere = this.gunlukOdulVer(o);
      const adimlar = [() => paraSatiri(pencere(), para), ...this.rozetBak().map((r) => () => this.rozetPenceresi(r))];
      this.odulSirasi(adimlar, false, this.kok);
      this.canCiz();
    });
    kutu.append(izgara, not, al);
    this.kok.appendChild(ort);
  }

  private gunlukOdulVer(o: GunlukOdul): () => HTMLDivElement {
    if (o === 'bir-can') {
      canEkle(1);
      return () => this.canOdulPenceresi(t('+1 can'), '+1');
    }
    if (o === 'sinirsiz') {
      sinirsizVer(GUNLUK_SINIRSIZ_DK);
      return () => this.canOdulPenceresi(t('{0} dakika sınırsız can', GUNLUK_SINIRSIZ_DK), '∞');
    }
    if (o === 'yardimci') {
      const y = rastgeleYardimci();
      yardimciEkle(y);
      return () => this.yardimciPenceresi(t('Günlük Ödül'), y);
    }
    const odul = sandikOdulSec(Math.random());
    const canYerine = this.sandikCanVer(odul);
    const y = rastgeleYardimci();
    yardimciEkle(y);
    const sp = sandikParaSec();
    paraEkle(sp);
    return () => paraSatiri(this.sandikPenceresi(odul, y, canYerine), sp);
  }

  // Sandıktan çıkan can ödülünü verir. Can hediye sınırındayken (6) "+1 can" boşa gitmesin: yerine 1 yardımcı
  // (Kemal, 17 Aralık 2026; günlük ödüldeki gibi, 0.93). Can yerine verilen yardımcıyı döndürür, yoksa null.
  private sandikCanVer(odul: SandikOdulu): Yardimci | null {
    if (odul === 'bir-can') {
      if (canDurumu().can >= HEDIYE_CAN_EN_COK) {
        const y = rastgeleYardimci();
        yardimciEkle(y);
        return y;
      }
      canEkle(1);
    } else if (odul === 'canlar-dolu') canlariDoldur();
    else sinirsizVer(SINIRSIZ_CAN_DK);
    return null;
  }

  // Açılmış ürünler (başlangıç ürünleri + kazanılmış hediyeler).
  private acikUrunler(): string[] {
    return [...BASLANGIC_URUNLERI, ...HEDIYE_SIRASI].filter((id) => {
      const hb = hediyeBolumu(id);
      return hb < 0 || (hb === 0 ? ogreticiBittiMi() : this.kayit.acik > hb);
    });
  }

  // Lokasyonu bitirilmiş mi (30 bölümün hepsi kazanıldı).
  private lokasyonBitti(m: number): boolean {
    for (let no = m * SAYFADA_BOLUM + 1; no <= (m + 1) * SAYFADA_BOLUM; no++) if ((this.kayit.yildizlar[no - 1] ?? 0) === 0) return false;
    return true;
  }

  // Lokasyon kartları (Kemal, 9 Kasım: "kartların bir mantığı olsun"; seçim "Lokasyon kartı + ödül"):
  // lokasyon bitince kartı açılır ve KART_PARASI verir. Kartta o lokasyonda kazanılan ürünler ve
  // yıldızı yazar; bütün yıldızlar toplanınca kart altın olur.
  private kartBak(): number[] {
    const k = koleksiyon();
    const yeni: number[] = [];
    for (let m = 0; m * SAYFADA_BOLUM < BOLUM_SAYISI; m++) {
      if (k.kartlar.includes(m) || !this.lokasyonBitti(m)) continue;
      k.kartlar.push(m);
      k.para += KART_PARASI;
      yeni.push(m);
    }
    if (yeni.length) koleksiyonKaydet();
    return yeni;
  }

  private kartCiz(m: number): HTMLDivElement {
    const acik = this.lokasyonBitti(m);
    const yildiz = mahalleYildizi(this.kayit.yildizlar, m);
    const enCok = SAYFADA_BOLUM * YILDIZ_ESIKLERI.length;
    const k = document.createElement('div');
    k.className = 'kartpostal' + (acik ? '' : ' kapali') + (acik && yildiz >= enCok ? ' altin' : '');
    k.dataset.durak = String(m);
    k.style.setProperty('--durak', LOKASYONLAR[m % LOKASYONLAR.length].renk);
    if (!acik) {
      k.innerHTML = '<span>?</span>';
      return k;
    }
    const ad = document.createElement('div');
    ad.className = 'kartpostal-ad';
    ad.textContent = MAHALLE_ADLARI[m];
    // Bu lokasyonda kazanılan ürünler (en çok 3; yoksa ilk dondurma).
    const urunler = HEDIYE_SIRASI.filter((id) => {
      const hb = hediyeBolumu(id);
      return hb >= m * SAYFADA_BOLUM && hb < (m + 1) * SAYFADA_BOLUM;
    });
    const urunSira = document.createElement('div');
    urunSira.className = 'kartpostal-urunler';
    for (const id of (urunler.length ? urunler : [BASLANGIC_URUNLERI[0]]).slice(0, 3)) {
      const u = document.createElement('div');
      u.className = 'kartpostal-urun';
      u.innerHTML = urunSimgesi(urunSirasi(id));
      urunSira.appendChild(u);
    }
    const y = document.createElement('div');
    y.className = 'kartpostal-yildiz';
    y.textContent = `★ ${yildiz}/${enCok}`;
    k.append(urunSira, ad, y);
    return k;
  }

  private kartPenceresi(m: number): HTMLDivElement {
    const ort = odulOrtusu('kart-odul', t('Yeni kart!'));
    ort.dataset.kart = String(m);
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    const kart = this.kartCiz(m);
    kart.classList.add('kart-buyuk');
    sahne.append(isik, kart);
    const not = document.createElement('div');
    not.className = 'odul-not rozet-odul-not';
    not.innerHTML = `${PARA_SVG}<span>+${KART_PARASI}</span>`;
    kutu.append(sahne, not, odulTamam());
    return ort;
  }

  // Oyundaki bütün ürünlerin sayısı ("Bütün ürünleri aç" rozetinin hedefi; yeni ürün eklenince kendiliğinden büyür).
  private toplamUrun(): number {
    return BASLANGIC_URUNLERI.length + HEDIYE_SIRASI.length;
  }

  // Rozet sayaçları (2.0.0; src/rozet.ts): her konunun bugünkü sayısı.
  private rozetSayaclari(): RozetSayaclari {
    const k = koleksiyon();
    return {
      bolum: this.kayit.yildizlar.filter((y) => y > 0).length,
      musteri: k.musteri,
      yildiz: this.kayit.yildizlar.filter((y) => y >= 3).length,
      ustuste: k.enUzunSeri,
      urun: this.acikUrunler().length,
      urunToplam: this.toplamUrun(),
      gun: k.gunSerisiEnCok,
      temiz: k.temizBolum,
      etkinlik: tamamlananEtkinlikSayisi(),
    };
  }

  // Rozetler (2.0.0: 24 rozet): sayısı dolmuş, henüz alınmamış rozetleri verir, ödülünü işler, döndürür.
  // Alınmış rozetin ödülü ikinci kez verilmez (eski oyuncunun karşılığı olan rozetleri kayıtta açık gelir).
  private rozetBak(): string[] {
    const k = koleksiyon();
    const yeni = yeniKazanilanlar(k.rozetler, this.rozetSayaclari());
    for (const id of yeni) {
      const odul = rozetOdulu(id);
      k.rozetler.push(id);
      k.para += odul.para;
      if (odul.yardimci) yardimciEkle(rastgeleYardimci());
      if (odul.can) canEkle(1);
    }
    if (yeni.length) koleksiyonKaydet();
    return yeni;
  }

  // Rozetin adı ve ödül satırı (yeni 24 rozet ve eski oyuncuda kalan iki eski rozet).
  private rozetYazisi(id: string): { ad: string; odul: string } {
    if (!yeniRozetMi(id)) return { ad: ESKI_ROZETLER.find((x) => x.id === id)?.ad ?? '', odul: '' };
    const o = rozetOdulu(id);
    const parcalar = [`+${o.para}`];
    if (o.yardimci) parcalar.push(t('Yardımcı'));
    if (o.can) parcalar.push(t('+1 can'));
    return { ad: rozetAdi(id, this.toplamUrun()), odul: parcalar.join(' · ') };
  }

  private rozetPenceresi(id: string): HTMLDivElement {
    const r = this.rozetYazisi(id);
    const ort = odulOrtusu('rozet-odul', t('Rozet!'));
    ort.classList.add('m2-odul');
    ort.dataset.rozet = id;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    const rozet = rozetCiz(id, true);
    rozet.classList.add('rozet-buyuk');
    sahne.append(isik, rozet);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = r.ad;
    const not = document.createElement('div');
    not.className = 'odul-not rozet-odul-not';
    if (r.odul) not.innerHTML = `${PARA_SVG}<span>${r.odul}</span>`;
    kutu.append(sahne, ad, not, odulTamam());
    return ort;
  }

  // Rozete dokununca: adı (ne yapınca kazanılır), ödülü ve alındı mı.
  private rozetBilgi(id: string, alindi: boolean) {
    this.kok.querySelector('#rozet-bilgi')?.remove();
    const r = this.rozetYazisi(id);
    const ort = odulOrtusu('rozet-bilgi', alindi ? t('Alındı') : t('Kilitli'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne';
    const rozet = rozetCiz(id, alindi);
    rozet.classList.add('rozet-buyuk');
    sahne.appendChild(rozet);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = r.ad;
    const not = document.createElement('div');
    not.className = 'odul-not rozet-odul-not';
    if (r.odul) not.innerHTML = `${PARA_SVG}<span>${r.odul}</span>`;
    const tamam = odulTamam();
    tamam.addEventListener('click', () => ort.remove());
    ort.addEventListener('click', (e) => { if (e.target === ort) ort.remove(); });
    kutu.append(sahne, ad, not, tamam);
    this.kok.appendChild(ort);
  }

  // Sahip olunan ama mağazada satılmayan temalar: önce eski temalar (1.0.x), sonra etkinlik temaları.
  private ozelTemalar(): Tema[] {
    const sahip = koleksiyon().temalar;
    return [...ESKI_TEMALAR.filter((x) => sahip.includes(x)), ...ETKINLIK_TEMALARI.map((x) => x.id).filter((x) => sahip.includes(x))];
  }

  // Albüm (Kemal, 9 Kasım): sekmeler Ürünler · Rozetler · Kartpostallar. Açılmamış ürünler
  // yalnız "?" (Kemal: "kaçıncı bölümde açılacakları yazmasın, sürpriz olsun").
  private albumAc(sekme: AlbumSekmesi = 'urun') {
    const eskiAlbum = this.kok.querySelector('#album');
    // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Sayfa kalıbı. Sayaç başlığın sağında, sekmeler hap biçiminde.
    const sayfa = sayfaKur('album', t('Albüm'), 'album-kapat', () => sayfa.ort.remove());
    const { ort, govde: kutu } = sayfa;
    ort.classList.add('album-ortu');
    sayfa.kutu.classList.add('album-kutu');
    // Pullar (tasarım belgesi 0.49): pul koleksiyonu, Albüm'ün dördüncü sekmesi (src/pul/).
    // Temalar (2.0.0): yalnız mağazada satılmayan bir teması olanda (eski temalar, etkinlik temaları) görünür.
    const ozelTemalar = this.ozelTemalar();
    if (sekme === 'tema' && !ozelTemalar.length) sekme = 'urun';
    const sekmeListesi: [AlbumSekmesi, string][] = [['urun', t('Ürünler')], ['rozet', t('Rozetler')], ['kart', t('Kartlar')], ['pul', t('Pullar')]];
    if (ozelTemalar.length) sekmeListesi.push(['tema', t('Temalar')]);
    const sekmeSira = sekmeler<AlbumSekmesi>(
      sekmeListesi,
      sekme,
      (s2) => this.albumAc(s2),
    );
    if (sekme === 'pul') {
      const p = pulSayfasiCiz(kazanilanAylar(), buAy());
      const sayac = document.createElement('div');
      sayac.className = 'album-sayac';
      sayac.textContent = `${p.kazanilan} / ${p.toplam}`;
      sayfa.sag.appendChild(sayac);
      kutu.append(sekmeSira, p.el);
      pencereYerlestir(this.kok, ort, eskiAlbum);
      return;
    }
    if (sekme === 'tema') {
      const izgara = document.createElement('div');
      izgara.className = 'album-izgara magaza-izgara album-temalar';
      const k = koleksiyon();
      for (const id of ozelTemalar) {
        const et = etkinlikTemasi(id);
        const ornek = document.createElement('div');
        ornek.className = 'tema-ornek';
        ornek.dataset.tema = id;
        if (et) ornekBoya(ornek, et);
        const secili = k.tema === id;
        const kart = document.createElement('div');
        kart.className = 'album-urun magaza-urun' + (secili ? ' secili' : '') + (et ? ' etkinlik-temasi' : '');
        kart.dataset.temaKarti = id;
        const ad = document.createElement('div');
        ad.className = 'album-ad';
        ad.textContent = et ? et.ad : TEMA_ADLARI[id];
        const d = document.createElement('button');
        d.className = 'magaza-al' + (secili ? ' kapali' : '');
        d.innerHTML = `<span>${secili ? t('Seçili') : t('Seç')}</span>`;
        if (secili) d.disabled = true;
        else d.addEventListener('click', () => this.temaSec(id, () => this.albumAc('tema')));
        kart.append(ornek, ad, d);
        izgara.appendChild(kart);
      }
      kutu.append(sekmeSira, izgara);
      pencereYerlestir(this.kok, ort, eskiAlbum);
      return;
    }
    const izgara = document.createElement('div');
    izgara.className = 'album-izgara' + (sekme === 'kart' ? ' kart-izgara' : '');
    const sayac = document.createElement('div');
    sayac.className = 'album-sayac';
    let acikSayi = 0;
    let toplam = 0;
    if (sekme === 'urun') {
      const acik = new Set(this.acikUrunler());
      for (const id of [...BASLANGIC_URUNLERI, ...HEDIYE_SIRASI]) {
        toplam++;
        const a = acik.has(id);
        if (a) acikSayi++;
        const k = document.createElement('div');
        k.className = 'album-urun' + (a ? '' : ' kapali');
        k.dataset.urun = id;
        const simge = document.createElement('div');
        simge.className = 'album-simge';
        const ad = document.createElement('div');
        ad.className = 'album-ad';
        if (a) {
          simge.innerHTML = urunSimgesi(urunSirasi(id));
          ad.textContent = URUNLER[urunSirasi(id)].ad;
        } else {
          simge.textContent = '?';
          ad.textContent = '?';
        }
        k.append(simge, ad);
        izgara.appendChild(k);
      }
    } else if (sekme === 'rozet') {
      const alinan = koleksiyon().rozetler;
      // 24 rozet: her satır bir konu, soldan sağa bronz, gümüş, altın. Karşılığı olmayan iki eski rozet yalnız kazanmış
      // olanda, en altta; sayaca girmez.
      const liste = [...YENI_ROZETLER.map((r) => r.id), ...KARSILIKSIZ_ESKI_ROZETLER.filter((id) => alinan.includes(id))];
      for (const id of liste) {
        const r = { id, ad: this.rozetYazisi(id).ad };
        const a = alinan.includes(r.id);
        if (yeniRozetMi(id)) {
          toplam++;
          if (a) acikSayi++;
        }
        // Yalnız simge; dokununca açıklaması (Kemal, 9 Kasım: "üzerine basıldığında açıklamaları görünsün").
        const k = document.createElement('button');
        k.className = 'album-urun album-rozet' + (a ? '' : ' kapali');
        k.dataset.rozet = r.id;
        k.setAttribute('aria-label', r.ad);
        const simge = document.createElement('div');
        simge.className = 'album-simge';
        simge.appendChild(rozetCiz(r.id, a));
        k.appendChild(simge);
        k.addEventListener('click', () => this.rozetBilgi(r.id, a));
        izgara.appendChild(k);
      }
    } else {
      for (let m = 0; m * SAYFADA_BOLUM < BOLUM_SAYISI; m++) {
        toplam++;
        if (this.lokasyonBitti(m)) acikSayi++;
        izgara.appendChild(this.kartCiz(m));
      }
    }
    sayac.textContent = `${acikSayi} / ${toplam}`;
    sayfa.sag.appendChild(sayac);
    kutu.append(sekmeSira, izgara);
    pencereYerlestir(this.kok, ort, eskiAlbum);
    // Kartlar sığmıyorsa (küçük telefon) ızgaranın alt kenarı solar: devamı olduğu görünür (stil.css).
    if (sekme === 'kart') izgara.classList.toggle('kayiyor', izgara.scrollHeight > izgara.clientHeight + 1);
  }

  // ---------- Günlük bölüm (tasarım belgesi 0.55; Kemal, 1 Aralık 2026) ----------

  // Giriş ekranındaki düğme: bugün kazanıldıysa yazının önünde küçük yıldız.
  // ---------- Aylık tema ve etkinlik (tasarım belgesi 0.63; Kemal, 5 Aralık 2026) ----------

  // Görünüş: seçili renk (Krem, Mor, Koyu mor) ya da sahibinin Albüm'den seçtiği eski tema. Başlangıç rengi (Krem) ya da
  // eski başlangıç teması ("Dükkân") seçiliyse ayın teması (etkinlik ayında etkinliğin teması); etkinlikten kazanılan
  // tema seçiliyse onun görünüşü. Yalnız görünüm, oynanış aynı. Tentenin çizgileri seçili rengindir, ay teması değiştirmez.
  private temaUygula() {
    const tema = koleksiyon().tema;
    this.kok.dataset.tema = tema;
    const et = etkinlikTemasi(tema);
    // Etkinlik bölümünde ve etkinlik günündeki günlük bölümde etkinliğin teması; giriş ekranında ve öbür
    // bölümlerde ayın teması (bütün ay).
    const ayin = this.girisAcik ? null : this.oyunGorunusu;
    const g: AyGorunusu | null = et ? { anahtar: et.id, sus: et.sus, renk: et.renk } : AY_TEMALI.includes(tema) ? ayin ?? ayGorunusu(bugunTarih()) : null;
    gorunusUygula(this.kok, g);
    // Kar süsü giriş ekranında gösterilmez (Kemal, 9 Aralık 2026: kar tanesine benzemiyordu; tasarım belgesi 0.72).
    // Oyun ekranının deseninde ve etkinlik düğmesinde kalır.
    if (this.girisSusEl) this.girisSusEl.innerHTML = g && g.sus !== 'kar' ? susSvg(g, 64) : '';
  }

  // Giriş ekranındaki etkinlik düğmesi: yalnız etkinlik ayında. Dizi bittiyse yazının önünde küçük yıldız.
  private etkinlikDugmesiCiz() {
    const el = this.etkinlikDugmeEl;
    if (!el) return;
    const bugun = bugunTarih();
    const e = etkinlikBul(bugun);
    el.classList.toggle('gizli', !e);
    this.girisEl.classList.toggle('etkinlik-ayi', !!e);
    this.girisEl.dataset.arkaPlan = arkaPlanSec(bugun, e?.tur);
    el.textContent = '';
    if (!e) return;
    const g = etkinlikGorunusu(e);
    el.insertAdjacentHTML('afterbegin', susSvg(g, 24));
    if (etkinlikBittiMi(e.id)) {
      const y = document.createElement('span');
      y.className = 'gunluk-dugme-yildiz';
      y.textContent = '★';
      el.appendChild(y);
    }
    // 2.0.0: rozet etkinliğin adını yazar (takvimdeki günün adı; etkinlik.ts).
    const ad = document.createElement('span');
    ad.className = 'giris-etkinlik-ad';
    ad.textContent = etkinlikAdi(e);
    el.appendChild(ad);
    el.setAttribute('aria-label', `${t('Etkinlik')}: ${etkinlikAdi(e)}`);
  }

  // Etkinlik penceresi: etkinliğin adı (takvimdeki gün), ürünü, bölüm kutuları (kazanılan yıldızlı,
  // sıradaki sarı, sonrakiler kilitli), ödül ve "Oyna". Geri sayım, "kaçırma" dili yok (sakin oyun).
  private etkinlikAc() {
    const e = etkinlikBul(bugunTarih());
    const eski = this.kok.querySelector('#etkinlik');
    if (!e) {
      eski?.remove();
      this.anaSayfayaDon();
      return;
    }
    const ort = odulOrtusu('etkinlik', etkinlikAdi(e));
    ort.dataset.etkinlik = e.id;
    const kutu = ort.firstElementChild as HTMLDivElement;
    kutu.classList.add('etkinlik-kutu');
    kutu.appendChild(kapatDugme('etkinlik-kapat', () => ort.remove()));
    const g = etkinlikGorunusu(e);
    const urun = URUNLER.find((u) => u.id === e.urun);
    // Üst: süs, etkinliğin ürünü ve kısa açıklama.
    const ust = document.createElement('div');
    ust.className = 'etkinlik-ust';
    const sus = document.createElement('div');
    sus.className = 'etkinlik-sus';
    sus.innerHTML = susSvg(g, 34);
    const resim = document.createElement('img');
    resim.className = 'etkinlik-urun';
    resim.src = `gorseller/urunler/${e.urun}.webp`;
    resim.alt = '';
    resim.draggable = false;
    const yazi = document.createElement('div');
    yazi.className = 'etkinlik-yazi';
    const ad = document.createElement('strong');
    ad.textContent = urun?.ad ?? '';
    const not = document.createElement('span');
    not.textContent = t('{0} – {1} açık. Her bölümde bu ürün gelir.', kisaTarih(e.baslangic), kisaTarih(e.bitis));
    yazi.append(ad, not);
    ust.append(sus, resim, yazi);
    // Bölüm kutuları.
    const kazanilan = etkinlikKazanilan(e.id);
    const kutular = document.createElement('div');
    kutular.className = 'etkinlik-bolumler';
    for (let i = 1; i <= ETKINLIK_BOLUM_SAYISI; i++) {
      const d = document.createElement('button');
      const durum = i <= kazanilan ? 'kazanildi' : i === kazanilan + 1 ? 'siradaki' : 'kilitli';
      d.className = `etkinlik-bolum ${durum}`;
      d.dataset.sira = String(i);
      const kilitli = durum === 'kilitli';
      d.disabled = kilitli;
      d.setAttribute('aria-label', kilitli ? t('Bölüm {0}, kilitli', i) : t('Bölüm {0}', i));
      d.innerHTML = kilitli ? KILIT_SVG : `<b>${i}</b>${durum === 'kazanildi' ? '<span>★</span>' : ''}`;
      if (!kilitli) d.addEventListener('click', () => this.etkinlikBaslat(i));
      kutular.appendChild(d);
    }
    // Ödül: sandık ve etkinliğin teması (adı Kemal'in, 5 Aralık 2026).
    const et = etkinlikTemasi(e.tema);
    const odul = document.createElement('div');
    odul.className = 'etkinlik-odul';
    const odulBaslik = document.createElement('span');
    odulBaslik.className = 'etkinlik-odul-baslik';
    odulBaslik.textContent = kazanilan >= ETKINLIK_BOLUM_SAYISI ? t('Ödül alındı') : t('Son bölümün ödülü');
    const sandik = document.createElement('img');
    sandik.className = 'etkinlik-sandik';
    sandik.src = SANDIK_RESMI;
    sandik.alt = '';
    sandik.draggable = false;
    const ornek = document.createElement('div');
    ornek.className = 'tema-ornek etkinlik-tema-ornek';
    if (et) ornekBoya(ornek, et, 22);
    const temaAd = document.createElement('span');
    temaAd.className = 'etkinlik-tema-ad';
    temaAd.textContent = et?.ad ?? '';
    odul.append(odulBaslik, sandik, ornek, temaAd);
    kutu.append(ust, kutular, odul);
    if (this.acikUrunler().length < GUNLUK_CESIT) {
      const n = document.createElement('p');
      n.className = 'takvim-not';
      n.textContent = t('{0} ürün açılınca oynanır.', GUNLUK_CESIT);
      kutu.appendChild(n);
    } else if (kazanilan < ETKINLIK_BOLUM_SAYISI) {
      const oyna = document.createElement('button');
      oyna.className = 'dugme yesil ikonlu';
      oyna.id = 'etkinlik-oyna';
      oyna.innerHTML = ILERI_SVG;
      oyna.append(t('Oyna'));
      oyna.addEventListener('click', () => this.etkinlikBaslat(kazanilan + 1));
      kutu.appendChild(oyna);
    } else {
      const n = document.createElement('div');
      n.className = 'odul-not';
      n.textContent = t('Etkinlik tamam. Bölümleri yeniden oynayabilirsin.');
      kutu.appendChild(n);
    }
    pencereYerlestir(this.kok, ort, eski);
  }

  // Etkinliğin teması kazanılınca: tema örneği ve adı; mağazadan seçilir.
  private temaOdulPenceresi(id: string): HTMLDivElement {
    const ort = odulOrtusu('tema-odul', t('Yeni tema!'));
    ort.dataset.tema = id;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const et = etkinlikTemasi(id);
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    const ornek = document.createElement('div');
    ornek.className = 'tema-ornek tema-odul-ornek';
    if (et) ornekBoya(ornek, et);
    sahne.append(isik, ornek);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = et?.ad ?? '';
    const not = document.createElement('div');
    not.className = 'odul-not';
    not.textContent = t('Albüm → Temalar\'dan seçebilirsin.');
    kutu.append(sahne, ad, not, odulTamam());
    return ort;
  }

  private gunlukDugmesiCiz() {
    const el = this.gunlukDugmeEl;
    if (!el) return;
    // 2.0.0: küçük düğme (simge ve "Günlük"); bugün kazanıldıysa köşede yıldız, ödül bekliyorsa hediye işareti.
    el.querySelectorAll('.gunluk-dugme-yildiz, .gunluk-dugme-odul').forEach((x) => x.remove());
    if (gunlukYildizlar().includes(bugunTarih())) {
      const y = document.createElement('span');
      y.className = 'gunluk-dugme-yildiz';
      y.textContent = '★';
      el.appendChild(y);
    }
    // Günlük Ödül alınmadıysa köşede Bölümler'deki hediye işareti (29 Aralık 2026; tasarım belgesi 1.27).
    if (this.gunlukOdulBekliyor()) {
      const h = document.createElement('span');
      h.className = 'bolum-kutu-rozet surpriz gunluk-dugme-odul';
      h.setAttribute('aria-hidden', 'true');
      h.textContent = '?';
      el.appendChild(h);
    }
  }

  // Takvim penceresi (kart oyunundaki günlük mücadelenin DOM hâli): ay ve yıldız sayısı, önceki /
  // sonraki ay okları (geri en çok Ekim 2026), Pazartesi'den başlayan ızgara; altta seçili gün ve
  // "Oyna", en altta ayın pulu. Kazanılan gün yıldızlı, bugün vurgulu, gelecek günler soluk ve kapalı.
  private gunlukTakvimAc(yil?: number, ay?: number, secili?: string) {
    const bugun = bugunTarih();
    const b = tarihOku(bugun);
    if (!secili || !oynanabilirMi(secili, bugun)) secili = bugun;
    if (yil === undefined || ay === undefined) ({ yil, ay } = tarihOku(secili));
    const gun = secili;
    const eski = this.kok.querySelector('#gunluk-bolum');
    // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Sayfa kalıbı. Üstte Günlük Ödül şeridi, ortada takvim, altta büyük "Oyna".
    const sayfa = sayfaKur('gunluk-bolum', t('Günlük'), 'gunluk-bolum-kapat', () => sayfa.ort.remove());
    const { ort, govde: kutu } = sayfa;
    kutu.classList.add('takvim-kutu');
    const yildizlar = gunlukYildizlar();
    const git = (a: { yil: number; ay: number }) => this.gunlukTakvimAc(a.yil, a.ay, gun);
    // Üst: önceki ay, ayın adı ve yıldız sayısı, sonraki ay.
    const ust = document.createElement('div');
    ust.className = 'takvim-ust';
    const ok = (geri: boolean, acik: boolean, is: () => void) => {
      const d = document.createElement('button');
      d.className = 'takvim-ok';
      d.id = geri ? 'takvim-geri' : 'takvim-ileri';
      d.disabled = !acik;
      d.setAttribute('aria-label', geri ? t('Önceki ay') : t('Sonraki ay'));
      d.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${geri ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5'}"/></svg>`;
      d.addEventListener('click', is);
      return d;
    };
    const baslik = document.createElement('div');
    baslik.className = 'takvim-baslik';
    const ayYazi = document.createElement('strong');
    ayYazi.textContent = `${ayAdi(ay)} ${yil}`;
    const sayi = document.createElement('span');
    sayi.className = 'takvim-sayi';
    sayi.textContent = `${aydakiYildizlar(yildizlar, yil, ay)} / ${ayinGunSayisi(yil, ay)}`;
    sayi.setAttribute('aria-label', `★ ${sayi.textContent}`);
    baslik.append(ayYazi);
    const sonAyda = yil > b.yil || (yil === b.yil && ay >= b.ay);
    ust.append(ok(true, oncekiAyaGidilirMi(yil, ay), () => git(oncekiAy(yil!, ay!))), baslik, ok(false, !sonAyda, () => git(sonrakiAy(yil!, ay!))), sayi);
    // Izgara: haftanın günleri, sonra günler.
    const izgara = document.createElement('div');
    izgara.className = 'takvim-izgara';
    for (const g of GUN_KISA) {
      const e = document.createElement('span');
      e.className = 'takvim-gun-adi';
      e.textContent = t(g);
      izgara.appendChild(e);
    }
    for (const h of takvimHucreleri(yil, ay)) {
      if (h === null) {
        izgara.appendChild(document.createElement('span')).className = 'takvim-bos';
        continue;
      }
      const tarih = tarihYaz(yil, ay, h);
      const d = gunDurumu(tarih, bugun);
      const yildiz = yildizlar.includes(tarih);
      const g = document.createElement('button');
      g.className = ['takvim-gun', d, yildiz ? 'yildizli' : '', tarih === gun ? 'secili' : '', etkinlikBul(tarih) ? 'etkinlik-gunu' : ''].filter(Boolean).join(' ');
      g.dataset.tarih = tarih;
      g.disabled = d === 'gelecek';
      g.setAttribute('aria-label', uzunTarih(tarih));
      g.textContent = yildiz ? '★' : String(h);
      g.addEventListener('click', () => this.gunlukTakvimAc(yil, ay, tarih));
      izgara.appendChild(g);
    }
    // Seçili gün: tarih, durum ve "Oyna" (kazanılmışsa "Tekrar oyna").
    const secim = document.createElement('div');
    secim.className = 'takvim-secim';
    const secimUst = document.createElement('div');
    secimUst.className = 'takvim-secim-ust';
    const kazanildi = yildizlar.includes(gun);
    if (kazanildi || gun === bugun) {
      const r = document.createElement('small');
      r.className = 'takvim-rozet';
      r.textContent = kazanildi ? `★ ${t('Kazanıldı')}` : t('Bugün');
      secimUst.appendChild(r);
    }
    // Etkinlik ayındaki gün (tasarım belgesi 0.63): günün bölümü etkinlik bölümü, etkinliğin ürünüyle.
    const gunEtkinlik = etkinlikBul(gun);
    if (gunEtkinlik) {
      const r = document.createElement('small');
      r.className = 'takvim-rozet takvim-etkinlik';
      r.title = etkinlikAdi(gunEtkinlik);
      r.innerHTML = `<img src="gorseller/urunler/${gunEtkinlik.urun}.webp" alt="" draggable="false">`;
      r.append(t('Etkinlik'));
      secimUst.appendChild(r);
    }
    if (this.acikUrunler().length < GUNLUK_CESIT) {
      const not = document.createElement('p');
      not.className = 'takvim-not';
      not.textContent = t('{0} ürün açılınca oynanır.', GUNLUK_CESIT);
      secim.appendChild(not);
    } else {
      // Büyük düğme: üstte "Oyna" (kazanılmış günde "Tekrar oyna"), altında seçili gün.
      sayfa.alt.appendChild(buyukDugme('gunluk-oyna', kazanildi ? t('Tekrar oyna') : t('Oyna'), kisaTarih(gun), 'mor', () => this.gunlukBaslat(gun)));
    }
    // Ayın pulu: ay tamamsa resmiyle; değilse soluk (kenar net, resim siluet; 1 Aralık 2026) ve nasıl geldiği.
    // Pul koleksiyonu 2027 Ocak'tan başlar (Kemal, 7 Aralık 2026); önceki aylarda pul kutusu yok.
    const ayAnahtar = tarihYaz(yil, ay, 1).slice(0, 7);
    const pulVar = ayAnahtar >= PUL_BASLANGIC;
    const tamam = ayTamamMi(yildizlar, yil, ay);
    const pul = document.createElement('div');
    pul.className = 'takvim-pul';
    pul.appendChild(pulCiz(ayAnahtar, tamam ? 'kazanildi' : 'eksik', false, `${ayAdi(ay)} ${yil}`, { onizleme: true, acilabilir: true }));
    const pulYazi = document.createElement('span');
    pulYazi.textContent = tamam
      ? ceyrekTamamMi(tamamlananAylar(yildizlar), ayAnahtar)
        ? t('Ayın pulu ve büyük pul kazanıldı.')
        : t('Ayın pulu kazanıldı.')
      : t('Ayın bütün günlerini kazan, ayın pulu gelsin.');
    pul.appendChild(pulYazi);
    // Günlük Ödül şeridi (2.0.0; önceden takvimin üstündeki "Al" satırı): yedi günün dizisi, bugünün ödülü sarı.
    // Alınmadıysa şeride ya da "Al"a dokununca Günlük Ödül penceresi açılır; alınınca şerit kalır, "Al" yerine ✓ gelir.
    // Yeni oyuncuda (0. bölüm bitmeden) şerit yok: günlük ödül ondan sonra başlar.
    if (ogreticiBittiMi()) kutu.appendChild(this.gunlukSeridi());
    kutu.append(ust, izgara);
    if (pulVar) kutu.appendChild(pul);
    // Seçili günün rozetleri (Bugün, Kazanıldı, Etkinlik) ve varsa "ürün açılınca oynanır" notu büyük düğmenin üstünde.
    if (secimUst.childElementCount > 0) secim.prepend(secimUst);
    if (secim.childElementCount > 0) sayfa.alt.prepend(secim);
    pencereYerlestir(this.kok, ort, eski);
  }

  // Günlük sayfasının üstündeki ödül şeridi.
  private gunlukSeridi(): HTMLElement {
    const bekleyen = gunlukBugun();
    const sira = bekleyen ?? gunlukSonSira() ?? -1;
    const bekliyor = bekleyen !== null;
    const serit = document.createElement(bekliyor ? 'button' : 'div');
    serit.className = 'gunluk-serit' + (bekliyor ? ' bekliyor' : '');
    if (bekliyor) serit.id = 'takvim-odul';
    const ust = document.createElement('div');
    ust.className = 'gunluk-serit-ust';
    const ad = document.createElement('strong');
    // Can hediye sınırındayken bugünün "+1 can"ı yerine 1 yardımcı (Kemal, 16 Aralık 2026): şerit de öyle yazar.
    const o: GunlukOdul | null = sira < 0 ? null : bekliyor && GUNLUK_ODULLER[sira] === 'bir-can' && canDurumu().can >= HEDIYE_CAN_EN_COK ? 'yardimci' : GUNLUK_ODULLER[sira];
    ad.textContent = o ? t('{0}. gün ödülü: {1}', sira + 1, GUNLUK_YAZISI[o].toLocaleLowerCase(dilEtiketi())) : t('Günlük Ödül');
    ust.appendChild(ad);
    if (bekliyor) {
      const al = document.createElement('span');
      al.className = 'gunluk-serit-al';
      al.id = 'takvim-odul-al';
      al.textContent = t('Al');
      ust.appendChild(al);
      serit.addEventListener('click', () => this.gunlukOdulAc());
    } else if (sira >= 0) {
      const tik = document.createElement('span');
      tik.className = 'gunluk-serit-tik';
      tik.textContent = '✓';
      tik.setAttribute('aria-label', t('Alındı'));
      ust.appendChild(tik);
    }
    const gunler = document.createElement('div');
    gunler.className = 'gunluk-serit-gunler';
    GUNLUK_ODULLER.forEach((_, i) => {
      const g = document.createElement('span');
      g.className = 'gunluk-serit-gun' + (bekliyor ? (i < sira ? ' alindi' : i === sira ? ' bugun' : '') : i <= sira ? ' alindi' : '');
      g.textContent = String(i + 1);
      gunler.appendChild(g);
    });
    serit.append(ust, gunler);
    return serit;
  }

  // Ay tamamlanınca: ayın pulu; çeyrek de tamamsa yanında büyük pul. Pullar soluktan renkliye açılır (src/pul/acilis.ts).
  private pulPenceresi(ay: string, buyuk: boolean): HTMLDivElement {
    const ort = odulOrtusu('pul-odul', buyuk ? t('Büyük pul!') : t('Ayın pulu!'));
    const kutu = ort.firstElementChild as HTMLDivElement;
    const yil = Number(ay.slice(0, 4));
    const ayNo = Number(ay.slice(5, 7));
    const sahne = document.createElement('div');
    sahne.className = 'odul-sahne pul-sahne';
    const isik = document.createElement('div');
    isik.className = 'odul-isik';
    sahne.append(isik, pulCiz(ay, 'kazanildi', false, `${ayAdi(ayNo)} ${yil}`, { acilis: true }));
    if (buyuk) sahne.appendChild(pulCiz(ceyrekAnahtari(yil, ayinCeyregi(ayNo)), 'kazanildi', true, t('Büyük pul'), { acilis: true }));
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = `${ayAdi(ayNo)} ${yil}`;
    const not = document.createElement('div');
    not.className = 'odul-not';
    not.textContent = buyuk ? t('Çeyreğin üç pulu tamam.') : t('Ayın bütün günleri kazanıldı.');
    kutu.append(sahne, ad, not, odulTamam());
    return ort;
  }

  // Mağaza (Kemal, 9 Kasım): renkler (2.0.0: Krem, Mor, Koyu mor), kızın kostümleri, yardımcılar, can.
  // Eski temalar ve etkinlikten kazanılan temalar satılmaz; sahibi Albüm → Temalar'dan seçer.
  // Kaplamalar (ürün, müşteri, oyun teması) sonraya; oyuncu görmez (Kemal: "yalnızca biz bilelim").
  // `uyari`: pencere açılınca altında kısa uyarı (satın alınca "Alındı."; Kemal, 16 Aralık 2026).
  private magazaAc(sekme: 'tema' | 'kostum' | 'yardim' = 'tema', uyari = '') {
    const eskiMagaza = this.kok.querySelector('#magaza');
    // 2.0.0 ekran düzeni (tasarım belgesi 2.00): Sayfa kalıbı. Para başlığın sağında; reklamla para altta büyük düğme.
    // Satılanlar, fiyatlar, reklam kuralı ve günlük sınırlar aynı.
    const sayfa = sayfaKur('magaza', t('Mağaza'), 'magaza-kapat', () => sayfa.ort.remove());
    const { ort, govde: kutu } = sayfa;
    ort.classList.add('album-ortu');
    sayfa.kutu.classList.add('album-kutu', 'magaza-kutu');
    const sekmeSira = sekmeler<'tema' | 'kostum' | 'yardim'>(
      [['tema', t('Renkler')], ['kostum', t('Kostüm')], ['yardim', t('Yardım')]],
      sekme,
      (s2) => this.magazaAc(s2),
    );
    const paraG = paraGostergesi();
    paraG.classList.add('m2-hap');
    sayfa.sag.appendChild(paraG);
    // Ödüllü reklamla para (tasarım belgesi 0.81): alınabiliyorsa altta büyük düğme.
    if (odulAlinabilir('para')) {
      sayfa.alt.appendChild(odulBuyukDugmesi('para-reklam', t('+{0} altın', REKLAM_PARASI), 'para', () => {
        paraEkle(REKLAM_PARASI);
        yenile();
      }));
    }
    const izgara = document.createElement('div');
    izgara.className = 'album-izgara magaza-izgara';
    const k = koleksiyon();
    const urunKart = (sinif: string, gorsel: HTMLElement, ad: string, dugmeYazi: string, fiyat: number | null, is: (() => void) | null) => {
      const kart = document.createElement('div');
      kart.className = 'album-urun magaza-urun ' + sinif;
      const a = document.createElement('div');
      a.className = 'album-ad';
      a.textContent = ad;
      const d = document.createElement('button');
      d.className = 'magaza-al' + (is ? '' : ' kapali');
      d.innerHTML = fiyat !== null ? `${PARA_SVG}<span>${fiyat}</span>` : `<span>${dugmeYazi}</span>`;
      if (is) d.addEventListener('click', is);
      // Para yetmiyorsa düğme soluk kalır ama dokununca kısa uyarı çıkar (Ajan Kolu'nun 16 Aralık web denemesi:
      // önceden hiçbir şey olmuyordu; tasarım belgesi 0.92).
      else if (fiyat !== null && k.para < fiyat) d.addEventListener('click', () => magazaUyari(sayfa.kutu, t('Yeterli para yok.')));
      else d.disabled = true;
      kart.append(gorsel, a, d);
      izgara.appendChild(kart);
    };
    const yenile = () => {
      this.canCiz();
      this.magazaAc(sekme);
    };
    // Satın alma onay sormaz (Kemal, 16 Aralık 2026); alınınca "Yeterli para yok." ile aynı yerde kısa "Alındı." çıkar.
    const alindi = () => {
      this.canCiz();
      this.magazaAc(sekme, t('Alındı.'));
    };
    if (sekme === 'tema') {
      for (const tm of TEMALAR) {
        const ornek = document.createElement('div');
        ornek.className = 'tema-ornek';
        ornek.dataset.tema = tm;
        const var_ = k.temalar.includes(tm);
        const secili = k.tema === tm;
        if (secili) urunKart('secili', ornek, TEMA_ADLARI[tm], t('Seçili'), null, null);
        else if (var_) urunKart('', ornek, TEMA_ADLARI[tm], t('Seç'), null, () => this.temaSec(tm, yenile));
        else
          urunKart('', ornek, TEMA_ADLARI[tm], '', TEMA_FIYATI, k.para >= TEMA_FIYATI
            ? () => {
                if (!paraHarca(TEMA_FIYATI)) return;
                k.temalar.push(tm);
                this.temaSec(tm, alindi);
              }
            : null);
      }
    } else if (sekme === 'kostum') {
      for (const ks of KOSTUMLER) {
        const g = document.createElement('img');
        g.className = 'kostum-ornek';
        g.src = dondurmaciResmi(ks);
        g.alt = '';
        const var_ = k.kostumler.includes(ks);
        if (k.kostum === ks) urunKart('secili', g, KOSTUM_ADLARI[ks], t('Seçili'), null, null);
        else if (var_) urunKart('', g, KOSTUM_ADLARI[ks], t('Seç'), null, () => this.kostumSec(ks, yenile));
        else
          urunKart('', g, KOSTUM_ADLARI[ks], '', KOSTUM_FIYATI, k.para >= KOSTUM_FIYATI
            ? () => {
                if (!paraHarca(KOSTUM_FIYATI)) return;
                k.kostumler.push(ks);
                this.kostumSec(ks, alindi);
              }
            : null);
      }
    } else if (sekme === 'yardim') {
      for (const y of YARDIMCI_IDLERI) {
        const g = document.createElement('div');
        g.className = 'yardim-buyuk magaza-yardim';
        g.innerHTML = YARDIMCI_SVG[y] + `<span class="yardim-adet">${yardimciAdet(y)}</span>`;
        urunKart('', g, YARDIMCI_ADLARI[y], '', YARDIMCI_FIYATI, k.para >= YARDIMCI_FIYATI
          ? () => {
              if (!paraHarca(YARDIMCI_FIYATI)) return;
              yardimciEkle(y);
              alindi();
            }
          : null);
      }
      const kalp = document.createElement('div');
      kalp.className = 'sandik-kalp gunluk-kalp magaza-kalp';
      kalp.innerHTML = KALP_BUYUK_SVG + '<span>+1</span>';
      const canSayi = canDurumu().can;
      const alinir = k.para >= CAN_FIYATI && canSayi < HEDIYE_CAN_EN_COK;
      urunKart('', kalp, t('+1 can'), '', CAN_FIYATI, alinir
        ? () => {
            if (!paraHarca(CAN_FIYATI)) return;
            canEkle(1);
            alindi();
          }
        : null);
    }
    kutu.append(sekmeSira, izgara);
    pencereYerlestir(this.kok, ort, eskiMagaza);
    if (uyari) magazaUyari(sayfa.kutu, uyari);
    this.canCiz();
  }

  private kostumSec(ks: Kostum, sonra: () => void) {
    const k = koleksiyon();
    k.kostum = ks;
    koleksiyonKaydet();
    this.dondurmaciEl.src = dondurmaciResmi(ks);
    sonra();
  }

  private temaSec(t: Tema, sonra: () => void) {
    const k = koleksiyon();
    k.tema = t;
    koleksiyonKaydet();
    this.temaUygula();
    sonra();
  }

  // Sandık penceresi: sandık açılır, içinden çıkan ödül görünür (ödül zaten verildi).
  // `canYerine`: canlar doluyken "+1 can" yerine verilen yardımcı; kalp yerine o yardımcı çıkar, altında kısa not.
  private sandikPenceresi(odul: SandikOdulu, yardimci: Yardimci | null = null, canYerine: Yardimci | null = null): HTMLDivElement {
    const yazi =
      odul === 'bir-can' ? t('+1 can') : odul === 'canlar-dolu' ? t('Canlar doldu') : t('{0} saat sınırsız can', SINIRSIZ_CAN_DK / 60);
    const simge = odul === 'sinirsiz' ? '∞' : odul === 'bir-can' ? '+1' : String(CAN_EN_COK);
    const ort = odulOrtusu('sandik', t('Sandık!'));
    ort.dataset.odul = odul;
    if (canYerine) ort.dataset.canYerine = canYerine;
    const kutu = ort.firstElementChild as HTMLDivElement;
    const sahne = document.createElement('div');
    sahne.className = 'sandik-sahne';
    // Sandık "ışıklar içinde, hediye gibi" gelir ve açılır (Kemal, 5 Kasım gecesi: "açılmıyor,
    // duruyor"): düşerek gelir, sallanır, ışık patlamasıyla açık hâline geçer, ödül içinden
    // yükselir. Kapalı ve açık resim Canva ile çizildi; kaynak docs/lisanslar.md.
    const isik = document.createElement('div');
    isik.className = 'sandik-isik';
    const kapali = document.createElement('img');
    kapali.className = 'sandik sandik-kapali';
    kapali.src = SANDIK_RESMI;
    const acik = document.createElement('img');
    acik.className = 'sandik sandik-acik';
    acik.src = SANDIK_ACIK_RESMI;
    for (const r of [kapali, acik]) {
      r.alt = '';
      r.draggable = false;
    }
    const parlama = document.createElement('div');
    parlama.className = 'sandik-parlama';
    const parilti = document.createElement('div');
    parilti.className = 'sandik-parilti';
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('i');
      p.style.setProperty('--a', `${i * 36}deg`);
      parilti.appendChild(p);
    }
    sahne.append(isik, kapali, acik, parlama, parilti);
    const kalp = document.createElement('div');
    if (canYerine) {
      kalp.className = 'sandik-kalp sandik-yardim';
      kalp.innerHTML = YARDIMCI_SVG[canYerine];
    } else {
      kalp.className = 'sandik-kalp';
      kalp.innerHTML = KALP_BUYUK_SVG;
      const sayi = document.createElement('span');
      sayi.textContent = simge;
      kalp.appendChild(sayi);
    }
    sahne.appendChild(kalp);
    const ad = document.createElement('div');
    ad.className = 'odul-ad';
    ad.textContent = canYerine ? t('Yardımcı: {0}', YARDIMCI_ADLARI[canYerine]) : yazi;
    kutu.append(sahne, ad);
    if (canYerine) {
      const not = document.createElement('div');
      not.className = 'odul-not sandik-not';
      not.textContent = t('Canların dolu: can yerine 1 yardımcı.');
      kutu.appendChild(not);
    }
    if (yardimci) {
      const ek = document.createElement('div');
      ek.className = 'sandik-yardimci';
      ek.innerHTML = `${YARDIMCI_SVG[yardimci]}<span>${t('Yardımcı: {0}', YARDIMCI_ADLARI[yardimci])}</span>`;
      kutu.appendChild(ek);
    }
    kutu.appendChild(odulTamam());
    return ort;
  }

  // "Can yok" penceresi: sonraki canın dolmasına kalan süre.
  private canYokGoster() {
    const ort = odulOrtusu('can-yok', t('Can yok'));
    ort.classList.add('can-yok-ortu');
    const kutu = ort.firstElementChild as HTMLDivElement;
    const g = canGostergesi(false);
    g.classList.add('can-yok-gosterge');
    const not = document.createElement('div');
    not.className = 'odul-not';
    not.textContent = t('Her {0} dakikada 1 can dolar', CAN_DOLUM_DK_YAZI);
    const tamam = odulTamam();
    tamam.addEventListener('click', () => ort.remove());
    kutu.append(g, not);
    // Ödüllü reklamla 1 can (yalnız can 5'in altındayken; tasarım belgesi 0.81).
    if (canDurumu().can < CAN_EN_COK && odulAlinabilir('can')) {
      const sira = document.createElement('div');
      sira.className = 'son-dugmeler can-yok-dugmeler';
      tamam.classList.replace('yesil', 'krem');
      sira.append(tamam, odulDugmesi('can-reklam', t('+1 can'), 'can', () => {
        canReklamla();
        ort.remove();
        this.canCiz();
      }));
      kutu.appendChild(sira);
    } else kutu.appendChild(tamam);
    this.kok.appendChild(ort);
    this.canCiz();
  }

  // Bütün can göstergelerini günceller (üst şerit, giriş, harita, "Can yok").
  private canCiz() {
    const para = koleksiyon().para;
    for (const el of this.kok.querySelectorAll<HTMLElement>('.para-gosterge .para-sayi')) el.textContent = String(para);
    const d = canDurumu();
    const simdi = Date.now();
    const sinirsiz = d.sinirsizBitis > simdi;
    const kalan = sonrakiCanaKalan(simdi);
    for (const el of this.kok.querySelectorAll<HTMLElement>('.can-gosterge')) {
      const sayi = el.querySelector('.can-sayi');
      const sure = el.querySelector('.can-sure');
      if (sayi) sayi.textContent = sinirsiz ? '∞' : String(d.can);
      if (sure) sure.textContent = sinirsiz ? sureYazisi(d.sinirsizBitis - simdi) : kalan > 0 ? sureYazisi(kalan) : t('Dolu');
      el.dataset.can = String(d.can);
      el.classList.toggle('sinirsiz', sinirsiz);
      // 2.0.0: canlar doluyken beyaz hapta süre yazısı gizlenir (stil.css).
      el.classList.toggle('dolu', !sinirsiz && kalan <= 0);
      el.classList.toggle('bos', !sinirsiz && d.can === 0);
      // Hediyeyle gelen 6. can: kalp altın rengi.
      el.classList.toggle('hediye', !sinirsiz && d.can > CAN_EN_COK);
    }
  }

  // "Yeni ürün!" penceresi: arkasında dönen ışık, ortada ürün(ler), "Sonraki bölümde gelir".
  private yeniUrunPenceresi(idler: string[]): HTMLDivElement {
    const ort = odulOrtusu('yeni-urun', t('Yeni ürün!'));
    ort.classList.add('m2-odul');
    ort.dataset.urunler = idler.join(',');
    const kutu = ort.firstElementChild as HTMLDivElement;
    const liste = document.createElement('div');
    liste.className = 'odul-liste';
    for (const id of idler) {
      const u = URUNLER.find((x) => x.id === id);
      if (!u) continue;
      const kalem = document.createElement('div');
      kalem.className = 'odul-urun';
      const isik = document.createElement('span');
      isik.className = 'odul-isik';
      const resim = document.createElement('img');
      resim.src = `gorseller/urunler/${u.id}.webp`;
      resim.alt = '';
      resim.draggable = false;
      const ad = document.createElement('span');
      ad.className = 'odul-ad';
      ad.textContent = u.ad;
      kalem.append(isik, resim, ad);
      liste.appendChild(kalem);
    }
    const not = document.createElement('div');
    not.className = 'odul-not';
    not.textContent = t('Sonraki bölümde gelir');
    kutu.append(liste, not, odulTamam());
    return ort;
  }

  // Kazanınca kısa bir renkli konfeti (yalnız görüntü).
  private konfeti() {
    const renkler = ['#7a3fa8', '#ffc928', '#e2475b', '#7cc4e4', '#a9cf6b', '#ffffff'];
    const alan = document.createElement('div');
    alan.className = 'konfeti';
    for (let k = 0; k < 40; k++) {
      const p = document.createElement('i');
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = renkler[k % renkler.length];
      p.style.animationDelay = `${Math.random() * 0.6}s`;
      p.style.animationDuration = `${1.6 + Math.random() * 1.2}s`;
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      alan.appendChild(p);
    }
    this.sonEl.appendChild(alan);
    window.setTimeout(() => alan.remove(), 3200);
  }

  // ---------- Bölüm haritası ("Bölümler"; 5. paket) ----------
  // Düzada'nın kaba biçimi üstünde Sahil Yolu ve numaralı bölüm noktaları;
  // kilitli olanlar soluk ve dokununca başlamaz; açık olana dokununca başlar.
  // "Geri" haritanın açıldığı yere döner.

  listeAc(donus: HaritaDonus) {
    this.haritaDonus = donus;
    this.listeAcik = true;
    this.listeEl.className = 'liste harita-ekran desenli';
    this.listeEl.innerHTML = '';
    this.listeEl.appendChild(
      haritaCiz(this.kayit, yildizCiz, {
        bolumSec: (no) => this.bolumBaslat(no),
        geri: () => this.haritaGeri(),
        anaSayfa: () => this.anaSayfayaDonSor(),
        kilitliMahalle: (m) => this.mahalleKilitPenceresi(m),
        bittiYazisi: hepsiBitti(this.kayit) ? HEPSI_BITTI_YAZISI : null,
        sonsuz: hepsiBitti(this.kayit)
          ? { ...sonsuzOku(), suruyor: this.sonsuz && this.basladi && !this.bitti }
          : null,
        sonsuzSec: () => this.sonsuzBaslat(),
      }),
    );
    // Bölümler ekranının sağ üstünde can.
    const ust = this.listeEl.querySelector('.harita-ust');
    if (ust) {
      const g = canGostergesi(false);
      g.classList.add('harita-can');
      ust.appendChild(g);
      this.canCiz();
    }
  }

  // Haritadan geri: giriş ekranı ve bölüm sonu haritanın altında açık durur;
  // duraklatmadan gelindiyse seçenekler yeniden çıkar (oyun duraklı kalır);
  // oyun sırasında açıldıysa oyun kaldığı yerden sürer.
  private haritaGeri() {
    this.listeKapat();
    if (this.haritaDonus === 'duraklat' && this.duraklatildi) this.duraklatMenuEl.className = 'son m2-kagit-ortu';
    // Bölümler'den giriş ekranına dönüş de bir giriş sayılır (Kemal, 8 Aralık 2026): Günlük Ödül bugün daha
    // açılmadıysa (ör. bu arada gün döndüyse) açılır.
    if (this.haritaDonus === 'giris' && this.girisAcik) this.gunlukBak();
  }

  private listeKapat() {
    this.listeAcik = false;
    this.listeEl.className = 'liste harita-ekran desenli gizli';
    this.listeEl.innerHTML = '';
  }

  private topCiz(an: number) {
    const y = this.y;
    const aralik = y.cevre / this.bantYeri;
    for (let i = 0; i < this.bantYeri; i++) {
      const p = this.yoldakiNokta(this.kayma + i * aralik);
      this.yuvaEller[i].style.transform =
        `translate(${p.x - y.topBoyu / 2}px, ${p.y - y.topBoyu / 2}px)`;
    }
    for (const t of this.toplar) {
      let p: Nokta;
      if (t.durum === 'bantta') {
        p = this.yoldakiNokta(this.kayma + t.yuva * aralik);
      } else if (t.durum === 'eriyor') {
        // Bantla dönmeye devam eder; yavaşça solup küçülür.
        p = this.yoldakiNokta(this.kayma + t.yuva * aralik);
        const k = Math.min(1, (an - t.baslangic) / ERIME_MS);
        t.el.style.opacity = String((t.gec ? GEC_TOP_SOLUKLUK : 1) * (1 - k));
        const olcek = 1 - 0.6 * k;
        t.el.style.transform =
          `translate(${p.x - y.topBoyu / 2}px, ${p.y - y.topBoyu / 2}px) scale(${olcek})`;
        continue;
      } else if (t.durum === 'ucuyor') {
        const hedef = this.yoldakiNokta(this.kayma + t.yuva * aralik);
        const k = Math.min(1, (an - t.baslangic) / UCUS_MS);
        p = {
          x: t.nereden.x + (hedef.x - t.nereden.x) * k,
          y: t.nereden.y + (hedef.y - t.nereden.y) * k,
        };
      } else {
        const hedef = y.musteriNoktalari[t.musteri];
        const k = Math.min(1, (an - t.baslangic) / ALIS_MS);
        p = {
          x: t.nereden.x + (hedef.x - t.nereden.x) * k,
          y: t.nereden.y + (hedef.y - t.nereden.y) * k,
        };
        t.el.style.opacity = String(1 - k * 0.7);
      }
      t.el.style.transform = `translate(${p.x - y.topBoyu / 2}px, ${p.y - y.topBoyu / 2}px)`;
    }
  }
}

// Basit çizimli beş köşeli yıldız; kazanılmışsa dolu, değilse yalnız çizgi.
function yildizCiz(dolu: boolean): SVGSVGElement {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'yildiz' + (dolu ? ' kazanildi' : ''));
  const p = document.createElementNS(ns, 'polygon');
  const noktalar: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 10.5 : 4.6;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    noktalar.push(`${(12 + r * Math.cos(a)).toFixed(2)},${(12.6 + r * Math.sin(a)).toFixed(2)}`);
  }
  p.setAttribute('points', noktalar.join(' '));
  svg.appendChild(p);
  return svg;
}

// Pencerenin üst kenarına binen mor başlık şeridi (arayüz dili, 5 Kasım 2026).
// Günlük bölümün tarih yazıları: "1 Aralık 2026" / "December 1, 2026"; kısa "1 Aralık" / "Dec 1".
function uzunTarih(tarih: string): string {
  const { yil, ay, gun } = tarihOku(tarih);
  return t('{0} {1} {2}', ...tarihDegerleri(gun, ayAdi(ay)), yil);
}
function kisaTarih(tarih: string): string {
  const { ay, gun } = tarihOku(tarih);
  return t('{0} {1}', ...tarihDegerleri(gun, ayAdi(ay)));
}
// Takvimde haftanın günleri (Pazartesi'den).
const GUN_KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];

function pencereBaslik(yazi: string): HTMLDivElement {
  const b = document.createElement('div');
  b.className = 'pencere-baslik';
  b.textContent = yazi;
  return b;
}

// Ayarlar satırları (8 Aralık 2026, sade menü): kutu yok, ince çizgiyle ayrılan düz satırlar.
// Anahtar: bütün satır tek dokunuşla aç-kapa; sağda küçük kaydırmalı anahtar. İsteğe bağlı tek küçük not.
function ayarAnahtari(id: string, ad: string, acik: boolean, degis: (acik: boolean) => void, not?: string): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'ayar-satir ayar-anahtar' + (acik ? ' acik' : '');
  d.id = id;
  d.setAttribute('role', 'switch');
  d.setAttribute('aria-checked', String(acik));
  const yazi = document.createElement('span');
  yazi.className = 'ayar-satir-yazi';
  const adEl = document.createElement('span');
  adEl.className = 'ayar-satir-ad';
  adEl.textContent = ad;
  yazi.appendChild(adEl);
  if (not) {
    const n = document.createElement('span');
    n.className = 'ayar-not';
    n.textContent = not;
    yazi.appendChild(n);
  }
  const anahtar = document.createElement('span');
  anahtar.className = 'anahtar';
  anahtar.setAttribute('aria-hidden', 'true');
  d.append(yazi, anahtar);
  d.addEventListener('click', () => {
    const yeni = d.getAttribute('aria-checked') !== 'true';
    d.setAttribute('aria-checked', String(yeni));
    d.classList.toggle('acik', yeni);
    degis(yeni);
  });
  return d;
}

// Topun köşesine ürünün işareti (renk körlüğü desteği; src/isaretler.ts).
function isaretKoy(el: HTMLElement, cesit: number): void {
  el.classList.add('isaretli');
  el.insertAdjacentHTML('beforeend', isaretSvg(URUNLER[cesit].id));
}

// Kaydırmalı satır: solda ad, ortada çubuk, sağda yüzde. Sürüklerken değer hemen uygulanır (`degis`),
// parmak kalkınca bir kez saklanır (`birak`).
function ayarSeviye(id: string, ad: string, deger: number, degis: (deger: number) => void, birak: () => void): HTMLLabelElement {
  const d = document.createElement('label');
  d.className = 'ayar-satir ayar-seviye';
  const adEl = document.createElement('span');
  adEl.className = 'ayar-satir-ad';
  adEl.textContent = ad;
  const cubuk = document.createElement('input');
  cubuk.type = 'range';
  cubuk.id = id;
  cubuk.min = '0';
  cubuk.max = '100';
  cubuk.step = '5';
  cubuk.value = String(deger);
  const yuzde = document.createElement('span');
  yuzde.className = 'ayar-deger';
  yuzde.setAttribute('aria-hidden', 'true');
  const yaz = () => {
    yuzde.textContent = t('%{0}', cubuk.value);
    cubuk.setAttribute('aria-valuetext', yuzde.textContent);
    cubuk.style.setProperty('--dolu', `${cubuk.value}%`);
  };
  yaz();
  cubuk.addEventListener('input', () => {
    yaz();
    degis(Number(cubuk.value));
  });
  cubuk.addEventListener('change', birak);
  d.append(adEl, cubuk, yuzde);
  return d;
}

// Alt sayfaya giden satır: solda ad, sağda o anki değer (küçük) ve ok.
function ayarGit(id: string, ad: string, deger: string, ac: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'ayar-satir ayar-git';
  d.id = id;
  const adEl = document.createElement('span');
  adEl.className = 'ayar-satir-ad';
  adEl.textContent = ad;
  d.appendChild(adEl);
  if (deger) {
    const v = document.createElement('span');
    v.className = 'ayar-deger';
    v.textContent = deger;
    d.appendChild(v);
  }
  d.insertAdjacentHTML('beforeend', SAG_OK_SVG);
  d.addEventListener('click', ac);
  return d;
}

// Alt sayfada seçenekli satır: üstte ad, altında yan yana seçenekler.
function ayarSecim(ad: string, secenekler: string[], secili: number, sec: (i: number) => void): HTMLDivElement {
  const r = document.createElement('div');
  r.className = 'ayar-satir alta';
  const y = document.createElement('span');
  y.className = 'ayar-satir-ad';
  y.textContent = ad;
  const sira = document.createElement('div');
  sira.className = 'ayar-secenekler';
  sira.setAttribute('aria-label', ad);
  secenekler.forEach((yazi, i) => {
    const d = document.createElement('button');
    d.className = 'ayar-secenek' + (i === secili ? ' secili' : '');
    d.textContent = yazi;
    d.setAttribute('aria-pressed', String(i === secili));
    d.addEventListener('click', () => sec(i));
    sira.appendChild(d);
  });
  r.append(y, sira);
  return r;
}

// Alt sayfada tek seçim listesi (Dil, Bozulma): her seçenek bir satır, seçilide sağda tik.
function ayarTekSecim(on: string, secenekler: string[], secili: number, sec: (i: number) => void): HTMLDivElement {
  const liste = document.createElement('div');
  liste.className = 'ayar-liste';
  liste.setAttribute('role', 'radiogroup');
  secenekler.forEach((yazi, i) => {
    const d = document.createElement('button');
    d.className = 'ayar-satir ayar-tek' + (i === secili ? ' secili' : '');
    d.id = `${on}-${i}`;
    d.setAttribute('role', 'radio');
    d.setAttribute('aria-checked', String(i === secili));
    const adEl = document.createElement('span');
    adEl.className = 'ayar-satir-ad';
    adEl.textContent = yazi;
    d.appendChild(adEl);
    if (i === secili) d.insertAdjacentHTML('beforeend', TIK_SVG);
    d.addEventListener('click', () => sec(i));
    liste.appendChild(d);
  });
  return liste;
}

// Pencerenin sağ üst köşesinde kırmızı yuvarlak ✕ (Kemal, 5 Kasım: "Köşede ✕").
function kapatDugme(id: string, is: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'kose-dugme yuvarlak kirmizi kapat-x';
  d.id = id;
  d.setAttribute('aria-label', t('Kapat'));
  d.innerHTML = KAPAT_SVG;
  d.addEventListener('click', is);
  return d;
}

const CAN_DOLUM_DK_YAZI = String(CAN_DOLUM_DK);

// Ödül penceresinin örtüsü ve kutusu (başlık şeridiyle).
// Sekme değişince pencere yeniden açılır gibi olmasın (Kemal, 9 Kasım): eski pencere varsa
// yenisi onun yerine, açılış hareketi olmadan konur.
function pencereYerlestir(kok: HTMLElement, ort: HTMLDivElement, eski: Element | null) {
  if (eski) {
    ort.classList.add('hareketsiz');
    eski.replaceWith(ort);
  } else kok.appendChild(ort);
}

function odulOrtusu(id: string, baslik: string): HTMLDivElement {
  const ort = document.createElement('div');
  ort.className = 'odul-ortu';
  ort.id = id;
  const kutu = document.createElement('div');
  kutu.className = 'son-kutu pencere odul-kutu';
  kutu.appendChild(pencereBaslik(baslik));
  ort.appendChild(kutu);
  return ort;
}

// Ödüllü reklam düğmesi (tasarım belgesi 0.81, 1.17): telefonda "Reklam izle" ve ödül yazar, basınca reklam
// açılır, sonuna kadar izlenince "ver" çalışır. Web'de reklam yok: düğme ödülü hemen verir.
// Reklam gelmezse düğme kapanır ve "Reklam şu an yok." yazar.
function odulDugmesi(id: string, yazi: string, tur: OdulTuru, ver: () => void): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'dugme yesil odul-reklam';
  d.id = id;
  if (TELEFONDA) d.classList.add('reklamli-dugme');
  d.innerHTML = TELEFONDA
    ? `<span class="reklam-izle">${REKLAM_SVG}${t('Reklam izle')}</span><span class="reklam-odulu">${yazi}</span>`
    : `<span>${yazi}</span>`;
  if (TELEFONDA) d.setAttribute('aria-label', t('Reklam izle: {0}', yazi));
  d.addEventListener('click', async () => {
    if (d.disabled) return;
    d.disabled = true;
    if (await odulIste(tur)) ver();
    else {
      d.classList.add('kapali');
      d.textContent = t('Reklam şu an yok.');
    }
  });
  return d;
}

// Ödüllü reklamın büyük düğme hâli (2.0.0; Mağaza'nın altı). Kural odulDugmesi ile aynı: telefonda üstte "Reklam izle",
// altında ödül; web'de reklam yok, düğme yalnız ödülü yazar ve hemen verir. Reklam gelmezse kapanır.
function odulBuyukDugmesi(id: string, yazi: string, tur: OdulTuru, ver: () => void): HTMLButtonElement {
  const d = buyukDugme(id, TELEFONDA ? t('Reklam izle') : '', yazi, 'mor', () => {});
  d.classList.add('odul-reklam');
  if (TELEFONDA) {
    d.classList.add('reklamli-dugme');
    d.setAttribute('aria-label', t('Reklam izle: {0}', yazi));
  }
  d.addEventListener('click', async () => {
    if (d.disabled) return;
    d.disabled = true;
    if (await odulIste(tur)) ver();
    else {
      d.classList.add('kapali');
      buyukDugmeYaz(d, '', t('Reklam şu an yok.'));
    }
  });
  return d;
}

// Mağazada kısa uyarı ("Yeterli para yok.", satın alınca "Alındı."): pencerenin altında belirir, biraz sonra kendiliğinden kaybolur.
// Aynı anda tek uyarı; yeniden dokununca süresi baştan başlar.
function magazaUyari(kutu: HTMLElement, yazi: string): void {
  let u = kutu.querySelector<HTMLDivElement>('.magaza-uyari');
  if (!u) {
    u = document.createElement('div');
    u.className = 'magaza-uyari';
    u.setAttribute('role', 'status');
    kutu.appendChild(u);
  }
  u.textContent = yazi;
  u.classList.remove('gorunur');
  void u.offsetWidth; // animasyon yeniden başlasın
  u.classList.add('gorunur');
  window.clearTimeout(Number(u.dataset.zaman ?? 0));
  const el = u;
  el.dataset.zaman = String(window.setTimeout(() => el.remove(), MAGAZA_UYARI_MS));
}
const MAGAZA_UYARI_MS = 1800;

// Küçük "Düzada Games" imzası (Kemal, 22 Aralık 2026): Sahne ekranlarının en altında; yalnız görünür, dokunulmaz.
function imzaCiz(): HTMLDivElement {
  const imza = document.createElement('div');
  imza.className = 'dg-imza';
  const resim = document.createElement('img');
  resim.src = DUZADA_GAMES_RESMI;
  resim.alt = 'Düzada Games'; // özel ad
  resim.draggable = false;
  imza.appendChild(resim);
  return imza;
}

function odulTamam(): HTMLButtonElement {
  const d = document.createElement('button');
  d.className = 'dugme yesil odul-tamam';
  d.textContent = t('Tamam');
  return d;
}

// Can göstergesi: kalbin içinde can sayısı; büyük olanında yanında sonraki canın süresi.
function canGostergesi(kucuk: boolean): HTMLDivElement {
  const g = document.createElement('div');
  g.className = 'can-gosterge' + (kucuk ? ' kucuk' : '');
  g.setAttribute('aria-label', t('Can'));
  const kalp = document.createElement('span');
  kalp.className = 'can-kalp';
  kalp.innerHTML = KALP_BUYUK_SVG;
  const sayi = document.createElement('span');
  sayi.className = 'can-sayi';
  kalp.appendChild(sayi);
  g.appendChild(kalp);
  if (!kucuk) {
    const sure = document.createElement('span');
    sure.className = 'can-sure';
    g.appendChild(sure);
  }
  return g;
}

// Kalp (can) çizimi: ekibin basit şekli, çizgi film hattıyla. Sandık: Canva resmi.
const KALP_BUYUK_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5C5.2 16 2 12.6 2 8.6 2 5.6 4.4 3.3 7.2 3.3c1.9 0 3.6 1 4.8 2.6 1.2-1.6 2.9-2.6 4.8-2.6 2.8 0 5.2 2.3 5.2 5.3 0 4-3.2 7.4-10 12.9Z" fill="#e0483f" stroke="#5a3a22" stroke-width="1.8" stroke-linejoin="round"/><path d="M6.2 6.6c.8-.9 2-1.2 3-.9" fill="none" stroke="#fff" stroke-opacity="0.6" stroke-width="1.6" stroke-linecap="round"/></svg>';
// Düz kalp (2.0.0 ekranlarında can hapı ve "1 can gider" satırı).
const KALP_DUZ_SVG =
  '<svg class="m2-kalp" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.8C5.6 15.6 2.6 12.4 2.6 8.7c0-2.8 2.2-4.9 4.8-4.9 1.8 0 3.4.9 4.6 2.5 1.2-1.6 2.8-2.5 4.6-2.5 2.6 0 4.8 2.1 4.8 4.9 0 3.7-3 6.9-9.4 12.1Z" fill="#e5393b"/></svg>';
const SANDIK_RESMI = 'gorseller/sandik.webp';
const SANDIK_ACIK_RESMI = 'gorseller/sandik-acik.webp';

// 0. bölümdeki ipucu eli (işaret parmağı aşağıyı gösterir; ekibin basit çizimi).
const EL_SVG =
  '<svg viewBox="0 0 48 56" aria-hidden="true"><path d="M20 4c3 0 5 2 5 5v17l2-1c2-1 5 0 6 2l1 1 2-1c2-1 5 0 6 2l1 2c2-1 4 0 5 2 1 4 0 10-2 14-3 6-8 9-14 9h-6c-5 0-8-3-11-7L6 34c-2-2-2-5 0-7 2-1 5-1 7 1l2 3V9c0-3 2-5 5-5Z" fill="#fff" stroke="#5a3a22" stroke-width="3" stroke-linejoin="round" transform="rotate(180 24 28)"/></svg>';

// Günlük ödül takvimindeki küçük simge.
function gunlukSimgesi(o: GunlukOdul): string {
  if (o === 'sandik') return `<img src="${SANDIK_RESMI}" alt="" draggable="false">`;
  if (o === 'yardimci') return '<span class="gunluk-soru">?</span>';
  return `<span class="gunluk-kalp-simge">${KALP_BUYUK_SVG}<b>${o === 'sinirsiz' ? '∞' : '+1'}</b></span>`;
}

// Para simgesi (adı [Kemal]): sarı sikke, ortasında küçük külah.
// Dondurmacının resmi giydiği kostüme göre (klasik: önlüklü bugünkü çizim).
function dondurmaciResmi(ks: Kostum = koleksiyon().kostum): string {
  return ks === 'klasik' ? DONDURMACI_RESMI : `gorseller/tezgah/dondurmaci-${ks}.webp`;
}
// Ödüllü reklam işareti: küçük oynat üçgeni (telefonda reklam düğmelerinde).
const REKLAM_SVG =
  '<svg class="reklam-simge" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4" fill="currentColor" opacity="0.25"/><path d="M10 8.5v7l6-3.5z" fill="currentColor"/></svg>';
const PARA_SVG =
  '<svg class="para-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffd23f" stroke="#4a2a12" stroke-width="1.8"/><circle cx="12" cy="12" r="7" fill="none" stroke="#e0a800" stroke-width="1.4"/><path d="M9 10.5a3 3 0 0 1 6 0z" fill="#ff9fb8" stroke="#4a2a12" stroke-width="1.1"/><path d="M9.3 11l2.7 5 2.7-5z" fill="#d99a52" stroke="#4a2a12" stroke-width="1.1" stroke-linejoin="round"/></svg>';

function paraGostergesi(): HTMLDivElement {
  const g = document.createElement('div');
  g.className = 'para-gosterge';
  g.setAttribute('aria-label', t('Para'));
  g.innerHTML = `${PARA_SVG}<span class="para-sayi">${koleksiyon().para}</span>`;
  return g;
}

function sandikParaSec(): number {
  return SANDIK_PARA[0] + Math.floor(Math.random() * (SANDIK_PARA[1] - SANDIK_PARA[0] + 1));
}

// Ödül penceresine "+25" para satırı ekler (Tamam düğmesinin üstüne).
function paraSatiri(ort: HTMLDivElement, para: number): HTMLDivElement {
  if (para <= 0) return ort;
  const kutu = ort.firstElementChild as HTMLDivElement;
  const satir = document.createElement('div');
  satir.className = 'para-satiri';
  satir.innerHTML = `${PARA_SVG}<span>+${para}</span>`;
  const tamam = kutu.querySelector('.odul-tamam');
  kutu.insertBefore(satir, tamam);
  return ort;
}

// Rozet çizimi: renkli yuvarlak madalya, ortada rozetin simgesi; alınmamışsa gri ve "?".
// Rozet simgeleri (Kemal, 9 Kasım: "yalnızca birer ikon ekleyelim"): beyaz, sade çizimler.
const SV = (ic: string) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>`;
const YILDIZ_YOL = 'M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z';
// Yüklenemeyen resim kırık resim simgesi göstermesin: gizlenir. `yedek` verilirse önce o denenir (true dönerse
// tarayıcı resmi yeniden ister; ör. geniş ekranın kaynağı kaldırılınca dar resim).
function resimGelmezseGizle(resim: HTMLImageElement, yedek?: () => boolean): void {
  resim.addEventListener('error', () => {
    if (yedek?.()) return;
    resim.style.visibility = 'hidden';
  });
}

type AlbumSekmesi = 'urun' | 'rozet' | 'kart' | 'pul' | 'tema';
const ROZET_SIMGE: Record<string, string> = {
  // bayrak: ilk adım
  'ilk-adim': SV('<path d="M6 3v18" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M7 4h11l-3 4 3 4H7z" fill="#fff"/>'),
  // bir kişi
  'musteri-100': SV('<circle cx="12" cy="7.5" r="4" fill="#fff"/><path d="M4 21a8 7 0 0 1 16 0z" fill="#fff"/>'),
  // kalabalık
  'musteri-1000': SV('<circle cx="8" cy="8" r="3.2" fill="#fff"/><circle cx="16" cy="8" r="3.2" fill="#fff"/><path d="M1.5 20a6.5 6 0 0 1 13 0zM9.5 20a6.5 6 0 0 1 13 0z" fill="#fff"/>'),
  // yıldız
  'yildiz3-10': SV(`<path d="${YILDIZ_YOL}" fill="#fff"/>`),
  // taç
  'yildiz3-50': SV('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#fff"/>'),
  // alev
  'seri-5': SV('<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3-1-3 0-6 1-9z" fill="#fff"/>'),
  // şimşek
  'seri-10': SV('<path d="M13.5 2L4.5 13.5h6L9.5 22l10-12h-6.2z" fill="#fff"/>'),
  // harita iğnesi
  'lokasyon-tam': SV('<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z" fill="#fff"/>'),
  // dondurma külahı
  'urun-10': SV('<circle cx="12" cy="8" r="5.5" fill="#fff"/><path d="M6.8 10.5h10.4L12 22z" fill="#fff" opacity=".85"/>'),
  // kupa
  'urun-hepsi': SV('<path d="M7 3h10v5a5 5 0 0 1-10 0zM7 5H3.5a3.5 3.5 0 0 0 4 4.5M17 5h3.5a3.5 3.5 0 0 1-4 4.5" fill="#fff" stroke="#fff" stroke-width="1.6"/><path d="M10.5 13h3v4h-3zM7.5 18h9v3h-9z" fill="#fff"/>'),
  // takvim
  'gunluk-7': SV('<rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="#fff"/><path d="M8 3v4M16 3v4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M3.5 9.5h17" stroke="rgba(0,0,0,.25)" stroke-width="1.6"/>'),
  // elmas: kusursuz
  kusursuz: SV('<path d="M7 3.5h10l4 5.5-9 12-9-12z" fill="#fff"/><path d="M3 9h18M12 21L8.5 9 12 3.5 15.5 9z" stroke="rgba(0,0,0,.2)" stroke-width="1.2" fill="none"/>'),
};
const ROZET_RENK: Record<string, string> = {
  'ilk-adim': '#7fd36b', 'musteri-100': '#ff9fb8', 'musteri-1000': '#e0483e', 'yildiz3-10': '#ffd23f', 'yildiz3-50': '#f2a516',
  'seri-5': '#5ab0e8', 'seri-10': '#2f6fb8', 'lokasyon-tam': '#8e4fc8', 'urun-10': '#2bb3b1', 'urun-hepsi': '#e08a2c', 'gunluk-7': '#b98be6', kusursuz: '#4caf50',
};
function rozetCiz(id: string, alindi: boolean): HTMLDivElement {
  const d = document.createElement('div');
  // 2.0.0'ın 24 rozeti onaylı çizimdir; kazanılmamış hâli aynı resim, gri ve soluk (stil.css → .rozet-resimli.kapali).
  if (yeniRozetMi(id)) {
    d.className = 'rozet rozet-resimli' + (alindi ? '' : ' kapali');
    const resim = document.createElement('img');
    resim.src = rozetResmi(id);
    resim.alt = '';
    resim.draggable = false;
    d.appendChild(resim);
    return d;
  }
  d.className = 'rozet' + (alindi ? '' : ' kapali');
  d.style.setProperty('--rozet', ROZET_RENK[id] ?? '#ffd23f');
  // Kilitliyken simge bulanık, sansürlü gibi (Kemal, 9 Kasım: "kilitliyken ... sansürlü gibi blurlu olsun").
  d.innerHTML = `<span class="rozet-simge">${ROZET_SIMGE[id] ?? ''}</span>`;
  return d;
}
