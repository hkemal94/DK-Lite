// DK Lite'ta ödüllü reklam akışı, oyuncu gibi (24 Aralık 2026; tasarım belgesi 1.21): Mağaza'da para, bölümde sorulu yardımcı,
// uçak modunda reklamsız oyun. Dokunuşlar ekrana; oyunun sayfası yalnız okunur (tek ek: reklam eklentisinin "gösterilemedi"
// haberini dinleyen kulak, 30 Aralık 2026; oyunun davranışını değiştirmez). Başta tek seferlik kayıt kurulur (5. bölüm
// açık, yardımcılar 0), yoksa öğretici bölümü bitirip yardımcıları tüketmek gerekirdi.
//
// Gerçek reklam riski: Google, emülatörü kendiliğinden test cihazı sayar
// (https://developers.google.com/admob/android/next-gen/test-ads). Yine de günlükte "configured as a test device" görülmeden
// reklam düğmesine basılmaz; reklamın içeriğine hiç dokunulmaz ("Test Ad" yazısı görünse bile), kapatmak için telefonun geri
// tuşu kullanılır; kapatma düğmesine ve iki parçalı reklamın "Next Ad" okuna yalnız "Test Ad" yazısı görüldüyse basılır.
import { bekle, kabuk } from './ortak.mjs';
import { griSerit, reklamiKapat } from './reklam-ekrani.mjs';

const KAYIT = `(() => {
  const L = localStorage, bugun = new Date().toLocaleDateString('sv');
  L.setItem('dk-lite-ogretici', '1');
  L.setItem('dk-lite-nasil', '1');
  L.setItem('dk-lite-kayit', JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }));
  L.setItem('dk-lite-yardim', JSON.stringify({ adet: { 'bant-bosalt': 0, karistir: 0, 'sabir-durdur': 0, 'fazla-bant': 0, 'ek-sutun': 0, 'ek-hamle': 0 }, seri: 0, gunlukSira: 2, gunlukTarih: bugun }));
  return true;
})()`;
const PARA = `Number([...document.querySelectorAll('.para-gosterge .para-sayi')].pop()?.textContent ?? NaN)`;
const SAYAC = (tur) => `(JSON.parse(localStorage.getItem('dk-lite-reklam') ?? '{}').sayi ?? {})[${JSON.stringify(tur)}] ?? 0`;

// Reklam eklentisinin "gösterilemedi" ve "yüklenemedi" haberleri (30 Aralık 2026). Oyun bu hatayı yutuyor (src/reklam.ts),
// günlükte nedeni kalmıyor; deneme reklam düğmesine dokunmadan önce sayfada eklentiyi dinler. Kurulamadıysa false döner.
// Yalnız tanı içindir: denemenin geçme koşulunu değiştirmez.
const REKLAM_OLAYLARI = ['onRewardedVideoAdFailedToShow', 'onRewardedVideoAdFailedToLoad'];
export const DINLE = `(() => {
  window.__reklamHata = [];
  const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob;
  if (!A || typeof A.addListener !== 'function') return false;
  if (!window.__reklamDinleniyor) {
    window.__reklamDinleniyor = true;
    for (const olay of ${JSON.stringify(REKLAM_OLAYLARI)}) A.addListener(olay, (h) => window.__reklamHata.push({ olay, kod: h && h.code, ileti: h && h.message }));
  }
  return true;
})()`;
const HATALAR = `JSON.stringify(window.__reklamHata || null)`;
// Reklam ekranı açılmadığında hata iletisine eklenecek neden. `kuruldu`: kulak sayfada kurulabildi mi; `hatalar`: sayfada
// toplanan haberler; `gunluk`: telefonun günlüğü (kulak kurulamadıysa eklentinin haberi buradan aranır).
export function acilmamaNedeni(kuruldu, hatalar, gunluk) {
  if (kuruldu && hatalar && hatalar.length) return hatalar.map((h) => `${h.olay}: kod ${h.kod ?? 'yok'}, ileti "${h.ileti ?? ''}"`).join('; ');
  const satirlar = (gunluk ?? '').match(/.*(onRewardedVideoAdFailedTo(Show|Load)|FailedToShow|AdError|onAdFailedToShowFullScreenContent|The ad (has already been shown|can not be shown|was not ready)).*/gi) ?? [];
  const gunlukten = satirlar.length ? ` Günlükte: ${satirlar.slice(-3).map((x) => x.trim()).join(' | ')}` : ' Günlükte de ilgili satır yok.';
  return (kuruldu ? 'eklenti neden bildirmedi (gösterilemedi ya da yüklenemedi haberi gelmedi).' : 'eklenti sayfadan dinlenemedi (window.Capacitor.Plugins.AdMob yok).') + gunlukten;
}

// Reklam isteği başarısız olursa oyun bir dakika sonra yeniden ister, bir istek en çok bir dakika sürer (src/reklam.ts):
// iki yeni denemeye yetecek bekleme.
const REKLAM_BEKLEME_SN = 150;

export default async function reklamAkisi(d, { ucak }) {
  // Reklam gelmedi: ekran ve bütün günlük saklanır, neden yazılır. Dönen değer sonucu kırmızı yapar.
  const reklamYok = (ad) => {
    d.goruntu(`${ad}-yok`);
    const g = d.gunlukBak();
    d.yaz(`${ad}-yok.log`, g);
    const satirlar = g.match(/.*(No fill|no ad config|ERROR_CODE\w+|Failed to load ad|onAdFailedToLoad|LoadAdError|Unable to resolve host|ERR_\w+).*/gi) ?? [];
    const neden = /No fill|NO_FILL|no ad config/i.test(satirlar.join()) ? 'Google bu istekte reklam vermedi (no fill)'
      : /Unable to resolve host|ERR_|NETWORK/i.test(satirlar.join()) ? 'internet hatası'
      : satirlar.length ? 'başka yükleme hatası' : 'günlükte hata yazmıyor (istek cevap vermemiş olabilir)';
    console.log(`::warning::${ad}: reklam gelmedi. Neden: ${neden}\n${satirlar.slice(-5).join('\n')}`);
    return 'reklam-yok';
  };
  const reklamEkrani = () => /AdActivity/.test(kabuk('dumpsys activity activities | grep -E "topResumedActivity|mResumedActivity|ResumedActivity:"'));

  // Reklam ekranı açılmadı: eklentinin bildirdiği kod ve ileti hata iletisine yazılır. Deneme yine kırmızıdır.
  const acilmadi = async (ad, dinleniyor) => {
    d.goruntu(`${ad}-acilmadi`);
    let hatalar = null, dugme = '';
    try {
      hatalar = JSON.parse((await s.oku(HATALAR)) ?? 'null');
      dugme = (await s.oku(`(document.querySelector('#para-reklam, #yardimci-reklam-izle') || {}).innerText || ''`)) ?? '';
    } catch (e) {
      dugme = `(sayfa okunamadı: ${e.message})`;
    }
    const g = d.gunlukBak();
    d.yaz(`${ad}-acilmadi.log`, g);
    return `${ad}: reklam ekranı açılmadı. Neden: ${acilmamaNedeni(dinleniyor, hatalar, g)} Düğmede: "${String(dugme).replace(/\s+/g, ' ').trim()}"`;
  };

  // Reklam açıldıktan sonra: görüntüsünü alır, kapanana kadar bekler.
  const reklamiBitir = async (ad) => {
    let acildi = false;
    for (let i = 0; i < 30 && !(acildi = reklamEkrani()); i++) await bekle(0.5);
    if (!acildi) throw new Error(`${ad}: reklam ekranı açılmadı`);
    await bekle(6);
    d.goruntu(`${ad}-reklam`);
    const agac = d.ekranAgaci();
    d.yaz(`${ad}-reklam.xml`, agac);
    console.log(`${ad}: reklam açık; ekran ağacı ${agac ? 'okundu' : 'okunamadı (görüntüden bakılır)'}`);
    const kapandi = await reklamiKapat({
      acik: reklamEkrani,
      serit: () => griSerit(d.hamGoruntu()),
      agac: d.ekranAgaci,
      dokun: (x, y) => kabuk(`input tap ${x} ${y}`),
      geri: () => kabuk('input keyevent 4'),
      bekle,
      kanit: (ek, a) => {
        d.goruntu(`${ad}-reklam-${ek}`);
        if (a !== undefined) d.yaz(`${ad}-reklam-${ek}.xml`, a);
      },
    });
    if (!kapandi) throw new Error(`${ad}: reklam kapanmadı`);
    await bekle(5); // yoldaki haber için oyunun kendi beklemesi 3 sn
  };

  // Kayıt kur, yeniden aç; reklam gelene kadar en çok üç kez dene.
  await d.ac('4-reklam-hazirlik', 5);
  let s = await d.sayfa();
  await s.oku(KAYIT);
  s.kapat();
  // Tarayıcı kaydı diske birkaç saniye sonra yazar; hemen kapatılırsa kayıt gider.
  kabuk('input keyevent KEYCODE_HOME');
  await bekle(12);
  let geldi = false;
  for (let tur = 1; tur <= 3 && !geldi; tur++) {
    await d.ac(`4-reklam-${tur}`, 8);
    s = await d.sayfa();
    if (!(await s.oku(`localStorage.getItem('dk-lite-ogretici') === '1'`))) throw new Error('deneme kaydı saklanmadı (deneme betiğinin sorunu)');
    await magazaAc(s);
    await bekle(1);
    geldi = await s.olana(`!!document.querySelector('#para-reklam')`, 5);
    for (let i = 0; i < REKLAM_BEKLEME_SN / 10 && !geldi; i++) {
      // Düğme pencere açılırken çizilir; reklam sonradan geldiyse Mağaza yeniden açılır.
      await magazaKapat(s);
      await bekle(10);
      await magazaAc(s);
      geldi = await s.olana(`!!document.querySelector('#para-reklam')`, 2);
    }
    if (!geldi) {
      reklamYok(`4-reklam-${tur}`);
      s.kapat();
    }
  }
  if (!geldi) return 'reklam-yok';
  if (!/configured as a test device/.test(d.gunlukBak())) throw new Error('emülatörün test cihazı olduğu günlükte yok; gerçek reklam riski, reklam açılmadı');

  // Mağaza: "Watch an ad +25". Sayaç ekranda okunur.
  d.adimAdi('5-magaza-para');
  const once = await s.oku(PARA);
  d.goruntu('5-magaza-para-once');
  if (!(await s.oku(`document.querySelector('#para-reklam').innerText`)).includes('Watch an ad')) throw new Error('düğmede "Watch an ad" yazmıyor');
  let dinleniyor = (await s.oku(DINLE)) === true;
  if (!(await s.dokunOlana('#para-reklam', reklamEkrani, 15))) throw new Error(await acilmadi('5-magaza-para', dinleniyor));
  await reklamiBitir('5-magaza-para');
  const sonra = await s.oku(PARA);
  d.goruntu('5-magaza-para-sonra');
  console.log(`para: ${once} → ${sonra}`);
  if (sonra !== once + 25) throw new Error(`reklamdan sonra para ${once} → ${sonra}, beklenen +25`);
  d.gunlukBak();

  // Bölüm: sayısı 0 olan yardımcı → soru → reklam → yardımcı kullanıldı, oyun sürüyor.
  d.adimAdi('6-yardimci');
  await magazaKapat(s);
  await bekle(1);
  await bolumeBasla(s);
  await bekle(3);
  if (!(await s.olana(`!!document.querySelector('.yardim-dugme.reklamli[data-yardim="karistir"]')`, REKLAM_BEKLEME_SN))) return reklamYok('6-yardimci');
  if (!(await s.dokunOlana('.yardim-dugme[data-yardim="karistir"]', `!!document.querySelector('#yardimci-reklam-izle')`, 5))) throw new Error('reklamdan önce soru çıkmadı');
  await bekle(1);
  if (reklamEkrani()) throw new Error('soru cevaplanmadan reklam açıldı');
  d.goruntu('6-yardimci-soru');
  dinleniyor = (await s.oku(DINLE)) === true;
  if (!(await s.dokunOlana('#yardimci-reklam-izle', reklamEkrani, 15))) throw new Error(await acilmadi('6-yardimci', dinleniyor));
  await reklamiBitir('6-yardimci');
  d.goruntu('6-yardimci-sonra');
  const durum = await s.oku(`({ soru: !!document.querySelector('#yardimci-reklam'), verilen: ${SAYAC('yardimci')}, dugme: document.querySelector('.yardim-dugme[data-yardim="karistir"]').className })`);
  console.log(`yardımcı: ${JSON.stringify(durum)}`);
  if (durum.soru || durum.verilen !== 1) throw new Error(`yardımcı ödülü gelmedi: ${JSON.stringify(durum)}`);
  await sutunaDokun(d, s, 'reklamdan sonra');
  d.gunlukBak();
  s.kapat();

  // Uçak modunda: ödül düğmesi yok, oyun takılmadan oynanır.
  await ucak(true);
  await d.ac('7-reklamsiz-oyun', 8);
  s = await d.sayfa();
  await bolumeBasla(s);
  await bekle(3);
  if (await s.oku(`!!document.querySelector('.yardim-dugme.reklamli')`)) throw new Error('internet yokken reklamlı yardımcı görünüyor');
  await sutunaDokun(d, s, 'internetsiz');
  await bekle(15);
  await sutunaDokun(d, s, 'internetsiz, 15 sn sonra');
  d.goruntu('7-reklamsiz-oyun');
  d.gunlukBak();
  s.kapat();
  await ucak(false);
  return 'tamam';
}

// Her dokunuşun sonucu beklenir (ortak.mjs → dokunOlana): dokunuş boşa giderse nerede olduğu ve basma süresi yazılır.
const magazaAc = async (s) => {
  if (!(await s.dokunOlana('#giris-magaza', `!!document.querySelector('#magaza')`, 5))) throw new Error('"Shop" düğmesinden sonra Mağaza açılmadı');
};
const magazaKapat = async (s) => {
  if (!(await s.dokunOlana('#magaza-kapat', `!document.querySelector('#magaza')`, 5))) throw new Error('Mağaza kapanmadı');
};
const bolumeBasla = async (s) => {
  if (!(await s.dokunOlana('#giris-basla', `document.querySelector('.giris').classList.contains('gizli')`, 5))) throw new Error('"Play" düğmesinden sonra bölüm başlamadı');
};

// Bir sütuna dokunur; hamle sayacı ekranda artmalı.
async function sutunaDokun(d, s, ad) {
  const HAMLE = `Number([...document.querySelectorAll('.sayac-deger')].map((e) => /^(\\d+)\\/\\d+$/.exec(e.textContent)?.[1]).find(Boolean) ?? NaN)`; // "3/60"
  const once = await s.oku(HAMLE);
  if (!(await s.dokunOlana('.sutun', `${HAMLE} > ${once}`, 4))) throw new Error(`${ad}: sütuna dokununca hamle artmadı (${once})`);
  console.log(`${ad}: oyun oynanıyor, hamle ${once} → ${await s.oku(HAMLE)}`);
}
