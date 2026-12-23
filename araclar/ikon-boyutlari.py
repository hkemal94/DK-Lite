# Uygulama ikonunun web boyları (Kemal, 30 Kasım 2026: ortak dilde Google Play'e hazır ikonlar; "ikisine de koysun").
# Görsele dokunulmaz, yalnız boyutlandırılır. Kaynak karedir ve saydam yeri yoktur (23 Aralık 2026'daki simge);
# tarayıcı ve telefon köşeleri kendisi keser.
# Kullanım: python3 araclar/ikon-boyutlari.py <kare kaynak, en az 1024> <çıktı klasörü>   (ikon-uret.py çağırır)
import os
import sys

from PIL import Image

kaynak, klasor = sys.argv[1], sys.argv[2]
os.makedirs(klasor, exist_ok=True)
im = Image.open(kaynak)
assert im.width == im.height >= 1024, f'kare ve en az 1024 bekleniyordu, {im.size} geldi'
assert im.mode == 'RGB', f'saydamlığı olmayan (RGB) görsel bekleniyordu, {im.mode} geldi'


def yaz(n, ad):
    im.resize((n, n), Image.LANCZOS).save(os.path.join(klasor, ad), optimize=True)


for n in (1024, 512, 192, 32, 16):
    yaz(n, f'ikon-{n}.png')
yaz(180, 'apple-touch-icon.png')
im.resize((48, 48), Image.LANCZOS).save(os.path.join(klasor, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)],
                                        append_images=[im.resize((n, n), Image.LANCZOS) for n in (16, 32)])
print('ikonlar:', klasor)
