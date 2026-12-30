// Emülatör denemelerinin ortak parçaları: adb, günlük, ekran görüntüsü, oyunun sayfasına bağlanma (24 Aralık 2026).
// Oyuna özel bir şey yok; başka oyun deposuna olduğu gibi kopyalanır (oyunun ayarı: deneme-ayari.mjs).
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const bekle = (sn) => new Promise((r) => setTimeout(r, sn * 1000));
export const adb = (...a) => execFileSync('adb', a, { maxBuffer: 1 << 28, timeout: 90000 }).toString().replaceAll('\r', '');
export const kabuk = (komut) => {
  try {
    return adb('shell', komut).trim();
  } catch (e) {
    return (e.stdout ?? '').toString().trim();
  }
};

// Günlükte (logcat) bu uygulamanın çökmesi ve yanıt vermemesi. Başka uygulamanınki sayılmaz. Denemesi: gunluk-denetimi.mjs.
export function gunluktekiSorunlar(g, uygulama) {
  const kacik = uygulama.replaceAll('.', '\\.');
  return {
    coktu: new RegExp(`Process: ${kacik}|Process ${kacik} .*has died|>>> ${kacik} <<<`).test(g),
    yanitVermedi: new RegExp(`ANR in (Window\\{\\S+ u0 )?${kacik}`).test(g),
  };
}

// Google'ın Avrupa izni penceresi (reklam kütüphanesinin kendi penceresi; deneme makinesi Avrupa'dan bağlanırsa ilk açılışta
// oyunun girişini örter; Cards Club'da 30 Aralık 2026'da görüldü, tanıma oradan alındı). Ekran ağacında pencerenin başlığı
// ("… asks for your consent …") ile "Consent" düğmesi BİRLİKTE varsa düğmenin ortasını döner; biri eksikse null (başka pencereye
// basılmaz). `dugme`: "Consent" (kabul) ya da "Do not consent" (ret). Denemesi: gunluk-denetimi.mjs.
export function izinPenceresi(agac, dugme = 'Consent') {
  const dugumler = agac.match(/<node [^>]*>/g) ?? [];
  const oz = (n, ad) => new RegExp(` ${ad}="([^"]*)"`).exec(n)?.[1] ?? '';
  const baslik = dugumler.some((n) => /asks for your consent/.test(oz(n, 'text')));
  const bulunan = dugumler.find((n) => oz(n, 'text') === dugme && oz(n, 'class') === 'android.widget.Button' && oz(n, 'clickable') === 'true');
  const k = bulunan && /\[(\d+),(\d+)\]\[(\d+),(\d+)\]/.exec(oz(bulunan, 'bounds'))?.slice(1).map(Number);
  if (!baslik || !k) return null;
  return { x: Math.round((k[0] + k[2]) / 2), y: Math.round((k[1] + k[3]) / 2) };
}

export function denemeKur({ uygulama, etkinlik }, cikti) {
  mkdirSync(cikti, { recursive: true });
  const hatalar = [];
  let adim = 'hazirlik';
  const yaz = (ad, veri) => writeFileSync(join(cikti, ad), veri);
  const sorun = (m) => {
    hatalar.push(`${adim}: ${m}`);
    console.log(`::error::${adim}: ${m}`);
  };
  const surec = () => kabuk(`pidof ${uygulama}`).split(' ')[0];
  const hamGoruntu = () => execFileSync('adb', ['exec-out', 'screencap'], { maxBuffer: 1 << 28, timeout: 90000 }); // sıkıştırılmamış noktalar
  const goruntu = (ad) => yaz(`${ad}.png`, execFileSync('adb', ['exec-out', 'screencap', '-p'], { maxBuffer: 1 << 28, timeout: 90000 }));

  // Günlükte bu uygulamanın çökmesi ya da yanıt vermemesi. Yanıt vermemede ana iş parçacığının yığını da yazılır.
  const gunlukBak = () => {
    const g = adb('logcat', '-b', 'main,system,crash', '-d');
    yaz(`${adim}.log`, g);
    const { coktu, yanitVermedi } = gunluktekiSorunlar(g, uygulama);
    if (coktu) {
      sorun('uygulama çöktü');
      console.log(g.split('\n').filter((s) => /AndroidRuntime|DEBUG  /.test(s)).slice(0, 40).join('\n'));
    }
    if (yanitVermedi) {
      sorun('uygulama yanıt vermedi (ANR)');
      const kayit = kabuk('cat "$(ls -t /data/anr/* | head -1)"');
      yaz(`${adim}.anr.txt`, kayit);
      console.log((g.match(/Input dispatching timed out.*|Load: .*/g) ?? []).slice(0, 2).join('\n'));
      console.log(/^"main"[\s\S]*?\n\n/m.exec(kayit)?.[0].split('\n').slice(0, 45).join('\n') ?? 'yığın okunamadı');
    }
    // Ana iş parçacığının uzun bekleyişleri (60 karede 1 sn): hata değil, izlenen sayı.
    const p = surec();
    const atlanan = g.split('\n').filter((s) => s.split(/\s+/)[2] === p).join('\n').match(/Skipped \d+ frames/g) ?? [];
    if (atlanan.length) console.log(`${adim}: ${atlanan.join(', ')}`);
    return g;
  };

  // Uygulamayı kapatıp yeniden açar. Dönen: süreç numarası.
  const ac = async (ad, sn) => {
    adim = ad;
    console.log(`== ${ad}`);
    kabuk(`am force-stop ${uygulama}`);
    await bekle(2);
    kabuk('logcat -b all -c');
    console.log(kabuk(`am start -W -n ${uygulama}/${etkinlik}`).match(/(LaunchState|TotalTime).*/g)?.join(' · ') ?? 'açılış bilgisi yok');
    await bekle(5);
    const ilk = surec();
    await bekle(sn);
    const son = surec();
    if (!ilk || ilk !== son) sorun(`uygulama yaşamıyor (5. saniyede "${ilk}", sonra "${son}")`);
    return son;
  };

  // Oyunun sayfasına bağlanır. Emülatörün Android'i "userdebug" olduğu için tarayıcı geliştirici kapısı mağaza paketinde de
  // açıktır; gerçek telefonda kapalıdır. Yalnız okumak, kayıt kurmak ve düğmenin yerini bulmak için; dokunuşlar parmak gibi.
  const sayfa = async (adresParcasi = 'localhost') => {
    const p = surec();
    adb('forward', 'tcp:9333', `localabstract:webview_devtools_remote_${p}`);
    let liste = [];
    for (let i = 0; i < 10 && !liste.length; i++) {
      liste = await fetch('http://127.0.0.1:9333/json').then((r) => r.json()).then((l) => l.filter((s) => s.type === 'page' && s.url.includes(adresParcasi)), () => []);
      if (!liste.length) await bekle(1);
    }
    if (!liste.length) throw new Error('oyunun sayfasına bağlanılamadı');
    const ws = new WebSocket(liste[0].webSocketDebuggerUrl);
    await new Promise((r, h) => ((ws.onopen = r), (ws.onerror = () => h(new Error('bağlantı açılmadı')))));
    let no = 0;
    const bekleyen = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      bekleyen.get(m.id)?.(m);
      bekleyen.delete(m.id);
    };
    const oku = (kod) =>
      new Promise((r, h) => {
        const id = ++no;
        const sure = setTimeout(() => h(new Error('sayfa 15 saniyede cevap vermedi')), 15000);
        bekleyen.set(id, (m) => {
          clearTimeout(sure);
          m.result?.exceptionDetails ? h(new Error(m.result.exceptionDetails.exception?.description ?? 'sayfa hatası')) : r(m.result?.result?.value);
        });
        ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: kod, returnByValue: true, awaitPromise: true } }));
      });
    // Parmak: düğmenin ortası. Üstünde başka şey varsa dokunmaz, hata verir.
    const dokun = async (secici) => {
      const y = await oku(`(() => { const d = document.querySelector(${JSON.stringify(secici)}); if (!d) return null; const r = d.getBoundingClientRect();
        const x = r.x + r.width / 2, y = r.y + r.height / 2; const u = document.elementFromPoint(x, y); return { x, y, k: devicePixelRatio, acik: !!u && (d.contains(u) || u.contains(d)) }; })()`);
      if (!y) throw new Error(`düğme yok: ${secici}`);
      if (!y.acik) throw new Error(`düğmenin üstü kapalı: ${secici}`);
      sayfaUstu = ustunuOku(ekranAgaci()) ?? sayfaUstu; // ağaç okunamazsa oyun sayfasının son bilinen yeri
      if (sayfaUstu === undefined) throw new Error('oyun sayfasının ekrandaki yeri okunamadı');
      kabuk(`input tap ${Math.round(y.x * y.k)} ${Math.round(y.y * y.k + sayfaUstu)}`);
    };
    // Dokunur, `kosul` (sayfada okunan ifade ya da işlev) gerçekleşene kadar bekler. Simülatör çok yavaşsa parmağın basması ile
    // kalkması arasına yarım saniye girer; tarayıcı bunu "uzun basma" sayar, düğmeye tıklanmamış olur (24 Aralık 2026). Yalnız
    // uzun basma olduysa yeniden dokunulur. Kısa dokunuştan sonra koşul gerçekleşmezse oyunun hatasıdır.
    // Uzun basmayı tarayıcının kendi işareti (contextmenu) gösterir. Olayların saatinden okunmaz: "input tap" basmaya ve kalkmaya
    // aynı saati yazar, fark hep 0 çıkar (25 Aralık 2026, Android 16). Yazılan süre sayfanın iki olayı gördüğü anların arasıdır.
    const dokunOlana = async (secici, kosul, sn) => {
      const oldu = typeof kosul === 'function' ? () => bekleOlana(kosul, sn) : () => olana(kosul, sn);
      for (let i = 0; i < 3; i++) {
        await oku(`(() => { const b = (window.denemeBasma ??= {}); b.sure = -1; b.uzun = false; if (b.kurulu) return; b.kurulu = true;
          addEventListener('pointerdown', () => (b.an = performance.now()), true);
          addEventListener('contextmenu', () => (b.uzun = true), true);
          for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => (b.sure = Math.round(performance.now() - b.an)), true); })()`);
        await dokun(secici);
        if (await oldu()) {
          if (typeof kosul !== 'function') console.log(`${secici}: oldu; basma ${await oku('window.denemeBasma.sure')} ms`);
          return true;
        }
        const { sure, uzun } = await oku('({ sure: denemeBasma.sure, uzun: denemeBasma.uzun })');
        console.log(`${secici}: sonuç gelmedi; ${sure < 0 ? 'dokunuş sayfaya ulaşmadı' : `basma ${sure} ms, ${uzun ? 'uzun basma sayıldı' : 'kısa dokunuş'}`}`);
        if (!uzun) return false;
      }
      return false;
    };
    const olana = async (kosul, sn) => {
      for (let i = 0; i < sn * 2; i++) {
        if (await oku(kosul)) return true;
        await bekle(0.5);
      }
      return false;
    };
    return { oku, dokun, dokunOlana, olana, kapat: () => ws.close() };
  };
  // Ekran okunamazsa ("null root node", "could not get idle state") araç dosya yazmaz. Önce silinir, yoksa bir önceki ekranın ağacı
  // okunurdu (28 Aralık 2026: reklam açıkken oyunun Mağaza ekranı okunmuş). Okunamadıysa boş döner.
  const ekranAgaci = () => {
    kabuk('rm -f /sdcard/ekran.xml; uiautomator dump /sdcard/ekran.xml');
    const agac = kabuk('cat /sdcard/ekran.xml 2>/dev/null');
    sayfaUstu ??= ustunuOku(agac); // ilk okunan ekran oyunun girişidir
    return agac;
  };
  let sayfaUstu;
  const ustunuOku = (agac) => {
    const m = /class="android\.webkit\.WebView"[^>]*bounds="\[\d+,(\d+)\]/.exec(agac);
    return m ? Number(m[1]) : undefined;
  };
  return { hatalar, sorun, goruntu, hamGoruntu, gunlukBak, ac, sayfa, ekranAgaci, surec, yaz, adimAdi: (a) => (adim = a) };
}

// Emülatörün başka bir uygulaması (ör. Pixel Launcher) emülatör yüklüyken yanıt vermeyebilir; Android'in "isn't responding"
// penceresi oyunun üstünü örter (24 Aralık 2026, Android 16). Yeni pencereler gizlenir. Oyunun kendi çökmesi ve yanıt vermemesi
// pencereden değil günlükten okunur (gunlukBak); böyle kaldığını gunluk-denetimi.mjs gösterir.
export function pencereleriGizle() {
  kabuk('settings put global hide_error_dialogs 1');
  if (kabuk('settings get global hide_error_dialogs') !== '1') throw new Error('emülatör ayarı verilemedi: hide_error_dialogs');
}

// "Yanıt vermiyor" kaydını (/data/anr) okumak ve yabancı uygulamayı kapatmak için. Emülatör durulduktan sonra çağrılır: açılır
// açılmaz bağlantı bir an kopabiliyor ("device offline", 24 Aralık 2026, Android 16). Kopma oyunla ilgili değildir; yeniden denenir.
export async function yoneticiOl() {
  for (let i = 1; ; i++) {
    try {
      adb('root');
      await bekle(3);
      adb('wait-for-device');
      if (kabuk('id -u') === '0') return;
      throw new Error('emülatörde yönetici olunamadı');
    } catch (e) {
      if (i === 5) throw e;
      console.log(`emülatör bağlantısı koptu, yeniden deneniyor (${i})`);
      await bekle(10);
    }
  }
}

// Ekranda duran "yanıt vermiyor" / "durdu" pencerelerinden oyununki dışındakilerin süreç adları.
export const yabanciPencereler = (pencereler, uygulama) =>
  [...new Set([...pencereler.matchAll(/Application (?:Not Responding|Error): ([\w.:]+)/g)].map((m) => m[1]))].filter((s) => s.split(':')[0] !== uygulama);

// Ayardan önce açılmış pencereyi kapatır: penceresi duran uygulamanın süreci kapanınca Android pencereyi kaldırır.
// Oyununkine dokunmaz. Kapanmayan pencerede deneme yapılmaz.
export async function yabanciPencereleriKapat(uygulama) {
  const yabanci = () => yabanciPencereler(kabuk('dumpsys window windows'), uygulama);
  for (let i = 0; i < 5; i++) {
    const acik = yabanci();
    if (!acik.length) return;
    console.log(`emülatörün kendi penceresi kapatılıyor: ${acik.join(', ')}`);
    for (const s of acik) kabuk(`kill -9 $(pidof ${s})`);
    await bekle(3);
  }
  if (yabanci().length) throw new Error(`emülatörün penceresi kapanmadı: ${yabanci().join(', ')}; oyun denenemedi`);
}

async function bekleOlana(kosul, sn) {
  for (let i = 0; i < sn * 2; i++) {
    if (await kosul()) return true;
    await bekle(0.5);
  }
  return false;
}

// Emülatör açılınca bir süre kendi işlerini yapar (yük 20'nin üstünde). O sırada ölçülen, uygulama değil emülatördür.
export async function emulatorDursun() {
  for (let i = 0; i < 40; i++) {
    const yuk = Number(kabuk('cat /proc/loadavg').split(' ')[0]);
    if (i % 4 === 0 || yuk < 2) console.log(`emülatör yükü ${yuk}`);
    if (yuk < 2) return;
    await bekle(10);
  }
  throw new Error('emülatör durulmadı; deneme yapılmadı');
}
