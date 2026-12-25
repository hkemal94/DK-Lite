# Uygulama simgesini tek kaynaktan bütün boylarda üretir (Kemal, 23 Aralık 2026; tasarım belgesi 1.13).
# Kaynak: ikon-kaynak/onayli-ikon-23-aralik-2000.png (göz kırpan Ada, sarı zemin; Kemal onayladı). Çizime dokunulmaz:
# yalnız ölçeklenir ve Android'in ön katmanında zemini kenarlardan dışa uzatılır.
#
# Android uyarlanabilir simge: katman 108 birim, telefonun gösterdiği alan ortadaki 72. Görselin TAMAMI bu 72'ye oturur;
# dışında kalan pay (telefon simgeyi oynatınca görünebilir) şöyle dolar:
#   - üst ve yanlar: kenardaki sarı dışa uzar, giderek ortalama sarıya (arka plan rengi) döner;
#   - alt: alt kenardaki kol, önlük, tişört aşağı doğru uzar; bitmiş gibi durmaz.
# Ön katman saydam değildir, bu yüzden arka planla arasında çizgi görünmez.
#
# Açılış ekranı bu araçtan çıkmaz: mor zeminde oyunun külahlı logosu kalır (res/drawable-*/acilis_simgesi.png ve
# drawable*/splash.png; eski simgenin katmanı, aynen saklandı).
#
# Kullanım: python3 araclar/ikon-uret.py   (depo kökünden; web boylarını ikon-boyutlari.py ile kendisi yazar)
import os
import subprocess
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KAYNAK = os.path.join(KOK, 'araclar', 'ikon-kaynak', 'onayli-ikon-23-aralik-2000.png')
RES = os.path.join(KOK, 'android', 'app', 'src', 'main', 'res')
KATMAN, GORUNEN = 108, 72


def kaydet(im, yol):
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    im.save(yol, optimize=True)


def kenar_sarisi(a):
    """Üst ve yan kenarların (alt hariç) ortanca rengi: arka plan rengi."""
    b = 12
    noktalar = np.concatenate([a[:b].reshape(-1, 3), a[:, :b].reshape(-1, 3), a[:, -b:].reshape(-1, 3)])
    return np.median(noktalar, axis=0)


def on_katman(a, sari):
    """Görsel ortada; dışındaki pay kenarlardan uzatılmış zeminle dolu (a: kare, float)."""
    boy = a.shape[0]
    pay = round(boy * (KATMAN - GORUNEN) / 2 / GORUNEN)
    # Uzatma kenarın 8 nokta içinden alınır: en dıştaki birkaç nokta (köşede) koyu, uzayınca leke olur
    ic = 8
    t = np.pad(a[ic:-ic, ic:-ic], ((pay + ic, pay + ic), (pay + ic, pay + ic), (0, 0)), mode='edge')
    t[pay:pay + boy, pay:pay + boy] = a
    # Üst ve yanlarda kenarın ince dokusu çizgi çizgi uzamasın: kenardan uzaklaştıkça yumuşar, sonra sarıya döner
    yumusak = np.stack([ndimage.gaussian_filter(t[..., i], boy / 60) for i in range(3)], -1)
    yy, xx = np.mgrid[0:boy + 2 * pay, 0:boy + 2 * pay]
    yan = np.maximum(np.maximum(pay - xx, xx - (pay + boy - 1)), 0)
    ust = np.maximum(pay - yy, 0)
    uzak = np.maximum(yan, ust)[..., None] / pay
    dolu = yumusak * (1 - np.clip(uzak, 0, 1)) + sari * np.clip(uzak, 0, 1)
    gecis = np.clip(uzak * 6, 0, 1)
    dis = t * (1 - gecis) + dolu * gecis
    return np.where(((yan > 0) | (ust > 0))[..., None], dis, t)


def daire_kes(im):
    n = im.width
    yy, xx = np.mgrid[0:n, 0:n]
    d = np.sqrt((xx + 0.5 - n / 2) ** 2 + (yy + 0.5 - n / 2) ** 2)
    im = im.convert('RGBA')
    im.putalpha(Image.fromarray((np.clip(n / 2 - d + 0.5, 0, 1) * 255).round().astype('uint8')))
    return im


def main():
    im = Image.open(KAYNAK).convert('RGB')
    a = np.array(im).astype(float)
    sari = kenar_sarisi(a)
    renk = '#%02X%02X%02X' % tuple(int(round(c)) for c in sari)
    print('arka plan sarısı', renk)

    subprocess.run([sys.executable, os.path.join(KOK, 'araclar', 'ikon-boyutlari.py'), KAYNAK,
                    os.path.join(KOK, 'public', 'ikon')], check=True)
    # Google Play simgesi: 512, 32 bit PNG, kare, saydam nokta yok (Play köşeleri kendi yuvarlar; sınır 1 MB)
    play = os.path.join(KOK, 'docs', 'magaza', 'gorseller', 'ikon-512.png')
    kaydet(im.resize((512, 512), Image.LANCZOS).convert('RGBA'), play)
    assert os.path.getsize(play) <= 1024 * 1024, 'Play simgesi 1 MB üstünde'

    # iPhone ve App Store simgesi: 1024, kare, saydamsız (iPhone köşeleri kendi yuvarlar)
    kaydet(im.resize((1024, 1024), Image.LANCZOS),
           os.path.join(KOK, 'ios', 'App', 'App', 'Assets.xcassets', 'AppIcon.appiconset', 'AppIcon-512@2x.png'))

    katman = on_katman(a, sari)
    katman = Image.fromarray(np.clip(katman.round(), 0, 255).astype('uint8'), 'RGB')
    for ad, k in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
        klasor = os.path.join(RES, f'mipmap-{ad}')
        kaydet(im.resize((round(48 * k),) * 2, Image.LANCZOS), os.path.join(klasor, 'ic_launcher.png'))
        kaydet(daire_kes(im.resize((round(48 * k),) * 2, Image.LANCZOS)), os.path.join(klasor, 'ic_launcher_round.png'))
        kaydet(katman.resize((round(KATMAN * k),) * 2, Image.LANCZOS), os.path.join(klasor, 'ic_launcher_foreground.png'))
    with open(os.path.join(RES, 'values', 'ic_launcher_background.xml'), 'w', encoding='utf-8') as f:
        f.write(f'<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">{renk}</color>\n</resources>\n')
    print('bitti')


if __name__ == '__main__':
    main()
