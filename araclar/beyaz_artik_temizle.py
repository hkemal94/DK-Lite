# Görsellerdeki eski beyaz arka plan artıklarını temizler (Kemal, 15 Aralık 2026: koyu zeminde
# dondurmacının yüzünün yanında ve saçla boyun arasında beyaz lekeler görünüyordu).
#
# Üç iş yapar:
#  1) Elle verilen noktalardan başlayarak (BOSLUKLAR) kapalı arka plan boşluğunu (saçla yüz, saçla
#     boyun arası gibi) saydam yapar. Boşluğun kenarındaki karışık noktaların beyazı ayıklanır:
#     rengi hemen yanındaki çizimin renginden alınır, saydamlığı ne kadar beyaz olduğuna göre azalır.
#  2) Çizimin koyu dış çizgisinin dışında kalan ince açık şeridi (çıkartma gibi beyaz kenar) siler.
#     Yalnız yakınında koyu çizgi olan açık noktalar silinir; çizimin kendi beyazına (aşçı şapkası,
#     önlük, krem, logo yazısı) dokunulmaz, çünkü onlar ya dışarıyla değil koyu çizgiyle sınırlıdır
#     ya da yanlarında koyu çizgi yoktur.
#  3) Dış kenardaki yarı saydam noktalardan içeriye göre daha açık olanların rengini içerideki dolu
#     noktalardan alır (saydamlık aynı kalır); hiç dolu noktaya ulaşmayan soluk beyaz kırıntı silinir.
#
# Gözün akı, diş, önlük gibi beyazlar elle seçilmediği sürece silinmez. Her dosya önce-sonra
# görüntüsüyle gözle denetlenir (docs/ekran/beyaz-artik/).
# Kullanım: python3 araclar/beyaz_artik_temizle.py dosya1.webp dosya2.webp ...
# Her dosyada bir kez çalıştırılır (ikinci kez çalışırsa kenar biraz daha incelir).
import sys
import os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

# Kapalı arka plan boşlukları: dosya adı -> boşluğun içinden birer nokta (x, y).
BOSLUKLAR = {
    'dondurmaci-bas.webp': [(14, 74), (78, 98)],
    'dondurmaci.webp': [(75, 93)],
}

KARE = np.ones((3, 3), bool)


def zemin(al, esik=20, en_az=30):
    # Gerçek saydam zemin: en az `en_az` noktalık saydam alanlar. Çizimin içindeki tek tük saydam
    # iğne deliklerinden başlanmaz (onlardan başlayınca giysinin içinde delik açılıyordu).
    lab, n = nd.label(al < esik, KARE)
    if not n:
        return np.zeros(al.shape, bool)
    boy = nd.sum(np.ones(al.shape), lab, range(1, n + 1))
    return np.isin(lab, np.nonzero(boy >= en_az)[0] + 1)


def _ici_renk(rgb, bilinen, hedef, adim=8):
    # Hedef noktalara, bilinen noktalardan içeriden dışarıya adım adım renk yayar.
    rgb = rgb.copy()
    bilinen = bilinen.copy()
    H, W = bilinen.shape
    for _ in range(adim):
        eksik = hedef & ~bilinen
        if not eksik.any():
            break
        pm = np.pad(bilinen.astype(float), 1)
        pr = np.pad(rgb * bilinen[..., None], ((1, 1), (1, 1), (0, 0)))
        top = np.zeros_like(rgb)
        say = np.zeros((H, W))
        for dy in (0, 1, 2):
            for dx in (0, 1, 2):
                top += pr[dy:dy + H, dx:dx + W]
                say += pm[dy:dy + H, dx:dx + W]
        yeni = eksik & (say > 0)
        rgb[yeni] = top[yeni] / say[yeni][:, None]
        bilinen |= yeni
    return rgb, bilinen


def bosluklari_sil(a, tohumlar):
    rgb, al = a[..., :3], a[..., 3]
    mn = rgb.min(-1)
    sat = rgb.max(-1) - mn
    acik = (mn >= 180) & (sat <= 55) & (al > 0)
    lab, _ = nd.label(acik)  # dört yönlü bağ: koyu çizginin köşesinden sızmaz
    bolge = np.zeros(al.shape, bool)
    for x, y in tohumlar:
        if lab[y, x]:
            bolge |= lab == lab[y, x]
    if not bolge.any():
        return 0
    # Boşluğun kenarındaki iki sıra karışık nokta: beyazdan arındırılır.
    halka = nd.binary_dilation(bolge, KARE, iterations=2) & ~bolge & (al > 0)
    ic = ~bolge & ~halka & (al >= 200)
    renk, bulundu = _ici_renk(rgb.astype(float), ic, halka)
    for y, x in zip(*np.nonzero(halka & bulundu)):
        P = rgb[y, x].astype(float)
        F = renk[y, x]
        pay = 255 - F
        k = pay > 25
        t = float(np.clip(((255 - P)[k] / pay[k]).max(), 0, 1)) if k.any() else 1.0
        a[y, x, 3] = al[y, x] * t
        a[y, x, :3] = F
    a[bolge, 3] = 0
    return int(bolge.sum())


def seridi_sil(a, adim=3):
    rgb, al = a[..., :3], a[..., 3]
    L = rgb.mean(-1)
    sat = rgb.max(-1) - rgb.min(-1)
    acik = (al > 0) & (L > 140) & (sat < 90)
    ulasilan = zemin(al)
    for _ in range(adim):
        ulasilan = ulasilan | (nd.binary_dilation(ulasilan, KARE) & acik)
    # Koyu çizgi açık noktanın İÇ tarafında olmalı: yakındaki (5x5) koyu noktalardan biri saydam
    # zeminden daha uzakta. Böylece çizginin içindeki beyaz giysiye (aşçı ceketi) dokunulmaz.
    koyu = (al >= 200) & (L < 110)
    uzaklik = nd.distance_transform_edt(~zemin(al))
    koyu_uzaklik = nd.maximum_filter(np.where(koyu, uzaklik, 0), size=5)
    sil = ulasilan & (al >= 20) & (uzaklik <= 2.5) & (koyu_uzaklik > uzaklik + 0.5)
    eski_al = al.copy()
    a[sil, 3] = 0
    # Silinince çevresi dolu kalan nokta (çizimin içinde delik) geri konur; rengi çevresindeki
    # dolu noktaların ortalamasıdır.
    for _ in range(3):
        dolu = a[..., 3] >= 200
        komsu = nd.uniform_filter(dolu.astype(float), 3) * 9
        delik = sil & (a[..., 3] == 0) & (komsu >= 6)
        if not delik.any():
            break
        renk, bulundu = _ici_renk(a[..., :3].copy(), dolu, delik, adim=1)
        a[delik, :3] = renk[delik]
        a[delik, 3] = eski_al[delik]
        sil = sil & ~delik
    return int(sil.sum())


def kenari_boya(a):
    rgb, al = a[..., :3].copy(), a[..., 3]
    dolu = al >= 240
    disi = nd.binary_dilation(zemin(al, 10), KARE)
    hedef = (al > 0) & ~dolu
    renk, bulundu = _ici_renk(rgb, dolu, hedef, adim=6)
    L = rgb.mean(-1)
    Lr = renk.mean(-1)
    # Yalnız içeriden belirgin açık olan kenar noktaları boyanır.
    boya = hedef & bulundu & (L > Lr + 25)
    a[boya, :3] = renk[boya]
    # Hiç dolu noktaya ulaşamayan soluk açık kırıntı (dışla bağlantılı).
    kirinti = hedef & ~bulundu & disi & (L > 170)
    a[kirinti, 3] = 0
    return int(boya.sum()), int(kirinti.sum())


def temizle(yol):
    im = Image.open(yol).convert('RGBA')
    a = np.array(im).astype(float)
    ad = os.path.basename(yol)
    b = bosluklari_sil(a, BOSLUKLAR.get(ad, []))
    s = seridi_sil(a)
    k, c = kenari_boya(a)
    return Image.fromarray(np.clip(np.rint(a), 0, 255).astype('uint8'), 'RGBA'), (b, s, k, c)


if __name__ == '__main__':
    for f in sys.argv[1:]:
        yeni, say = temizle(f)
        yeni.save(f, 'WEBP', quality=92, method=6)
        print(f'{f}: boşluk {say[0]}, şerit {say[1]}, boyanan kenar {say[2]}, kırıntı {say[3]}')
