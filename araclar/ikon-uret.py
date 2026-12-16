# Uygulama simgesini kaynak dosyalardan yeniden üretir (Kemal, 15 Aralık 2026; tasarım belgesi 0.89).
# Kemal: "Lite" rozeti her yerde sarı hâliyle; simgede rozet büyük (simge genişliğinin yaklaşık üçte biri);
# simgenin arka rengi paletteki koyu mor #4E2470.
#
# Çizim yeniden yapılmaz, yalnız birleştirilir:
#   - Simge: 30 Kasım'da onaylanan simge (ikon-kaynak/onayli-ikon-30-kasim-2048.png; mor zemin, ışık, ince çift
#     sarı çerçeve, ortada külahlı logo). Külahlı logo, ışık ve çerçeve dokunulmadan kalır.
#   - Rozet: marka kitinin tek kaynağı (ikon-kaynak/dk-lite_lite-rozeti.svg; PNG'si dk-lite_lite-rozeti-seffaf.png,
#     SVG'den dışa aktarılmış hâli). Elle çizilmez.
# Yapılan üç iş:
#   1. Zemindeki mor, kenardaki tonu #4E2470 olacak biçimde koyulaşır (yalnız mora yakın noktalar; ışık, logo ve
#      çerçeve morluktan uzak oldukları için yerinde kalır).
#   2. Eski, eğik ve kabartmalı rozet silinir; yeri çevresindeki zeminle doldurulur.
#   3. Kitteki sarı rozet simge genişliğinin üçte biri boyunda konur. İki yer var:
#        normal: eski rozetin yeri (sağ alt), web simgeleri, Play ve App Store ile kare Android simgesi için;
#        yuvarlak: biraz içeride, Android'in yuvarlak simgesi ve uyarlanabilir ön katmanı için (daire maskede
#        rozet kesilmesin diye; Android'in her maskede kesmediği orta daire 108 dp'lik katmanda 66 dp).
#   Eski Android açılış ekranı (drawable*/splash.png) da yeni simgeyle, aynı yer ve boyda yeniden yazılır.
#
# 16 Aralık 2026 (Kemal; tasarım belgesi 0.90):
#   - 16 ve 32 px sekme simgelerinde (ikon-16, ikon-32 ve favicon.ico'nun 16 ve 32'si) rozet kaybolmasın: o boylarda
#     küçültülmüş rozet yerine sade bir sarı şerit konur, külaha biraz daha yakın ve büyük. Şerit kitteki rozetin
#     sadeleştirilmiş hâli: zemin #FFC928, yazı kitteki "Lite" yolunun aynısı (koyu mor #4E2470); 32'de ince koyu mor
#     kenar var, 16'da yok (kenar o boyda yazıyı yer). Doğrudan hedef boyda çizilir, büyükten küçültülmez.
#   - Android uyarlanabilir simgenin ön katmanında (ve yuvarlak simgede) altın çerçeve çizgisi yok: maske çerçeveyi
#     yamuk kesiyordu. Çerçeve, simgenin kenar bandındaki sarı noktalardan bulunup çevresindeki zeminle doldurulur.
#     Kare Android simgesinde, web simgelerinde, Play ve App Store ikonunda çerçeve kalır.
#
# Kullanım: python3 araclar/ikon-uret.py   (depo kökünden; çıktılar yerine yazılır, sonra ikon-boyutlari.py çalışır)
import io
import os
import re
import subprocess
import sys

import cairosvg
import numpy as np
from PIL import Image
from scipy import ndimage

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAYNAK = os.path.join(KOK, 'araclar', 'ikon-kaynak')
RES = os.path.join(KOK, 'android', 'app', 'src', 'main', 'res')

YENI_MOR = np.array([0x4E, 0x24, 0x70], float)  # #4E2470, DK Lite paleti (koyu mor)
ESKI_MOR = np.array([95, 47, 134], float)       # onaylı simgenin kenardaki zemin rengi (ölçüldü)
ROZET_ORAN = 1 / 3                               # rozet genişliği / simge genişliği (gölge dahil)

# Eski rozetin bulunduğu kutu (2048'lik simgede; çerçeve çizgileri bunun dışında kalır)
ESKI_KUTU = (1160, 1480, 1905, 1885)  # x0, y0, x1, y1

# Rozetin yeri, simge genişliğine oranla (rozet kutusunun sağ ve alt kenarı, gölge dahil)
YER_NORMAL = (0.918, 0.903)
# Yuvarlak: rozetin ortası (0.69, 0.745); en uzak noktası merkezden simgenin ~0.45'i kadar uzakta
YER_YUVARLAK_ORTA = (0.69, 0.745)

# Küçük boylardaki sarı şerit (simge genişliğine oranla x0, y0, x1, y1; piksele oturur) ve kenarı olsun mu
SERIT_KUCUK = {
    16: ((0.0625, 0.5625, 0.9375, 0.9375), False),  # 14 × 6 px
    32: ((0.22, 0.60, 0.88, 0.90), True),           # 21 × 10 px
}
SARI = '#FFC928'
KOYU_MOR = '#4E2470'


def oku(ad):
    return Image.open(os.path.join(KAYNAK, ad)).convert('RGBA')


def zemini_koyulas(a):
    """Mora yakın noktaları kenar tonu #4E2470 olacak oranda koyulaştırır; ötekiler yerinde kalır."""
    rgb = a[..., :3]
    uzaklik = np.sqrt(((rgb - ESKI_MOR) ** 2).sum(-1))
    agirlik = np.exp(-(uzaklik / 60.0) ** 2)[..., None]
    oran = YENI_MOR / ESKI_MOR
    a[..., :3] = rgb * (1 - agirlik) + rgb * oran * agirlik
    return a


def eski_rozet_maskesi(a):
    x0, y0, x1, y1 = ESKI_KUTU
    r, g, b = (a[y0:y1, x0:x1, i] for i in range(3))
    # Rozet sarı, turuncu ya da koyu kahve: mavisi kırmızısına göre düşük. Zemin (mor ve ışık) öyle değil.
    rozet = b < 0.72 * r
    rozet = ndimage.binary_opening(rozet, iterations=2)
    etiket, n = ndimage.label(rozet)
    boy = ndimage.sum(rozet, etiket, range(1, n + 1))
    rozet = etiket == (1 + int(np.argmax(boy)))  # en büyük parça rozetin kendisi
    rozet = ndimage.binary_fill_holes(rozet)       # içindeki mor "Lite" yazısı da
    rozet = ndimage.binary_dilation(rozet, iterations=10)  # kenar yumuşaması ve gölgesi
    m = np.zeros(a.shape[:2], bool)
    m[y0:y1, x0:x1] = rozet
    return m


def doldur(a, maske):
    """Maskelenen yeri çevresindeki zeminden yayarak doldurur (kaba-ince sırayla yumuşak geçiş)."""
    ys, xs = np.where(maske)
    y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
    asil = a[y0:y1, x0:x1, :3].copy()
    m = maske[y0:y1, x0:x1]
    bilinen = ~m
    # Sınır: çevredeki zeminin yumuşatılmış hâli (küçük yıldız ve damla süsleri doluma iz bırakmasın)
    sinir = np.stack([ndimage.median_filter(asil[..., i], size=31) for i in range(3)], -1)
    # Başlangıç: en yakın bilinen noktanın rengi
    _, (iy, ix) = ndimage.distance_transform_edt(m, return_indices=True)
    p = sinir[iy, ix]
    for _ in range(3000):
        ort = (np.roll(p, 1, 0) + np.roll(p, -1, 0) + np.roll(p, 1, 1) + np.roll(p, -1, 1)) / 4
        p = np.where(bilinen[..., None], sinir, ort)
    a[y0:y1, x0:x1, :3] = np.where(m[..., None], p, asil)
    return a


def rozet_resmi(genislik):
    r = oku('dk-lite_lite-rozeti-seffaf.png')
    r = r.crop(r.getchannel('A').getbbox())
    yukseklik = round(genislik * r.height / r.width)
    return r.resize((genislik, yukseklik), Image.LANCZOS)


def rozet_koy(temel, yer):
    S = temel.width
    rozet = rozet_resmi(round(S * ROZET_ORAN))
    if yer == 'normal':
        x = round(YER_NORMAL[0] * S) - rozet.width
        y = round(YER_NORMAL[1] * S) - rozet.height
    else:
        x = round(YER_YUVARLAK_ORTA[0] * S - rozet.width / 2)
        y = round(YER_YUVARLAK_ORTA[1] * S - rozet.height / 2)
    sonuc = temel.copy()
    sonuc.alpha_composite(rozet, (x, y))
    # Denetim: rozetin merkezden en uzak noktası (simge genişliğine oranla)
    al = np.array(rozet.getchannel('A')) > 8
    yy, xx = np.where(al)
    uzak = np.sqrt(((xx + x + 0.5 - S / 2) ** 2) + ((yy + y + 0.5 - S / 2) ** 2)).max() / S
    return sonuc, uzak


def cerceveyi_sil(a):
    """Altın çerçeve çizgilerini siler (Android ön katmanı için): kenar bandındaki sarı noktalar ve çevresi,
    yakınındaki zeminin yumuşatılmış rengiyle dolar. Logo ve külah bandın dışında kalır."""
    S = a.shape[0]
    yy, xx = np.mgrid[0:S, 0:S]
    dx = np.minimum(xx, S - 1 - xx)
    dy = np.minimum(yy, S - 1 - yy)
    kenar = np.minimum(dx, dy)
    # Bant: kenarlardan ~%2–%10 içerisi; köşelerde çerçeve içeri kıvrıldığı için köşe kareleri de (~%17,5)
    bant = (kenar > 40 * S / 2048) & ((kenar < 200 * S / 2048) | ((dx < 360 * S / 2048) & (dy < 360 * S / 2048)))
    r, b = a[..., 0], a[..., 2]
    m = bant & (b < 0.85 * r) & (a[..., 3] > 0)
    m = ndimage.binary_dilation(m, iterations=6) & (kenar > 30 * S / 2048)
    asil = a[..., :3].copy()
    _, (iy, ix) = ndimage.distance_transform_edt(m, return_indices=True)
    dolgu = asil[iy, ix]
    dolgu = np.stack([ndimage.gaussian_filter(dolgu[..., i], 8) for i in range(3)], -1)
    a[..., :3] = np.where(m[..., None], dolgu, asil)
    return a


def serit(genislik, yukseklik, kenar):
    """Küçük boylar için sade sarı şerit: kitteki rozetin zemin rengi ve "Lite" yazısının yolu, hedef boyda çizilir."""
    svg = open(os.path.join(KAYNAK, 'dk-lite_lite-rozeti.svg'), encoding='utf-8').read()
    yol = re.search(r'id="yazi"[^>]* d="([^"]+)"', svg).group(1)
    yx0, yx1, yy0, yy1 = 16.36, 47.464, 8.028, 20.972  # yazının kitteki kutusu
    tw, th = yx1 - yx0, yy1 - yy0
    olcek = min(yukseklik * 0.68 / th, (genislik - 0.6 * yukseklik) / tw)
    tx = (genislik - tw * olcek) / 2 - yx0 * olcek
    ty = (yukseklik - th * olcek) / 2 - yy0 * olcek
    rx = yukseklik * 0.275
    if kenar:
        zemin = (f'<rect x="0.5" y="0.5" width="{genislik - 1}" height="{yukseklik - 1}" rx="{rx}" fill="{SARI}" '
                 f'stroke="{KOYU_MOR}" stroke-width="1"/>')
    else:
        zemin = f'<rect width="{genislik}" height="{yukseklik}" rx="{rx}" fill="{SARI}"/>'
    cizim = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{genislik}" height="{yukseklik}">{zemin}'
             f'<path fill="{KOYU_MOR}" transform="translate({tx},{ty}) scale({olcek})" d="{yol}"/></svg>')
    png = cairosvg.svg2png(bytestring=cizim.encode(), output_width=genislik, output_height=yukseklik)
    return Image.open(io.BytesIO(png)).convert('RGBA')


def kucuk_simge(temel, boy):
    """16 ve 32 px: rozetsiz simge küçültülür, üstüne o boya göre çizilmiş sarı şerit konur."""
    im = temel.resize((boy, boy), Image.LANCZOS)
    (x0, y0, x1, y1), kenar = SERIT_KUCUK[boy]
    X0, Y0, X1, Y1 = (round(v * boy) for v in (x0, y0, x1, y1))
    im.alpha_composite(serit(X1 - X0, Y1 - Y0, kenar), (X0, Y0))
    return im


def kaydet(im, yol, boy=None):
    if boy:
        im = im.resize((boy, boy), Image.LANCZOS)
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    im.save(yol, optimize=True)


def daire_kes(im):
    S = im.width
    yy, xx = np.mgrid[0:S, 0:S]
    d = np.sqrt((xx + 0.5 - S / 2) ** 2 + (yy + 0.5 - S / 2) ** 2)
    maske = np.clip(S / 2 - d + 0.5, 0, 1)
    a = np.array(im).astype(float)
    a[..., 3] *= maske
    return Image.fromarray(a.round().astype('uint8'), 'RGBA')


def zemine_koy(im, renk):
    z = Image.new('RGBA', im.size, tuple(int(c) for c in renk) + (255,))
    z.alpha_composite(im)
    return z


def main():
    a = np.array(oku('onayli-ikon-30-kasim-2048.png')).astype(float)
    maske = eski_rozet_maskesi(a)
    a = zemini_koyulas(a)
    a = doldur(a, maske)
    temel = Image.fromarray(np.clip(a.round(), 0, 255).astype('uint8'), 'RGBA')

    normal, uzak_n = rozet_koy(temel, 'normal')
    # Yuvarlak simge ve ön katman çerçevesiz (16 Aralık)
    cercevesiz = Image.fromarray(np.clip(cerceveyi_sil(a.copy()).round(), 0, 255).astype('uint8'), 'RGBA')
    yuvarlak, uzak_y = rozet_koy(cercevesiz, 'yuvarlak')
    print(f'rozet en uzak nokta / simge: normal {uzak_n:.3f}, yuvarlak {uzak_y:.3f}')
    assert uzak_y < 0.5, 'yuvarlak simgede rozet daireye taşıyor'

    # Web simgeleri (köşeler eskisi gibi saydam); küçük boylar ve favicon ikon-boyutlari.py ile
    kaydet(normal, os.path.join(KOK, 'public', 'ikon', 'ikon-1024.png'), 1024)
    subprocess.run([sys.executable, os.path.join(KOK, 'araclar', 'ikon-boyutlari.py'),
                    os.path.join(KOK, 'public', 'ikon', 'ikon-1024.png'), os.path.join(KOK, 'public', 'ikon')], check=True)
    # 16 ve 32 px: sarı şeritli küçük simge (ikon-boyutlari.py'nin küçülttüğünün üstüne yazar); favicon'un 48'i normal
    kucukler = {n: kucuk_simge(temel, n) for n in (16, 32)}
    for n, im in kucukler.items():
        im.save(os.path.join(KOK, 'public', 'ikon', f'ikon-{n}.png'), optimize=True)
    normal.resize((48, 48), Image.LANCZOS).save(os.path.join(KOK, 'public', 'ikon', 'favicon.ico'),
                                                sizes=[(16, 16), (32, 32), (48, 48)],
                                                append_images=[kucukler[16], kucukler[32]])

    # Google Play ikonu: 512, kare, köşeler zemin rengiyle dolu (saydam köşe yok; eskisi de böyleydi)
    kaydet(zemine_koy(normal, YENI_MOR), os.path.join(KOK, 'docs', 'magaza', 'gorseller', 'google-play-ikon-512', 'ikon-512.png'), 512)

    # Android: kare (eski tip) simge, yuvarlak simge, uyarlanabilir ön katman (108 dp)
    yogunluk = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}
    # Ön katman: simge 70 dp (görünen 72 dp alanın hemen içinde); yuvarlak yerdeki rozetin en uzak noktası 70 × uzak_y dp,
    # 33 dp'lik (66 dp çaplı) güvenli dairenin içinde kalmalı.
    on_dp = 70
    assert on_dp * uzak_y <= 33, f'ön katmanda rozet güvenli daireden taşıyor ({on_dp * uzak_y:.1f} dp)'
    print(f'ön katman: simge {on_dp} dp, rozetin en uzak noktası merkezden {on_dp * uzak_y:.1f} dp (sınır 33)')
    for ad, k in yogunluk.items():
        kaydet(normal, os.path.join(RES, f'mipmap-{ad}', 'ic_launcher.png'), round(48 * k))
        kaydet(daire_kes(yuvarlak.resize((round(48 * k * 4),) * 2, Image.LANCZOS)),
               os.path.join(RES, f'mipmap-{ad}', 'ic_launcher_round.png'), round(48 * k))
        katman = round(108 * k)
        icerik = yuvarlak.resize((round(on_dp * k),) * 2, Image.LANCZOS)
        on = Image.new('RGBA', (katman, katman), tuple(int(c) for c in YENI_MOR) + (255,))
        on.alpha_composite(icerik, ((katman - icerik.width) // 2, (katman - icerik.height) // 2))
        kaydet(on, os.path.join(RES, f'mipmap-{ad}', 'ic_launcher_foreground.png'))

    # Eski Android'in (11 ve öncesi) açılış ekranı: #4E2470 zemin, ortada simge, kısa kenarın %36'sı (eskisi gibi)
    import glob
    for yol in sorted(glob.glob(os.path.join(RES, 'drawable*', 'splash.png'))):
        g, y = Image.open(yol).size
        boy = round(min(g, y) * 0.36)
        acilis = Image.new('RGBA', (g, y), tuple(int(c) for c in YENI_MOR) + (255,))
        acilis.alpha_composite(normal.resize((boy, boy), Image.LANCZOS), ((g - boy) // 2, (y - boy) // 2))
        acilis.convert('RGB').save(yol, optimize=True)
    print('bitti')


if __name__ == '__main__':
    main()
