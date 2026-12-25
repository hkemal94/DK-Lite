// DK Lite'ta ödüllü reklam akışı, oyuncu gibi (24 Aralık 2026; tasarım belgesi 1.21): Mağaza'da para, bölümde sorulu yardımcı,
// uçak modunda reklamsız oyun. Dokunuşlar ekrana; oyunun sayfası yalnız okunur. Başta tek seferlik kayıt kurulur (5. bölüm
// açık, yardımcılar 0), yoksa öğretici bölümü bitirip yardımcıları tüketmek gerekirdi. Android ve iPhone denemesinde aynı akış
// çalışır; telefona özel işler (reklam ekranı açık mı, kapatma, ana ekran) ortak.mjs'lerdedir.
//
// Gerçek reklam riski: Google, emülatörü kendiliğinden test cihazı sayar
// (https://developers.google.com/admob/android/next-gen/test-ads). Yine de günlükte "configured as a test device" görülmeden
// reklam düğmesine basılmaz; reklamın kendisine hiç dokunulmaz ("Test Ad" yazısı görünse bile), kapatmak için telefonun geri
// tuşu kullanılır; kapatma düğmesine yalnız "Test Ad" yazısı okunduysa basılır.
import { bekle } from './ortak.mjs';

export const KAYIT = `(() => {
  const L = localStorage, bugun = new Date().toLocaleDateString('sv');
  L.setItem('dk-lite-ogretici', '1');
  L.setItem('dk-lite-nasil', '1');
  L.setItem('dk-lite-kayit', JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }));
  L.setItem('dk-lite-yardim', JSON.stringify({ adet: { 'bant-bosalt': 0, karistir: 0, 'sabir-durdur': 0, 'fazla-bant': 0, 'ek-sutun': 0, 'ek-hamle': 0 }, seri: 0, gunlukSira: 2, gunlukTarih: bugun }));
  return true;
})()`;
const PARA = `Number([...document.querySelectorAll('.para-gosterge .para-sayi')].pop()?.textContent ?? NaN)`;
const SAYAC = (tur) => `(JSON.parse(localStorage.getItem('dk-lite-reklam') ?? '{}').sayi ?? {})[${JSON.stringify(tur)}] ?? 0`;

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
  const { reklamEkrani } = d;

  // Reklam açıldıktan sonra: görüntüsünü alır, kapanana kadar bekler.
  const reklamiBitir = async (ad) => {
    let acildi = false;
    for (let i = 0; i < 30 && !(acildi = await reklamEkrani()); i++) await bekle(0.5);
    if (!acildi) throw new Error(`${ad}: reklam ekranı açılmadı`);
    await bekle(6);
    d.goruntu(`${ad}-reklam`);
    const agac = await d.ekranAgaci();
    d.yaz(`${ad}-reklam.xml`, agac);
    let testReklami = /Test (Ad|mode)/i.test(agac);
    console.log(`${ad}: reklam açık, "Test Ad" yazısı ${testReklami ? 'görünüyor' : 'ekran ağacında yok (görüntüye bak); kapatmak için yalnız geri tuşu'}`);
    // Ödüllü reklam en çok 60 saniye sayılır; kapatma düğmesi ödül kazanılınca gelir.
    for (let i = 0; i < 24 && (await reklamEkrani()); i++) {
      await bekle(5);
      const a = await d.ekranAgaci();
      testReklami ||= /Test (Ad|mode)/i.test(a);
      if (/reward granted|reward earned/i.test(a) || i >= 6) {
        d.goruntu(`${ad}-reklam-sonu`);
        d.yaz(`${ad}-reklam-sonu.xml`, a);
        await d.reklamiKapat(a, testReklami);
        await bekle(2);
      }
    }
    if (await reklamEkrani()) throw new Error(`${ad}: reklam kapanmadı`);
    await bekle(5); // yoldaki haber için oyunun kendi beklemesi 3 sn
  };

  // Kayıt kur, yeniden aç; reklam gelene kadar en çok üç kez dene.
  await d.ac('4-reklam-hazirlik', 5);
  let s = await d.sayfa();
  await s.oku(KAYIT);
  s.kapat();
  // Tarayıcı kaydı diske birkaç saniye sonra yazar; hemen kapatılırsa kayıt gider.
  await d.anaEkran();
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
  if (!d.testCihaziMi()) throw new Error('emülatörün test cihazı olduğu günlükte yok; gerçek reklam riski, reklam açılmadı');

  // Mağaza: "Watch an ad +25". Sayaç ekranda okunur.
  d.adimAdi('5-magaza-para');
  const once = await s.oku(PARA);
  d.goruntu('5-magaza-para-once');
  if (!(await s.oku(`document.querySelector('#para-reklam').innerText`)).includes('Watch an ad')) throw new Error('düğmede "Watch an ad" yazmıyor');
  if (!(await s.dokunOlana('#para-reklam', reklamEkrani, 15))) throw new Error('5-magaza-para: reklam ekranı açılmadı');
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
  if (await reklamEkrani()) throw new Error('soru cevaplanmadan reklam açıldı');
  d.goruntu('6-yardimci-soru');
  if (!(await s.dokunOlana('#yardimci-reklam-izle', reklamEkrani, 15))) throw new Error('6-yardimci: reklam ekranı açılmadı');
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
export const bolumeBasla = async (s) => {
  if (!(await s.dokunOlana('#giris-basla', `document.querySelector('.giris').classList.contains('gizli')`, 5))) throw new Error('"Play" düğmesinden sonra bölüm başlamadı');
};

// Bir sütuna dokunur; hamle sayacı ekranda artmalı.
export async function sutunaDokun(d, s, ad) {
  const HAMLE = `Number([...document.querySelectorAll('.sayac-deger')].map((e) => /^(\\d+)\\/\\d+$/.exec(e.textContent)?.[1]).find(Boolean) ?? NaN)`; // "3/60"
  const once = await s.oku(HAMLE);
  if (!(await s.dokunOlana('.sutun', `${HAMLE} > ${once}`, 4))) throw new Error(`${ad}: sütuna dokununca hamle artmadı (${once})`);
  console.log(`${ad}: oyun oynanıyor, hamle ${once} → ${await s.oku(HAMLE)}`);
}
