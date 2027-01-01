// DK Lite'ta ödüllü reklam akışı, oyuncu gibi (24 Aralık 2026; tasarım belgesi 1.21): Mağaza'da para, bölümde sorulu yardımcı,
// uçak modunda reklamsız oyun. Dokunuşlar ekrana; oyunun sayfası yalnız okunur (tek ek: reklam eklentisinin "gösterilemedi"
// haberini dinleyen kulak, 30 Aralık 2026; oyunun davranışını değiştirmez). Başta tek seferlik kayıt kurulur (5. bölüm
// açık, yardımcılar 0), yoksa öğretici bölümü bitirip yardımcıları tüketmek gerekirdi.
//
// Gerçek reklam riski: Google, emülatörü kendiliğinden test cihazı sayar
// (https://developers.google.com/admob/android/next-gen/test-ads). Yine de günlükte "configured as a test device" görülmeden
// reklam düğmesine basılmaz; reklamın içeriğine hiç dokunulmaz ("Test Ad" yazısı görünse bile), kapatmak için telefonun geri
// tuşu kullanılır; kapatma düğmesine ve iki parçalı reklamın "Next Ad" okuna yalnız "Test Ad" yazısı görüldüyse basılır.
// 30 Aralık 2026: DÖRT reklam yerinin dördü de açılır ve ödülü bir kez verir (para, can, ek hamle, yardımcı). Ayrıca: yarıda kapanan
// reklam ödül vermez (reklam açıkken oyunun simgesine basılır; reklamın içine dokunulmaz), reklamdan sonra oyunun sesi geri gelir,
// internet yokken Mağaza'da da reklam düğmesi yoktur. "Hamle bitti" penceresi emülatörde açılamıyor (bölümü hamle sınırına kadar
// oynamak gerekir): ek hamlenin reklam birimi eklentiden doğrudan gösterilir; düğmesinin kendisi araclar/telefon-denetimi.cjs 3f'de.
import { readFileSync } from 'node:fs';
import AYAR from './deneme-ayari.mjs';
import { bekle, kabuk } from './ortak.mjs';
import { griSerit, reklamiKapat } from './reklam-ekrani.mjs';

const KAYIT = `(() => {
  const L = localStorage, bugun = new Date().toLocaleDateString('sv');
  L.setItem('dk-lite-ogretici', '1');
  L.setItem('dk-lite-nasil', '1');
  L.setItem('dk-lite-kayit', JSON.stringify({ acik: 5, yildizlar: [3, 3, 3, 3] }));
  L.setItem('dk-lite-yardim', JSON.stringify({ adet: { 'bant-bosalt': 0, karistir: 0, 'sabir-durdur': 0, 'fazla-bant': 0, 'ek-sutun': 0, 'ek-hamle': 0, hiz: 0 }, seri: 0, gunlukSira: 2, gunlukTarih: bugun }));
  return true;
})()`;
const PARA = `Number([...document.querySelectorAll('.para-gosterge .para-sayi')].pop()?.textContent ?? NaN)`;
// Can kaydını yazar ve oyunun bu sayfadaki sonraki can yazışlarını tutar (oyun belleğindeki canı her saniye kayda geri yazar; yoksa
// yazılan değer bir saniyede silinir). Uygulama yeniden açılınca oyun bu kaydı okur. Yalnız deneme içindir.
export const CAN_YAZ = (can) => `(() => {
  const asil = Storage.prototype.setItem;
  asil.call(localStorage, 'dk-lite-can', JSON.stringify({ can: ${can}, sonDolum: Date.now(), sinirsizBitis: 0 }));
  Storage.prototype.setItem = function (k, v) { if (k !== 'dk-lite-can') asil.call(this, k, v); };
  return true;
})()`;
export const EKRANDA_CAN = `[...document.querySelectorAll('.can-gosterge')].map((e) => e.dataset.can).join()`;
const CAN = `JSON.parse(localStorage.getItem('dk-lite-can') ?? '{}').can ?? -1`;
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

// Oyunun sesi açık mı, telefonun günlüğünden: tarayıcı her ses akışına numara verir ("s#3"). Her akışın SON olayına bakılır; son
// olayı "Start" olan en az bir akış varsa ses açıktır (oyun reklamdan sonra eski akışını yeniden başlatabilir; arada kısa süren başka
// akışlar olabilir). `reklamda` = [a, b]: numarası a'dan büyük, b'den büyük olmayan akışlar reklam ekranı açıkken başlamıştır,
// reklamındır, oyunun sesi sayılmaz. Dönen: true, false ya da null (günlükte ses satırı yok; bu Android sürümünde okunamıyor).
export function sesAkislari(gunluk, surec) {
  const son = new Map();
  for (const satir of gunluk.split('\n')) {
    const m = /AAudioStream_request(Start|Stop)\(s#(\d+)\) called/.exec(satir);
    if (m && satir.trim().split(/\s+/)[2] === String(surec)) son.set(Number(m[2]), m[1]);
  }
  return son;
}
export function sesAcik(gunluk, surec, reklamda = null) {
  const son = sesAkislari(gunluk, surec);
  if (!son.size) return null;
  return [...son].some(([no, olay]) => olay === 'Start' && !(reklamda && no > reklamda[0] && no <= reklamda[1]));
}
const enBuyukAkis = (gunluk, surec) => Math.max(-1, ...sesAkislari(gunluk, surec).keys());

// Ek hamlenin reklam birimi (.env.magaza; hiçbir yere yazılmaz).
const EK_HAMLE_BIRIMI = /^VITE_ADMOB_ODUL_EK_HAMLE=(ca-app-pub-\d+\/\d+)\s*$/m.exec(readFileSync(new URL('../../.env.magaza', import.meta.url), 'utf8'))?.[1];

// Reklam isteği başarısız olursa oyun bir dakika sonra yeniden ister, bir istek en çok bir dakika sürer (src/reklam.ts):
// iki yeni denemeye yetecek bekleme.
const REKLAM_BEKLEME_SN = 150;

export default async function reklamAkisi(d, { ucak, satir = () => {} }) {
  // Reklam kapandıktan sonra oyunun sesi geri geldi mi. `once`: reklamdan önce ses açık mıydı (değilse sınanamaz).
  // `reklamda`: [reklamdan önceki en büyük akış numarası, reklam ekranı açıkken görülen en büyük numara].
  const akisNo = () => enBuyukAkis(d.gunlukBak(), d.surec());
  let reklamdakiAkis = -1; // reklamiBitir reklam açıkken yazar
  const sesGeldi = (ad, once, reklamda) => {
    const sonra = sesAcik(d.gunlukBak(), d.surec(), reklamda);
    if (once !== true || sonra === null) return console.log(`${ad}: ses günlükten okunamadı (önce ${once}, sonra ${sonra}); ses DENENMEDİ`), 'denenmedi';
    if (!sonra) throw new Error(`${ad}: reklamdan sonra oyunun sesi geri gelmedi`);
    console.log(`${ad}: reklamdan sonra oyunun sesi geri geldi`);
    return 'geldi';
  };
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
    const bitenSayisi = () => (d.gunlukBak().match(/label=instream_ad_complete/g) ?? []).length;
    const bitenOnce = bitenSayisi();
    let acildi = false;
    for (let i = 0; i < 30 && !(acildi = reklamEkrani()); i++) await bekle(0.5);
    if (!acildi) throw new Error(`${ad}: reklam ekranı açılmadı`);
    await bekle(6);
    reklamdakiAkis = akisNo();
    d.goruntu(`${ad}-reklam`);
    const agac = d.ekranAgaci();
    d.yaz(`${ad}-reklam.xml`, agac);
    console.log(`${ad}: reklam açık; ekran ağacı ${agac ? 'okundu' : 'okunamadı (görüntüden bakılır)'}`);
    const kapandi = await reklamiKapat({
      acik: reklamEkrani,
      serit: () => griSerit(d.hamGoruntu()),
      bitenParca: () => bitenSayisi() - bitenOnce,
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

  // Mağaza, yarıda kapanan reklam: reklam açıkken oyunun simgesine basılır (Android reklam ekranını kapatır; tasarım belgesi 1.18).
  // Ödül gelmemeli, günün sayacı artmamalı, düğme "No ad available right now." yazmalı, oyunun sesi geri gelmeli. Reklamın içine
  // dokunulmaz. Reklam bu yolla kapanmazsa (Android sürümüne göre değişebilir) adım "yapılamadı" yazılır, reklam sonuna kadar izlenir.
  // Reklam ekranı görünür görünmez kapatılır (kısa test reklamı 5 sn'de ödülü verir; 30 Aralık'ta bekleme yüzünden ödül hak edilmişti).
  // Kapanıştan önce Google ödülü vermişse (günlükte "admob_reward_granted") tur yarıda sayılmaz: ödül TAM BİR KEZ gelmiş olmalı,
  // yeni reklamla yeniden denenir (en çok 3 tur; günün kaydı deneme için silinir, bekleme süresi takılmasın).
  d.adimAdi('5a-yarida');
  let yarida = 'yapılamadı';
  const odulSayisi = () => (d.gunlukBak().match(/admob_reward_granted/g) ?? []).length;
  const dugmeGelsin = async () => {
    // Yerine yeni reklam yüklenince düğme geri gelir (Mağaza yeniden açılınca çizilir).
    let geldi2 = false;
    for (let i = 0; i < REKLAM_BEKLEME_SN / 10 && !geldi2; i++) {
      await magazaKapat(s);
      await bekle(i ? 10 : 3);
      await magazaAc(s);
      geldi2 = await s.olana(`!!document.querySelector('#para-reklam') && !document.querySelector('#para-reklam').classList.contains('kapali')`, 2);
    }
    return geldi2;
  };
  for (let tur = 1; tur <= 3 && yarida === 'yapılamadı'; tur++) {
    const [para, sayac, ses, verilen, akisOnce] = [await s.oku(PARA), await s.oku(SAYAC('para')), sesAcik(d.gunlukBak(), d.surec()), odulSayisi(), akisNo()];
    const dinleniyor = (await s.oku(DINLE)) === true;
    if (!(await s.dokunOlana('#para-reklam', reklamEkrani, 15))) throw new Error(await acilmadi('5a-yarida', dinleniyor));
    const akisReklamda = akisNo(); // reklam ekranı açık: buraya kadar başlayan yeni akış reklamındır
    kabuk(`am start -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n ${AYAR.uygulama}/${AYAR.etkinlik}`);
    let kapandi = false;
    for (let i = 0; i < 24 && !(kapandi = !reklamEkrani()); i++) await bekle(0.5);
    if (!kapandi) {
      console.log('::warning::5a-yarida: oyunun simgesine basınca reklam kapanmadı; yarıda kapatma emülatörde YAPILAMADI (sahte eklentiyle denenir)');
      break; // reklam açık: aşağıdaki adım sonuna kadar izler
    }
    const hakEdildi = odulSayisi() - verilen;
    await bekle(6); // yoldaki haber için oyunun kendi beklemesi 3 sn
    d.goruntu(`5a-yarida-sonra-${tur}`);
    const [para2, sayac2, yazi] = [await s.oku(PARA), await s.oku(SAYAC('para')), await s.oku(`(document.querySelector('#para-reklam') || {}).innerText || ''`)];
    console.log(`5a-yarida, tur ${tur}: kapanmadan önce Google'ın verdiği ödül ${hakEdildi}; para ${para} → ${para2}, günün sayacı ${sayac} → ${sayac2}, düğmede "${yazi.replace(/\s+/g, ' ').trim()}"`);
    if (hakEdildi > 0) {
      // Reklam kapanmadan ödül hak edildi: yarıda değil. Ödül tam bir kez gelmiş olmalı.
      if (para2 !== para + 25 || sayac2 !== sayac + 1) throw new Error(`kapanmadan ödülü hak edilen reklam ödülü bir kez vermedi: para ${para} → ${para2}, sayaç ${sayac} → ${sayac2}`);
      await s.oku(`(localStorage.removeItem('dk-lite-reklam'), true)`);
    } else {
      if (para2 !== para || sayac2 !== sayac) throw new Error(`yarıda kapanan reklam ödül verdi: para ${para} → ${para2}, sayaç ${sayac} → ${sayac2}`);
      if (!yazi.includes('No ad available')) throw new Error(`yarıda kapanan reklamdan sonra düğmede "${yazi}" yazıyor`);
      yarida = `ödül yok, sayaç artmadı; ses ${sesGeldi('5a-yarida', ses, [akisOnce, akisReklamda])}`;
    }
    if (!(await dugmeGelsin())) return reklamYok('5a-yarida');
  }
  if (yarida === 'yapılamadı') console.log('::warning::5a-yarida: gerçek yarıda kapatma olmadı (reklam kapanmadı ya da her turda ödül kapanıştan önce hak edildi); YAPILAMADI');
  satir('reklam yarıda kapandı (Mağaza)', yarida);

  // Mağaza: "Watch an ad +25". Sayaç ekranda okunur.
  d.adimAdi('5-magaza-para');
  const once = await s.oku(PARA);
  const sesOnce = sesAcik(d.gunlukBak(), d.surec());
  const akisOnce = akisNo();
  d.goruntu('5-magaza-para-once');
  if (!(await s.oku(`document.querySelector('#para-reklam').innerText`)).includes('Watch an ad')) throw new Error('düğmede "Watch an ad" yazmıyor');
  let dinleniyor = (await s.oku(DINLE)) === true;
  // Yarıda kapatma yapılamadıysa reklam zaten açık: sonuna kadar izlenir.
  if (!reklamEkrani() && !(await s.dokunOlana('#para-reklam', reklamEkrani, 15))) throw new Error(await acilmadi('5-magaza-para', dinleniyor));
  await reklamiBitir('5-magaza-para');
  const sonra = await s.oku(PARA);
  d.goruntu('5-magaza-para-sonra');
  console.log(`para: ${once} → ${sonra}`);
  if (sonra !== once + 25) throw new Error(`reklamdan sonra para ${once} → ${sonra}, beklenen +25`);
  if ((await s.oku(SAYAC('para'))) !== 1) throw new Error(`para: günün sayacı 1 olmadı (${await s.oku(SAYAC('para'))})`);
  satir('reklam yeri 1/4: para (Mağaza)', `açıldı, ödül bir kez (+25); ses ${sesGeldi('5-magaza-para', sesOnce, [akisOnce, reklamdakiAkis])}`);
  await magazaKapat(s);
  await bekle(1);

  // Ek hamle: penceresi emülatörde açılamıyor; reklam birimi eklentiden doğrudan gösterilir (birim yüklü ve ödül veriyor mu).
  d.adimAdi('5d-ek-hamle');
  if (!EK_HAMLE_BIRIMI) throw new Error('.env.magaza: ek hamlenin reklam birimi okunamadı');
  let ekAcildi = false;
  for (let i = 0; i < REKLAM_BEKLEME_SN / 10 && !ekAcildi; i++) {
    await s.oku(`(() => { window.__ekHamle = { durum: 'bekliyor' };
      window.Capacitor.Plugins.AdMob.showRewardVideoAd({ adId: ${JSON.stringify(EK_HAMLE_BIRIMI)} }).then(() => (window.__ekHamle.durum = 'odul'), (e) => (window.__ekHamle = { durum: 'red', kod: e && e.code, ileti: e && e.message })); return true; })()`);
    for (let k = 0; k < 10 && !(ekAcildi = reklamEkrani()); k++) await bekle(0.5);
    if (ekAcildi) break;
    const r = await s.oku('window.__ekHamle');
    console.log(`ek hamle: reklam henüz gösterilemedi (${r.durum}, kod ${r.kod ?? 'yok'}, "${String(r.ileti ?? '').replace(/ca-app-pub-[\d/~]+/g, '[kimlik]')}"); beklenecek`);
    if (r.durum === 'red' && !/^No Reward Video Ad/.test(r.ileti ?? '')) throw new Error(`ek hamle: eklenti reklamı göstermedi: kod ${r.kod ?? 'yok'}, "${r.ileti}"`);
    await bekle(10);
  }
  if (!ekAcildi) return reklamYok('5d-ek-hamle');
  await reklamiBitir('5d-ek-hamle');
  const ek = await s.oku('window.__ekHamle');
  console.log(`ek hamle: ${JSON.stringify(ek)}`);
  if (ek.durum !== 'odul') throw new Error(`ek hamlenin reklamı ödül vermedi: ${JSON.stringify(ek)}`);
  satir('reklam yeri 3/4: ek hamle', 'birim doğrudan gösterildi: açıldı, ödül haberi geldi (düğmesi sahte eklentiyle denenir)');
  d.gunlukBak();

  // Bölüm: sayısı 0 olan yardımcı → soru → reklam → yardımcı kullanıldı, oyun sürüyor.
  d.adimAdi('6-yardimci');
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
  satir('reklam yeri 4/4: yardımcı (bölümde)', 'açıldı, ödül bir kez, oyun sürüyor');
  d.gunlukBak();

  // Can: can 0 iken "Play" → "No lives" penceresi → "Watch an ad +1 life". Oyun canı açılışta bir kez okur, sonra belleğinden sürer
  // ve her saniye kayda geri yazar: can kaydı yazılır (CAN_YAZ, oyunun bu sayfadaki sonraki yazışları tutulur), uygulama yeniden
  // açılır ve ekranda canın 0 göründüğü doğrulanır (30 Aralık 2026). Adımın sonunda kayıt yeniden doldurulur; sonraki adım (uçak modu)
  // zaten yeniden açar.
  d.adimAdi('5c-can');
  const canYaz = async (can) => {
    await s.oku(CAN_YAZ(can));
    s.kapat();
    kabuk('input keyevent KEYCODE_HOME'); // tarayıcı kaydı diske birkaç saniye sonra yazar
    await bekle(12);
  };
  await canYaz(0);
  await d.ac('5c-can', 8);
  s = await d.sayfa();
  if (!(await s.olana(`(() => { const c = ${EKRANDA_CAN}; return c !== '' && c.split(',').every((x) => x === '0'); })()`, 10)))
    throw new Error(`can kaydı oyuna geçmedi: ekranda can "${await s.oku(EKRANDA_CAN)}" (deneme betiğinin sorunu)`);
  let testCihazi = false;
  for (let i = 0; i < 30 && !(testCihazi = /configured as a test device/.test(d.gunlukBak())); i++) await bekle(2);
  if (!testCihazi) throw new Error('emülatörün test cihazı olduğu günlükte yok; gerçek reklam riski, reklam açılmadı');
  let canVar = false;
  for (let i = 0; i < REKLAM_BEKLEME_SN / 10 && !canVar; i++) {
    if (!(await s.dokunOlana('#giris-basla', `!!document.querySelector('#can-yok')`, 5))) throw new Error('can yokken "Play" düğmesinden sonra can penceresi açılmadı');
    canVar = await s.olana(`!!document.querySelector('#can-reklam')`, 2);
    if (!canVar) {
      if (!(await s.dokunOlana('#can-yok .odul-tamam', `!document.querySelector('#can-yok')`, 5))) throw new Error('can penceresi kapanmadı');
      await bekle(10);
    }
  }
  if (!canVar) return reklamYok('5c-can');
  const canOnce = await s.oku(CAN);
  d.goruntu('5c-can-once');
  if (!(await s.oku(`document.querySelector('#can-reklam').innerText`)).includes('Watch an ad')) throw new Error('can düğmesinde "Watch an ad" yazmıyor');
  dinleniyor = (await s.oku(DINLE)) === true;
  if (!(await s.dokunOlana('#can-reklam', reklamEkrani, 15))) throw new Error(await acilmadi('5c-can', dinleniyor));
  await reklamiBitir('5c-can');
  d.goruntu('5c-can-sonra');
  const canSonra = { can: await s.oku(CAN), verilen: await s.oku(SAYAC('can')), pencere: await s.oku(`!!document.querySelector('#can-yok')`) };
  console.log(`can: ${canOnce} → ${JSON.stringify(canSonra)}`);
  if (canSonra.can !== canOnce + 1 || canSonra.verilen !== 1 || canSonra.pencere) throw new Error(`can ödülü bir kez gelmedi: ${canOnce} → ${JSON.stringify(canSonra)}`);
  satir('reklam yeri 2/4: can (ayrı açılışta)', 'açıldı, ödül bir kez (+1 can)');
  await canYaz(5);
  d.gunlukBak();

  // Uçak modunda: ödül düğmesi yok, oyun takılmadan oynanır.
  await ucak(true);
  await d.ac('7-reklamsiz-oyun', 8);
  s = await d.sayfa();
  await magazaAc(s);
  await bekle(1);
  if (await s.oku(`!!document.querySelector('#para-reklam')`)) throw new Error("internet yokken Mağaza'da reklam düğmesi görünüyor");
  await magazaKapat(s);
  await bekle(1);
  await bolumeBasla(s);
  await bekle(3);
  if (await s.oku(`!!document.querySelector('.yardim-dugme.reklamli')`)) throw new Error('internet yokken reklamlı yardımcı görünüyor');
  await sutunaDokun(d, s, 'internetsiz');
  await bekle(15);
  await sutunaDokun(d, s, 'internetsiz, 15 sn sonra');
  d.goruntu('7-reklamsiz-oyun');
  satir('internet yokken', 'reklam düğmesi yok (Mağaza, yardımcı), oyun oynanıyor');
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
  const HAMLE = `Number(document.querySelector('#sayac-hamle')?.dataset.hamle ?? NaN)`; // yapılan hamle; ekranda kalan hamle yazar (2.00)
  const once = await s.oku(HAMLE);
  if (!(await s.dokunOlana('.sutun', `${HAMLE} > ${once}`, 4))) throw new Error(`${ad}: sütuna dokununca hamle artmadı (${once})`);
  console.log(`${ad}: oyun oynanıyor, hamle ${once} → ${await s.oku(HAMLE)}`);
}
