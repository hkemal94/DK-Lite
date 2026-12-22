// Arka müzik (Kemal, 22 Aralık 2026: iki parça sırayla; tasarım belgesi 1.09). Bağlamı src/ses.ts verir.
// Bir parça birkaç tur döner, sonra yumuşak geçişle öbürüne geçer. Bütün zamanlama ses bağlamının saatiyle yapılır:
// bağlam uyuyunca (arka plan, reklam, telefon yan) müzik olduğu yerde durur, uyanınca oradan sürer.

interface Parca {
  yol: string;
  sure: number; // bir turun tam uzunluğu (sn)
  tur: number; // öbürüne geçmeden kaç tur (DENEME)
}
export const PARCALAR: Parca[] = [
  { yol: 'sesler/muzik-lofi.mp3', sure: 30, tur: 4 },
  { yol: 'sesler/muzik-ninni.mp3', sure: 36, tur: 3 },
];
// Müziğin kendi kısıklığı: "Ses seviyesi" çubuğu %100'deyken de geçerli, oyun seslerine dokunmaz. Kemal dinledi,
// 22 Aralık 2026: "biraz daha kısık". 0,5 = -6 dB; dosyalar yaklaşık -28,5 LUFS, oyunda -34,5 olur.
export const MUZIK_KAZANCI = 0.5;
export const GECIS_SN = 4; // parçadan parçaya geçiş (DENEME)
const GIRIS_SN = 1.5; // ilk başlarken yavaş açılış
const SUSMA_SN = 0.25; // anahtar kapanınca kısılma
// mp3 kodlayıcısının başa eklediği sessizlik (LAME: 1105 örnek). Çoğu tarayıcı atar; atmayan varsa döngü ondan sonra başlar.
const MP3_BASI = 1105;

interface Calan {
  sira: number;
  kaynak: AudioBufferSourceNode;
  kazanc: GainNode;
  basla: number;
}

let b: AudioContext | null = null;
let ana: GainNode | null = null;
let calan: Calan | null = null;
let sonraki: Calan | null = null;
let siradaki = 0; // açılınca hangi parçadan başlanır
let istek = false; // müzik çalsın mı
const hazir: (AudioBuffer | null)[] = PARCALAR.map(() => null);
const iniyor = PARCALAR.map(() => false);

async function indir(sira: number): Promise<void> {
  if (!b || hazir[sira] || iniyor[sira]) return;
  iniyor[sira] = true;
  try {
    const cevap = await fetch(PARCALAR[sira].yol);
    if (cevap.ok) hazir[sira] = await b.decodeAudioData(await cevap.arrayBuffer());
  } catch {
    // İnmedi ya da çözülemedi: sıradaki açılışta yeniden denenir; bu sırada eldeki parça döner.
  }
  iniyor[sira] = false;
  if (hazir[sira]) ilerle();
}

function kur(sira: number, basla: number, giris: number): Calan | null {
  const ses = hazir[sira];
  if (!b || !ana || !ses) return null;
  const { sure } = PARCALAR[sira];
  const kaynak = b.createBufferSource();
  const kazanc = b.createGain();
  kaynak.buffer = ses;
  // Boşluksuz döngü: tam bir tur, örneği örneğine.
  const bas = ses.duration - sure > 0.02 ? MP3_BASI / ses.sampleRate : 0;
  kaynak.loop = true;
  kaynak.loopStart = bas;
  kaynak.loopEnd = Math.min(ses.duration, bas + sure);
  kazanc.gain.setValueAtTime(0, basla);
  kazanc.gain.linearRampToValueAtTime(1, basla + giris);
  kaynak.connect(kazanc).connect(ana);
  kaynak.start(basla, bas);
  return { sira, kaynak, kazanc, basla };
}

// Çalan yoksa başlatır; varsa ve öbür parça inmişse geçişi turun sonuna kurar.
function ilerle(): void {
  if (!istek || !b) return;
  if (!calan) {
    const sira = hazir[siradaki] ? siradaki : hazir.findIndex((h) => h);
    if (sira < 0) return void indir(siradaki);
    calan = kur(sira, b.currentTime, GIRIS_SN);
  }
  if (!calan || sonraki) return;
  const oburu = (calan.sira + 1) % PARCALAR.length;
  if (!hazir[oburu]) return void indir(oburu);
  const { sure, tur } = PARCALAR[calan.sira];
  const gecen = Math.ceil((b.currentTime + 0.1 - calan.basla) / sure);
  const gecis = calan.basla + Math.max(tur, gecen) * sure;
  sonraki = kur(oburu, gecis, GECIS_SN);
  if (!sonraki) return;
  const biten = calan;
  biten.kazanc.gain.setValueAtTime(1, gecis);
  biten.kazanc.gain.linearRampToValueAtTime(0, gecis + GECIS_SN);
  biten.kaynak.stop(gecis + GECIS_SN);
  biten.kaynak.onended = () => {
    if (calan !== biten) return;
    calan = sonraki;
    sonraki = null;
    siradaki = calan?.sira ?? 0;
    ilerle();
  };
}

export function muzikCal(baglam: AudioContext, seviye: number): void {
  b = baglam;
  const kazanc = seviye * MUZIK_KAZANCI;
  if (!ana) {
    ana = b.createGain();
    ana.gain.value = kazanc;
    ana.connect(b.destination);
  } else ana.gain.setTargetAtTime(kazanc, b.currentTime, 0.05);
  istek = true;
  ilerle();
}

export function muzikSustur(): void {
  istek = false;
  if (!b || !ana) return;
  const an = b.currentTime;
  ana.gain.setTargetAtTime(0, an, SUSMA_SN / 4);
  for (const c of [calan, sonraki]) {
    if (!c) continue;
    c.kaynak.onended = null;
    c.kaynak.stop(an + SUSMA_SN);
  }
  calan = null;
  sonraki = null;
  ana = null; // yeniden açılınca yeni kanal: kısılan eskisiyle karışmaz
}
