# Lisanslar ve görsellerin kaynağı

Oyunda kullanılan hazır görseller. Her yeni görsel eklenince buraya yazılır.

Oyunun içindeki kısa liste (Ayarlar → Hakkında → Lisanslar ve emeği geçenler; 8 Aralık 2026,
tasarım belgesi 0.65) bu dosyanın özetidir ve `src/veri/hukuki.json` → `lisanslar`'da durur. Buraya yeni
bir kaynak türü (yazı tipi, kütüphane, ses) eklenince oradaki liste de güncellenir.

## 7. paket: parlak çizgi film görselleri (30 Ekim 2026)

Kemal'in seçtiği tarzda (tasarım belgesi 0.16) Canva'nın resim üretme aracıyla
çizildi; Kemal'in Canva hesabında, "DK Lite çalışma (7. paket görselleri)"
tasarımında duruyor (Kemal'in izniyle oraya kaydedildi ve oradan indirildi).
Kullanım koşulları Canva'nın yapay zekâ ile üretilen içerik koşullarıdır
(Kemal'in hesabı). Örnek oyunun ya da başka bir oyunun görseli araca verilmedi;
yalnız yazılı tarif kullanıldı.

| Klasör / dosya | Ne | Canva'daki resim |
|---|---|---|
| `public/gorseller/urunler/` (gazoz hariç) | 12 ürün: 5 dondurma topu, dilim pasta, küçük kek, kâsede meyve, limonata, kahve, çay | https://www.canva.com/M/MAHZYrTnF6w |
| `public/gorseller/urunler/gazoz.webp` | Gazoz şişesi. 6 Kasım 2026'da Birlik Zeytin etiketinden (KKM, Kemal'in markası) renk ve şekil esinli, yazısız etiketle yeniden çizildi; "DK Lite çalışma" tasarımının 20. sayfası. İlk çizim: https://www.canva.com/M/MAHZYpAngJY | https://www.canva.com/M/MAHaJJ059oU (saydam: MAHaJJwDGiQ) |
| `public/gorseller/musteriler/` | 10 müşteri, tam boy (baştan ayağa; 30 Ekim, belden yukarı çizimler örnek verilerek yeniden çizildi) | https://www.canva.com/M/MAHZZvKWZio (1–5), https://www.canva.com/M/MAHZZnt6WHU (6–10) |
| `public/gorseller/musteriler/musteri-11.webp` … `musteri-20.webp` | 10 yeni müşteri (5 Kasım 2026 gecesi; farklı kökenler, ten renkleri, saçlar, yaşlar). Canva'nın resim üretme aracıyla yazıyla tarif edilerek çizildi, arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 19. sayfası ("Yeni müşteriler"), Kemal'in izniyle | https://www.canva.com/M/MAHaFkfZWuE (11–15), https://www.canva.com/M/MAHaFuiDZGA (16–20); saydam hâlleri MAHaFg-nUxk, MAHaFoQyQAo |
| `public/gorseller/musteriler/musteri-12.webp` (6 Kasım'da yeniden), `musteri-21.webp` | 12: fularlı orta yaşlı kadın (eski uzun elbiseli çizimin yerine; Kemal: "ferace sevmiyorum"); 21: yazmalı nene. Canva, yazıyla tarif edilerek; arka planı Canva'da silindi; "DK Lite çalışma" tasarımının 20. sayfası | https://www.canva.com/M/MAHaJXYWxlg (12, son hâli 6 Kasım akşamı: Kemal "12 aykırı, ötekilere benzesin"; 11, 13 ve 18 örnek verilerek öbürlerinin tarzında yeniden çizildi, arka planı Canva'da silindi, 22. sayfa, saydam MAHaKGOSjdg; önceki hâli MAHaJT1RjhU, 21. sayfa; ilk hâli MAHaJBK4npc), https://www.canva.com/M/MAHaJEeUGBY (21; saydam MAHaJM-2C6g) |
| `public/gorseller/tezgah/dondurmaci.webp` | Tezgâhtaki dondurmacı (sarı tişört, mor önlük, mor kasket) | https://www.canva.com/M/MAHZYsbgjPQ |
| `public/gorseller/kulah.webp` | Bantta dondurma topunun altındaki külah | https://www.canva.com/M/MAHZYtoyWcc |
| `public/gorseller/bar/` | Bar rafındaki kafe eşyaları: kahve makinesi, bardaklar, şeker kavanozu, külah yığını, iki şurup şişesi, saksı, kâse | https://www.canva.com/M/MAHZYp3Zon8 |
| `public/gorseller/dondurmaci-bas.webp` | Bölümler ekranında kaldığın bölümün üstündeki dondurmacı başı (5 Kasım 2026, tasarım belgesi 0.31) | Kayıtta kaynağı yazılmamıştı (8 Aralık 2026 lisans karşılaştırmasında bulundu). Çizim `tezgah/dondurmaci.webp` ile aynı (mor kasket, yüz); oradan kesilmiş görünüyor, yani kaynak ve koşullar yukarıdaki Canva çizimiyle aynı. Ekip teyit etmedi |

Resimler beyaz zemini silinip tek tek kesildi ve küçültüldü (ekibin kendi
işi; Canva'dan başka araç kullanılmadı). 15 Aralık 2026'da dondurmacı başı, tezgâhtaki dondurmacı ve kostümleri, ürünler, bar eşyaları ve külahtaki beyaz zemin artıkları ekibin aracıyla (`araclar/beyaz_artik_temizle.py`) temizlendi; kaynak ve koşullar aynı. Limon topunun rengi vanilyadan
ayrılsın diye biraz daha sarı yapıldı.

## 2.0.0 çizimleri (30 Aralık 2026)

Kemal'in onayladığı çizimler. Müşteri, dükkân ve liman çizimleri Google Flow ile, Nano Banana 3 modeliyle yapıldı.

| Klasör / dosya | Ne | Kaynak |
|---|---|---|
| `public/gorseller/musteriler/` | 24 müşteri, tam boy; 01–21 oyundaki aynı numaralı kişilerin yeni çizimi, 22–24 yeni. Eski renk çeşitleri kalktı | Google Flow, Nano Banana 3 |
| `public/gorseller/dukkan/` | Dükkân sahnesi (Ada'nın arkası) ve öndeki tezgâh şeridi | Google Flow, Nano Banana 3 |
| `public/gorseller/liman.webp`, `liman-tam.webp` | Ana ekranın arkası: gün batımlı liman (dar ve geniş ekran) | Google Flow, Nano Banana 3 |
| `public/gorseller/rozetler/` | 24 rozet (8 konu; bronz, gümüş, altın). 512 pikselden 288'e küçültüldü, çizim değişmedi | Kemal'in onayladığı çizimler; hangi araçla yapıldığı kayıtta yazmıyor |

## Müşteri renk çeşitleri (5 Kasım 2026)

`public/gorseller/musteriler/musteri-NN-<renk>.webp`: yukarıdaki müşteri çizimlerinden ekibin aracıyla (`araclar/musteri_renk.py`) yalnız kıyafetin mavi tonları çevrilerek üretildi; kaynak ve koşullar asıl çizimlerle aynı. `musteri-NN-dK.webp` (parça parça renk ve desenler) de aynı çizimlerden `araclar/musteri_desen.py` ile üretildi.

## Ödül sandığı (5 Kasım 2026)

| Dosya | Ne | Kaynak |
|---|---|---|
| `public/gorseller/urunler/sakizli.webp`, `baklava.webp` | Hediye ürünler (5 Kasım 2026); eski kahve resminin yerine Türk kahvesi | Canva, 7. paketteki ürün çizimi (MAHZYrTnF6w) örnek verilerek; aynı tasarımın 15. sayfası ("Hediye ürünler (5 Kasım 2026)"). Resimler: https://www.canva.com/M/MAHaFWP1cNI, https://www.canva.com/M/MAHaFd82pXs, https://www.canva.com/M/MAHaFeEKP50, https://www.canva.com/M/MAHaFfeQJow (ayranın ilk çiziminde bardakta yazı vardı, sakızlının ilkinde pembe şeker; ikisi yeniden çizildi) |
| `public/gorseller/urunler/kahve.webp` (sade Türk kahvesi), `muzlu-sut.webp` (5 Kasım gecesi pipetli karton bardak, muz etiketli olarak yeniden çizildi; 18. sayfa, https://www.canva.com/M/MAHaFgxUYFc), `sutlac.webp`, `lokma.webp`, `profiterol.webp` | Hediye ürünler, 2. tur (5 Kasım 2026 gecesi; Türk kahvesi sadeleşti, ayran yerine muzlu süt, yeni tatlılar) | Canva, yazıyla tarif edilerek (örnek resim verilmedi; örnek verilince bütün ürün sayfası yeniden çiziliyordu); aynı tasarımın 17. sayfası ("Hediye ürünler 2"). Resimler: https://www.canva.com/M/MAHaFoLmmVo, https://www.canva.com/M/MAHaFl8hooc, https://www.canva.com/M/MAHaFigrZ04, https://www.canva.com/M/MAHaFpWFxVo, https://www.canva.com/M/MAHaFizrcRY |
| `public/gorseller/urunler/karadut.webp`, `kavun.webp`, `visne-suyu.webp`, `buzlu-kahve.webp`, `kazandibi.webp`, `kunefe.webp`, `ayva.webp`, `waffle.webp` | Hediye ürünler, 3. tur (9 Kasım 2026; Kemal seçti) | Canva, yazıyla tarif edilerek; arka planı Canva'da silindi; "DK Lite çalışma" tasarımının 23. sayfası. Resimler: https://www.canva.com/M/MAHaaHtWa4I (dondurma, içecek; saydam MAHaaIkR4Yo), https://www.canva.com/M/MAHaaFLEekw (tatlılar; saydam MAHaaEXx4p8) |
| `public/gorseller/tezgah/dondurmaci-maras.webp`, `dondurmaci-denizci.webp`, `dondurmaci-asci.webp` | Dondurmacı kızın mağazada satılan kostümleri (9 Kasım 2026) | Canva, dondurmacı çizimi örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma" tasarımının 24. sayfası. Resimler: https://www.canva.com/M/MAHaa7auTfg (Maraş; saydam MAHaa6zgXaA), https://www.canva.com/M/MAHaa_3DOjE (Denizci; saydam MAHaawlS6_o), https://www.canva.com/M/MAHaa72FSJE (Aşçı; saydam MAHaaxCSiv0). `dondurmaci.webp`: kol içi ve boyundaki beyaz lekeler saydam yapıldı (ekip). Bölüm sonundaki sevinen dondurmacı (`tezgah/dondurmaci-seviniyor.webp`, https://www.canva.com/M/MAHZYtcIINg) 8 Aralık 2026'da oyundan kalktı, dosyası silindi (Kemal) |
| `public/gorseller/tezgah/dondurmaci-kislik.webp`, `dondurmaci-yazlik.webp` | Dondurmacı kızın Kışlık ve Yazlık kostümleri (9 Kasım 2026; Kemal seçti) | Canva, dondurmacı çizimi (MAHaa5h-FRM) örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma" tasarımının 25. sayfası. Resimler: https://www.canva.com/M/MAHab9q-NVo (Kışlık; saydam MAHab_3SPj0), https://www.canva.com/M/MAHab8SAFtY (Yazlık; saydam MAHab5f6D9I) |
| `public/gorseller/sandik-acik.webp` | Ödül sandığının açık hâli. 5 Kasım gecesi yeniden çizildi: yalnız ışık, hediye kutusu yok (Canva, aynı tasarımın 18. sayfası; https://www.canva.com/M/MAHaFvqm64U). İlk hâli (içinden ışık ve hediye kutusu; kapalı hâliyle aynı kalıpta kesildi) | Canva, kapalı sandık örnek verilerek çizildi; aynı tasarımın 14. sayfası ("Sandık açık (5 Kasım 2026)"). Resim: https://www.canva.com/M/MAHaFV1NF60 |
| `public/gorseller/sandik.webp` | Ödül sandığı (mor-sarı, saydam zemin; kırpılıp 360 piksele küçültüldü) | Canva'nın resim üretme aracıyla çizildi, arka planı Canva'da silindi; Kemal'in Canva hesabında "DK Lite çalışma (7. paket görselleri)" tasarımının 13. sayfası ("Sandık (5 Kasım 2026)"), Kemal'in izniyle ("Canva'da çizilsin"). Resim: https://www.canva.com/M/MAHaFdZ3cJg |

İlk deneme sandığın üstüne kendiliğinden "DK LITE" yazısı ve tanınmış bir oyunun logosunu andıran bir amblem koyduğu için kullanılmadı; ikinci deneme yazısız istendi. Kullanım koşulları Canva'nın yapay zekâ ile üretilen içerik koşulları.

Kullanılmayan Canva çizimleri (oyunda yok): ilk Türk kahvesi (süslü fincan, MAHaFWP1cNI), ayran (MAHaFfeQJow), Düzada durak manzaraları (16. sayfa; Kemal beğenmedi).

## Mağaza öne çıkan görseli (12 Aralık 2026)

| Dosya | Ne | Kaynak |
|---|---|---|
| `docs/magaza/gorseller/google-play-one-cikan-1024x500.jpg` | Google Play öne çıkan görseli (1024 × 500): mor-sarı tente altında dondurma tezgâhı; yazısız, logosuz. Oyunun içinde yok, yalnız mağaza için | Yapay zekâ taslağı: Antigravity (Kems Ajans'ın görsel aracı), 10 Aralık 2026; iki adaydan mor tenteli olanı Kemal seçti. Kems Ajans `gece-turu-gorseller` dalı, `gorseller/2026-12-10/antigravity-is2-dk-lite-afis-2.jpg`; değiştirilmeden alındı. Başka bir oyunun görseli kullanılmadı |

## Yazı tipi

| Ne | Kaynak | Lisans |
|---|---|---|
| Poppins (normal, yarı kalın, kalın, çok kalın; Latin ve Türkçe harfler) | `@fontsource/poppins` paketi (Google Fonts'taki Poppins), oyunun içine gömülü | SIL Open Font License 1.1 (açık lisans; oyunda kullanılabilir) |

5 Kasım 2026'da eklendi (Kemal: arayüz dili soru turu, "ilk adımla").

## Yazılım

| Ne | Nerede | Lisans |
|---|---|---|
| Vite | Oyunu derleyen araç; oyunun içine yalnız küçük yükleme kodu girer | MIT |
| TypeScript | Kodun yazıldığı dil; oyunun içine girmez | Apache 2.0 |
| `@capacitor/core` 9.2.0 | Capacitor'ın çekirdeği: oyunun web kodunu Android uygulamasına bağlar (14 Aralık 2026, tasarım belgesi 0.80) | MIT |
| `@capacitor/android` 9.2.0 | Play paketinin Android kabuğu (`android/` klasörü) | MIT |
| `@capacitor/app` 9.0.2 | Yalnız Play paketinde: telefonun geri tuşu ve girişte "Evet" ile uygulamayı kapatma (16 Aralık 2026, tasarım belgesi 0.94) | MIT |
| `@capacitor-community/admob` 9.0.1 | Yalnız Play paketinde: ödüllü reklam ve Google'ın onay aracı (UMP) (14 Aralık 2026, tasarım belgesi 0.81) | MIT |
| `@capacitor/cli` 9.2.0 | Android paketini hazırlayan araç; oyunun içine girmez | MIT |

Lisans türleri paketlerin kendi `package.json` ve `LICENSE` dosyalarından (22 Aralık 2026). Capacitor paketlerinin
telif sahibi Ionic (Drifty Co.), AdMob eklentisininki Capacitor Community.

AdMob eklentisi Play paketine Google'ın iki Android kütüphanesini de getirir: Google Mobile Ads SDK
(`com.google.android.libraries.ads.mobile.sdk:ads-mobile-sdk`) ve User Messaging Platform
(`com.google.android.ump:user-messaging-platform`). Bunlar açık kaynak değil, Google'ın kendi koşullarıyla
kullanılır; koşulların tam adı ve oyundaki listeye girip girmeyeceği hukuki kontrolde bakılacak (oyundaki listede yok).

Eklenti ayrıca **WebView Native UI Engine**'i getirir (`io.github.webview-native-ui:engine` 1.2.1, MIT; yazarı eklentinin
bakımcılarından rdlabo): ekrana gömülü reklamları web sayfasıyla birlikte yerleştirir. DK Lite o reklam türünü kullanmaz,
ama eklenti onsuz derlenmez. Sürüm `android/gradle.properties`'te sabit (22 Aralık 2026); eklenti güncellenince birlikte
güncellenir. Oyundaki listede yok; Google kütüphaneleriyle birlikte hukuki kontrolde bakılacak.

Oyunda başka kütüphane yok (22 Aralık 2026, `package.json`: yukarıdakiler ve yazı tipi paketi `@fontsource/poppins`).
Oyundaki liste (Ayarlar → Hakkında → Lisanslar ve emeği geçenler → Yazılım) Capacitor ve AdMob eklentisi satırlarıyla
güncel (TR, EN, PT).

## Sesler

Dokuz ses (22 Aralık 2026, Kemal seçti; tasarım belgesi 0.99). Hepsi Freesound'dan; kırpıldı, tizi ve gürültüsü
yumuşatıldı, hafif oda yankısı eklendi (değiştirilmiş kopya). Lisanslar 22 Aralık 2026'da Freesound sayfalarından
okundu. Atıf gereken üç ses oyunda Hakkında → Lisanslar → Sesler'de yazar, eser, bağlantı ve lisansla yazılı (TR, EN, PT).
Kadın memnun ve iki çocuk sesi Freesound'daki eserin stendhal oyununun deposundaki (`arianne/stendhal`) kopyasından alındı;
çocuk sesleri orada CC BY 3.0, Freesound'da bugün CC BY 4.0 görünüyor, atıfta 4.0 yazıldı.

| Dosya | Ne | Eser · yazar | Kaynak | Lisans |
|---|---|---|---|---|
| `public/sesler/dokunma.mp3` | Sütuna dokununca | Pop 4 · quatricise | https://freesound.org/people/quatricise/sounds/789793/ | CC0 1.0 |
| `public/sesler/siparis.mp3` | Sipariş tamamlanınca | Soft-Notifications - Bell - LowDing.mp3 · LegitCheese | https://freesound.org/people/LegitCheese/sounds/571511/ | CC0 1.0 |
| `public/sesler/kazanma.mp3` | Bölüm kazanılınca | Congrats · Fupicat | https://freesound.org/people/Fupicat/sounds/607207/ | CC0 1.0 |
| `public/sesler/kadin-memnun.mp3` | Kadın müşteri memnun ayrılırken | FEMALE GIGGLE.wav · Ch0cchi | https://freesound.org/people/Ch0cchi/sounds/15288/ | **CC BY 3.0** (atıf gerekir) |
| `public/sesler/kadin-gitti.mp3` | Kadın müşteri sıkılıp giderken | defeated sigh.wav · Reitanna | https://freesound.org/people/Reitanna/sounds/252224/ | CC0 1.0 |
| `public/sesler/erkek-memnun.mp3` | Erkek müşteri memnun ayrılırken | approving hm.wav · trimono | https://freesound.org/people/trimono/sounds/519112/ | CC0 1.0 |
| `public/sesler/erkek-gitti.mp3` | Erkek müşteri sıkılıp giderken; baştaki 70 ms kısık giriş ayrıca kırpıldı | male_sigh_ML_1 · MLaudio | https://freesound.org/people/MLaudio/sounds/732803/ | CC0 1.0 |
| `public/sesler/cocuk-memnun.mp3` | Çocuk müşteri memnun ayrılırken | Girl humming.wav · Hawkeye_Sprout | https://freesound.org/people/Hawkeye_Sprout/sounds/469071/ | **CC BY 4.0** (atıf gerekir) |
| `public/sesler/cocuk-gitti.mp3` | Çocuk müşteri sıkılıp giderken | Child sigh of resgnation.wav · Hawkeye_Sprout | https://freesound.org/people/Hawkeye_Sprout/sounds/469058/ | **CC BY 4.0** (atıf gerekir) |

Arka müzik (22 Aralık 2026, Kemal seçti: ikisi sırayla; tasarım belgesi 1.09). Lisanslar 22 Aralık 2026'da parçaların kendi sayfasından
okundu; döngü için kırpıldı, seviyesi düşürüldü (değiştirilmiş kopya). Atıf gerekmez, yine de oyunda yazılı.

| Dosya | Nerede | Parça · yazar | Sayfa | Lisans |
|---|---|---|---|---|
| `public/sesler/muzik-lofi.mp3` | Arka müzik, 1. parça (30 sn döngü) | Lofi Hip Hop Loop · TheWandermiles | https://freesound.org/people/TheWandermiles/sounds/708776/ (herkese açık 128 kbps önizlemesinden) | CC0 1.0 |
| `public/sesler/muzik-ninni.mp3` | Arka müzik, 2. parça (36 sn döngü) | Happy Lullaby (song17) · cynicmusic | https://opengameart.org/content/happy-lullaby-song17 | CC0 1.0 |

Yeni ses eklenince kaynağı Kemal'e sorulur ve buraya yazılır.

## Ekran görüntüleri

- `docs/ekran-goruntuleri/`: yayındaki oyunun ekran görüntüleri; kendi işimiz.
- `docs/magaza/gorseller/`: mağaza boyutlu ekran görüntüleri (8 Aralık 2026); oyunun kendi ekranları, kendi işimiz.

## Ana sayfa arka plan taslakları (8 Aralık 2026)

- Ana sayfa arka planları A ve C'nin desenleri (nokta dokusu; dalga çizgisi; D desensiz): ajansın kendi çizimi, kodla yazılmış basit şekiller (`src/stil.css`, ayrı dosya yok). Hazır görsel, başka oyunun deseni kullanılmadı.
- Kar tanesi (24 Aralık 2026): ajansın kendi çizimi, kodla (`src/karTanesi.ts`, ayrı dosya yok). Hazır simge kullanılmadı.
- `docs/ekran/ana-sayfa-arka-plan/`: oyunun kendi ekran görüntüleri ve karşılaştırma resmi; kendi işimiz.

## Karşılaştırma (8 Aralık 2026)

Oyunun içindeki liste (`src/veri/hukuki.json` → `lisanslar`) bu dosyayla karşılaştırıldı: yazı tipi (Poppins),
yazılım (Vite, TypeScript; `package.json`'da başka kütüphane yok), Canva çizimleri, pullar, logolar ve ikon
oyundaki listede var; eksik paket ya da yazı tipi yok. `public/` altındaki her dosya bu dosyada bir satıra ya da
klasör satırına bağlandı; yalnız `dondurmaci-bas.webp` kayıtsızdı, yukarıya eklendi. "Nasıl oynanır" sayfasındaki
üç dondurma topu var olan ürün çizimleri (`urunler/cilek`, `vanilya`, `cikolata`); yeni görsel yok.

## Dondurmacı Kızlar'dan

| Dosya | Ne | Kaynak | Lisans |
|---|---|---|---|
| `public/gorseller/logo-yazi.webp` | Dükkânın logosu (yazı) | Kemal'in logosu; Dondurmacı Kızlar `public/gorseller/logo-yazi.webp` | Kemal'in (Kems Company) |
| `public/gorseller/logo-kulahli.webp` | Külahlı logo (5 Kasım 2026; giriş ekranı ve bölüm sonu fişi). Yalnız 600 piksel enine küçültüldü | Kemal'in logosu (14 Ekim'de gönderdi); Dondurmacı Kızlar `public/gorseller/logo-kulahli.webp` | Kemal'in (Kems Company) |
| `public/gorseller/duzada-games-yatay-ters.svg` | "Düzada Games" yatay logosu, ters renk (22 Aralık 2026; giriş ekranının altı) | Kems Ajans marka kiti (`marka-kiti/duzada-games/logo/duzada-games_logo-yatay-ters.svg`; Kemal 10 Aralık 2026'da onayladı); dosya değiştirilmedi | Kems Company'nin kendi markası; harfler Poppins'ten yola çevrili (SIL OFL 1.1) |
| `public/gorseller/logo-lite.webp` | Yeni logo, "Lite" resmin içinde (30 Aralık 2026; 2.0.0 ana ekranı). Yalnız küçültüldü, saydamlık korundu | Kemal'in gönderdiği saydam logo | Kemal'in (Kems Company) |
| `public/gorseller/ada-gulen.webp`, `ada-saskin.webp` | Ada'nın temiz çizimleri (30 Aralık 2026; 2.0.0 ana ekranı ve Kaybettin). Yalnız küçültüldü, saydamlık korundu | Kemal'in gönderdiği temiz Ada çizimleri | Kemal'in (Kems Company) |
| `public/gorseller/liman.webp`, `liman-tam.webp` | 2.0.0 ana ekranının arkası: gün batımlı liman (30 Aralık 2026). Yalnız küçültüldü | Kemal'in onaylayıp gönderdiği çizim | Kemal'in (Kems Company) |
| `public/gorseller/ada-sevinen.webp` | Ada'nın sevinen çizimi (30 Aralık 2026; 2.0.0 bölüm sonu). Yalnız küçültüldü, saydamlık korundu | Kemal'in gönderdiği temiz Ada çizimleri | Kemal'in (Kems Company) |
| `public/gorseller/musteriler/musteri-01.webp` … `musteri-24.webp` | 2.0.0 müşterileri: 24 kişi, Ada'nın çizgisiyle yeni çizim (30 Aralık 2026). Olduğu gibi kondu. Eski 21 kişi ve renk, desen çeşitleri (105 dosya) ile onları üreten araçlar (`araclar/musteri_*.py`) silindi | Kemal'in onaylayıp gönderdiği çizimler | Kemal'in (Kems Company) |
| `public/gorseller/dukkan/normal.webp`, `normal-on.webp` | 2.0.0 dükkân sahnesi: arka resim ve Ada'nın önüne gelen tezgâh şeridi (30 Aralık 2026). Yalnız webp'ye çevrildi. Eski raf eşyaları (`public/gorseller/bar/`) silindi | Kemal'in onaylayıp gönderdiği çizimler | Kemal'in (Kems Company) |
| `src/ekran.ts` içindeki çizgi simgeler | 2.0.0 ekranlarının küçük simgeleri (geri, bölümler, günlük, mağaza, albüm, ayarlar, baştan, ev, ayrıntı) | Ekibin kendi basit çizimleri (kodla) | Kems Company |

29 Ekim'de Dondurmacı Kızlar'dan alınan geçici 3B resimler (müşteriler, külahlar,
sundae, krem şanti, yazar kasa, külah figürü, üniformalı çalışan) 7. pakette
kaldırıldı; yerlerine yukarıdaki çizimler geldi.

## Uygulama ikonu

| Dosya | Ne | Kaynak | Lisans |
|---|---|---|---|
| `araclar/ikon-kaynak/onayli-ikon-23-aralik-2000.png` | Uygulama simgesinin tek kaynağı (göz kırpan Ada, sarı zemin; 23 Aralık 2026) | Yapay zekâ çizimi (Google Flow, "Sürüm 5"); Kemal onayladı, çizime dokunulmadı | Kemal'in (Kems Company) |
| `public/ikon/*`, `docs/magaza/gorseller/ikon-512.png`, Android `mipmap-*/ic_launcher*.png` | Aynı simgenin web, Google Play ve Android boyları | `araclar/ikon-uret.py` ile yukarıdaki kaynaktan | Kemal'in (Kems Company) |
| Android `drawable-*/acilis_simgesi.png`, `drawable*/splash.png` | Telefonun açılış ekranı: mor zeminde külahlı logo ve sarı "Lite" rozeti (16 Aralık 2026'daki simgeden, değişmedi) | Kems Ajans hazırladı; ortadaki logo Kemal'in logosu | Kemal'in (Kems Company) |

## Pullar

| Dosya | Ne | Kaynak | Lisans |
|---|---|---|---|
| `public/pullar/2027-10.webp`, `2027-11.webp`, `2027-12.webp`, `2027-Q4.webp` | Pul koleksiyonunun 4 pulu (Ekim, Kasım, Aralık 2027 ve 4. çeyreğin büyük pulu; çizildiğinde 2026'nındı, 7 Aralık 2026'da Kemal'in kararıyla bir yıl ötelendi, dosya adı değişti, resim aynı). Kenardaki bej zemin saydam yapıldı, pul kenarına kırpıldı, küçültüldü; çizim değişmedi | Kems Ajans / İllüstratör, yapay zekâ taslağı; Kemal onayladı; oyuna 1 Aralık 2026 (Kems Ajans `gece-turu-gorseller` dalı, `gorseller/2026-12-01/pul-dk-*.jpg`) | Kemal'in (Kems Company) |
| `public/pullar/2027-01.webp`, `2027-02.webp`, `2027-03.webp`, `2027-Q1.webp` | Pul koleksiyonunun 2027 1. çeyrek pulları (Ocak, Şubat, Mart 2027 ve 1. çeyreğin büyük pulu); çerçeve onaylı Ekim pulununkiyle aynı. Ekim–Aralık pullarındaki işlemin aynısı: kenardaki bej zemin saydam yapıldı, pul kenarına kırpıldı, küçültüldü (aylık 250x300, büyük 330x400), webp'ye çevrildi; çizim değişmedi | Kems Ajans / İllüstratör, yapay zekâ taslağı; Kemal onayladı (9 Aralık 2026); oyuna 9 Aralık 2026 (Kems Ajans `gece-turu-gorseller` dalı, `gorseller/2026-12-09/pul-dk-2027-*.jpg`) | Kemal'in (Kems Company) |
| `public/pullar/2027-04.webp`, `2027-05.webp`, `2027-06.webp`, `2027-Q2.webp`, `2027-07.webp`, `2027-08.webp`, `2027-09.webp`, `2027-Q3.webp` | Pul koleksiyonunun 2027 2. ve 3. çeyrek pulları (Nisan, Mayıs, Haziran, Temmuz, Ağustos, Eylül 2027 ve iki çeyreğin büyük pulu); renkli ağaç baskı, onaylı pul kalıbıyla aynı çerçeve. 1. çeyrek pullarındaki işlemin aynısı: kenardaki bej zemin saydam yapıldı, pul kenarına kırpıldı, küçültüldü (aylık 250x300, büyük 330x400), webp'ye çevrildi; çizim değişmedi | Kems Ajans / İllüstratör, yapay zekâ taslağı (Antigravity); Kemal onayladı (2. çeyrek 9–10 Aralık 2026, 3. çeyrek 14 Aralık 2026); oyuna 14 Aralık 2026 (Kems Ajans `gece-turu-gorseller` dalı, `gorseller/2026-12-09/pul-dk-2027-Q2-*.jpg`, `gorseller/2026-12-10/antigravity-pul-dk-2027-0[4-6]-*.jpg`, `gorseller/2026-12-13/antigravity-pul-dk-2027-*.jpg`) | Kemal'in (Kems Company) |

## Yeni hediye ürünlerin çizimleri (1–6 Aralık 2026)

| Dosya | Ne | Kaynak |
|---|---|---|
| `public/gorseller/urunler/kaymak.webp` | Hediye ürün Kaymak (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür dondurma topları örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 29. sayfası ("Kaymak"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc3qZY0dg (saydam MAHc3nRui-I) |
| `public/gorseller/urunler/incir.webp` | Hediye ürün İncir (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür dondurma topları örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 30. sayfası ("İncir"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc3xpp85w (saydam MAHc4W1HNVk) |
| `public/gorseller/urunler/seftali-suyu.webp` | Hediye ürün Şeftali suyu (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür içecekler örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 31. sayfası ("Şeftali suyu"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc4UJ8otU (saydam MAHc4V-e-tM) |
| `public/gorseller/urunler/kakaolu-sut.webp` | Hediye ürün Kakaolu süt (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, muzlu süt çizimi (MAHaFgxUYFc) örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 26. sayfası ("Hediye ürünler 4"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc3VVp4wg (saydam MAHc3fE0s7o) |
| `public/gorseller/urunler/uzum.webp` | Hediye ürün Üzüm (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, 3. tur dondurma çizimi (MAHaaIkR4Yo) örnek verilerek; arka planı Canva'da silindi; 'DK Lite çalışma (7. paket görselleri)' tasarımının 27. sayfası. Karadut'tan ayrılsın diye rengi ekip menekşeye çevirdi, kırpılıp küçültüldü | https://www.canva.com/M/MAHc3V8LSJI (saydam MAHc3SavDhw) |
| `public/gorseller/urunler/cam-bali.webp` | Hediye ürün Çam balı (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür ürünler örnek verilerek; arka planı Canva'da silindi; 'DK Lite çalışma (7. paket görselleri)' tasarımının 28. sayfası, kırpılıp küçültüldü | Canva ('DK Lite çalışma (7. paket görselleri)' tasarımı) |
| `public/gorseller/urunler/kola.webp` | Hediye ürün Kola (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür ürünler örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 32. sayfası ("Kola"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc5M2e9Ao (saydam MAHc5I6Sjsg) |
| `public/gorseller/urunler/keci-sutlu.webp` | Hediye ürün Keçi sütlü (5 Aralık 2026, yeniden 6 Aralık; Kemal: Kaymak'tan ayrılsın diye yanında keçi sütü şişesiyle). Canva'nın resim üretme aracıyla, öbür ürünler örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 33. sayfası ("Keçi sütlü"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc551aDto (saydam MAHc5zAXHbU) |
| `public/gorseller/urunler/sicak-tahin-helvasi.webp` | Hediye ürün Sıcak tahin helvası (5 Aralık 2026; Kemal: eksik ikonlar Canva'dan). Canva'nın resim üretme aracıyla, öbür ürünler örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma (7. paket görselleri)" tasarımının 34. sayfası ("Sıcak tahin helvası", güveçte; Kemal: "Sıcak tahin helvası güveçte olur"). Kırpılıp 160 piksel boya küçültüldü (ekip) | https://www.canva.com/M/MAHc5r-1N3U (saydam MAHc5gDBqPs) |
| `public/gorseller/urunler/karpuz.webp` | Hediye ürün Karpuz (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/milkshake.webp` | Hediye ürün Milkshake (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/trilece.webp` | Hediye ürün Trileçe (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/nane-cikolata.webp` | Hediye ürün Nane çikolata (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/krep.webp` | Hediye ürün Krep (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/meyveli-buz.webp` | Hediye ürün Meyveli buz (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/salep.webp` | Hediye ürün Salep (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/yaban-mersini.webp` | Hediye ürün Yaban mersini (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/elmali-turta.webp` | Hediye ürün Elmalı turta (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
| `public/gorseller/urunler/kagit-helva.webp` | Hediye ürün Kâğıt helva (30 Aralık 2026; 1200 bölümün 10 ürünü, Kemal onayladı). Çizimi Kemal ile Kol hazırladı; ajansa `dk-lite-urunler-10.zip` (Drive, 00 Kems Gelen) olarak geldi, oyundaki ölçüde (uzun kenar 160 piksel, saydam). Dosya olduğu gibi kondu, yeniden sıkıştırılmadı | Yapay zekâ çizimi: Google Flow, Nano Banana 3 (Kemal ile Kol; kaynağı Kol 30 Aralık 2026'da bildirdi) |
