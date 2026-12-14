# Gizli deneme girişi: iki aşama, mağaza derlemesinde yok

Kemal, 13 Aralık 2026: "Oyunlardaki deneme kodları için 7 kere falan basmak istemiyorum. Bulması 2 aşamalı
olsun: ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir
şifre olsun." Kemal, 10 Aralık 2026: "Gizli deneme anahtarı kapalı test sürümünde de olmasın."
Tasarım belgesi 0.78 (önceki hâli 0.59).

## Oyunda nasıl açılır (web deneme sürümü)

1. Ayarlar (dişli) → **Hakkında** → en alttaki **Sürüm 1.0** satırı (yanında küçük ok var).
2. **Sürüm** sayfası açılır: sürüm ve **Deneme kodu** düğmesi.
3. Düğmeye basınca kod alanı ve **Aç** düğmesi gelir. Kod: `komuta` (büyük-küçük harf önemsiz).
4. Doğru kodda Ayarlar'a dönülür; "Deneme modu açık · Kapat" ve "Deneme tarihi" satırları görünür, bütün
   bölümler ve lokasyonlar kilitsiz. Bu telefonda hatırlanır.
5. Yanlış kodda alan sessizce kapanır, düğme geri gelir (hata yazısı yok).

Deneme modu açıkken Sürüm sayfasında düğme yerine "Deneme modu açık · Kapat" durur.

**Gerçek bir kilit değil.** Kod oyunun kaynağında (`src/ayarlar.ts` → `DENEME_KODU`) düz yazıyla durur ve web
sürümünün dosyalarında da okunabilir. Amacı yalnız sıradan oyuncunun yanlışlıkla açmaması; ilerlemeyi ya da
satın almayı korumak için kullanılmaz.

## Hangi derlemede var

| Derleme | Komut | Giriş |
|---|---|---|
| Web deneme sürümü (GitHub Pages, `.github/workflows/yayinla.yml`) | `npm run build` | **Var** |
| Mağaza paketi (Play kapalı test, üretim; ileride App Store) | `npm run build:magaza` | **Yok** |

Ayar tek bir derleme değişkeni: `VITE_DENEME_GIRISI`. Değeri `kapali` ise giriş yok; başka her değerde ya da
hiç yazılmamışsa var. `npm run build:magaza` değişkeni depodaki `.env.magaza` dosyasından okur
(`vite build --mode magaza`).

Mağaza derlemesinde:

- Hakkında'daki Sürüm satırı düz yazıdır, dokununca bir şey olmaz; Sürüm sayfası yoktur.
- Telefonda eskiden kalmış "deneme modu açık" kaydı olsa bile deneme modu açılmaz.
- Kod, Sürüm sayfası ve deneme satırları pakete hiç girmez (derleyici kullanılmayan parçayı atar).
- Derlemenin sonunda `araclar/deneme-denetimi.mjs` paketi tarar: kod ya da girişin parçaları kalmışsa derleme
  hata verir. Play'e yüklenecek paket bu komutla derlenmeden yüklenmez.

Paketleme yöntemi (Play'in istediği uygulama paketi) henüz seçilmedi; seçilince paketleme adımı
`npm run build:magaza`'nın çıktısını (`dist/`) kullanır.

## Başka oyuna taşımak (Düzada Minigolf Club, Düzada Cards Club, Dondurmacı Kızlar)

Aynı yöntem, dört parça:

1. **Derleme değişkeni:** `.env.magaza` içine `VITE_DENEME_GIRISI=kapali`; `package.json`'a
   `"build:magaza": "npm run build -- --mode magaza && node araclar/deneme-denetimi.mjs"`. (Oyunun `build`
   betiği `vite build` ile bitmeli ki `--mode magaza` ona geçsin.) Türü `src/vite-env.d.ts`'te.
2. **Tek anahtar:** `src/deneme.ts` içinde
   `export const DENEME_GIRISI = import.meta.env.VITE_DENEME_GIRISI !== 'kapali';`. Deneme modunu okuyan işlev
   `DENEME_GIRISI && …` döner; girişi çizen her yer `if (DENEME_GIRISI)` içinde. Böylece mağaza paketinde kod da
   giriş de kalmaz.
3. **Ekran:** Ayarlar → Hakkında → Sürüm satırı → Sürüm sayfası → "Deneme kodu" düğmesi → kod alanı ve "Aç".
   Yanlış kodda alan sessizce kapanır. Yazılar oyunun çeviri dosyalarına (Türkçe ve İngilizce).
4. **Denetim:** `araclar/deneme-denetimi.mjs` (kodu ayar dosyasından okur, `dist/`'te arar); `KOD_DOSYASI` ve
   aranan kimlikler o oyuna göre değişir.
