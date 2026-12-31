// Ayar dosyası denetimi (src/veri/oyun-ayarlari.json). KKM'deki panel bu dosyayı değiştirir;
// yanlış bir değer oyunu bozmasın diye derlemeden önce burada denetlenir (npm run build bunu
// önce çalıştırır; sorun varsa derleme durur, oyun yayına çıkmaz).
// Çalıştırma: node araclar/ayar-denetimi.mjs   (sorun yoksa "Ayar dosyası temiz" yazar)
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const DOSYA = join(KOK, 'src/veri/oyun-ayarlari.json');
const sorunlar = [];
const sorun = (yer, yazi) => sorunlar.push(`${yer}: ${yazi}`);

let a;
try {
  a = JSON.parse(readFileSync(DOSYA, 'utf8'));
} catch (e) {
  console.error('Ayar dosyası okunamadı (biçim bozuk):', e.message);
  process.exit(1);
}

const tamSayi = (x) => Number.isInteger(x);
const pozitif = (x) => tamSayi(x) && x > 0;
const oran = (x) => typeof x === 'number' && x >= 0 && x <= 1;
const renk = (x) => typeof x === 'string' && /^#[0-9a-fA-F]{6}$/.test(x);
const dosyaVar = (yol) => existsSync(join(KOK, 'public', yol));
const css = readFileSync(join(KOK, 'src/stil.css'), 'utf8');

// Bölüm sayısı ve lokasyonlar
if (!pozitif(a.bolumSayisi)) sorun('bolumSayisi', 'pozitif tam sayı olmalı');
const lok = a.lokasyon ?? {};
if (!pozitif(lok.bolumSayisi)) sorun('lokasyon.bolumSayisi', 'pozitif tam sayı olmalı');
// Yıldız kilidi 30 Aralık 2026'da kalktı (tasarım belgesi 1.28): `acmaYildizi` alanı artık yok.
if ('acmaYildizi' in lok) sorun('lokasyon.acmaYildizi', 'bu alan kalktı (yıldız kilidi yok); silinmeli');
// Liste yalnız zemin renkleridir ve biterse baştan döner (Kemal, 30 Aralık 2026; tasarım belgesi 1.28: yer adları ve
// kartlar kalktı, 601–1200 aynı 20 rengin ikinci turu). Eskiden her 30 bölüme ayrı bir lokasyon şarttı (adı ve kartı
// vardı); o kural bu yüzden kalktı. En az bir renk olmalı.
if (!Array.isArray(lok.liste) || lok.liste.length < 1) sorun('lokasyon.liste', 'en az bir renk olmalı');
(lok.liste ?? []).forEach((l, i) => {
  if (!l.ad || typeof l.ad !== 'string') sorun(`lokasyon.liste[${i}]`, 'adı boş');
  if (!renk(l.renk)) sorun(`lokasyon.liste[${i}] (${l.ad})`, `renk "#rrggbb" biçiminde olmalı ("${l.renk}")`);
  if (l.resim && !dosyaVar(l.resim)) sorun(`lokasyon.liste[${i}] (${l.ad})`, `resim yok: public/${l.resim}`);
});

// Ürünler
const urunId = new Set();
(a.urunler ?? []).forEach((u, i) => {
  const yer = `urunler[${i}] (${u.id})`;
  if (!u.id || !/^[a-z0-9-]+$/.test(u.id)) sorun(yer, 'id yalnız küçük harf, rakam ve "-" olmalı');
  if (urunId.has(u.id)) sorun(yer, 'aynı id iki kez');
  urunId.add(u.id);
  if (!u.ad) sorun(yer, 'adı boş');
  if (!['dondurma', 'tatli', 'icecek'].includes(u.tur)) sorun(yer, 'tür "dondurma", "tatli" ya da "icecek" olmalı');
  if (!renk(u.renk)) sorun(yer, 'renk "#rrggbb" biçiminde olmalı');
  if (!dosyaVar(`gorseller/urunler/${u.id}.webp`)) sorun(yer, `resmi yok: public/gorseller/urunler/${u.id}.webp`);
});
const urun = (id) => (a.urunler ?? []).find((u) => u.id === id);

// Başlangıç ürünleri ve hediyeler
const bas = a.baslangicUrunleri ?? [];
bas.forEach((id) => { if (!urunId.has(id)) sorun('baslangicUrunleri', `"${id}" ürünlerde yok`); });
if (bas.filter((id) => urun(id)?.tur === 'dondurma').length < 2) sorun('baslangicUrunleri', 'en az iki dondurma olmalı');
const hediyeBolumu = new Map();
let onceki = -1;
(a.hediyeler ?? []).forEach((h, i) => {
  const yer = `hediyeler[${i}] (${h.urun})`;
  if (!urunId.has(h.urun)) sorun(yer, 'ürünlerde yok');
  if (bas.includes(h.urun)) sorun(yer, 'başlangıç ürünü hediye olamaz');
  if (hediyeBolumu.has(h.urun)) sorun(yer, 'aynı ürün iki kez hediye');
  if (!tamSayi(h.bolum) || h.bolum < 0 || h.bolum >= a.bolumSayisi) sorun(yer, `bölüm 0 ile ${a.bolumSayisi - 1} arasında olmalı`);
  if (h.bolum <= onceki) sorun(yer, 'hediye bölümleri artan sırada olmalı (aynı bölüme iki hediye olmaz)');
  onceki = h.bolum;
  hediyeBolumu.set(h.urun, h.bolum);
});
for (const id of urunId) if (!bas.includes(id) && !hediyeBolumu.has(id)) sorun(`urunler (${id})`, 'ne başlangıçta ne hediyede; oyunda hiç gelmez');
const acikMi = (id, no) => bas.includes(id) || (hediyeBolumu.has(id) && no > hediyeBolumu.get(id));
if (!pozitif(a.yeniUrun?.sayi)) sorun('yeniUrun.sayi', 'pozitif tam sayı olmalı');
if (!pozitif(a.yeniUrun?.sure)) sorun('yeniUrun.sure', 'pozitif tam sayı olmalı');

// Para ve mağaza
const p = a.para ?? {};
for (const k of ['yildiz', 'gunluk', 'gunluk7', 'kart']) if (!tamSayi(p[k]) || p[k] < 0) sorun(`para.${k}`, '0 ya da pozitif tam sayı olmalı');
if (!Array.isArray(p.sandik) || p.sandik.length !== 2 || !(p.sandik[0] <= p.sandik[1])) sorun('para.sandik', '[en az, en çok] olmalı');
const m = a.magaza ?? {};
for (const k of ['yardimciFiyati', 'hizFiyati', 'canFiyati', 'temaFiyati', 'kostumFiyati']) if (!pozitif(m[k])) sorun(`magaza.${k}`, 'pozitif tam sayı olmalı');
const tekId = (liste, yer) => {
  const g = new Set();
  (liste ?? []).forEach((x, i) => {
    if (!x.id || !x.ad) sorun(`${yer}[${i}]`, 'id ve ad dolu olmalı');
    if (g.has(x.id)) sorun(`${yer}[${i}]`, `"${x.id}" iki kez`);
    g.add(x.id);
  });
  if (!liste?.length) sorun(yer, 'en az bir tane olmalı');
};
// Ödüllü reklam (tasarım belgesi 0.81): dört ödülün günlük sınırı ve bekleme süresi.
const rk = a.reklam ?? {};
for (const ad of ['yardimci', 'para', 'can', 'ekHamle']) {
  const x = rk[ad] ?? {};
  if (!pozitif(x.gundeEnCok)) sorun(`reklam.${ad}.gundeEnCok`, 'pozitif tam sayı olmalı');
  if (!tamSayi(x.aradaDk) || x.aradaDk < 0) sorun(`reklam.${ad}.aradaDk`, '0 ya da pozitif tam sayı olmalı');
}
if (!pozitif(rk.para?.miktar)) sorun('reklam.para.miktar', 'pozitif tam sayı olmalı');
if (!pozitif(rk.ekHamle?.bolumdeEnCok)) sorun('reklam.ekHamle.bolumdeEnCok', 'pozitif tam sayı olmalı');
tekId(m.temalar, 'magaza.temalar');
tekId(m.kostumler, 'magaza.kostumler');
(m.temalar ?? []).forEach((x) => {
  if (!css.includes(`data-tema="${x.id}"`)) sorun(`magaza.temalar (${x.id})`, 'bu rengin görünüşü stil.css\'te yok (yeni renk için ekipten CSS gerekir)');
});
// Eski temalar (2.0.0): satılmaz ama sahibinde durur; listeden silinirse sahibinin teması kayıttan düşer.
tekId(m.eskiTemalar, 'magaza.eskiTemalar');
for (const id of ['mor', 'gece', 'sonbahar', 'deniz', 'pamuk-seker', 'kis']) {
  if (!(m.eskiTemalar ?? []).some((x) => x.id === id)) sorun('magaza.eskiTemalar', `"${id}" silinemez: 1.0.x oyuncusunun kaydında olabilir`);
}
(m.eskiTemalar ?? []).forEach((x) => {
  if ((m.temalar ?? []).some((y) => y.id === x.id)) sorun(`magaza.eskiTemalar (${x.id})`, 'kimlik satılan renklerle çakışmamalı');
  if (!css.includes(`data-tema="${x.id}"`)) sorun(`magaza.eskiTemalar (${x.id})`, 'bu temanın görünüşü stil.css\'te yok');
});
(m.kostumler ?? []).forEach((x, i) => {
  const resim = i === 0 ? 'gorseller/tezgah/dondurmaci.webp' : `gorseller/tezgah/dondurmaci-${x.id}.webp`;
  if (!dosyaVar(resim)) sorun(`magaza.kostumler (${x.id})`, `resmi yok: public/${resim}`);
});

// Bölüm ayarları
const b = a.bolumler ?? {};
(b.ilkBolumler ?? []).forEach((z, i) => {
  const no = i + 1;
  const yer = `bolumler.ilkBolumler[${i}] (bölüm ${no})`;
  for (const k of ['sutun', 'cesit', 'musteri', 'istekEnAz', 'istekEnCok', 'bantYeri']) if (!pozitif(z[k])) sorun(yer, `${k} pozitif tam sayı olmalı`);
  if (z.istekEnAz > z.istekEnCok) sorun(yer, 'istekEnAz, istekEnCok\'tan büyük olamaz');
  if (!oran(z.ikiCesitOrani)) sorun(yer, 'ikiCesitOrani 0 ile 1 arasında olmalı');
  // Bölümde o ana kadar açılmış çeşit sayısından fazlası istenemez.
  const acik = [...urunId].filter((id) => acikMi(id, no)).length;
  if (z.cesit > acik) sorun(yer, `çeşit ${z.cesit}, ama bu bölümde açılmış ürün ${acik}`);
});
const k = b.kural ?? {};
if (!(pozitif(k.musteri?.baslangic) && pozitif(k.musteri?.herKacBolumdeBir) && pozitif(k.musteri?.enCok))) sorun('bolumler.kural.musteri', 'baslangic, herKacBolumdeBir, enCok pozitif tam sayı olmalı');
for (const ad of ['cesit', 'bantYeri', 'ikiCesitOrani']) {
  const satir = k[ad];
  if (!Array.isArray(satir) || !satir.length) { sorun(`bolumler.kural.${ad}`, 'en az bir satır olmalı'); continue; }
  satir.forEach((s, i) => {
    if (i > 0 && s.bolumden <= satir[i - 1].bolumden) sorun(`bolumler.kural.${ad}[${i}]`, '"bolumden" artan sırada olmalı');
    if (ad === 'ikiCesitOrani' ? !oran(s.deger) : !pozitif(s.deger)) sorun(`bolumler.kural.${ad}[${i}]`, 'değer geçersiz');
  });
}
for (const ad of ['zor', 'cokZor']) if (!b[ad] || !tamSayi(b[ad].musteri) || !tamSayi(b[ad].bantEksik) || !oran(b[ad].ikiCesit)) sorun(`bolumler.${ad}`, 'musteri, bantEksik tam sayı; ikiCesit 0–1 olmalı');
// Müşteri tavanı (tasarım belgesi 0.74; Kemal, 8 Aralık 2026: en çok 20)
if (!pozitif(b.musteriEnCok)) sorun('bolumler.musteriEnCok', 'pozitif tam sayı olmalı');
else if (pozitif(k.musteri?.enCok) && k.musteri.enCok > b.musteriEnCok) sorun('bolumler.kural.musteri.enCok', `musteriEnCok'tan (${b.musteriEnCok}) büyük olamaz`);
// Sabır dilimleri (tasarım belgesi 0.74): ilk dilim 1. bölümden; "bolumden" artan sırada; saniye pozitif.
const sb = b.sabir?.dilimler;
if (!Array.isArray(sb) || !sb.length) sorun('bolumler.sabir.dilimler', 'en az bir dilim olmalı');
else sb.forEach((x, i) => {
  const yer = `bolumler.sabir.dilimler[${i}]`;
  if (!pozitif(x.bolumden) || (i === 0 && x.bolumden !== 1)) sorun(yer, i === 0 ? 'ilk dilim 1. bölümden başlamalı' : '"bolumden" pozitif tam sayı olmalı');
  if (i > 0 && x.bolumden <= sb[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
  if (!(typeof x.saniye === 'number' && x.saniye > 0)) sorun(yer, 'saniye pozitif olmalı');
});
// Bant hızı (tasarım belgesi 0.77): noktalar "bolum" artan sırada; kat 0,5–2 (bant durmasın, uçmasın).
const bh = b.bantHizi?.noktalar;
if (!Array.isArray(bh) || !bh.length) sorun('bolumler.bantHizi.noktalar', 'en az bir nokta olmalı');
else bh.forEach((x, i) => {
  const yer = `bolumler.bantHizi.noktalar[${i}]`;
  if (!pozitif(x.bolum)) sorun(yer, '"bolum" pozitif tam sayı olmalı');
  if (i > 0 && x.bolum <= bh[i - 1].bolum) sorun(yer, '"bolum" artan sırada olmalı');
  if (!(typeof x.kat === 'number' && x.kat >= 0.5 && x.kat <= 2)) sorun(yer, 'kat 0,5 ile 2 arasında olmalı');
});
// Lokasyon dalgası (testere dişi; tasarım belgesi 0.52)
const d = b.lokasyonDalgasi;
if (!d) sorun('bolumler.lokasyonDalgasi', 'eksik');
else {
  if (!pozitif(d.bolumden) || (pozitif(lok.bolumSayisi) && (d.bolumden - 1) % lok.bolumSayisi !== 0))
    sorun('bolumler.lokasyonDalgasi.bolumden', `bir lokasyonun ilk bölümü olmalı (1, ${(lok.bolumSayisi || 30) + 1}, ${2 * (lok.bolumSayisi || 30) + 1} ...)`);
  for (const blok of ['baslangic', 'bitis', 'lokasyonBasiArtis']) {
    const v = d[blok] ?? {};
    for (const ad of ['musteri', 'cesit', 'bantYeri']) {
      const iyi = blok === 'lokasyonBasiArtis' ? tamSayi(v[ad]) : pozitif(v[ad]);
      if (!iyi) sorun(`bolumler.lokasyonDalgasi.${blok}.${ad}`, blok === 'lokasyonBasiArtis' ? 'tam sayı olmalı' : 'pozitif tam sayı olmalı');
    }
    const o = v.ikiCesitOrani;
    if (blok === 'lokasyonBasiArtis' ? typeof o !== 'number' || o < -1 || o > 1 : !oran(o)) sorun(`bolumler.lokasyonDalgasi.${blok}.ikiCesitOrani`, '0 ile 1 arasında olmalı');
  }
  if (pozitif(d.baslangic?.cesit) && pozitif(d.bitis?.cesit) && Math.max(d.baslangic.cesit, d.bitis.cesit) > 6) sorun('bolumler.lokasyonDalgasi', 'çeşit en çok 6 olabilir');
  // Artışı duran değerler (Kemal, 5 Aralık 2026; tasarım belgesi 0.60): bölüm, dalganın ikinci lokasyonundan sonraki bir lokasyonun ilk bölümü.
  for (const [ad, no] of Object.entries(d.artisDurur ?? {})) {
    if (ad === 'aciklama') continue;
    if (!['musteri', 'cesit', 'bantYeri', 'ikiCesitOrani'].includes(ad)) sorun(`bolumler.lokasyonDalgasi.artisDurur.${ad}`, 'bilinmeyen değer');
    else if (!pozitif(no) || no <= d.bolumden || (pozitif(lok.bolumSayisi) && (no - d.bolumden) % lok.bolumSayisi !== 0))
      sorun(`bolumler.lokasyonDalgasi.artisDurur.${ad}`, `dalganın ilk lokasyonundan sonraki bir lokasyonun ilk bölümü olmalı (${d.bolumden + (lok.bolumSayisi || 30)}, ${d.bolumden + 2 * (lok.bolumSayisi || 30)} ...)`);
  }
}
const y = b.yeniOgeler ?? {};
for (const ad of ['buzluTop', 'gizliTop', 'aceleciMusteri', 'kilitliSutun', 'ucCesitMusteri']) {
  if (!y[ad] || !pozitif(y[ad].bolum) || y[ad].bolum > a.bolumSayisi) sorun(`bolumler.yeniOgeler.${ad}`, `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
  if (ad !== 'kilitliSutun' && !oran(y[ad]?.oran)) sorun(`bolumler.yeniOgeler.${ad}`, 'oran 0 ile 1 arasında olmalı');
  // Sıklık dilimleri (isteğe bağlı; tasarım belgesi 0.74): öğenin bölümünden sonra, artan sırada, oran 0–1.
  const dl = y[ad]?.dilimler;
  if (dl !== undefined) {
    if (!Array.isArray(dl)) sorun(`bolumler.yeniOgeler.${ad}.dilimler`, 'liste olmalı');
    else dl.forEach((x, i) => {
      const yer = `bolumler.yeniOgeler.${ad}.dilimler[${i}]`;
      if (!pozitif(x.bolumden) || x.bolumden <= y[ad].bolum) sorun(yer, `"bolumden" ${y[ad].bolum}. bölümden sonra olmalı`);
      if (i > 0 && x.bolumden <= dl[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
      if (!oran(x.oran)) sorun(yer, 'oran 0 ile 1 arasında olmalı');
    });
  }
}
// Kilitli bant yeri (tasarım belgesi 0.56): dilimler artan sırada; açılma biçimi 'musteri' ya da 'tur'.
const kb = y.kilitliBantYeri;
if (!kb || !pozitif(kb.bolum) || kb.bolum > a.bolumSayisi) sorun('bolumler.yeniOgeler.kilitliBantYeri', `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
else if (!Array.isArray(kb.dilimler) || !kb.dilimler.length) sorun('bolumler.yeniOgeler.kilitliBantYeri.dilimler', 'en az bir dilim olmalı');
else kb.dilimler.forEach((x, i) => {
  const yer = `bolumler.yeniOgeler.kilitliBantYeri.dilimler[${i}]`;
  if (!pozitif(x.bolumden) || x.bolumden < kb.bolum) sorun(yer, `"bolumden" ${kb.bolum} ya da sonrası olmalı`);
  if (i > 0 && x.bolumden <= kb.dilimler[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
  if (x.acilis !== 'musteri' && x.acilis !== 'tur') sorun(yer, 'acilis "musteri" ya da "tur" olmalı');
  if (!pozitif(x.yer) || x.yer > 3) sorun(yer, 'yer 1 ile 3 arasında olmalı');
  if (x.acilis === 'musteri' && !pozitif(x.musteri)) sorun(yer, 'musteri pozitif tam sayı olmalı');
});
// Çabuk bozulan ürün (tasarım belgesi 0.57): katlar pozitif, fazla oranı 0 ya da pozitif.
const cb = y.cabukBozulan;
if (!cb || !pozitif(cb.bolum) || cb.bolum > a.bolumSayisi) sorun('bolumler.yeniOgeler.cabukBozulan', `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
else {
  for (const ad of ['bantKati', 'sutunKati']) if (!(typeof cb[ad] === 'number' && cb[ad] > 0)) sorun(`bolumler.yeniOgeler.cabukBozulan.${ad}`, 'pozitif sayı olmalı');
  if (!(typeof cb.fazlaOrani === 'number' && cb.fazlaOrani >= 0)) sorun('bolumler.yeniOgeler.cabukBozulan.fazlaOrani', '0 ya da pozitif sayı olmalı');
}
// Yön değiştiren bant (tasarım belgesi 0.60): dilimler artan sırada, "tur" pozitif; uyarı turu 0 ile en kısa dilim arasında.
const yb = y.yonBant;
if (!yb || !pozitif(yb.bolum) || yb.bolum > a.bolumSayisi) sorun('bolumler.yeniOgeler.yonBant', `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
else if (!Array.isArray(yb.dilimler) || !yb.dilimler.length) sorun('bolumler.yeniOgeler.yonBant.dilimler', 'en az bir dilim olmalı');
else {
  yb.dilimler.forEach((x, i) => {
    const yer = `bolumler.yeniOgeler.yonBant.dilimler[${i}]`;
    if (!pozitif(x.bolumden) || x.bolumden < yb.bolum) sorun(yer, `"bolumden" ${yb.bolum} ya da sonrası olmalı`);
    if (i > 0 && x.bolumden <= yb.dilimler[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
    if (!(typeof x.tur === 'number' && x.tur >= 0.5)) sorun(yer, '"tur" en az 0,5 olmalı');
  });
  const enKisa = Math.min(...yb.dilimler.map((x) => x.tur));
  if (!(typeof yb.uyariTur === 'number' && yb.uyariTur >= 0 && yb.uyariTur < enKisa)) sorun('bolumler.yeniOgeler.yonBant.uyariTur', 'en kısa dilimin turundan küçük, 0 ya da pozitif olmalı');
}
// Bağlı sütunlar (tasarım belgesi 0.61): dilimler artan sırada, "musteri" pozitif tam sayı.
const bs = y.bagliSutun;
if (!bs || !pozitif(bs.bolum) || bs.bolum > a.bolumSayisi) sorun('bolumler.yeniOgeler.bagliSutun', `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
else if (!Array.isArray(bs.dilimler) || !bs.dilimler.length) sorun('bolumler.yeniOgeler.bagliSutun.dilimler', 'en az bir dilim olmalı');
else bs.dilimler.forEach((x, i) => {
  const yer = `bolumler.yeniOgeler.bagliSutun.dilimler[${i}]`;
  if (!pozitif(x.bolumden) || x.bolumden < bs.bolum) sorun(yer, `"bolumden" ${bs.bolum} ya da sonrası olmalı`);
  if (i > 0 && x.bolumden <= bs.dilimler[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
  if (!pozitif(x.musteri)) sorun(yer, '"musteri" pozitif tam sayı olmalı');
});
// Sıralı sipariş (tasarım belgesi 0.62): oran 0–1, üçlü bölümü ilk bölümden sonra.
const ss = y.siraliSiparis;
if (!ss || !pozitif(ss.bolum) || ss.bolum > a.bolumSayisi) sorun('bolumler.yeniOgeler.siraliSiparis', `bölüm 1 ile ${a.bolumSayisi} arasında olmalı`);
else {
  if (!oran(ss.oran)) sorun('bolumler.yeniOgeler.siraliSiparis.oran', 'oran 0 ile 1 arasında olmalı');
  if (!pozitif(ss.ucluBolum) || ss.ucluBolum < ss.bolum) sorun('bolumler.yeniOgeler.siraliSiparis.ucluBolum', `${ss.bolum} ya da sonrası olmalı`);
}
// Öğelerin birlikteliği (tasarım belgesi 0.58): dilimler artan sırada; her dilimde en az bir takım, takımda
// bilinen öğeler, aynı öğe iki kez yok.
const bi = y.birlikte;
const BIRLIKTE_OGELER = ['ucCesit', 'kilitliBant', 'cabukBozulan', 'yonBant', 'bagliSutun', 'siraliSiparis'];
if (!bi || !Array.isArray(bi.dilimler)) sorun('bolumler.yeniOgeler.birlikte.dilimler', 'liste olmalı');
else bi.dilimler.forEach((x, i) => {
  const yer = `bolumler.yeniOgeler.birlikte.dilimler[${i}]`;
  if (!pozitif(x.bolumden) || x.bolumden > a.bolumSayisi) sorun(yer, `"bolumden" 1 ile ${a.bolumSayisi} arasında olmalı`);
  if (i > 0 && x.bolumden <= bi.dilimler[i - 1].bolumden) sorun(yer, '"bolumden" artan sırada olmalı');
  if (!Array.isArray(x.ogeler) || !x.ogeler.length) sorun(yer, '"ogeler" en az bir takım olmalı');
  else x.ogeler.forEach((t, k) => {
    if (!Array.isArray(t) || t.some((o) => !BIRLIKTE_OGELER.includes(o)) || new Set(t).size !== t.length)
      sorun(`${yer}.ogeler[${k}]`, `yalnız ${BIRLIKTE_OGELER.join(', ')}; her biri en çok bir kez`);
  });
});

// Sonsuz bölümler (tasarım belgesi 0.50)
const so = a.sonsuz ?? {};
if (typeof so.asamaBasiArtis !== 'number' || !(so.asamaBasiArtis >= 0)) sorun('sonsuz.asamaBasiArtis', '0 ya da pozitif sayı olmalı');
for (const ad of ['sandikAraligi', 'lokasyonAraligi', 'denemeSiniri']) if (!pozitif(so[ad])) sorun(`sonsuz.${ad}`, 'pozitif tam sayı olmalı');

// Günlük bölüm (tasarım belgesi 0.55)
const gu = a.gunluk ?? {};
for (const ad of ['sutun', 'cesit', 'musteri', 'istekEnAz', 'istekEnCok', 'bantYeri']) if (!pozitif(gu[ad])) sorun(`gunluk.${ad}`, 'pozitif tam sayı olmalı');
if (!oran(gu.ikiCesitOrani)) sorun('gunluk.ikiCesitOrani', '0 ile 1 arasında olmalı');
if (pozitif(gu.istekEnAz) && pozitif(gu.istekEnCok) && gu.istekEnAz > gu.istekEnCok) sorun('gunluk', 'istekEnAz istekEnCok\'tan büyük olamaz');
if (pozitif(gu.cesit) && (gu.cesit < 2 || gu.cesit > 6)) sorun('gunluk.cesit', '2 ile 6 arasında olmalı');
if (pozitif(gu.cesit) && Array.isArray(a.baslangicUrunleri) && gu.cesit > a.baslangicUrunleri.length + 1) sorun('gunluk.cesit', 'başlangıç ürünleri ve 0. bölümün hediyesinden fazla olamaz (yoksa yeni oyuncu günlük bölümü oynayamaz)');
if (typeof gu.hamleSiniri !== 'boolean') sorun('gunluk.hamleSiniri', 'true ya da false olmalı');

// Aylık tema ve etkinlik (tasarım belgesi 0.63)
const tk = a.takvim ?? {};
const SUSLER = ['kar', 'sis', 'cicek', 'gunes', 'yaprak', 'yildiz', 'seker', 'bayrak', 'kalp', 'uzum', 'zeytin', 'balon'];
const RENK_ALANLARI = ['zemin', 'zeminAcik', 'zeminKoyu', 'bant', 'bant2', 'bantYan', 'sus', 'dizi1', 'dizi2'];
const renkler = (r, yer) => {
  for (const ad of RENK_ALANLARI) if (!renk(r?.[ad])) sorun(`${yer}.renk.${ad}`, '#rrggbb biçiminde renk olmalı');
};
if (!Array.isArray(tk.aylar) || tk.aylar.length !== 12) sorun('takvim.aylar', '12 ay olmalı');
else tk.aylar.forEach((x, i) => {
  const yer = `takvim.aylar[${i}]`;
  if (x.ay !== i + 1) sorun(yer, `"ay" ${i + 1} olmalı (aylar sırayla)`);
  if (!SUSLER.includes(x.sus)) sorun(`${yer}.sus`, `yalnız ${SUSLER.join(', ')}`);
  renkler(x.renk, yer);
});
const te = tk.etkinlik ?? {};
if (!pozitif(te.bolumSayisi)) sorun('takvim.etkinlik.bolumSayisi', 'pozitif tam sayı olmalı');
for (const ad of ['musteriArtis', 'para', 'once', 'sonra']) if (!tamSayi(te[ad]) || te[ad] < 0) sorun(`takvim.etkinlik.${ad}`, '0 ya da pozitif tam sayı olmalı');
const temaIdleri = new Set();
(tk.etkinlikTemalari ?? []).forEach((x, i) => {
  const yer = `takvim.etkinlikTemalari[${i}]`;
  if (typeof x.id !== 'string' || !/^etk-[a-z0-9-]+$/.test(x.id)) sorun(`${yer}.id`, '"etk-" ile başlayan küçük harfli kimlik olmalı');
  if (temaIdleri.has(x.id) || [...(m.temalar ?? []), ...(m.eskiTemalar ?? [])].some((y) => y.id === x.id)) sorun(`${yer}.id`, 'kimlik tek olmalı (mağaza temalarıyla da çakışmasın)');
  temaIdleri.add(x.id);
  if (typeof x.ad !== 'string' || !x.ad.trim()) sorun(`${yer}.ad`, 'boş olamaz');
  if (!SUSLER.includes(x.sus)) sorun(`${yer}.sus`, `yalnız ${SUSLER.join(', ')}`);
  renkler(x.renk, yer);
});
// Kalkan etkinliklerin temaları (2.0.0): kazanmış olanın kaydında durur, listeden silinemez.
for (const tur of ['yilbasi', 'sevgililer-gunu', 'kadinlar-gunu', 'ramazan-bayrami', 'cocuk-bayrami', 'emek-gunu', 'hidirellez', 'anneler-gunu', 'dirlik-kulup-gunu', 'genclik-bayrami', 'kurban-bayrami', 'babalar-gunu',
  'deniz-senligi', 'zafer-bayrami', 'bag-bozumu', 'cumhuriyet-bayrami', 'zeytin-hasadi', 'ogretmenler-gunu', 'surek-gelenegi']) {
  if (!temaIdleri.has(`etk-${tur}`)) sorun('takvim.etkinlikTemalari', `"etk-${tur}" silinemez: 1.0.x oyuncusu kazanmış olabilir`);
}
const turler = new Set();
(tk.gunler ?? []).forEach((x, i) => {
  const yer = `takvim.gunler[${i}]`;
  if (typeof x.tur !== 'string' || !/^[a-z0-9-]+$/.test(x.tur) || turler.has(x.tur)) sorun(`${yer}.tur`, 'küçük harfli, tek kimlik olmalı');
  turler.add(x.tur);
  if (typeof x.ad !== 'string' || !x.ad.trim()) sorun(`${yer}.ad`, 'boş olamaz');
  if (!urun(x.urun)) sorun(`${yer}.urun`, `"${x.urun}" diye bir ürün yok`);
  if (!temaIdleri.has(x.tema)) sorun(`${yer}.tema`, `"${x.tema}" etkinlikTemalari'nda yok`);
});
const TARIH = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
const idler = new Set();
(tk.etkinlikler ?? []).forEach((x, i) => {
  const yer = `takvim.etkinlikler[${i}]`;
  if (!turler.has(x.tur)) sorun(`${yer}.tur`, `"${x.tur}" gunler listesinde yok`);
  if (typeof x.gun !== 'string' || !TARIH.test(x.gun)) sorun(`${yer}.gun`, '"YYYY-AA-GG" biçiminde olmalı');
  if (i > 0 && typeof x.gun === 'string' && x.gun < tk.etkinlikler[i - 1].gun) sorun(`${yer}.gun`, 'liste tarih sırasında olmalı');
  if (idler.has(`${x.tur}-${x.gun}`)) sorun(yer, 'aynı gün aynı etkinlik iki kez');
  idler.add(`${x.tur}-${x.gun}`);
  if (x.gunSayisi !== undefined && !pozitif(x.gunSayisi)) sorun(`${yer}.gunSayisi`, 'pozitif tam sayı olmalı');
  for (const ad of ['once', 'sonra']) if (x[ad] !== undefined && (!tamSayi(x[ad]) || x[ad] < 0)) sorun(`${yer}.${ad}`, '0 ya da pozitif tam sayı olmalı');
  if (x.mevsimlik && (typeof x.bitis !== 'string' || !TARIH.test(x.bitis) || x.bitis < x.gun)) sorun(`${yer}.bitis`, 'mevsimlik etkinlikte "gun"den sonra bir "YYYY-AA-GG" olmalı');
});

if (sorunlar.length) {
  console.error(`Ayar dosyasında ${sorunlar.length} sorun var (src/veri/oyun-ayarlari.json):`);
  for (const s of sorunlar) console.error('  - ' + s);
  process.exit(1);
}
console.log('Ayar dosyası temiz.');
