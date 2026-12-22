// Arka müzik denetimi (tasarım belgesi 1.09). Her derlemede çalışır. src/muzik.ts'in gerçek kodu, saati elle ilerletilen
// sahte bir ses bağlamıyla dakikalarca "çalınır": parçalar sırayla mı, geçişte ikisi üst üste mi, arada boşluk var mı,
// kapatınca hepsi durur mu, geç inen dosyada döngü sürer mi. Gerçek ses duyulmaz.
import { build } from 'esbuild';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const gecici = mkdtempSync(join(tmpdir(), 'dkl-muzik-'));
const hatalar = [];
const ok = (k, y) => { if (!k) hatalar.push(y); };
const bekle = () => new Promise((r) => setTimeout(r, 0));

function sahte() {
  const b = {
    currentTime: 0, destination: {}, kaynaklar: [],
    kanallar: [],
    createGain: () => {
      const g = { gain: { value: 1, setValueAtTime() {}, linearRampToValueAtTime() {}, setTargetAtTime(d) { this.value = d; } }, connect: (x) => { if (x === b.destination) b.kanallar.push(g); return x; } };
      return g;
    },
    createBufferSource() {
      const k = { bitis: Infinity, bitti: false, onended: null, connect: (x) => x, start(an, bas) { k.basla = an; k.bas = bas; }, stop(an) { k.bitis = Math.min(k.bitis, an); } };
      b.kaynaklar.push(k);
      return k;
    },
    decodeAudioData: async (yol) => ({ yol, sampleRate: 44100, duration: yol.includes('lofi') ? 30 : 36.05 }), // ninni: başı atılmamış mp3
    calanlar: (an) => b.kaynaklar.filter((k) => k.basla <= an && an < k.bitis),
    async ilerle(sn) {
      for (const son = b.currentTime + sn; b.currentTime < son; b.currentTime += 0.5) {
        for (const k of b.kaynaklar) if (!k.bitti && k.bitis <= b.currentTime) { k.bitti = true; k.onended?.(); await bekle(); }
      }
    },
  };
  return b;
}

try {
  await build({ entryPoints: [join(KOK, 'src/muzik.ts')], bundle: true, format: 'esm', outfile: join(gecici, 'm.mjs'), logLevel: 'error' });
  const ac = (n) => import(`${pathToFileURL(join(gecici, 'm.mjs')).href}?${n}`);
  let izin = () => true;
  const inen = [];
  globalThis.fetch = async (yol) => { inen.push(yol); return { ok: izin(yol), arrayBuffer: async () => yol }; };

  // 1. On dakika: sırayla, boşluksuz, geçişte tam GECIS_SN üst üste.
  let m = await ac(1);
  for (const p of m.PARCALAR) ok(existsSync(join(KOK, 'public', p.yol)), `${p.yol} yok`);
  ok(inen.length === 0, 'müzik istenmeden dosya indi');
  let b = sahte();
  m.muzikCal(b, 1);
  await bekle(); await bekle(); await bekle();
  await b.ilerle(600);
  const k = b.kaynaklar;
  ok(k.length >= 5, `on dakikada ${k.length} parça`);
  for (let i = 0; i < k.length; i++) {
    const p = m.PARCALAR[i % 2];
    ok(k[i].buffer.yol === p.yol, `${i + 1}. sırada ${k[i].buffer.yol}`);
    ok(k[i].loop && Math.abs(k[i].loopEnd - k[i].loopStart - p.sure) < 1e-9 && k[i].bas === k[i].loopStart, `${p.yol}: döngü tam tur değil`);
    if (i + 1 < k.length && k[i].bitis < Infinity) {
      ok(Math.abs(k[i].bitis - k[i + 1].basla - m.GECIS_SN) < 1e-9, `${i + 1}. geçiş üst üste değil`);
      ok(Math.abs(k[i + 1].basla - k[i].basla - p.tur * p.sure) < 1e-9, `${i + 1}. parça tur sonunda bitmiyor`);
    }
  }
  ok(k[1].loopStart > 0.02 && k[0].loopStart === 0, 'mp3 başındaki sessizlik ayrılmadı');
  ok(new Set(inen).size === 2 && inen.length === 2, `dosyalar bir kez inmeli: ${inen}`);

  // 2. Kapatınca hepsi durur; yeniden açınca tek parça başlar.
  const an = b.currentTime;
  m.muzikSustur();
  ok(b.calanlar(an + 1).length === 0, 'kapatınca çalan kaldı');
  m.muzikCal(b, 0.5);
  m.muzikCal(b, 0.7); // seviye değişince ikinci kez başlamaz
  ok(b.kanallar.at(-1).gain.value === 0.7 * m.MUZIK_KAZANCI && m.MUZIK_KAZANCI < 1, 'müzik çubuktan kısık çalmalı');
  ok(b.calanlar(an + 5).length === 1, 'yeniden açınca tek parça çalmalı');

  // 3. İkinci dosya inmezse ilk parça susmadan döner.
  izin = (yol) => yol.includes('lofi');
  m = await ac(2);
  b = sahte();
  m.muzikCal(b, 1);
  await bekle(); await bekle(); await bekle();
  await b.ilerle(300);
  ok(b.calanlar(b.currentTime).length === 1 && b.kaynaklar.length === 1, 'ikinci dosya yokken ilk parça sürmeli');
} finally {
  rmSync(gecici, { recursive: true, force: true });
}
if (hatalar.length) {
  console.error('muzik-denetimi:\n  - ' + hatalar.join('\n  - '));
  process.exit(1);
}
console.log('Arka müzik: iki parça sırayla, boşluksuz döngü, geçiş ve susma doğru.');
