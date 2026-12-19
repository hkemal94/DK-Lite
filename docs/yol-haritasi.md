# DK Lite · Yol haritası

Yazan: Oyun Şefi (Kems Ajans). Onay Kemal'in. KKM'nin oyun sayfası bu
dosyayı okur. Kararların ayrıntısı tasarım belgesinde: `docs/tasarim-belgesi.md`.

Ne istendi (21 Ekim 2026): yol haritasını Kemal'in panodaki üç cevabına göre
düzeltmek. Bakılan kaynaklar: Kemal'in cevapları (CEO iletti), tasarım
belgesi, KKM `docs/03-duzada-kunyesi.md`, Dondurmacı Kızlar deposunun
`CLAUDE.md` dosyası. Ulaşılamayan kaynak yok.

Tarih ve süre yazılmadı (KKM'de takvim: belirsiz). Sıra önerisi Oyun
Şefi'nin; Kemal "şimdi" demedikçe işler bu sırayla gider.

## Neredeyiz

- 18 Aralık (öneri; `ajans/sandik-can-dolu-yardimci`; tasarım belgesi 0.97): **Canlar doluyken sandıktaki "+1 can" yerine 1 yardımcı** (Kemal, 17 Aralık). Can 6'dayken sandıktan "+1 can" çıkarsa artık boşa gitmiyor: yerine rastgele 1 yardımcı (günlük ödüldeki gibi). Sandık penceresinde kalp yerine o yardımcı yükselir, altında "Canların dolu: can yerine 1 yardımcı." (üç dilde); sandığın kendi yardımcısı ve parası aynen. Bölüm sandıkları, Sürekli Mod, etkinlik ve Günlük Ödül'ün 7. günü aynı. Can 6'nın altındayken değişiklik yok. Önce / sonra: `docs/ekran/sandik-can-dolu/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/nasil-oynanir-musteri`; tasarım belgesi 0.96): **Nasıl oynanır ilk açılışta ve duraklatmada; müşteri balonla birlikte gelir** (Kemal'in 16 Aralık iPhone denemesi). Oyunu ilk kez açan oyuncuya Nasıl oynanır bir kez kendiliğinden açılır (öğretici bölümden önce, giriş ekranının üstünde; "Tamam" ile kapanır, bir daha kendiliğinden gelmez). Duraklatma menüsünde yeni "Nasıl oynanır" düğmesi: sayfa açılır, kapanınca menü geri gelir, oyun duraklı kalır. Maddeler kısaldı; 4. madde "Bozulma: 2 tur"u açıkça anlatır (üç dilde). Hata: müşteri resimleri önceden yüklenmiyordu, yavaş bağlantıda balon önce, kişi sonra geliyordu; artık resimler açılışta arka planda yüklenir, balon ve kişi birlikte görünür. Önce / sonra: `docs/ekran/nasil-oynanir-acilis/`. Gerçek telefonda denenmedi.
- 19 Aralık (öneri; `ajans/sandik-yazisi-ceviri`; hata düzeltmesi): **Sandıktaki "+1 can" ve "Canlar doldu" artık İngilizce ve Portekizcede çevrili** (İngilizcede "+1 life", "Lives refilled"; Portekizcede "+1 vida", "Vidas recarregadas"). Hem sandık penceresinde hem bölüm sonu fişindeki "kazanılanlar" satırında Türkçe kalıyordu; çeviriler zaten vardı, yazı onlardan geçmiyordu. Sandığın öbür yazıları (başlık, yardımcı adı, para, Tamam) zaten çevriliydi. Ekran denetimine sandığın üç ödülü ve iki fiş durumu eklendi. Önce / sonra: `docs/ekran/sandik-ceviri/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/giden-musteri`; tasarım belgesi 0.95): **Giden müşteri görünür ve yıldız götürür** (Kemal'in telefon denemesi: "bölümler mecburen geçiliyor gibi"). Bölümde üst şeridin solunda, Bozulma'nın yanında üzgün yüz ve "0/3": 1 giden sarı, 2 giden kırmızı. Her giden müşteri 1 yıldız götürür; bütün müşteriler bitince yıldız 0'a inmişse bölüm kaybedilir (1 can, seri sıfırlanır; fişte "Yıldız kalmadı"). 3 müşteri gidince eskisi gibi hemen kaybedilir. Fişteki "Giden müşteri" satırında götürülen yıldız da yazar: "1 (−1 ★)". Numaralı bölüm, Günlük Bölüm, etkinlik ve Sürekli Mod'da aynı kural (onaylı, Kemal 16 Aralık); 0. bölüm kurala girmez. "Nasıl oynanır" üç dilde güncel. Önce / sonra: `docs/ekran/giden-musteri/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/cikis-play-web`; tasarım belgesi 0.94): **Girişte geri: Play'de "Evet" uygulamayı kapatır, web'de soru yok** (Kemal, telefon denemesi 7. madde). Play uygulamasında giriş ekranında geri → "Çıkmak istiyor musun?" → "Evet" artık uygulamayı kapatıyor (önceden girişte kalıyordu); telefonun geri tuşu öbür ekranlarda eskisi gibi. Web'de girişte geri soru açmıyor, tarayıcının kendi geri davranışı oluyor (önceki sayfa varsa oraya). Bilgisayarda tarayıcıda telefon boyunda denendi; **Play uygulamasında denenmedi**.
- 16 Aralık (öneri; `ajans/kemal-16-aralik-kararlari`; tasarım belgesi 0.93): **Kemal'in 16 Aralık kararları** (0.92'deki dört soru ve balon önerisi). Duraklatmada "Ana Sayfa" artık can götürmüyor: geri tuşu gibi bölüm bekler, girişte "Devam Et". Mağaza'da satın alınca onay yok, kısa "Alındı." çıkar. Can 6'dayken günlük ödülün "+1 can"ı o gün 1 yardımcı olur, takvimde de öyle görünür. Yazı boyu Büyük'te bölüm no, Bozulma ve sayaçlar biraz büyük (şeridin boyu ve oyun alanı aynı). Üç çeşitli balonda ×N rozeti simgenin altında, simgeyi örtmüyor. Önce / sonra: `docs/ekran/kemal-16-aralik/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/web-denemesi-16-aralik`; tasarım belgesi 0.92): **Web denemesi düzeltmeleri** (Ajan Kolu'nun 16 Aralık web denemesi). Mağaza'da para yetmeyen ürüne dokununca kısa "Yeterli para yok." uyarısı (önceden tepki yoktu); Albüm ve Mağaza'da sekme değişince başlık ve sekmeler artık zıplamıyor (pencerenin üst kenarı sabit); Albüm → Pullar'da çeyreğin adı kendi satırına yakın, çeyrekler ince çizgiyle ayrık. İncelendi, değişmedi: web'deki "+25" reklamsız (gizlilik metniyle tutarlı), sabır zamanla azalıyor (bilinçli). Kemal'e dört soru (7. bölüm): bölümden çıkışta can, satın alma onayı, can 6'dayken günlük ödül, Büyük yazıda üst bilgiler (16 Aralık'ta cevaplandı, 0.93). Önce / sonra: `docs/ekran/web-denemesi-16-12/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/web-geri-tusu`; tasarım belgesi 0.91): **Web'de tarayıcının geri tuşu oyundan çıkmaz** (Ajan Kolu'nun 16 Aralık web denemesi). Masaüstü Chrome'da bölümde geri giriş ekranına dönüyordu ama hemen ikinci geri (girişte) "Çıkmak istiyor musun?" yerine oyundan çıkıp önceki sayfaya gidiyordu. Artık bölüm → geri → giriş, giriş → geri → soru, soru → geri → soru kapanır, duraklatma menüsü → geri → menü kapanır; art arda hızlı basışta da oyun kapanmaz, yalnız "Evet" çıkarır. Bilgisayarda Chrome'da geçmişli ve geçmişsiz sekmede denendi; Android telefonda denenmedi.
- 16 Aralık (öneri; `ajans/lite-rozeti-kucuk-boy-android`; tasarım belgesi 0.90): **Küçük simgede "Lite" görünür, Android'de çerçeve yok** (Kemal, 16 Aralık). Tarayıcı sekmesindeki 16 ve 32 piksellik simgede rozet artık kaybolmuyor: o boylarda külaha daha yakın, daha büyük sade bir sarı şerit var, üstünde kitteki "Lite" yazısı. Android'in uyarlanabilir simgesinde (ön katman) ve yuvarlak simgesinde altın çerçeve çizgisi kalktı; maske çerçeveyi yamuk kesiyordu. Kare Android simgesi, web, Google Play ve App Store simgesi aynı (çerçeveli). Önce / sonra: `docs/ekran/lite-rozeti-sari/kucuk-boylar-v2.png`, `android-telefonda-maske-v2.png`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/lite-rozeti-sari-simge`; tasarım belgesi 0.89): **Uygulama simgesi koyu mor, "Lite" rozeti büyük ve sarı** (Kemal, 15 Aralık). Simgedeki eski eğik etiketin yerine marka kitindeki sarı rozet geldi (simgenin üçte biri boyunda); simgenin zemini koyu mor `#4E2470`. Logo, ışık ve çerçeve aynı. Web simgeleri, Google Play ikonu, Android simgeleri (kare, yuvarlak, ön katman) ve eski Android açılış ekranı yeniden üretildi; Android'in yuvarlak simgesinde rozet biraz içeride, artık kesilmiyor. Giriş ekranındaki rozet zaten sarıydı, değişmedi. Önce / sonra: `docs/ekran/lite-rozeti-sari/`. Gerçek telefonda denenmedi.
- 16 Aralık (öneri; `ajans/giris-alt-pay-mor`; tasarım belgesi 0.88): **Girişte alt pay da mor** (Kemal'in 15 Aralık kararı). Çentikli telefonda mor giriş ekranının en altında kalan ince krem şerit artık mor; giriş ekranının üstünde Ayarlar, Albüm, Mağaza açıkken onların karartmasıyla aynı koyu mor. Bölümler, oyun ve öbür ekranların alt payı değişmedi. Önce / sonra görüntüleri `docs/ekran/giris-alt-pay-mor/` (iPhone 14 boyu, çentik tarayıcıda taklit). Gerçek çentikli telefonda denenmedi.
- 15 Aralık (öneri; `ajans/yayin-listesi-hesap-admob`): **Yayın listesi: Play hesabı ve AdMob ödeme profili yapıldı** (Kemal "Yaptım" dedi, Kol kontrol etti). `docs/cikis-hazirlik.json` yayın listesinde "Play geliştirici hesabı onaylı" ve "Reklam ödeme profili" yapıldı oldu (4/25 → 6/25; 13 taslak, 6 yapılmadı); "Play'de uygulama" notunda hesap onayı beklenmiyor, "Mağaza bağlantısı" notuna AdMob'daki tek kalan adım (uygulama yayınlanınca mağaza bağlantısı) eklendi. Mağaza belgelerindeki "hesap onayı bekleniyor", "ödeme profilini girecek" cümleleri düzeldi. Oyunda değişen bir şey yok.
- 15 Aralık (öneri; `ajans/hukuki-reklamli`; tasarım belgesi 0.87): **Hakkında'daki hukuki metinler Play sürümünde reklamlı.** Play paketinde (mağaza derlemesi) Ayarlar → Hakkında → Gizlilik politikası, Kullanım koşulları ve KVKK aydınlatma metni artık ödüllü reklamı, AdMob'un aldığı bilgileri, Türkiye ve Avrupa onayını, yurt dışı aktarımı anlatan reklamlı taslağı gösterir; web deneme sürümünde reklamsız metin aynen kalır. Reklamlı metnin Portekizcesi eklendi (RASCUNHO notu, hukukçu notları duruyor); çeviri denetimi onu da denetler. Herkese açık sayfalarda reklamlı metin ayrı adreste: `gizlilik-play.html`, `kosullar-play.html`, `kvkk-play.html`; web sayfalarının üstünde "Google Play" bağlantısı. Asıl gizlilik adresi kems.company'deki sayfa. Mağaza belgelerindeki eskimiş cümleler düzeldi. Ekran denetimi (metin sayfaları, üç dil, iki boy, web ve mağaza) temiz; görüntüler `docs/ekran/hukuki-reklamli/`. Metinler TASLAK, hukuki kontrol bekliyor; gerçek telefonda denenmedi.
- 15 Aralık (öneri; `ajans/gorsel-beyaz-artik`): **Görsellerdeki beyaz artıklar temizlendi** (Kemal). Bölümler ekranındaki dondurmacı başında yüzün solundaki ve saçla boyun arasındaki beyaz lekeler, tezgâhtaki dondurmacının yüzünün yanındaki beyaz kırıntı saydam oldu; altı kostümde, ürünlerde, bar eşyalarında ve külahta koyu zeminde görünen ince beyaz kenar silindi (çizimin kendi beyazları, aşçı ceketi, göz akı, önlük kaldı). Ölçü, dosya adı ve biçim aynı; araç `araclar/beyaz_artik_temizle.py`. Logo, sandık, pullar ve müşteriler temizdi ya da beyaz kenar çizimin parçası, dokunulmadı. Önce-sonra (siyah ve mor zeminde): `docs/ekran/beyaz-artik/`. Gerçek telefonda denenmedi.
- 15 Aralık (öneri; `ajans/turkiye-reklam-onayi`; tasarım belgesi 0.86): **Türkiye'de reklam onayı** (Kemal: "Türkiye'de de reklam onayı sorulsun"). Play paketinde Türkiye'deki oyuncuya ilk açılışta oyunun kendi sade penceresi: kişiselleştirilmiş reklama **İzin verme** / **İzin ver**; izin yoksa reklam kişiselleştirilmemiş istenir. Seçim Ayarlar → Hakkında → "Gizlilik seçenekleri"nden değişir. Google'ın onay aracında Türkiye için hazır mesaj yok; Avrupa formu aynen. Pencere Türkçe, İngilizce ve Portekizce. Reklamlı gizlilik ve KVKK taslaklarında iki boşluk doldu (hukuki kontrol hâlâ bekliyor). Web'de değişiklik yok. Ekran denetimi (2 durum, iki boy, üç dil) temiz; gerçek telefonda denenmedi.
- 15 Aralık (öneri; `ajans/dil-portekizce`; tasarım belgesi 0.84): **Portekizce (Brezilya) geldi; dil seçimi üç dilli** (Kemal: yayından önce İngilizce ve Portekizce hazır olsun). Ayarlar → Dil'de **Türkçe / English / Português**; ilk açılışta telefon Türkçe ise Türkçe, Portekizce ise Portekizce, öbür dillerde İngilizce; seçim saklanır. Bütün ekran yazıları, ürün, tema, kostüm, özel gün, rozet adları ve etkinlik temaları Portekizcede; yer ve marka adları çevrilmedi. Çeviriler ayrı dosyalarda (`src/ceviri/en.ts`, `src/ceviri/pt.ts`; Türkçe kaynak yine kodda); derlemedeki çeviri denetimi Portekizceyi de denetler, eksik varsa derleme durur. Gizlilik, koşullar, KVKK ve lisanslar sayfası Portekizcede de (TASLAK · hukuki kontrol bekliyor; herkese açık sayfalar üç dil). Mağaza metninin Portekizcesi `docs/magaza/magaza-girisi.md`'de (mağaza adı `[Kemal]`). Ekran denetimi Portekizcede iki telefon boyunda; görüntüler `docs/ekran/portekizce/`. Çeviriler ekibin taslağı, anadili Portekizce olan biri okumadı; gerçek telefonda denenmedi.
- 15 Aralık (öneri; `ajans/yayin-hazirligi-listesi`): **Yayın hazırlığı listesi.** `docs/cikis-hazirlik.json`'a ortak 25 maddelik yayın listesinin DK Lite durumu eklendi (`yayin.maddeler`; 4 yapıldı, 13 taslak, 8 yapılmadı); KKM'nin Yayın sekmesi bunu okur. Oyunda değişen bir şey yok; eski liste olduğu gibi duruyor.
- 15 Aralık (öneri; `ajans/lite-rozeti-tek-tip`; tasarım belgesi 0.85): **"Lite" rozeti tek tip** (Kemal). Giriş ekranının yedek C arka planında da "Lite" artık A ve D'deki sarı rozet (koyu mor zemin, sarı çizgili hâl kalktı). Rozet logoyla orantılı küçülür (logonun ~%22,8'i): etkinlik ayında logo 230 px'e inince rozet de küçülür; 280 px'te görünüş aynı. App Store ekran görüntüleri (6.7" ve 6.5", TR ve EN) güncel oyunla yeniden çekildi; Play görselleri ve ikon aynı. Görüntüler: `docs/ekran/lite-rozeti-tek-tip/`. Gerçek telefonda denenmedi.
- 14 Aralık (öneri; `ajans/pullar-2027-q2-q3`; tasarım belgesi 0.83): **2027'nin 2. ve 3. çeyrek pulları oyunda.** Albüm → Pullar'da Nisan, Mayıs, Haziran ve Temmuz, Ağustos, Eylül 2027 ile iki çeyreğin büyük pulu artık boş çerçeve değil, gerçek pul (kazanılınca resimli, kazanılmamışken siluet); Günlük Bölüm takviminin altındaki ayın pulu ve "Ayın pulu!" / "Büyük pul!" pencereleri de bu pulları gösterir. 2027'nin 16 pulunun hepsi oyunda. Görseller 1. çeyrek pullarıyla aynı işlemden geçti; lisans satırı eklendi. Ekran denetimine 3 durum. Görüntüler: `docs/ekran/pullar-2027-q2-q3/`. Gerçek telefonda denenmedi.
- 14 Aralık (öneri; `ajans/kucuk-ekran`; tasarım belgesi 0.82): **Küçük ekran hataları.** Çentikli telefonda oyun çentiğin altında başlar (üst şerit, ayar düğmesi, pencere başlıkları çentiğe girmez); Albüm → Kartlar 390×844'te kaydırmadan sığar, küçük telefonda alt kenar solarak kayar; Mağaza'da "Maraş dondurmacısı" kartın kenarına dayanmıyor. Önce / sonra görüntüleri `docs/ekran/kucuk-ekran/` (390×844, 360×640; çentik tarayıcıda taklit). Gerçek çentikli telefonda denenmedi.
- 14 Aralık (öneri; `ajans/odullu-reklam-kod`; tasarım belgesi 0.81): **Ödüllü reklam oyunda.** Dört ödül düğmesi: alttaki şeritte sayısı 0 olan yardımcının köşesinde reklam işareti (1 yardımcı, hemen kullanılır), Mağaza'da paranın yanında "+25", "Can yok" penceresinde "+1 can", "Hamle bitti"de elinde "+5 hamle" yoksa "+5 hamle" (bölümde bir kez). Sınırlar ayar dosyasında DENEME (`reklam`; günde 3/3/3/5, arada 5/5/15/0 dk). Play paketinde AdMob, açılışta AB onay formu (UMP), gerektiğinde Ayarlar → Hakkında → "Gizlilik seçenekleri"; web'de reklam yok, aynı düğmeler reklamsız ödül verir. Geliştirmede ve web'de Google'ın test kimlikleri; gerçek kimlikler yalnız mağaza paketinde (`.env.magaza`, Android `bundleRelease`), iki derlemenin sonunda `araclar/reklam-denetimi.mjs` denetler. Web sürümünde ekranlar denendi (390×844, 360×640); **gerçek telefonda reklam ve onay formu denenmedi**, Android paketi bu dalla üretilmedi.
- 14 Aralık (öneri; `ajans/play-paketi`; tasarım belgesi 0.80): **Google Play paketi ve mağaza girişi.** Oyun ekranı değişmedi. Android paketi **Capacitor 9** ile (AdMob ödüllü reklam yerel kütüphane ister, TWA'da çalışmaz): paket adı `company.kems.dklite`, sürüm 1.0.0 (1), dikey, tam ekran, ikon ve mor açılış ekranı; pakete mağaza derlemesi girer (deneme girişi ve `?denetim` yok). GitHub'da elle çalışan "Android paketi" iş akışı `.aab` üretir; yükleme anahtarı GitHub Secrets'ta (Kol bir kez koyar), yoksa paket imzasız çıkar ve özet söyler. Bilgisayarda `.aab` üretildi (6,96 MB; deneme anahtarıyla imza da denendi); telefonda açılmadı, GitHub'daki iş akışı çalıştırılmadı. Play'e girilecek her şey tek yerde `docs/magaza/magaza-girisi.md` (ad, kısa ve uzun açıklama TR/EN reklamlı hâliyle, kontrol tablosu, gizlilik adresi kems.company); Play ekran görüntüleri yeniden çekildi (6 TR, 6 EN, 1080 × 1920); Play ikonu 512 kenarsız. `kapali-test.md` "Düzada Games" hesabına ve pakete göre sıralandı; "Sağlayıcı hakkında" notu. Reklam kodu ayrı PR.
- 14 Aralık (öneri; `ajans/admob-hazirlik`; tasarım belgesi 0.79): **AdMob ve ödüllü reklam hazırlığı, yalnız belge; veri sorumlusu hukuki metinlerde** (Kemal'in 14 Aralık kararları: ücretsiz, yalnız isteğe bağlı ödüllü reklam; **dört ödül, dört ayrı reklam birimi: 1 yardımcı, para, 1 can, hamle bitince +5 hamle** ("hepsini kazanabilsin, hepsi için izleyebilsin"); ağ AdMob, hesabı Kemal açar; 13 yaş ve üstü; reklam içerik sınıfı PG; app-ads.txt kems.company'nin kökünde; web'de reklam yok, ödül reklamsız; kapalı teste ödüllü reklamlı sürüm; Play kategorisi Bulmaca; veri sorumlusu "H. Kemal Gündoğdu (Kems Company) · contact@kems.company"). Reklam kodu yok. `docs/magaza/admob-adimlari.md`: Kemal'in AdMob hesabını açıp uygulamayı ve dört ödüllü reklam birimini kurması için adım adım rehber; ödül başına günlük sınır ve bekleme süresi **DENEME** (yardımcı 3/gün, 5 dk; para 25, 3/gün, 5 dk; can 3/gün, 15 dk; +5 hamle bölümde 1, 5/gün); bize iletilecek kimlikler (şifre, kod, banka bilgisi asla), app-ads.txt (Kems-Ajans `site/kems-company/`; satır geldi), Play'deki reklam ve reklam kimliği beyanı, test reklamlarıyla deneme, AB onay formu (Türkiye hukuki kontrolde). Reklamlı hukuki metin taslakları (TR ve EN): `gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`; AdMob'a göre veri güvenliği: `veri-guvenligi-reklamli.md`. **Ekranda tek değişiklik:** Ayarlar → Hakkında → Gizlilik, Kullanım koşulları ve KVKK metinlerinde (ve herkese açık sayfalarda) `[Kemal: veri sorumlusu]` yerine "H. Kemal Gündoğdu (Kems Company) · contact@kems.company" (düzeltme: Kems Company kayıtlı şirket değil, Kemal bireysel geliştirici). **AdMob kuruldu (Kemal, 14 Aralık):** bireysel hesap, uygulama "Dondurmacı Kızlar Lite" (Android, mağazada henüz yok) ve dört ödüllü reklam birimi; uygulama, birim ve yayıncı kimlikleri ve app-ads.txt satırı `admob-adimlari.md` → "AdMob kimlikleri"; geliştirmede ve web'de Google'ın test birimleri, gerçek kimlikler yalnız mağaza paketinde; Kemal'den beklenen yalnız ödeme profili. **Onay formu (14 Aralık, Kol'un isteği):** `admob-adimlari.md` → 5. adım "Google UMP SDK ile onay formu": AB onay mesajını AdMob'da Kol kurar (gizlilik adresi `https://kems.company/dk-lite/gizlilik/`); oyun tarafı reklam kodu PR'ında `@capacitor-community/admob` ile (her açılışta onay bilgisi, gerekirse form, onaysız reklam isteği yok, Ayarlar → Hakkında → "Gizlilik seçenekleri", AB test ayarı, sıfırlama); web'de UMP yok; kontrol listesi (reddedince ödüllü düğme: öneri, karar Kemal'in). Ajans AdMob'a ve Play Console'a girmedi; ekran adları bilgiden, "Ekrandan doğrulanacak" diye işaretli.
- 14 Aralık (öneri; `ajans/magaza-denetim-kapali`): **Ekran denetimi kapısı mağaza paketinde yok.** "?denetim" adresiyle açılan kapı (oyunu ekran denetimi aracına açar, adresteki tarihle tarih taklidine izin verir) artık yalnız web deneme sürümünde ve bilgisayardaki ekran denetiminde var. `npm run build:magaza` (`VITE_DENETIM_KAPISI=kapali`) kapının kodunu pakete koymaz; derlemenin sonundaki denetim paketi arar, kalmışsa derleme başarısız olur. Gizli deneme girişi ve Deneme tarihi satırı aynı (ayrı ayar). Ekranda değişiklik yok. Bilgisayarda denendi (mağaza paketinde `?denetim` adresi oyunu açmıyor, web paketinde açıyor; ekran denetimi web paketinde tarihli durumlar dahil 6 durumda, iki telefon boyu ve iki dilde sorun 0; bütün durumların tam turu süre yüzünden bitirilmedi); gerçek telefonda denenmedi.
- 13 Aralık (öneri; `ajans/deneme-kodu-iki-asama`; tasarım belgesi 0.78): **Gizli deneme girişi iki aşamalı** (Kemal: "7 kere falan basmak istemiyorum"). Sürüm satırına 7 dokunuş kalktı. Yeni yol: Ayarlar → Hakkında → **Sürüm 1.0** satırı → **Sürüm** sayfası → **Deneme kodu** düğmesi → kod alanı ve **Aç**. Kod `komuta`; yanlış kodda alan sessizce kapanır. **Mağaza paketinde giriş yok:** `npm run build:magaza` (`VITE_DENEME_GIRISI=kapali`) Sürüm satırını düz yazı yapar, kodu ve girişi pakete koymaz, sonunda denetler; web sürümü aynı. Gerçek bir kilit değil (kod kaynakta okunur). Ayrıntı `docs/deneme-girisi.md`; görüntüler `docs/ekran/deneme-girisi/`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- 11 Aralık (öneri; `ajans/magaza-play-hazir`): **Google Play mağaza hazırlığı, iki hâl.** Oyun değişmedi. `docs/magaza/` altına `BENIOKU.md` (Kemal seçince ne yapılır, Play Console'da sırayla hangi ekrana ne yapıştırılır), `play-console-beyanlari.md` (uygulama erişimi, reklam, reklam kimliği, hedef kitle, haber, sağlık, devlet, finans; A reklamsız ve B ödüllü reklamlı yan yana) ve `magaza-ayarlari.md` (kategori Bulmaca ve Gündelik için ayrı hazır seçim, etiket adayları, iletişim) eklendi; veri güvenliği, yaş anketi ve açıklamaya B bölümü (uzun açıklamanın reklamlı tam metni) ve her sürüm için karakter sayıları. Kemal'in iki seçimi bekleniyor: kapalı teste A mı B mi; kategori Bulmaca mı Gündelik mi. B'de reklam ağı `[Kemal seçer]`; B'nin oyun tarafı (reklam kodu, reklamlı hukuki metin) yok. Play Console'a girilmedi, denenmedi.
- 10 Aralık (öneri; `ajans/bant-hizi-zorluk`; tasarım belgesi 0.77): **Bant hızı zorluk eğrisinde** (Kemal: "Hız da zorluğa girsin"). Bant 1. bölümde bugünkünden %20 hızlı (tur 10 sn), 150'de %10, 270'te bugünkü hızda (12 sn), 600'de %5 yavaş (12,6 sn); arası yumuşak geçer. Sürekli Mod son bölümün hızında; Günlük Bölüm, etkinlik bölümleri, 0. bölüm aynı. Sayılar DENEME, ayar dosyasında (`bolumler.bantHizi`). Bot ölçümü (90 oyun × 4 ayar): toplam aynı (66 / 90); erken kolaylaştı (kaçan müşteri 1,1 → 0,7), geç biraz zorlaştı (15 → 12 / 30). Tablo: `docs/denemeler/bant-hizi-zorluk-2026-12-10.md`. Gerçek telefonda denenmedi.
- 10 Aralık (öneri; `ajans/bant-hizi-denemesi`): **Bant hızı denemesi** (Kemal'in 10 Aralık sorusu). Oyun değişmedi. Oto-oyuncu 30 bölümü (erken, orta, geç dilimden 10'ar) her biri 3 kez, aynı rastgelelikle, altı bant hızında oynadı (hepsi DENEME): kazanma %80 hızda 50 / 90, %90 59, bugünkü hız 61, %110 69, %125 72, %150 74. Bant hızlanınca bu oyunda bölüm kolaylaşıyor (müşteri sabrı saniyeyle, bandın yolu turla sayılıyor; top müşteriye daha çabuk varıyor, kaçan müşteri azalıyor). Kemal'e üç seçenek; önerilen: bant hızı sabit kalsın. Tablo ve yorum: `docs/denemeler/bant-hizi-2026-12-10.md`; betik `araclar/bant-hizi-denemesi.mjs`. Gerçek telefonda denenmedi.
- 10 Aralık (öneri; `ajans/duzada-yazim`; tasarım belgesi 0.76): **Tek tip "Düzada" yazımı ve marka imzası** (Kemal). İmza ("Düzada, bir Kems Company markasıdır." / "Düzada is a Kems Company brand.") yalnız Düzada adının geçtiği yere konur (Kemal'in düzeltmesi): mağaza taslağındaki iki uzun açıklamanın sonu. Hakkında, hukuki metinler ve kısa açıklama Düzada'yı anmıyor; imza konmadı. Depoda başka yazımla geçen "Düzada" yok (yalnız dosya adları). Oyun değişmedi; yalnız belge.
- 10 Aralık (öneri; `ajans/kemal-10-aralik`; tasarım belgesi 0.75): **Kemal'in 10 Aralık cevapları.** (1) 511'den sonra ve Sürekli Mod'da müşterinin sabrı **70 → 75 sn** (DENEME; öbür dilimler aynı, dizilim değişmedi). Zamanlı oto-oyuncu (her bölüm 3 kez, aynı rastgelelik): 511–540 %61 → %67, 541–570 %58 → %60, 571–600 %43 → %59, Sürekli Mod %23 → %30; 481–510 karşılaştırma %76. (2) Kapalı test belgesi: Play hesabı yeni kişisel hesap (12 kişi, 14 gün kuralı geçerli); gizli deneme anahtarı kapalı test sürümü dahil Play'e giden pakette kapalı, yalnız web deneme sürümünde kalır (paketleme yok, kod değişmedi); geri bildirim destek e-postası ve Play'in özel geri bildirimi, Google Formu yok; üç açık soru kapandı. (3) Açık sorulara: bant hızının zorluğa etkisi ayrı bir denemede ölçülecek. (4) **Destek e-postası contact@kems.company** (Kems Company'nin kurumsal postası; Kemal, 10 Aralık): Hakkında → Destek, oyundaki ve herkese açık hukuki metinler, mağaza ve kapalı test belgeleri; kişisel adres kalmadı. Gerçek telefonda denenmedi.
- 10 Aralık (öneri; `ajans/magaza-kapali-test`): **Google Play kapalı test hazırlığı** (yalnız belge, oyun değişmedi). `docs/magaza/kapali-test.md`: Google'ın kuralı (13 Kasım 2023'ten sonra açılan kişisel hesapta herkese açmadan önce en az 12 kişi, 14 gün kesintisiz kapalı test; Play Console Yardım'dan 10 Aralık'ta okundu), önce bitmesi gerekenler (mağaza sürümünün paketlenmesi, deneme anahtarı, Play'in ayar listesi, mağaza girişi), Google Grubu ile 15 kişilik davetin adımları, Türkçe davet mesajı ve sürüm notu taslağı (`[Kemal]` yerleri boş). Çıkış tablosuna "Google Play kapalı test" maddesi (yarım). Play Console'a girilmedi; denenmedi.
- 9 Aralık (öneri; `ajans/musteri-sayisi`; tasarım belgesi 0.74): **müşteri sayısı en çok 20** (Kemal, 8 Aralık: "ileri bölümlerde 22–28 müşteri fazla; çoğu bölümde daha az, en çok 20 ve nadiren; zorluk yeni öğeler ve hızdan gelsin"). Önce 31. bölümden sonra neredeyse her bölüm 22–28 müşteriydi; artık normal bölüm 17 (391'den sonra lokasyon başında 13–16, sonunda 15–18), zor 19, yalnız çok zor (sandıklı) bölümler ve birkaç ileri zor bölüm 20 (600 bölümün 55'i). Zorluk müşteri sayısından değil: ileri bölümlerde müşteri daha kısa bekler (sabır 90 → 85 / 80 / 75 / 70 sn), buzlu top, gizli top ve aceleci müşteri daha sık gelir, bant 1 yer dar. Bant hızı değişmedi (hızlı bant oyunu kolaylaştırır). Sayılar DENEME. 1–18. bölümler aynı; öbürlerinin dizilimi değişti (top sayısı müşteriden gelir). Gerçek telefonda denenmedi.
- 9 Aralık (öneri; `ajans/pullar-2027-q1`; tasarım belgesi 0.73): **2027'nin 1. çeyrek pulları oyunda** (Kemal: "beğendi, kullanılsın"). Albüm → Pullar'da Ocak, Şubat, Mart 2027 ve çeyreğin büyük pulu artık boş çerçeve değil, gerçek pul (kazanılınca resimli, kazanılmamışken siluet); Günlük Bölüm takviminin altındaki ayın pulu ve "Ayın pulu!" / "Büyük pul!" pencereleri de bu pulları gösterir. Görseller Ekim–Aralık pullarıyla aynı işlemden geçti (kenardaki bej zemin saydam, kırpma, küçültme; çizim aynı); lisans satırı eklendi. Nisan–Eylül 2027 boş kalır. Ekran denetimine 3 durum. Görüntüler (deneme modunda Ayarlar → Deneme tarihi ile, 390×844 ve 360×640): `docs/ekran/pullar-2027-q1/`. Gerçek telefonda denenmedi.
- 9 Aralık (öneri; `ajans/kar-ve-etkinlik-arka-plan`; tasarım belgesi 0.72): **giriş ekranında kar süsü kalktı, arka plan etkinliğe göre** (Kemal). Logonun yanındaki gri kar süsü (Aralık, Ocak, Şubat) artık görünmüyor; öbür ayların süsü ve ay temasının öbür parçaları aynı. Giriş ekranının arka planı Kemal'in kuralıyla: **"Kış ayları D, gerisi A, Kabotaj/Hıdırellez C"** (9 Aralık). Aralık, Ocak, Şubat D (düz); Kabotaj Bayramı ve Hıdırellez etkinlik günleri C (dalga); geri kalan her gün A (öbür etkinlikler dahil). `?arkaPlan=` adres eki yine öncelikli. Etkinlik düğmesindeki kar simgesi Kemal'in "Kalsın" cevabıyla duruyor. Görüntüler: `docs/ekran/kar-ve-etkinlik-arka-plan/`. Gerçek telefonda denenmedi.
- 9 Aralık (öneri; `ajans/kemal-9-aralik-kararlar`; tasarım belgesi 0.71): **Mağaza adı (taslak, Kemal 9 Aralık).** Türkçe mağaza sayfasında **Dondurmacı Kızlar Lite**, İngilizcede **DK Lite Ice Cream Puzzle** (Play'de her dilin sayfasına ayrı ad yazılır; 30 harf sınırı, bunlar 22 ve 24). Mağaza açıklama taslağındaki (`docs/magaza/aciklama-taslak.md`) iki "Uygulama adı" satırı güncellendi, TASLAK notu duruyor. Play'de aynı ad var mı aranmadı; yayından önce aranır. Oyunun içi aynı: oyundaki ad "DK Lite", giriş ekranındaki logo değişmedi; yalnız belge.
- 9 Aralık (öneri; `ajans/afis-ve-arka-plan`; tasarım belgesi 0.70): **galibiyet serisi afişi ve ana sayfa arka planı.** Afiş artık bölüm başında daha kısa görünüyor (1,8 sn, DENEME; eskiden 3,2 sn) ve üst şeridin altında değil bandın içindeki boşluğun ortasında çıkıyor; küçük telefonda da sipariş balonlarının üstüne binmiyor (Kemal: "Afiş daha kısa görünsün ve balonların üstüne binmesin"). Ana sayfa arka planı için Kemal'in kararı: "C'den çapayı kaldırsın. A ve D çok güzel. Üçünü de (A, C-çapasız, D) kullanabiliriz, yedekli dursun." Oyun artık adres eki olmadan **A** ile açılıyor (ince nokta dokusu, düz sarı "Lite" rozeti). **C** (çapası çıktı, yalnız düzenli dalga çizgileri) ve **D** (desensiz düz) yedek olarak oyunda: adresin sonuna `?arkaPlan=c` ya da `?arkaPlan=d`. B (dondurma ve kepçe) ve eski filigranlı giriş zemini silindi. Desenler telefonda ayırt edilecek kadar belirgin (Kemal: "Ben bir fark göremiyorum"); düğmeler ve yazılar aynı, kontrast ölçüldü. Arka planların dönüşü (ay ya da etkinliğe göre) kurulmadı, açık soru. Görüntüler: `docs/ekran/seri-afisi/`, `docs/ekran/ana-sayfa-arka-plan-2/karsilastirma.png`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/odul-ve-kutlama`; tasarım belgesi 0.69; Kemal'in 8 Aralık soru turu): **Günlük Ödül her girişte** ve **kazanınca sevinen kız kalktı.** Günlük Ödül ✕ ile kapatılsa da alınana kadar giriş ekranına her dönüşte yeniden açılır; artık Bölümler açılıp kapanınca da (geri düğmesi ya da telefonun geri tuşu) açılıyor, önceden yalnız bölümden dönünce açılıyordu. "Al"dan sonra o gün bir daha kendiliğinden açılmaz. Bölüm kazanma penceresinin sol üstündeki sevinen dondurmacı ve sallanması çıktı; yıldızlar ve konfeti kaldı, kazanma titreşimi ve sesi aynı. Kullanılmayan görsel dosyası silindi, lisans satırı güncellendi. Görüntüler (önce / sonra, 390×844 ve 360×640): `docs/ekran/odul-ve-kutlama/`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/ana-sayfa-arka-plan`; tasarım belgesi 0.68): **ana sayfanın arka planı için üç taslak** (Kemal: "filigranlar falan çok kötü, Lite yazısı özensiz"; seçtiği yol: ajans 2–3 taslak hazırlar, Kemal seçer). Zemin rengi aynı; değişen yalnız desen ve "Lite" etiketinin işçiliği. **A** sade: çok ince nokta dokusu, düz sarı "Lite" rozeti. **B** seyrek, çok soluk dondurma külahı ve kepçe çizgileri, aynı rozet. **C** ince dalga çizgileri ve seyrek çapa (liman), ince sarı çizgili "Lite". "Lite" yazısı aynı; yalnız eğikliği, düzensiz iç boşluğu ve kalın hattı kalktı, harf aralığı düzenli. Deneme: adresin sonuna `?arkaPlan=a`, `b` ya da `c`; yazılmazsa bugünkü hâl (varsayılan değişmedi). Kemal seçince seçilen taslak varsayılan olur. Düğmeler ve yazılar aynı; kontrast ölçüldü (aşağıda belgede). Görüntüler ve yan yana karşılaştırma: `docs/ekran/ana-sayfa-arka-plan/`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/destek-eposta`): **destek e-postası yazıldı** (Kemal, soru turu; 10 Aralık'ta contact@kems.company oldu). Ayarlar → Hakkında → Destek satırında adres; dokununca telefonun e-posta uygulaması açılır. Gizlilik, kullanım koşulları ve KVKK metinlerinde (oyunda ve herkese açık sayfalarda) aynı adres. Veri sorumlusu yine `[Kemal: veri sorumlusu]`. Oynanış değişmedi.
- 8 Aralık (öneri; `ajans/menu-sade`; tasarım belgesi 0.65): **Ayarlar sadeleşti** (Kemal: "çok etli"; Ajan Kolu iletti). İlk ekranda yalnız üç satır: **Müzik, Efekt sesi, Titreşim**; her biri tek dokunuşla açılıp kapanan anahtar (Titreşim'in altında tek küçük iPhone notu). Altında **Görünüm**, **Bozulma**, **Dil** birer satır (Bozulma ve Dil'de o anki seçim küçük yazıyla); dokununca alt sayfa açılır, köşedeki geri oku ve telefonun geri tuşu Ayarlar'a döner. En altta **Hakkında**; **Nasıl oynanır**, hukuki metinler ve lisanslar onun içinde (Nasıl oynanır ilk ekrandan Hakkında'nın en üstüne taşındı, geri oku Hakkında'ya döner). Grup kutuları, kalın çerçeveler ve gölgeler kalktı; satırlar ince çizgiyle ayrılır, Hakkında'daki satırlar da aynı düz görünüm. **Ses seviyesi çubuğu kalktı** (ses dosyası yok; dosyalar gelince geri gelir). **Günlük Ödül penceresine ✕**: köşedeki ✕ ya da pencerenin dışına dokunmak kapatır; ödül kaybolmaz, giriş ekranına bir sonraki dönüşte (ya da oyun yeniden açılınca) pencere yine gelir. Telefonun geri tuşu da ✕ gibi pencereyi kapatır, ödülü almaz (geri tuşu işaretini "Al"dan ✕'e taşıdım). Ödülün kendisi ve akışı aynı. Ekran denetimine 5 durum. Görüntüler (önce / sonra, 390×844 ve 360×640): `docs/ekran/menu-sade/`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/geri-tusu`; tasarım belgesi 0.45): **telefonun geri tuşu oyunu hiç kapatmaz** (Kemal; Ajan Kolu iletti; Cards Club ile aynı). Bölümdeyken geri → giriş ekranı, bölüm olduğu gibi bekler, can ve seri gitmez; girişte "Devam Et" kaldığı yerden sürdürür. Açık pencere kapanır; Ayarlar → Hakkında → metin sayfasında birer üst sayfaya döner. Giriş ekranında geri → "Çıkmak istiyor musun?" (Hayır / Evet). Art arda hızlı basışta da oyun kapanmaz. Ekran denetimine 2 durum. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/magaza-hazirligi`; tasarım belgesi 0.67): **Nasıl oynanır ve mağaza hazırlığı** (Mesai Modu; çıkış tablosunun Kemal kararı gerektirmeyen maddeleri). Ayarlar'da Hakkında'nın üstünde **"Nasıl oynanır"** satırı: oyunun kuralları 5 kısa, numaralı maddede, üstte üç dondurma topu (Türkçe ve İngilizce; yazı boyu "Büyük"le büyür). Öğretici bölüm aynı. Oyuna girmeyen mağaza taslakları `docs/magaza/`: veri güvenliği formu ve gizlilik etiketi cevapları ("veri toplanmaz"), yaş anketi cevapları, kısa ve uzun açıklama (TR+EN), mağaza boyutlu ekran görüntüleri (Play 1080×1920, App Store 1290×2796 ve 1242×2688; 5'er, iki dilde). Hepsi "TASLAK · Kemal onaylayacak"; mağazaya girilmedi, Kemal gönderir. Lisanslar karşılaştırıldı (oyundaki listede eksik yok; `dondurmaci-bas.webp` belgeye eklendi). Oynanış değişmedi. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/titresim-siparis`; tasarım belgesi 0.66): **sipariş titreşimi** (Kemal; Ajan Kolu iletti). Müşterinin siparişi tamamen dolunca (kalp çıkınca) bir kez kısa çift titreşim, 18 ms + 30 ms ara + 28 ms; kısmi teslimde titremez. Ayarlar → Titreşim'e bağlı (varsayılan Açık), animasyonları azalt açıkken de çalışır. Web'de iPhone desteklemez; Android'de ve ileride telefon uygulamasında çalışır. Kemal'in ikinci cevabıyla sütuna dokunma titreşimsiz (15 ms kalktı); bölüm kazanınca bir kez kutlama titreşimi 30 + 50 ara + 30 + 50 ara + 70 ms (Cards Club'la aynı, onaylı); kayıpta titreşim yok. Sahte titreşimle tarayıcıda denendi; gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/bos-etkinlik-dugmesi`): **etkinliksiz günde boş düğme kalktı.** Etkinlik olmayan günlerde giriş ekranında "Günlük Bölüm"ün altında yazısız, boş bir düğme görünüyordu (düğme gizlenmek isteniyordu ama gizleyen görünüm kuralı eksikti). Artık o günlerde düğme hiç görünmez ve yer kaplamaz; etkinlikli günde giriş ekranı aynı. Ekran denetimine yeni kontrol: görünen ama yazısı, simgesi ve adı olmayan düğme sorun sayılır. Görüntüler (önce / sonra, 10 Temmuz 2027 etkinliksiz, 10 Aralık 2026 etkinlikli): `docs/ekran/bos-dugme/`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/cikis-hazirligi`; tasarım belgesi 0.65): **çıkışa hazırlık** (Kemal; Ajan Kolu iletti). Ayarlar gruplu ve kompakt: Ses (Müzik, Efektler, Ses seviyesi), Titreşim (iPhone notuyla), Görünüm (Yazı boyu Normal / Büyük, Animasyonları azalt Sistem / Açık / Kapalı), Bozulma, Dil, Hakkında. **Hakkında** sayfası: Kems Company, Gizlilik politikası, Kullanım koşulları, KVKK aydınlatma metni (üçü "TASLAK · hukuki kontrol bekliyor"; veri sorumlusu ve destek e-postası `[Kemal: …]`), Lisanslar ve emeği geçenler, Destek, Sürüm (gizli deneme anahtarı burada). Hukuki metinler herkese açık adreste de: `gizlilik.html`, `kosullar.html`, `kvkk.html` (Türkçe ve İngilizce). Ses altyapısı hazır ama dosya yok (oyun sessiz); titreşim eşleşmede ve kazanmada da (desenler DENEME). Derlemeye eksik İngilizce çeviri denetimi. Renk körlüğü desteği yok (açık soru). Tarayıcı yakınlaştırması oyunda kapalı kaldı (0.42 ile çelişki, açık soru). Durumlar `docs/cikis-hazirlik.json`'da. Oynanış değişmedi. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/kabotaj-tek-gun`; tasarım belgesi 0.63): **Kabotaj Bayramı yalnız 1 Temmuz** (Kemal'in düzeltmesi: Türkiye'de 1 Temmuz, ay boyu değil). Etkinlik artık Temmuz boyu değil, öbür resmî günler gibi **29 Haziran – 3 Temmuz** (2027 ve 2028); "ada dönemi" işareti kalktı. Ürün (Kavun), süs ve tema ("Liman Akşamı") aynı; iç kimlikler değişmedi, kayıtlar bozulmaz. Komşu etkinlikle çakışma yok (Babalar Günü 22 Haziran 2027'de, 20 Haziran 2028'de biter). Ekran denetiminde iki durum: 1 Temmuz 2027 etkinlik penceresi açık, 10 Temmuz 2027 giriş ekranında etkinlik düğmesi yok. Görüntüler: `docs/ekran/kabotaj/`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/kabotaj-bayrami`; tasarım belgesi 0.63): **"Deniz şenliği" etkinliğinin adı Kabotaj Bayramı oldu** (Kemal; İngilizcesi "Cabotage Day"). Kabotaj Bayramı 1 Temmuz; oyunda etkinlik yine Temmuz boyu (1–31 Temmuz), 2027 ve 2028'de (aynı gün düzeltildi: yalnız 1 Temmuz, bir üstteki madde). Etkinlik penceresinin ve etkinlik bölümünün sonuç penceresinin başlığında yeni ad; ürün (Kavun), süs ve tema ("Liman Akşamı") aynı. Oyuncunun kaydı bozulmasın diye iç kimlikler değişmedi. Künyede "deniz şenliği" yazıyor; künye bu işin dışında. Ekran denetimine 2 durum (1 Temmuz 2027, 31 Temmuz 2028 etkinlik penceresi; iki telefon boyu, iki dil, sorun 0). Görüntüler: `docs/ekran/kabotaj/`. Gerçek telefonda denenmedi.
- 8 Aralık (öneri; `ajans/ozel-gunler-2028`; tasarım belgesi 0.63): **dini bayram teyidi ve 2028 takvimi** (Kemal: "hepsini başlat"). 2027'nin Ramazan (9–11 Mart) ve Kurban (16–19 Mayıs) tarihleri Diyanet takvimiyle karşılaştırıldı, doğru; notları "teyit edildi" oldu. 2028'in 19 özel günü eklendi (Sevgililer Günü'nden 1 Ocak 2029 yılbaşına; Ramazan 26–28 Şubat, Kurban 5–8 Mayıs: hesaplama, Diyanet ilanıyla kesinleşir; Anneler Günü 14 Mayıs, Babalar Günü 18 Haziran). Çakışma kuralı aynı: 6 Mayıs 2028'de Hıdırellez Kurban'ın önüne geçer, Kurban 4–5 ve 7–9 Mayıs'ta açık. Ekran denetimine 3 durum (sorun 0). Gerçek telefonda denenmedi.
- 7 Aralık (öneri; `ajans/surum-1-0`; tasarım belgesi 0.64): **Sürüm 1.0** (Kemal: "Hepsi önerildiği gibi"). 49 DENEME değeri olduğu gibi onaylı (sayılar değişmedi, işaretler "onaylı" oldu). Ayarlar'daki Sürüm satırı "1.0". Sonuç penceresindeki teşekkür satırı yer tutucusu kalktı (ekranda yoktu). Oyun sessiz çıkar; gizli deneme anahtarı kalır. **Pullar Ocak 2027'den başlar:** onaylı 4 pul bir yıl ötelendi (Ekim–Aralık 2027 ve 2027'nin son çeyreğinin büyük pulu); Ocak–Eylül 2027 pulları henüz yok, boş çerçeve. Günlük Bölüm takvimi Ekim 2026'dan sürer; 2026'nın aylarında pul kutusu görünmez. Belge künyeyle uyumlu (dükkân 2020, sahibi Eylül Alimyeri). Bilgisayarda tarayıcıda denendi; **gerçek telefonda denenmedi** (aşağıda "Sürüm 1.0", telefon turu).
- 5 Aralık gece (öneri; `ajans/etkinlik-tema-adlari`; tasarım belgesi 0.63): **19 etkinlik temasının adları geldi** (Kemal: "Önerilenlerin hepsi girsin"; beğenmediğini sonra değiştirir). Yer tutucuların yerine Oyun Tasarımcısı'nın önerdiği adlar ve İngilizceleri (ör. Yılbaşı "Yıl Dönerken", Sevgililer Günü "İki Kaşık", Deniz şenliği "Liman Akşamı"); etkinlik penceresinde, "Yeni tema!" penceresinde ve Mağaza → Temalar'da. Adların hepsi iki telefon boyunda ve iki dilde sığıyor (bilgisayarda ölçüldü, yazı boyu değişmedi). Oynanış değişmedi. Gerçek telefonda denenmedi.
- 6 Aralık (öneri; `ajans/keci-sutlu-ikon`): **Keçi sütlü çizimi yenilendi** (Kemal: Kaymak'tan ayrılsın). Topun yanında keçi sütü şişesi ve keçi var; oynanış değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/hediye-ikonlari-2`): **Kola, Keçi sütlü ve Sıcak tahin helvası çizimleri geldi** (Kemal: eksik ikonlar Canva'dan). 18–20. lokasyonun hediye ürünlerinde yer tutucuların yerine gerçek resimler; oynanış değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/aylik-etkinlik`; tasarım belgesi 0.63): **aylık tema ve özel gün etkinlikleri** (Kemal'in B1–B7 cevapları ve 5 Aralık'taki üç cevabı). Her ay bütün ay oyun ekranı ayın renginde: zemin ve soluk süs deseni, **tente** ve bant, üst şeridin altında süs dizisi, girişte küçük süs (kış poyrazı kar, bahar sisi, yaz güneş, sonbahar lodosu yaprak); yalnız "Dükkân" teması seçiliyken; oynanış aynı. **Her özel gün kısa bir etkinlik** (19 gün: resmî, dini, yaygın kutlanan günler ve künyedeki ada günleri; 2 gün önce – 2 gün sonra, ada dönemleri bütün dönem; çakışmada özel günü yakın olan): girişte "Etkinlik" düğmesi, etkinliğin ürünüyle 5 kısa bölüm, ekran etkinliğin temasıyla; her bölüm 20 para, son bölüm sandık ve o günün teması (adı yer tutucu). O günlerde Günlük Bölüm etkinlik bölümü (aynı bulmaca, etkinliğin ürünü), takvim ve pul aynı; etkinlik pul vermez. Deneme modunda Ayarlar'da "Deneme tarihi". 0–600'ün dizilimi değişmedi. Tablo, sayılar, renkler DENEME; dini bayram tarihleri teyit edilmeli. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/hediye-ikonlari`): **Kaymak, İncir ve Şeftali suyu çizimleri geldi** (Kemal: eksik ikonlar Canva'dan, öbür ürünlerle aynı tarzda). 391–420'deki hediye ürünlerin soluk yer tutucuları yerine gerçek resimler; oynanış değişmedi. Ayrıca kullanılmayan iki içe aktarma silindi (check-up 5 Aralık). Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/lokasyon-18-20`; tasarım belgesi 0.62): **20. lokasyon Sade Meyhane, bölüm 571–600** (toplam **600**). Yeni öğe: **sıralı sipariş** (Kemal): birden çok çeşit isteyen bazı müşteriler (kabaca %30) istediklerini sırayla alır; balonda çeşitlerin arasında küçük ok, sıradaki parlak, sonrakiler soluk; sırası gelmeyen top önünden geçer. 571–580'de yalnız iki çeşitliler, 581'den Meraklı da. Bölümü kuran çözücü sırayı bilir. 571'de "Yeni!" penceresi. 581–590 dörtlü takımlar döner, 591–600 zirve: altı öğe birden. 600 çok zor, sandıklı; Sürekli Mod en üst dilimi (591–600) alır. Hediye ürün: **Sıcak tahin helvası** (575; çizimi gelene kadar soluk yer tutucu). Sayılar ve renkler DENEME. 0–570'in dizilimi değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/lokasyon-18-20`; tasarım belgesi 0.61): **19. lokasyon Kuzey Sırtı, bölüm 541–570** (toplam 570). Yeni öğe: **bağlı sütunlar** (Kemal): yan yana iki sütun zincirle bağlı; birine dokununca ikisinin de en üstteki topu banda gider; bağ 541–550'de 4, 551'den 6 müşteri karşılanınca kopar. Kilitli sütun bağlı olmaz. Bölümü kuran çözücü bağı bilir. 541'de "Yeni!" penceresi. 541–550'de yön değiştiren bant seyrek (2,5 turda bir); 551'den her bölümde en çok dört öğe, iki takım döner. Hediye ürün: **Keçi sütlü** (545; çizimi gelene kadar soluk yer tutucu). Sayılar ve renkler DENEME. 0–540'ın dizilimi değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/lokasyon-18-20`; tasarım belgesi 0.60): **18. lokasyon Liman Balık Hali, bölüm 511–540** (toplam 540). Yeni öğe: **yön değiştiren bant** (Kemal): bant belli sayıda turda bir yön değiştirir; tezgâhın önünde logonun iki yanında yön oku, değişmeden az önce yanıp söner. 511–520 iki turda bir (yalnız bu öğe ve Meraklı müşteri), 521'den 1,5 turda bir ve kilitli bant yeri, çabuk bozulan ürün de gelir. 511'de "Yeni!" penceresi. **Müşteri sayısı 511'den sonra artmıyor** (Kemal; 17'deki sayıda). Hediye ürün: **Kola** (515; çizimi gelene kadar soluk yer tutucu). Sayılar ve renkler DENEME. 0–510'un dizilimi değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/deneme-anahtari`; tasarım belgesi 0.59): **gizli deneme anahtarı** (Kemal). Ayarlar'ın altında yeni "Sürüm · Deneme sürümü" satırı; ona 7 kez art arda dokununca küçük kod penceresi açılır, doğru kodla o telefon "deneme" olur (telefonda hatırlanır) ve Ayarlar'da "Deneme modu açık · Kapat" satırı görünür. Deneme modunda bütün bölümler (391–510 dahil) ve lokasyonlar kilitsiz; kazanma, yıldız, pul normal işler. Kod dört oyunda aynı (`src/ayarlar.ts` → `DENEME_KODU`). Gerçek telefonda denenmedi (tarayıcıda telefon boyunda denendi).
- 5 Aralık (öneri; `ajans/lokasyon-17`, `ajans/lokasyon-16`'nın üstüne; tasarım belgesi 0.58): **17. lokasyon Ada Tepesi, bölüm 481–510** (toplam 510; son lokasyon). Yeni öğe yok (Kemal): Meraklı müşteri, kilitli bant yeri ve çabuk bozulan ürün aynı bölümlerde, sırayla: 481–490'da ikişer (bölümden bölüme dönen üç ikili), 491'den üçü birden; takımda Meraklı varsa bölümde mutlaka gelir. Kilitli bant yeri 491'den 2 yer. 510 çok zor, sandıklı. Sürekli Mod en üst dilimi (501–510) alır. Hediye ürün: **Çam balı** (485; Canva çizimi). Sayılar ve renkler DENEME. 0–480'nin dizilimi değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/lokasyon-16`, `ajans/lokasyon-15`'in üstüne; tasarım belgesi 0.57): **16. lokasyon Küçükçetmi Çiftliği, bölüm 451–480** (toplam 480). Yeni öğe: **çabuk bozulan ürün** (Kemal): her bölümde bir çeşidin toplarında ince halka; bantta öbürlerinden 2 kat hızlı erir, sütunun en üstünde beklerken de süresi işler, biterse sütunda erir. "Bozulma yok"ta bozulmaz (Kemal, 5 Aralık: ikisi de böyle kalsın). 451'de "Yeni!" penceresi; halkalı top baştan bir sütunun en üstünde (Kemal). Kilitli bant yeri 451'den 1 yer. Hediye ürün: **Üzüm** (455; Canva çizimi). Sayılar ve renkler DENEME. 0–450'nin dizilimi değişmedi. Gerçek telefonda denenmedi.
- 5 Aralık (öneri; `ajans/lokasyon-15`; tasarım belgesi 0.56): **15. lokasyon Düzada İlkokulu, bölüm 421–450** (toplam 450). Yeni öğe: **kilitli bant yeri**, iki açılma biçimiyle (Kemal): 421–435'te kilit belli sayıda müşteri karşılanınca açılır (kilidin rozetinde kalan müşteri), 436–450'de bant her tur döndüğünde bir kilit açılır (kilidin çevresinde dolan halka). 421 ve 436'da "Yeni!" penceresi. Hediye ürün: **Kakaolu süt** (425; Canva çizimi, öbür ürünlerle aynı tarzda). Dilimler, kilit sayıları, ürünün bölümü ve renkler DENEME. 0–420'nin dizilimi değişmedi. Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/gorunmeyen-etiketler`): **görünmeyen etiketler İngilizcede de çevriliyor** (Kemal). Ekran okuyucunun okuduğu yazılardan koda gömülü kalan üçü (Bölümler ekranındaki "Önceki sayfa" oku, 0. bölüm kutusu, kilitli bölüm kutusu) artık dil dosyasından geliyor; İngilizcede "Previous page", "Level 0", "Level 5, locked" okunur. Dükkânın logosundaki "Dondurmacı Kızlar" özel ad olduğu için çevrilmedi. Derlemeye küçük bir denetim eklendi (`araclar/etiket-denetimi.mjs`): bu tür bir yazı koda gömülürse derleme durur; ayrıca dil dosyasındaki ekran yazılarında "[YER TUTUCU" ya da "[PLACEHOLDER" kalmışsa açık uyarı yazar (derleme durmaz; bugün yok). Ekranda görünen bir şey değişmez. Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/gunluk-bolum-yazimi`): **düğme adlarının yazımı** (Kemal). Giriş ekranındaki düğme ve takvim penceresinin başlığı "Günlük Bölüm" (İngilizcesi "Daily Level"); tasarım belgesindeki ad sorusu kapandı. Aynı kuralla (çok kelimeli düğme ve pencere adında her kelime büyük harfle, Sürekli Mod gibi) düğmeler "Devam Et", "Tekrar Oyna", "Baştan Başla", "Ana Sayfa" ve 7 günlük ödül penceresinin başlığı "Günlük Ödül" oldu; İngilizcede "Play Again", "Daily Reward". Cümle olan başlıklar ("Bölüm tamamlandı" gibi) ve açıklamalar değişmedi; kural `docs/arayuz-dili.md`'de. Oynanış değişmedi. Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/gunluk-bolum`; tasarım belgesi 0.55): **Günlük Bölüm** (Kemal'in 5 kararı). Giriş ekranında "Günlük Bölüm" düğmesi takvim penceresini açar: bugün ve geçmiş günler oynanır (geri en çok Ekim 2026), kazanılan güne yıldız. Günün bulmacası herkese aynı (tarihten), çeşitler oyuncunun açtığı ürünler; tek orta zorluk (ayar dosyası `gunluk`, DENEME: 10. bölümün değerleri, hamle sınırı açık). Kaybedince 1 can gider. Ayın bütün günleri kazanılınca ayın pulu, çeyrek tamamsa büyük pul (geçmiş ay sonradan da). **Kalktı:** ayın görevi (`src/gorev.ts`, belgede 0.49 ve 0.50) ve "oyun açılınca pul" DENEME kuralı. 0–420'nin dizilimi değişmedi. Ekran denetimine 13 durum. Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/guney-burnu-icerik`; tasarım belgesi 0.54): Kemal'in üç cevabı. Üç çeşit isteyen müşterinin adı **Meraklı müşteri** ("her şeyden biraz tatmak ister"; İngilizcesi önerisi "Curious customer"): 391'in "Yeni!" penceresinde yer tutucunun yerine. **Yeni hediye ürünler:** Kaymak (395), İncir (405), Şeftali suyu (415); çizimleri gelene kadar soluk yer tutucu simge (türün simgesi, ürün rengi, baş harf). Zorluk sayılarına dokunulmadı (testere dişi kalır). 2. lokasyon "Stadyum" adıyla kalır (Stadyum Mahallesi). Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/lokasyon-adlari`; tasarım belgesi 0.53): **lokasyon adları geldi** (Kemal onayladı, künyeden): 6 Kuzey Plajı, 7 Kemsköy Caddesi, 8 Deniz Feneri, 9 Dirlik Stadı, 10 Merkez Pazarı, 11 Liman İdare Binası, 12 Sahil Yolu, 13 Sahil Merdiveni, 14 Güney Burnu. "Lokasyon 6" … "Lokasyon 14" yazıları kalktı: Bölümler başlığı, albüm kartları, "Yeni kart!" penceresi. 15 Düzada İlkokulu, 16 Küçükçetmi Çiftliği, 17 Ada Tepesi o lokasyonlar açılınca girer (belgede). Uzun adlar küçük telefonda sığsın diye albüm kartında ve Bölümler başlığında yazı küçülüyor; yıldız etiketi artık kırpılmıyor. İngilizcede yer adları Türkçe kalır. Gerçek telefonda denenmedi.
- 30 Kasım (öneri; `ajans/lokasyon-14`; tasarım belgesi 0.52): **14. lokasyon, bölüm 391–420** (adı [Kemal]; ekranda "Lokasyon 14"). Zorluk testere dişi: lokasyonun başı biraz kolay (müşteri 19, bant 9), 30 bölümde 390'ın düzeyine çıkar; kural sonraki lokasyonlar için de ayar dosyasında (her lokasyonda biraz yüksekten başlar). Yeni öğe: **üç çeşit isteyen müşteri** (adı [Kemal]), 391'de "Yeni!" penceresiyle. Yeni hediye ürün yok (Kemal seçecek). Sayılar DENEME. 0–390'ın dizilimi değişmedi. Gerçek telefonda denenmedi.
- 30 Kasım (öneri; `ajans/belge-temizligi`): yalnız belge. README'deki eski "30 bölüm" ve sahil yolu bölüm haritası anlatımı güncellendi: 390 bölüm (13 lokasyon × 30, sayı `src/veri/oyun-ayarlari.json`'dan sayıldı) ve 0. öğretici bölüm, kutulu bölüm ekranı. Oyunda değişiklik yok.
- 30 Kasım (öneri; `ajans/uygulama-ikonu`; tasarım belgesi 0.51): uygulama ikonu (Kemal onayladı) ve "ana ekrana ekle" için manifest. Gerçek telefonda denenmedi.
- 1 Aralık (öneri; `ajans/pul-koleksiyonu`; tasarım belgesi 0.49): **pul koleksiyonu ekranı**. Albüm'de dördüncü sekme "Pullar": 2026'nın son çeyreğinden başlar, her çeyrekte üç aylık pul ve büyük pul; kazanılan resmiyle, kazanılmayan soluk, gelecek ay kilitli. Kemal'in onayladığı 4 pul (Ekim, Kasım, Aralık 2026 ve 4. çeyreğin büyük pulu) oyunda. Kazanma kuralı DENEME: oyun o ay açılınca o ayın pulu gelir (ayın görevi kodda yok; soru 7. bölümde). Ekran denetimine iki durum eklendi. Gerçek telefonda denenmedi.
- 27 Kasım (öneri; `ajans/pul-kaydi`; tasarım belgesi 0.49): pul koleksiyonunun kayıt yapısı geldi, kart oyunundaki düzenle aynı: `src/pul/seri.ts` (her ay bir pul, çeyrekte 3+1 hesabı) ve `src/pul/pullar.ts` (pul görsellerinin kaydı; anahtarlar `YYYY-AA` ve `YYYY-Q1`..`Q4`). DK Lite'ın onaylı pulu yok, kayıt boş; uydurma pul ya da görsel yok. Ekranda değişiklik yok: pul ekranı ve pulun kazanılması sonraki iş. KKM → Pullar ajansın `kkm/pullar.json`'unu okur; orada DK Lite satırı zaten var.
- 22 Kasım (öneri; `ajans/aylik-gorev-kararlari`; tasarım belgesi 0.49): yalnız belge. Kemal'in KKM'deki cevapları ayın görevine işlendi: sayılar ajansın DENEME sayıları, web denemesinden sonra düzeltilir (10 ilk kez kazanılan bölüm, 100 müşteri, 5 üç yıldızlı bölüm, üst üste 5 kazanç); "ay" takvim ayı (telefonun tarihi, ayın 1'inde yeni görev); geçen ayın görevi sonradan bitirilebilir, kaldığı yerden sürer. Üç soru 7. bölümden çıktı. Oyunda değişiklik yok.
- 19 Kasım (öneri; `ajans/surekli-mod-gorev`; tasarım belgesi 0.50, 0.49): Kemal'in teyidi işlendi: son bölüme gelmiş oyuncu Sürekli Mod bölümlerini oynar, bunlar ayın görevindeki "bölüm kazan"a sayılır. Oyunda görünen bir değişiklik yok: kazanılan her bölüm (ilk kez kazanılan numaralı bölüm ya da Sürekli Mod aşaması) artık telefonda gün gün sayılıyor; kaybedilen ve tekrar oynanan bölüm sayılmıyor. Ayın görevinin kendisi kodda yok (aşağıda "Ayın görevi"). Gerçek telefonda denenmedi.
- 17 Kasım (öneri; `ajans/surekli-mod`; tasarım belgesi 0.50): Kemal'in üç cevabı işlendi. Modun adı şimdilik **Sürekli Mod** (İngilizcesi Endless Mode; çalışma adı): Bölümler ekranındaki sayfanın başlığında yer tutucu yerine bu ad. Seri puanında aşama çarpanı yarım kat (Aşama 2 ×1,5, Aşama 3 ×2); sonuç penceresinde katsayı Türkçede virgülle. Seri sürerken yeni numaralı bölüm eklenirse seri saklanır (kod zaten böyleydi; artık karar). Gerçek telefonda denenmedi.
- 16 Kasım (öneri; `ajans/sonsuz-bolumler`; tasarım belgesi 0.50): **sonsuz bölümler oyunda** (adı [Kemal]; ekranda "[YER TUTUCU: mod adı]"). Bütün numaralı bölümler bitince Bölümler ekranında 13. lokasyondan sonra yeni sayfa, giriş ekranında "Başla" oraya gider. Kaybedene kadar Aşama 1, 2, 3…; kaybedince 1 can gider, seri biter, yeni seri yeni dizilimle Aşama 1'den. 390'ın en üst zorluğu ve 10'luk dalga; her 10 aşamada sandık; her 30 aşamada sıradaki lokasyonun rengi; yıldız görünür ama para ve kilide girmez; seri puanı aşama katsayısıyla (DENEME), en iyi seri ve en iyi puan saklanır. Ayın görevi için "bölüm kazan" sayımı tek fonksiyonda hazır. 0–390. bölümlerin dizilimi değişmedi (karşılaştırıldı). Gerçek telefonda denenmedi.
- 16 Kasım (öneri; `ajans/sonsuz-bolumler-belge`; tasarım belgesi 0.50): yalnız belge. Sonsuz bölümler (çalışma adı; adı [Kemal]): belge kesinleşti, kod sırada. Kemal'in 6 cevabı işlendi: oynanacak numaralı bölüm kalmayınca sigorta olarak açılır; kaybedince 1 can gider, seri biter; 390'ın en üst zorluğu, yalnız 10'luk dalga; her seri yeni dizilim, kazanılan her sonsuz bölüm "bölüm kazan" görevinde 1 sayılır; 13 lokasyon her 30 aşamada döner; yıldız görünür ama para ve kilide girmez, seri puanı aşamayla çarpılır (çarpan [Kemal]), her 10 aşamada sandık, en iyi seri ve puan saklanır. İş planı "Bölüm 51 ve sonrası"nda. Oyunda değişiklik yok.
- 16 Kasım (öneri; `ajans/gorev-tekrar-sayilmaz`; tasarım belgesi 0.49): yalnız belge. Kemal'in kararı: ayın görevindeki "bölüm kazan"da tekrar oynanan bölümler sayılmaz, yalnız ilk kez kazanılan bölüm sayılır. 7. bölümdeki soru kapandı. Oyunda değişiklik yok.
- 16 Kasım (öneri; `ajans/aylik-gorev`; tasarım belgesi 0.49): yalnız belge. Ayın büyük görevi kararı (Kemal): her ay farklı görev, sırayla bölüm kazan → müşteri karşıla → 3 yıldızlı bölüm → üst üste kazanma, sonra başa. Sayılar, tekrar oynanan bölümlerin sayılıp sayılmayacağı, "ay"ın takvim ayı olup olmadığı ve geçen ayın görevinin sonradan bitirilip bitirilemeyeceği açık soru (7. bölüm). Oyunda değişiklik yok.
- 15 Kasım (öneri; `ajans/pul-koleksiyonu-karari`; tasarım belgesi 0.49): yalnız belge. Ödül olarak pul koleksiyonu kararı (bütün oyunların ortak sistemi); ayın pulu o ayın görevi bitince gelir (her ay tek büyük görev; içerikleri ileride Kemal'e sorulacak); rozetler, lokasyon kartları, günlük ödül ve albüm pulla birlikte durur. Oyunda değişiklik yok.
- 11 Kasım (öneri; `ajans/kkm-kapak`): KKM'deki oyun kartı için yeni ekran görüntüleri; giriş ekranı kapak (Kemal seçti); 3 Kasım'daki eski ekran görüntüleri kaldırıldı, yerine bugünkü 5 görüntü (giriş, oynanış, bölümler, albüm, mağaza). Belgede adı geçmeyen 98 eski taslak görsel silindi (Kemal). Oyunda değişiklik yok.
- 10 Kasım (öneri; `ajans/kullanilmayan-gorseller`): oyunda görünmeyen iki eski resim (deniz manzarası `arka-plan.webp`, sahil yolu `sahil-yolu.webp`) depodan silindi (Kemal: "lütfen sil"). Ekranda değişiklik yok.
- 9 Kasım gecesi (öneri; `ajans/ayar-dosyasi`; tasarım belgesi 0.48): KKM paneli 1. adım: hediyeler, lokasyonlar, mağaza, bölüm ayarları tek dosyada (`src/veri/oyun-ayarlari.json`, biçimi `docs/ayar-dosyasi.md`), derlemeden önce denetleniyor. Ekranda değişiklik yok. Sırada 2. adım: panel KKM'de (Kems'e iş).
- 9 Kasım gecesi (öneri; `ajans/390-bolum`; tasarım belgesi 0.47): 390 bölüm, 13 lokasyon (11–13 adları [Kemal]); hediyeler bitince ürün karışımı dengeli. Gerçek telefonda denenmedi.
- 9 Kasım gecesi (öneri; `ajans/sandik-kalp`; tasarım belgesi 0.46): sandıktan çıkan kalp yükseldikten sonra inip ortaya oturuyor. Gerçek telefonda denenmedi.
- 9 Kasım gecesi (öneri; `ajans/geri-tusu`; tasarım belgesi 0.45): telefonun geri tuşu oyundan çıkmıyor, bir önceki menüye dönüyor. Gerçek telefonda denenmedi.
- 9 Kasım gecesi (öneri; `ajans/kompakt`; tasarım belgesi 0.44): ekranlar yeniden toplu (yayılma geri alındı), rozetlerde simge ve dokununca açıklama, kilitli rozet bulanık, tema örneklerinde yarı saydam simgeler. Gerçek telefonda denenmedi.
- 9 Kasım gecesi (öneri; `ajans/kostum-tema-kart`; tasarım belgesi 0.43): Kışlık ve Yazlık kostüm, Kış teması, tek renk ev simgesi, 3'erli ve ödüllü lokasyon kartları; albüm, mağaza ve giriş ekranı boşluksuz (Kemal'in kalıcı kuralı). Sayılar DENEME; gerçek telefonda denenmedi.
- 9 Kasım gecesi (öneri; `ajans/iphone-yakinlasma`; tasarım belgesi 0.42): iPhone'da iki parmakla ve çift dokunuşla büyütme kapatıldı; lokasyonlar toplam yıldızla açılıyor (her lokasyon için 75; DENEME). Gerçek iPhone'da denenmedi.
- 9 Kasım gecesi (öneri; `ajans/hedef-ve-kenar`; tasarım belgesi 0.41): 3 yıldız hedefi biraz daraldı (%15 yerine %5 pay; DENEME), karakterlerin kenarındaki beyaz şerit temizlendi. Gerçek telefonda denenmedi.
- 9 Kasım akşamı (öneri; `ajans/magaza-duzeltme`; tasarım belgesi 0.40): sipariş balonundaki koyu yuvarlaklar düzeldi, mağaza ve albümde sekme değişince pencere yeniden açılmıyor, "Yakında" sekmesi kaldırıldı (kaplamalar sonraki iş), eski yıldızlar için bir kerelik para, temalar bandı, bar duvarını, üst şeridi ve sütunları da boyuyor (tente mor-sarı kalır). Gerçek telefonda denenmedi.
- 9 Kasım (öneri; `ajans/koleksiyon`; tasarım belgesi 0.39): para (adı [Kemal]), mağaza (temalar, kızın kostümleri, yardımcılar, can; kaplamalar "Yakında"), 12 rozet, 10 lokasyon kartpostalı, İngilizce dil seçimi, 3 yıldız %15 kolay, albümde "?" sürprizi, "Başla" düzeltmesi, müşterilere aynı ışık, dondurmacıdaki beyaz lekeler, daha albenili bar. Sayılar DENEME; gerçek telefonda denenmedi.
- 6 Kasım akşamı (öneri; `ajans/ton-dugme-balon`; tasarım belgesi 0.37): Kemal'in telefonda gördüğü üç düzeltme. Müşteri tonları eşitlendi (çizimler aynı; beyazlar, çizgiler, parlaklık ve canlılık ortak hedefe; `araclar/musteri_ton.py`). Alttaki yardımcı düğmeleri ince tek şerit (yarı boy, dokunma alanı 44 px); kazanılan yerle sütunlardaki dondurmalar büyüdü. İki siparişli müşterinin siparişleri balonda yan yana; balon herkeste aynı boy, müşteriler aynı boyda. Kemal'in görmesi bekleniyor; gerçek telefonda denenmedi.

5 Kasım 2026'da Kemal'in isteğiyle yol haritası oyunun bölümlerine göre
düzenlendi ("Yol haritasını değiştir, onu bölüm bölüm ilerlet"; sohbette
"Oyunun bölümlerine göre"). Eski uzun "Neredeyiz" notları silinmedi, en
alttaki "Geçmiş notlar" bölümüne taşındı.

- 5 Kasım gecesi (öneri; tasarım belgesi 0.32): **150 bölüm** ve 0. bölüm (öğretici, el işaretli, kaybedilmez). 5 mahalle × 30 bölüm: Liman, Stadyum, Çiftlik, İskele, Merkez; her biri kendi renginde. 15 hediye ürün birer birer: 0. bölümden sonra limonata, sonra her 10 bölümde bir (son: 140. bölümde baklava); sandık hediyeyle birlikte. Yeni öğeler yapıldı (öneri; tasarım belgesi 0.33): 31 buzlu top, 61 gizli top, 91 aceleci müşteri, 121 kilitli sütun; adları [Kemal]. Yardımcılar, galibiyet serisi, günlük ödül ve albüm yapıldı (öneri; tasarım belgesi 0.34). Müşteri desenleri ve 10 yeni kişi yapıldı (tasarım belgesi 0.35). Bu turdaki işlerin hepsi bitti. 6 Kasım listesi yapıldı (öneri; tasarım belgesi 0.36): ana sayfa düğmesi, "Bozulma", mahalle kilidi (75 yıldız), sıcak içecekte buz yok, yaşa göre istekler, görünüm denetimi aracı, etiketli gazoz, hediye can 6, fularlı kadın ve nene. Kemal'in telefonda denemesi bekleniyor. 9 Kasım: 300 bölüm, 10 lokasyon (6–10 adları [Kemal]), 8 yeni ürün, hediyeler artan aralıkla, tente düzeltmesi (tasarım belgesi 0.38). 9 Kasım: hamle ve puanlama eklendi (öneri; tasarım belgesi 0.37): hamle sayacı, hamleye göre yıldız, boşa giden top cezası, 11. bölümden hamle sınırı ve "+5 hamle" yardımcısı. 6 Kasım: iş Kems Ajans'a devredildi (`docs/devir-raporu-06-11-2026.md`).
- (Eski not) Oyunda **50 bölüm** var (5 Kasım'da 30'dan 50'ye), hepsi oynanabilir. Bölüm 1–10 elle yazılmış bir
  tabloyla, 11–30 bir kuralla kuruluyor. Bölümlerdeki bütün sayılar **deneme
  değeri**; Kemal oynayıp söyleyince kesinleşir.
- Şimdi: yeni arayüz. İlk adım (düğmeler, giriş, Poppins) PR #27 ile ana
  dala girdi. Bütün ekranlar, külahlı logo ve desenli mor zemin ikinci
  öneride (`ajans/arayuz-tamami`); bölümlere ve sayılara dokunmuyor.
  Kemal'in telefonda denemesi bekleniyor.
- Sıradaki (sıra Oyun Şefi'nin önerisi): Kemal bölümleri **gruba göre**
  oynar, her grup için "kolay / zor / tamam" der: önce 1–10, sonra 11–20,
  sonra 21–30. Bir grup oturmadan sonrakinin sayıları değiştirilmez.
  Ardından 31. bölümden sonrası için Kemal'in kararı (aşağıda).
- Bölüm seçme ekranı (5 Kasım 2026 akşamı, öneri; `ajans/kutulu-bolumler`): sahil yolu kalktı; bölümler sabit desenli mor zeminin üstünde numaralı kutular (satırda 4), geçilen mor ve yıldızlı, sıradaki sarı, kilitli soluk ve kilitli. Kemal: "kutulu olarak bölümleri koy sabit arka zeminde". Ekran görüntüleri: `docs/ekran/kutulu-bolumler/`. Telefonda denenmedi.
- Kazanç (5 Kasım 2026 akşamı; Kemal: "bölümleri geçtikçe bir kazancı yok", dört türe "Hepsi güzel", sıra "Bu sırayla"). Sıra: 1) yeni ürün açılır, 2) ödül sandığı, 3) dükkânı süsleme, 4) para ve market; her biri ayrı küçük paket.
  - 1) Yeni ürün açılır: yapıldı, öneri (`ajans/yeni-urun`; kutulu bölümler dalının üstünde). Bölüm ilk kez kazanılınca, sonraki bölümde ilk gelen ürün için "Yeni ürün!" penceresi; Bölümler ekranında ürünün geleceği kutunun köşesinde küçük resmi. Ürünler 9. bölüme kadar bitiyor; 10–30 için kazanç sandık ve süsle gelecek. Ekran görüntüleri: `docs/ekran/yeni-urun/`. Telefonda denenmedi.
  - 2) Can ve ödül sandığı: yapıldı, öneri (`ajans/can-sandik`; yeni ürün dalının üstünde). Kemal: "can barı olması lazım"; 5 can, yalnız kaybedince (ya da yarıda bırakınca) gider, 30 dakikada 1 can dolar; 10 bölümde bir sandık: +1 can, canlar dolar ya da 1 saat sınırsız can (eşit şans, deneme). Tasarım belgesi 0.26; ekran görüntüleri: `docs/ekran/can-sandik/`. Telefonda denenmedi.
  - 3) Dükkânı süsleme: **çıkarıldı** (Kemal, 5 Kasım: "Dükkan kısmını sevmedim. Onu koymayalım hiç").
  - 4) Para ve market: para modeli konuşulunca.
- Geri bildirim ve zorluk (5 Kasım 2026 akşamı, öneri; `ajans/can-sandik` dalında devam): düğmelerde beyaz çizgi kalktı; kapalı bölümde sürpriz ürün "?"; can 15 dakikada dolar; 50 bölüm; araştırma (`docs/arastirma-zorluk-ve-baglilik.md`) ve Kemal'in seçtiği 10'luk dilim zorluk (5. bölüm zor, 6. rahat, 10. çok zor; işaretli); fiş yerine sonuç penceresi. Tasarım belgesi 0.27; ekran görüntüleri `docs/ekran/sonuc-penceresi/`. Telefonda denenmedi.
- Kemal'in kararları (5 Kasım gecesi; tasarım belgesi 0.28; öneri `ajans/kararlar`): ilk zor bölüm 10. bölüm; sandıkta sınırsız can nadir (%15); sandık Canva'da çizilir; Bölümler ekranı 20'li sayfalar; yıldız puana göre; mevsim şimdilik yaz (sonra aylık temalar, etkinlikler); oyunun yayın adı [Kemal].
- Müşteri renk çeşitleri (5 Kasım gecesi, öneri; `ajans/musteri-renk`): 10 kişiden 46 görünüş (kıyafetin mavisi kırmızı/mor/yeşil/pembe); sırada parça parça kombinasyon (desenler ve renkler) ve Canva'da yeni kişiler (farklı kökenler, saçlar) (Kemal: "Hepsi"; "Desenler ve renkler ayrıca etnik kökenler ve saçlar falan etkili olabilir"). Tasarım belgesi 0.29. Devir raporu: `docs/devir-raporu-06-11-2026.md`.
- Sırada (Kemal: hepsi uygun): yeni öğeler (buzlu top 11., gizli top 21., aceleci müşteri 31., kilitli sütun 41. bölümde), sonra yardımcılar, galibiyet serisi, günlük ödül, koleksiyon albümü; her biri ayrı paket.
- Yayın: tarih yok, acele yok. Ses yayına yakın. Nasıl oynanır sayfası geldi (8 Aralık 2026, 0.67).

## Sürüm 1.0 (7 Aralık 2026; tasarım belgesi 0.64)

1.0 = webde bitmiş oyun: yer tutucusuz, sayılar onaylı. Mağaza sürümü sonra.

- Yapıldı (öneri, `ajans/surum-1-0`): sayılar onaylı; Sürüm "1.0"; teşekkür satırı yer tutucusu kalktı; pullar 2027'ye; belge düzeltmeleri.
- **Kalan: Kemal'in telefon turu** (15–20 dakika; ana daldaki web adresinden; 500'den sonraki bölümler için gizli deneme anahtarı, Ayarlar → Hakkında → Sürüm → Deneme kodu, kod `komuta`; 0.78):
  1. Giriş ekranı: logo, düğmeler ve Aralık'ın süsü sığıyor mu; can ve para okunuyor mu.
  2. 0. ve 1.–3. bölüm: dokunma, bant, müşteri, sonuç penceresi, yıldızlar.
  3. 10. bölüm (çok zor): sandık ve kalp.
  4. Telefonun geri tuşu: duraklatıyor mu, pencereyi kapatıyor mu, oyundan çıkmıyor mu.
  5. Aralık teması (yalnız "Dükkân" teması seçiliyken) ve Sürek geleneği etkinliği.
  6. Günlük Bölüm takvimi: bugün kazanılınca güne yıldız.
  7. Deneme anahtarıyla 511, 541, 571, 591: yön oku, bağlı sütun, oklu sipariş anlaşılıyor mu; 591 çok mu zor.
  8. Albüm: dört sekme; Pullar 2027'den başlıyor mu; 20 lokasyon kartı sığıyor mu.
  9. Mağaza: tema alınca zemin değişiyor, para düşüyor mu.
  10. Ayarlar: titreşim (dokununca, müşteri tamamlanınca, kazanınca), Yazı boyu "Büyük", Animasyonları azalt, dil; Hakkında → Sürüm "1.0", hukuki metinler; "Deneme tarihi" ile başka aya geçince tema.
  11. Ana ekrana ekle: ikon ve "DK Lite" adıyla tam ekran (iPhone ve Android ayrı).
- Takılan olursa yalnız o grubun sayısı değişir.
- Ayrıca kalan: 2027 pulları tamam (Nisan–Eylül 14 Aralık'ta girdi). Dini bayram teyidi ve 2028'in özel günleri geldi (8 Aralık).

## Bölüm bölüm

Her bölümde aynı olanlar (deneme değerleri, `src/ayarlar.ts`): 4 sütun,
sütunda görünen 4 top, ekranda aynı anda en çok 5 müşteri, müşteri sabrı
90 saniye, bant bir turu 12 saniyede döner, fazla top oranı 0,5. Tablolar
koddan okundu; elle yazılmadı.

Zorluk 10'luk dilimlerde testere dişi (Kemal, 5 Kasım 2026: "10'luk dilim";
araştırma `docs/arastirma-zorluk-ve-baglilik.md`): her dilimde 5. bölüm
**Zor**, 6. bölüm **Rahat**, 10. bölüm **Çok zor** (kazanınca sandık);
öbürleri yavaş artar. Zor bölümler Bölümler ekranında kırmızı ve etiketli.
Tablolardaki "İlk gelen": o bölümde ilk kez gelen ürün (bir önceki bölüm ilk
kez kazanılınca "Yeni ürün!" olarak açılır).

### Bölüm 1–10

- Durum: oynanabilir. Bölüm 1–4 elle yazılmış tablodan; 5, 6 ve 10 dilim kuralıyla ayarlandı.
- Kemal oynayınca söyleyecekleri: 5. bölümün zorluğu ilk zor bölüm için uygun mu (araştırmada ilk zor bölüm çoğu oyunda 10. bölüm civarında; [Kemal]); bölümler uzun mu kısa mı; sabır ve seri ek puanı nasıl.

| Bölüm | Tür | Müşteri | İstek (adet) | Çeşit | Bant yeri | İki çeşit oranı | Ürünler | İlk gelen |
|---|---|---|---|---|---|---|---|---|
| 1 |  | 10 | 2–4 | 3 | 12 | 0 | Çikolata, Çilek, Limon |  |
| 2 |  | 11 | 2–4 | 3 | 12 | 0 | Çikolata, Çilek, Fıstık | Fıstık |
| 3 |  | 11 | 3–4 | 3 | 12 | 0 | Limon, Vanilya, Dilim pasta | Vanilya, Dilim pasta |
| 4 |  | 13 | 3–4 | 3 | 12 | 0 | Çilek, Fıstık, Küçük kek | Küçük kek |
| 5 | Zor | 16 | 3–4 | 3 | 11 | 0 | Çikolata, Vanilya, Kâsede meyve | Kâsede meyve |
| 6 | Rahat | 11 | 3–4 | 4 | 12 | 0,3 | Çilek, Limon, Dilim pasta, Limonata | Limonata |
| 7 |  | 14 | 3–4 | 4 | 11 | 0,3 | Çikolata, Fıstık, Küçük kek, Gazoz | Gazoz |
| 8 |  | 15 | 3–4 | 4 | 11 | 0,4 | Vanilya, Çilek, Kâsede meyve, Kahve | Kahve |
| 9 |  | 15 | 3–5 | 4 | 10 | 0,4 | Limon, Çikolata, Dilim pasta, Çay | Çay |
| 10 | Çok zor | 18 | 3–5 | 4 | 8 | 0,65 | Fıstık, Vanilya, Küçük kek, Limonata |  |

### Bölüm 11–20

- Durum: oynanabilir; taban kural (29 Ekim) üstüne dilim ayarı. 16. bölümde 5. çeşit.
- Sırada: 11. bölümde yeni öğe "buzlu top" tanıtılacak (öneri, henüz yok).

| Bölüm | Tür | Müşteri | İstek (adet) | Çeşit | Bant yeri | İki çeşit oranı | Ürünler | İlk gelen |
|---|---|---|---|---|---|---|---|---|
| 11 |  | 16 | 3–5 | 4 | 10 | 0,5 | Çilek, Fıstık, Çay, Kâsede meyve |  |
| 12 |  | 16 | 3–5 | 4 | 10 | 0,5 | Limon, Vanilya, Dilim pasta, Limonata |  |
| 13 |  | 16 | 3–5 | 4 | 10 | 0,5 | Fıstık, Çikolata, Gazoz, Küçük kek |  |
| 14 |  | 16 | 3–5 | 4 | 9 | 0,5 | Vanilya, Çilek, Kâsede meyve, Kahve |  |
| 15 | Zor | 19 | 3–5 | 4 | 8 | 0,6 | Çikolata, Limon, Çay, Dilim pasta |  |
| 16 | Rahat | 16 | 3–5 | 5 | 10 | 0,5 | Çilek, Fıstık, Küçük kek, Limonata, Kâsede meyve |  |
| 17 |  | 17 | 3–5 | 5 | 9 | 0,5 | Limon, Vanilya, Gazoz, Kâsede meyve, Kahve |  |
| 18 |  | 17 | 3–5 | 5 | 9 | 0,6 | Fıstık, Çikolata, Dilim pasta, Kahve, Küçük kek |  |
| 19 |  | 18 | 3–5 | 5 | 9 | 0,6 | Vanilya, Çilek, Çay, Küçük kek, Limonata |  |
| 20 | Çok zor | 21 | 3–5 | 5 | 7 | 0,75 | Çikolata, Limon, Kâsede meyve, Limonata, Dilim pasta |  |

### Bölüm 21–30

- Durum: oynanabilir. 25. bölümde 6. çeşit. 20. ve 30. bölüm çok zor (sandık).
- Sırada: 21. bölümde yeni öğe "gizli top" (öneri, henüz yok).

| Bölüm | Tür | Müşteri | İstek (adet) | Çeşit | Bant yeri | İki çeşit oranı | Ürünler | İlk gelen |
|---|---|---|---|---|---|---|---|---|
| 21 |  | 18 | 3–5 | 5 | 9 | 0,6 | Çilek, Fıstık, Gazoz, Dilim pasta, Kahve |  |
| 22 |  | 18 | 3–5 | 5 | 8 | 0,6 | Limon, Vanilya, Küçük kek, Kahve, Kâsede meyve |  |
| 23 |  | 19 | 3–5 | 5 | 8 | 0,6 | Fıstık, Çikolata, Çay, Kâsede meyve, Limonata |  |
| 24 |  | 19 | 3–5 | 5 | 8 | 0,6 | Vanilya, Çilek, Dilim pasta, Limonata, Küçük kek |  |
| 25 | Zor | 21 | 3–5 | 6 | 7 | 0,7 | Çikolata, Limon, Gazoz, Küçük kek, Kahve, Kâsede meyve |  |
| 26 | Rahat | 19 | 3–5 | 6 | 8 | 0,6 | Çilek, Fıstık, Kâsede meyve, Kahve, Dilim pasta, Çay |  |
| 27 |  | 20 | 3–5 | 6 | 8 | 0,7 | Limon, Vanilya, Çay, Dilim pasta, Limonata, Küçük kek |  |
| 28 |  | 20 | 3–5 | 6 | 8 | 0,7 | Fıstık, Çikolata, Küçük kek, Limonata, Kâsede meyve, Gazoz |  |
| 29 |  | 20 | 3–5 | 6 | 8 | 0,7 | Vanilya, Çilek, Gazoz, Kâsede meyve, Kahve, Dilim pasta |  |
| 30 | Çok zor | 23 | 3–5 | 6 | 6 | 0,8 | Çikolata, Limon, Dilim pasta, Kahve, Küçük kek, Çay |  |

### Bölüm 31–40

- Durum: oynanabilir (5 Kasım'da eklendi). Sayılar burada tavana yakın; zorluk farkı yalnız zor ve çok zor bölümlerde. Bu yüzden yeni öğeler gerekli.
- Sırada: 31. bölümde yeni öğe "aceleci müşteri" (öneri, henüz yok).

| Bölüm | Tür | Müşteri | İstek (adet) | Çeşit | Bant yeri | İki çeşit oranı | Ürünler | İlk gelen |
|---|---|---|---|---|---|---|---|---|
| 31 |  | 21 | 3–5 | 6 | 8 | 0,7 | Çilek, Fıstık, Çay, Küçük kek, Limonata, Kâsede meyve |  |
| 32 |  | 21 | 3–5 | 6 | 8 | 0,7 | Limon, Vanilya, Kâsede meyve, Limonata, Dilim pasta, Gazoz |  |
| 33 |  | 21 | 3–5 | 6 | 8 | 0,7 | Fıstık, Çikolata, Gazoz, Dilim pasta, Kahve, Küçük kek |  |
| 34 |  | 21 | 3–5 | 6 | 8 | 0,7 | Vanilya, Çilek, Küçük kek, Kahve, Kâsede meyve, Çay |  |
| 35 | Zor | 24 | 3–5 | 6 | 7 | 0,8 | Çikolata, Limon, Çay, Kâsede meyve, Limonata, Dilim pasta |  |
| 36 | Rahat | 21 | 3–5 | 6 | 8 | 0,7 | Çilek, Fıstık, Dilim pasta, Limonata, Küçük kek, Gazoz |  |
| 37 |  | 22 | 3–5 | 6 | 8 | 0,7 | Limon, Vanilya, Gazoz, Küçük kek, Kahve, Kâsede meyve |  |
| 38 |  | 22 | 3–5 | 6 | 8 | 0,7 | Fıstık, Çikolata, Kâsede meyve, Kahve, Dilim pasta, Çay |  |
| 39 |  | 22 | 3–5 | 6 | 8 | 0,7 | Vanilya, Çilek, Çay, Dilim pasta, Limonata, Küçük kek |  |
| 40 | Çok zor | 25 | 3–5 | 6 | 6 | 0,8 | Çikolata, Limon, Küçük kek, Limonata, Kâsede meyve, Gazoz |  |

### Bölüm 41–50

- Durum: oynanabilir (5 Kasım'da eklendi). 50. bölüm kazanılınca "Bütün bölümler bitti".
- Sırada: 41. bölümde yeni öğe "kilitli sütun" (öneri, henüz yok).

| Bölüm | Tür | Müşteri | İstek (adet) | Çeşit | Bant yeri | İki çeşit oranı | Ürünler | İlk gelen |
|---|---|---|---|---|---|---|---|---|
| 41 |  | 22 | 3–5 | 6 | 8 | 0,7 | Çilek, Fıstık, Gazoz, Kâsede meyve, Kahve, Dilim pasta |  |
| 42 |  | 22 | 3–5 | 6 | 8 | 0,7 | Limon, Vanilya, Dilim pasta, Kahve, Küçük kek, Çay |  |
| 43 |  | 22 | 3–5 | 6 | 8 | 0,7 | Fıstık, Çikolata, Çay, Küçük kek, Limonata, Kâsede meyve |  |
| 44 |  | 22 | 3–5 | 6 | 8 | 0,7 | Vanilya, Çilek, Kâsede meyve, Limonata, Dilim pasta, Gazoz |  |
| 45 | Zor | 24 | 3–5 | 6 | 7 | 0,8 | Çikolata, Limon, Gazoz, Dilim pasta, Kahve, Küçük kek |  |
| 46 | Rahat | 22 | 3–5 | 6 | 8 | 0,7 | Çilek, Fıstık, Küçük kek, Kahve, Kâsede meyve, Çay |  |
| 47 |  | 22 | 3–5 | 6 | 8 | 0,7 | Limon, Vanilya, Çay, Kâsede meyve, Limonata, Dilim pasta |  |
| 48 |  | 22 | 3–5 | 6 | 8 | 0,7 | Fıstık, Çikolata, Dilim pasta, Limonata, Küçük kek, Gazoz |  |
| 49 |  | 22 | 3–5 | 6 | 8 | 0,7 | Vanilya, Çilek, Gazoz, Küçük kek, Kahve, Kâsede meyve |  |
| 50 | Çok zor | 25 | 3–5 | 6 | 6 | 0,8 | Çikolata, Limon, Kâsede meyve, Kahve, Dilim pasta, Çay |  |

### Bölüm 51 ve sonrası

- Durum: 600 bölüm (20 lokasyon). Kemal (30 Kasım): 4 yeni lokasyon, 120 bölüm, 510'a kadar; testere dişi zorluk, yeni hediye ürünler, üç yeni öğe (tasarım belgesi 0.52). Yapılan: 14. lokasyon (391–420) ve üç çeşit isteyen müşteri; 15. lokasyon Düzada İlkokulu (421–450), kilitli bant yeri ve Kakaolu süt (5 Aralık, öneri; 0.56); 16. lokasyon Küçükçetmi Çiftliği (451–480), çabuk bozulan ürün ve Üzüm (5 Aralık, öneri; 0.57); 17. lokasyon Ada Tepesi (481–510), üçünün birlikteliği ve Çam balı (5 Aralık, öneri; 0.58). 30 Kasım'da konan 510 bölüme ulaşıldı. Kemal (5 Aralık): 18–20. lokasyon, 600'e kadar; yeni öğeler yön değiştiren bant, bağlı sütunlar, sıralı sipariş; müşteri sayısı 18'den sonra artmaz. Yapılan: 18. lokasyon Liman Balık Hali (511–540), yön değiştiren bant ve Kola (öneri; 0.60); 19. lokasyon Kuzey Sırtı (541–570), bağlı sütunlar ve Keçi sütlü (öneri; 0.61); 20. lokasyon Sade Meyhane (571–600), sıralı sipariş ve Sıcak tahin helvası (öneri; 0.62). 5 Aralık'ta konan 600 bölüme ulaşıldı. Lokasyon adları 6–17 Kemal'in onayıyla geldi (1 Aralık; tasarım belgesi 0.53). Hediye ürünler Kemal seçince.
- (Eski) Kemal (29 Ekim): ileride yaklaşık 500 bölüm; 5 Kasım: "şu an için" 50.
- Bölüm sayısı yalnız `BOLUM_SAYISI` ile artar; Bölümler ekranı, kayıt ve zorluk kendiliğinden uyar.
- Kemal'in kararı gereken: kaç bölüme çıkılacak; çok bölümde Bölümler ekranı sayfalara bölünsün mü (Kemal, 5 Kasım: "Bilmem, şu an oyun güzel"; bekliyor). Elle yapılmış bölümler bitince ne olacağı kapandı: sonsuz bölümler (tasarım belgesi 0.50).

#### Sonsuz bölümler (tasarım belgesi 0.50): yapıldı (16 Kasım, öneri; `ajans/sonsuz-bolumler`)

Oyun Geliştiricisi için iş planı. Dal `ajans/sonsuz-bolumler`, tek PR. Sayılar [Kemal] ya da DENEME.
Yedi maddenin yedisi yapıldı (16 Kasım). Ayrıntı ve kodun seçtikleri tasarım belgesi 0.50 → "Kod". Yazılar
`src/dil.ts` üstünden (bu oyunda yazılar orada; İngilizcesi aynı dosyada). Modun adı (Sürekli Mod, çalışma adı), aşama
çarpanı (yarım kat) ve açık soru 3 (seri saklanır) Kemal'in 17 Kasım cevaplarıyla kapandı (`ajans/surekli-mod`). Sona kalanlar: gerçek telefonda deneme;
ayın görevi 1 Aralık'ta kalktı (tasarım belgesi 0.55).

1. **Ayar dosyası** (`src/veri/oyun-ayarlari.json`, `docs/ayar-dosyasi.md`, `araclar/ayar-denetimi.mjs`): sonsuz bölümler bloğu (aşama çarpanı [Kemal], sandık aralığı 10 aşama, deneme sınırı DENEME).
2. **Bölüm kurma** (`src/bolum.ts`): `bolumKur`'a dokunmadan `sonsuzBolumKur(asama, seriTohumu)`; aynı taslak + çözücü deneme döngüsü, zorluk 390 tavanı + `bolumTuru(asama)` dalgası; deneme döngüsüne üst sınır, aşılınca bir kademe kolay. 0–390'ın dizilimi değişmemeli (önce/sonra karşılaştırması, 0.48'deki gibi).
3. **Kayıt** (`src/kayit.ts`): ayrı anahtarla sonsuz kaydı (aşama, seri puanı, seri tohumu, en iyi seri, en iyi puan); numaralı kayda dokunulmaz.
4. **Oyun akışı** (`src/oyun.ts`): kazanınca aşama artar, "Devam et" sıradaki sonsuz bölümü açar; kaybedince ya da yarıda bırakınca 1 can gider, seri biter; her 10 aşamada sandık; sonuç penceresinde aşama, seri puanı, en iyi seri.
5. **Ekranlar** (`src/harita.ts`, giriş ekranı): oynanmamış numaralı bölüm kalmayınca Bölümler ekranında sonsuz girişi ve "Başla" sonsuzu açar; zemin her 30 aşamada sıradaki lokasyon. Yazılar `src/dil.ts` üstünden, İngilizcesiyle; modun adı gelene kadar `[YER TUTUCU]`.
6. **Ayın görevi bağlantısı:** "bölüm kazanıldı" bilgisini tek yerden veren küçük fonksiyon (ilk kez kazanılan numaralı bölüm ya da kazanılan sonsuz bölüm = 1); görev paketi gelince buraya bağlanır. (1 Aralık: ayın göreviyle birlikte kalktı.)
7. **Deneme:** çözücüyle çok sayıda sonsuz bölüm kur, kazanılabilir ve hızlı kurulduğunu ölç (ölçülen hâliyle PR'a); otomatik oyuncuyla birkaç seri; `node araclar/ekran-denetimi.cjs` (sorun 0); `npm run build`; telefon boyutunda ekran görüntüleri. Gerçek telefonda denenmediyse "denenmedi".

#### Günlük Bölüm ve pul (tasarım belgesi 0.49, 0.55): yapıldı (1 Aralık, öneri; `ajans/gunluk-bolum`)

Ayın görevi kalktı (Kemal, 1 Aralık: belgeden ve koddan); pul günlük bölümle gelir. Kodda: `src/gunlukBolum.ts` (tarih,
takvim, tohum, kazanılan günler `dk-lite-gunluk-bolum`), `src/bolum.ts` → `gunlukBolumKur`, ayar dosyasının `gunluk`
bloğu (DENEME), `src/oyun.ts` (giriş düğmesi, takvim penceresi, sonuç ve "Ayın pulu!" penceresi). `src/pul/kazanma.ts`
kazanılan ayları yıldızlardan hesaplar; `seri.ts`, `pullar.ts`, `sayfa.ts` aynı. Düğmenin adı Kemal'in (1 Aralık): "Günlük Bölüm" / "Daily Level". Sona kalanlar:
DENEME zorluk ve hamle sınırı Kemal oynayınca; yeni öğeler, seri, sandık, para günlük bölüme girsin mi (7. bölüm);
gerçek telefonda deneme.

#### Pul görünümü ve açılış: yapıldı (1 Aralık, öneri; `ajans/pul-gorunum-animasyon`)

Kemal (Cards Club'da, 1 Aralık): "pul deseni gidiyor pullarda". Üç oyunda aynı: kazanılmamış pulda tırtıklı kenar ve
kâğıt her durumda tam ve net, soluk olan yalnız resim (neredeyse tek renk, çok düşük kontrastlı siluet; ne olduğu
anlaşılmaz). Takvimdeki ayın pulu resmi varsa siluet olarak görünür. Pul kazanılınca gün sonundaki "Ayın pulu!"
penceresinde yaklaşık 1 saniyelik sakin açılış: soluktan renkliye, hafifçe büyüyüp yerine oturur; ses yok; "hareketi
azalt" açıksa yalnız yumuşak geçiş. Pencerede görülmeyen yeni pul takvimde ya da Albüm → Pullar'da bir kez açılır;
tekrar açılışta oynamaz (`src/pul/acilis.ts`, `dk-lite-pul-acilislari`). Bilgisayarda telefon boyutunda denendi;
gerçek telefonda denenmedi.

## Nasıl ilerler (tek kişilik ekip için)

KKM dosyasındaki ilk risk "motivasyon düşer". Bunun için:
- Her paket küçük; tek oturumda anlatılıp tek PR'la gelir.
- Her paketin sonunda Kemal telefonda açıp oynayabileceği bir şey vardır.
- Bir paket bitmeden öbürüne geçilmez; yarım iş birikmez.
- Bir paket beğenilmezse geri dönmek kolaydır, çünkü küçüktür.
- Önce "eğlenceli mi?", sonra "güzel mi?": çizim ve ses oynanış oturduktan sonra gelir.
- Kemal'in isteği (6 Kasım): istekler önce listeye yazılır, soru turuyla netleşir; Kemal "tamam" deyince toplu yapılır.
- Her değişiklikten sonra `node araclar/ekran-denetimi.cjs` çalıştırılır (bütün ekranlar iki telefon boyutunda; sorun 0 olmalı).

## İlk sürüm: paketler (sırayla)

İlk sürümde yalnız bölümler, yıldız ve harita var (Kemal, 21 Ekim).

### 1. Öneri oyunu (oynanabilir en küçük deneme)

- Durum: bitti. Birleşti (21 Ekim 2026; son düzeltme sınırlı görünüm).
- Deneme değerleri (karar değil): 4 sütun, sütunda görünen 4 top, aynı anda 4 müşteri, bölümde 12 müşteri (21 Ekim ikinci denemeden sonra; önce 3 ve 8), 4 çeşit (A–D), bir müşteri 2–4 adet ister, bantta 12 yer, bant bir turu 12 saniyede döner, sütuna dokununca gider. Hepsi `src/ayarlar.ts` dosyasında.
- Ekran: tek ekran, dik.
- Oynanış: dönen bant ve sütunlar (Seçenek A). Altta sütunlar, ortada dönen bant, üstte müşteriler ve her birinin istediği. Sütuna dokununca en üstteki tek top banda gider (21 Ekim'den beri; önceden en üstteki aynı çeşitlerin hepsi gidiyordu); istediği çeşit önünden geçen müşteri onu alır.
- Bölüm: tek bölüm. Bütün müşteriler karşılanınca "kazandın", bant dolarsa "baştan".
- Sütun ve müşteri sayısı: tasarım belgesi 7.1'deki önerilen aralıktan seçilir; karar değil, denerken değişir.
- Görsel: çizim yok; düz renkli kutular ve harfler. Renkler mor-sarı.
- Yok: erime, yıldız, harita, ses, kayıt.
- Nasıl denenir: Kemal telefonda bir bağlantıdan açar, birkaç kez oynar, "doğru his mi?" der.
- Kimde: Oyun Geliştiricisi; deneme Oyun Kontrolörü.
- 21 Ekim: Kemal'in denemesinden sonra tek tek gönderme. Her dokunuşta (ya da basılı tutuşta) sütunun en üstündeki yalnız bir top banda gider; toplu gitmez. Bölüm kurulurken kazanılabilirlik bu kurala göre denenir. Ayar `src/ayarlar.ts` içinde "tek seferde kaç top gider: 1" (deneme değeri). Öbür ayarlar değişmedi.
- 21 Ekim: Kemal'in ikinci denemesinden sonra sınırlı görünüm. Kemal: "bütün gelecekleri görmemem lazım ... alttan gelmeye devam etmesi lazım; ... maksimumda 4-5 taneyi görmem lazım". Ne değişti:
  - Sütunun tamamı görünmez; her sütunda yalnız üstten 4 top görünür, gerisi gizlidir. Gizli top sayısı yazmaz.
  - Gidecek top sütunun banda yakın üst ucunda durur, öbür görünenler onun altında soluk durur. Top gidince kalanlar kısa ve sakin bir kaymayla yukarı çıkar, en alta gizlilerden biri belirerek gelir.
  - Toplar sütunun boyuna göre küçülmez; boyları görünen top sayısına göre.
  - Ekranda aynı anda 4 müşteri (önce 3); bölümde 12 müşteri (önce 8), sütunlar derinleşsin ve gizleme hissedilsin diye.
  - Bölüm kurulurken kazanılabilirlik denetimi aynen sürer (denetim gizli topları da bilir).
  - Yeni deneme değerleri (karar değil): sütunda görünen top 4, aynı anda 4 müşteri, bölümde 12 müşteri. Hepsi `src/ayarlar.ts` dosyasında.

### 2. Erime kuralı

- Durum: bitti. Birleşti (22 Ekim 2026). Kemal biçimi seçti: "2 tur olsun ama 1. turun sonunda kazanacağın puan %50'ye düşsün" (tasarım belgesi 0.7). Puan kısmı 3. pakette geldi.
- İçerik: banda giden dondurma alınmazsa erir. Erimenin birkaç biçimi seçilebilir olur (ör. bir bant turu sonra); Kemal oynayıp seçer (Dondurmacı Kızlar'daki "öneri oyunu üzerinden konuşalım" kararı).
- Nasıl denenir: oyun içinde küçük bir düğmeyle biçimler arasında geçilir.
- Kimde: Oyun Geliştiricisi.
- 22 Ekim: Kemal'in panodaki üç cevabına göre (tasarım belgesi 0.6) ne geldi:
  - Erime: bantta alınmayan top seçilen süre sonunda yavaşça solup küçülür ve kaybolur; yeri açılır. Sol üst köşedeki küçük düğmeye dokundukça biçim değişir: "Erime yok", "1 tur sonra", "2 tur sonra" (tur = bant bir kez döner). Başlangıçta "1 tur sonra". Seçilen biçim bölüm değişince de kalır; sayfa yenilenince başlangıca döner.
  - Fazla top: sütunlarda müşterilerin istediğinden fazla top var (hata yapma payı); fazlalar çeşitlere eşit dağılır. Bütün müşteriler karşılanınca kazanılır; sütunda ya da bantta top artması sorun değil.
  - Yeni bitiş: toplar eriyip kalanlar (sütun ve bant) kalan istekleri artık karşılayamazsa bölüm "Top kalmadı" ile biter. Erime açıkken bant kendiliğinden boşaldığı için "Bant doldu" yalnız "Erime yok"ta çıkar.
  - Müşteriler: ekranda en çok 5 müşteri yeri. Bölüm 2 ya da 3 müşteriyle başlar, ötekiler arayla gelir; bir müşteri gidince yerine yenisi birkaç saniye sonra gelir, yani yerler her an dolu değil. Bölümdeki toplam müşteri 12'de kaldı.
  - Sütunda görünen top 4'te kaldı; gizli top sayısı yazmaz.
  - Bölüm kurulurken kazanılabilirlik denetimi fazla toplarla yapılır; denetim erimeyi hesaba katmaz (erime yokmuş gibi dener).
  - Yeni deneme değerleri (karar değil): aynı anda en çok 5 müşteri, müşteri geliş arası 1–5 saniye, bölüm başında 2–3 müşteri, fazla top oranı 0.5 (istenenin yarısı kadar fazla), eriyen topun solma süresi 1,5 saniye, erime biçimleri 0 / 1 / 2 tur. Hepsi `src/ayarlar.ts` dosyasında.

### 3. Sayaçlar ve bölüm sonu

- Durum: bitti. Birleşti (22 Ekim 2026). Kemal: "3. paket ... şimdi başlasın".
- İçerik: üstte sayaçlar (karşılanan müşteri, bant doluluğu ve puan); bölüm sonunda yıldız ekranı, Tekrar oyna ve Devam et.
- Yıldızın ölçüsü Kemal'in kararına göre. Şimdilik puana göre deneme ölçüsü var; Kemal (22 Ekim): "Sonra bakariz simdiki kalsin".
- Kimde: Oyun Geliştiricisi.
- 22 Ekim: ne geldi:
  - Erime: başlangıçta "2 tur sonra" (Kemal'in seçimi). Düğme kaldı: "Erime yok", "1 tur sonra", "2 tur sonra".
  - Puan: banttan müşteriye giden her top puan getirir. Bantta 1 turdan uzun kalmış top alınırsa puanın yarısı (Kemal'in kararı, %50). 1 turu geçen top bantta hafif soluk ve alttan biraz erimiş görünür; oyuncu yarım puanlı olduğunu anlar. 2. turun sonunda eskisi gibi eriyip kaybolur. Puan kuralı her erime biçiminde aynıdır; "Erime yok"ta da 1 turu geçen top yarım puan getirir, yalnız erimez. (Aşağıdaki 22 Ekim düzeltmesiyle değişti: yarım puan yalnız erime açıkken.)
  - Sayaçlar: üst şeritte, sade. Solda erime düğmesi; sağda "Müşteri" (karşılanan / toplam, ör. "3 / 12"), "Puan" ve "Bant" (ince doluluk çubuğu; bant tam dolunca çubuk kiremit rengine döner). Eski "Sırada N" yazısı kalktı; yerini "Müşteri" sayacı aldı.
  - Yerleşim: üst şerit, müşteri kartları, bant ve sütunlar yukarıdan aşağı sırayla dizilir; kısa ekranda (ör. 360x640) bant biraz basıklaşır, hiçbir şey birbirine binmez (önceki pakette kısa ekranda kartlar erime düğmesine biniyordu).
  - Bölüm sonu: kazanınca "Bölüm tamamlandı", üç yıldızdan kazanılanlar dolu çizilir, puan yazar; "Tekrar oyna" (aynı dizilim baştan) ve "Devam et" (yeni bölüm; numaralı bölümler 4. pakette, şimdilik yeni rastgele bir bölüm). Kaybedince ("Bant doldu" ya da "Top kalmadı") yıldız ve puan yok, yalnız "Tekrar oyna". "Tekrar oyna"da sütunlar ve müşterilerin sırası aynıdır; müşterilerin hangi yere ve kaç saniye arayla geldiği yine rastgeledir.
  - Yıldız (deneme ölçüsü, Kemal karar verecek): bölümün en yüksek olası puanına (her top tam puanla alınırsa) oranla. Kazanınca en az 1 yıldız; %70 ve üstü 2; %90 ve üstü 3.
  - Yeni deneme değerleri (karar değil): bir top 10 puan, yıldız eşikleri 0 / 0,7 / 0,9, yarım puanlı topun solukluğu 0,6. Kemal'in kararı olan (deneme değil): yarım puan oranı 0,5, yarım puanın başladığı yer 1. tur sonu, başlangıç erime biçimi "2 tur sonra". Hepsi `src/ayarlar.ts` dosyasında.
- 22 Ekim: Kemal'in kararından sonra ortak saklı yer (tasarım belgesi 0.8). Bitti; birleşti (22 Ekim 2026). Kemal: "Saklı toplar ortak bir yerde dursun; bir sütun azaldıkça alttan ona gelsin. Böylece sütunların içi baştan belli olmaz." Ne değişti:
  - Bölüm başında her sütunda yalnız görünen kadar top durur (4 sütunda 4'er top). Geri kalan bütün toplar (fazla toplar dahil) tek bir ortak sırada saklıdır; sayısı yazmaz.
  - Bir sütundan top gidince kalanlar yukarı kayar; ortak sıradaki sıradaki top o sütunun en altına belirerek gelir. Hangi sütundan gönderirsen gönder, gelen top ortak sıranın sıradakidir.
  - Ortak sıra bölüm kurulurken karıştırılır ve sabittir: "Tekrar oyna" aynı başlangıcı ve aynı gelişleri getirir.
  - Ortak sıra bitince sütunlar kısalır.
  - Bölüm kurulurken kazanılabilirlik denetimi bu kurala göre yapılır (her gönderişte ortak sıradan sıradaki top o sütuna girer).
  - Yarım puan yalnız erime açıkken ("1 tur sonra", "2 tur sonra"). "Erime yok"ta her top tam puan getirir ve 1 turu geçen top soluklaşmaz (Kemal: "Hayır, yalnız erime açıkken"). Yıldız hesabı aynı kaldı.
  - Yeni sayı yok; sütunda görünen top 4'te kaldı.

### 4. Numaralı bölümler

- Durum: bitti (PR #9 birleşti). Kemal: "4. paket: numaralı bölümler (her biri biraz daha zor; kaldığın bölüm ve yıldızlar telefonda saklanır)".
- İçerik: elle hazırlanmış bölümler, her biri biraz daha zor; kaldığı bölüm ve yıldızlar telefonda saklanır. Bölüm sayısı: ilk sürüm 10 (Kemal, 22 Ekim).
- Nasıl denenir: Kemal baştan sona oynar, zorluk artışını söyler.
- Kimde: Oyun Geliştiricisi; bölüm denemesi Oyun Kontrolörü.
- 22 Ekim: ne geldi (tasarım belgesi 0.9):
  - Ortak saklı sıra top top karıştırılır, öbek yok (Kemal: "Toplar tek tek karıştırılsın; art arda aynı çeşit daha az gelsin"). Aynı çeşit art arda en çok 2 kez gelir. Bölüm başında sütunlara dizilen toplar da aynı sıranın başı; eskiden toplar öbek öbek (3'e kadar aynı çeşit bir arada) diziliyordu, artık aynı çeşit en çok 2 kez art arda. Gerekçe: tek kural, tek sıra; sütunlar da "daha az aynı çeşit" kuralına uyar.
  - Numaralı bölümler: her bölüm kendi numarasından çıkan sabit bir dizilimle kurulur; aynı bölüm her açılışta (ve her telefonda) aynı başlar, "elle hazırlanmış" gibi. Kazanılabilirlik denetimi aynen sürer; geçmeyen dizilimin yerine yine her açılışta aynı olan bir sonraki dizilim gelir. Müşterilerin hangi yere ve kaç saniye arayla geldiği eskisi gibi rastgele.
  - Zorluk: bölümden bölüme yavaşça artar. Bölüm 1 3. paketteki oyundan biraz kolay (3 çeşit, 8 müşteri); Bölüm 4 3. paketteki oyunun aynısı; son bölüm biraz zor (5 sütun, 5 çeşit, 16 müşteri, istek 3–4, bant 9 yer). Fazla top oranı 0,5 her bölümde aynı (Kemal'in kararı).
  - Kayıt: kaldığı bölüm ve her bölümün en iyi yıldızı telefonda saklanır. Bir bölüm kazanılınca sonraki açılır. Saklama çalışmazsa oyun yine açılır, Bölüm 1'den (kayıt o açılış boyunca durur).
  - Açılış: oyun açılınca kaldığı bölüm (açılan en ileri bölüm) doğrudan başlar. Bütün bölümler bittiyse "Bölümler" listesi açılır.
  - Üst şerit: solda "Bölüm 3" gibi bölüm numarası (ad yok) ve erime düğmesi; sağda sayaçlar. "Bölüm 3" yazısına dokununca "Bölümler" listesi açılır.
  - Bölümler listesi (harita 5. pakette): numaralı kutular, her birinde kazanılan yıldızlar; kilitli olanlar soluk ve dokununca başlamaz; açık olana dokununca o bölüm başlar.
  - Bölüm sonu: "Tekrar oyna" (aynı bölüm baştan), "Devam et" (sonraki bölüm; son bölümdeyse "Bölümler" listesi) ve altta küçük "Bölümler" yolu. Kaybedince "Tekrar oyna" ve "Bölümler". Son bölüm de kazanılınca "Bütün bölümler bitti" yazar (listede de).
  - Yeni deneme değerleri (karar değil; bölüm sayısı ve zorluk tablosu 22 Ekim gece işlerinde değişti, aşağıda): bölüm sayısı 10; art arda aynı çeşit en çok 2; zorluk tablosu (bölüm: sütun / çeşit / müşteri / istek / bant yeri): 1: 4 / 3 / 8 / 2–3 / 12; 2: 4 / 3 / 10 / 2–3 / 12; 3: 4 / 4 / 10 / 2–4 / 12; 4: 4 / 4 / 12 / 2–4 / 12; 5: 4 / 4 / 13 / 2–4 / 11; 6: 4 / 4 / 14 / 2–4 / 11; 7: 4 / 4 / 14 / 3–4 / 10; 8: 5 / 5 / 14 / 2–4 / 10; 9: 5 / 5 / 15 / 3–4 / 10; 10: 5 / 5 / 16 / 3–4 / 9. Bant hızı, sütunda görünen top (4), aynı anda en çok 5 müşteri, erime ve puan kuralları her bölümde aynı. Hepsi `src/ayarlar.ts` dosyasında.

### Gece işleri (22 Ekim 2026)

- Durum: bitti (PR #10 birleşti). Kemal panoda istedi; ayrıntı tasarım belgesi 0.10.
- Ekran görüntüleri (telefon boyutu, 390x844): `docs/ekran/gece-22-10/1-giris.png`, `2-oyun.png`, `3-duraklatma.png`.
- Kimde: Oyun Geliştiricisi.
- Renk: mor-sarı tonlar Dondurmacı Kızlar'ınkiyle aynı oldu: koyu mor `#4e2470`, mor `#7a3fa8` (bant), sarı `#ffc928` (düğmeler, A çeşidi). Ekranın düzeni değişmedi.
- Giriş ekranı: oyun açılınca önce giriş ekranı gelir. Oyunun adının yerinde `[Kemal]` yer tutucusu, altında "Başla" (kaldığın bölüm başlar; hepsi bittiyse Bölümler listesi) ve "Bölümler". Eskiden kaldığı bölüm doğrudan başlıyordu.
- Duraklatma: oyun sırasında sağ üst köşede duraklatma düğmesi. Basınca oyun tamamen durur; "Devam et", "Baştan başla", "Bölümler" çıkar. Devam edince erime, müşteri gelişi ve bant kaldığı yerden sürer.
- Hızlandırma: duraklatma düğmesinin yanında "2×" düğmesi. Basınca oyun 2 kat hızlanır (düğme sarı dolar), tekrar basınca normale döner. 2 kat Kemal'in kararı (22 Ekim; tasarım belgesi 0.12). Erime düğmesi sağa yer kalsın diye "Bölüm 3" yazısının altına indi.
- Bölüm sayısı: ilk sürüm 10 bölüm (Kemal'in kararı). Oyunda zaten 10 vardı; değişmedi. Sonra 30'a çıkarıldı (29 Ekim 2026, tasarım belgesi 0.22).
- Zorluk daha yavaş artıyor (Kemal'in kararı): artış adımı eskisinin yaklaşık yarısı, her bölümde yalnız bir şey biraz zorlaşır. Bölüm 10'da müşteri 12 (eskiden 16), çeşit 4 (eskiden 5), sütun 4 (eskiden 5), istek 3–4, bant yeri 10 (eskiden 9). Bölüm 1 aynı kaldı. Yeni tablo (bölüm: sütun / çeşit / müşteri / istek / bant yeri): 1: 4 / 3 / 8 / 2–3 / 12; 2: 4 / 3 / 9 / 2–3 / 12; 3: 4 / 3 / 9 / 2–4 / 12; 4: 4 / 3 / 10 / 2–4 / 12; 5: 4 / 3 / 11 / 2–4 / 12; 6: 4 / 4 / 11 / 2–4 / 12; 7: 4 / 4 / 11 / 2–4 / 11; 8: 4 / 4 / 12 / 2–4 / 11; 9: 4 / 4 / 12 / 2–4 / 10; 10: 4 / 4 / 12 / 3–4 / 10. Sayılar deneme değeri.

### 5. Bölüm haritası (çizimsiz)

- Durum: bitti (PR #11 birleşti). Kemal: "bu gece başlasın". Ayrıntı tasarım belgesi 0.11.
- İçerik: Düzada'nın kaba biçimi üstünde kıvrılan yol, numaralı bölüm noktaları, kilitli olanlar, kazanılan yıldızlar; bölüme dokununca başlar.
- Yolun geçtiği mahalleler (Kemal, 22 Ekim): Liman'dan başlar, Sahil Yolu boyunca öbür mahallelere gider. Yalnız künyedeki yerler; künyede olmayan yer adı yazılmaz.
- Yok: can, altın, seviye, sandık, lig, festival, hediyeler.
- Kimde: Oyun Geliştiricisi.
- Ekran görüntüleri (telefon boyutu): `docs/ekran/paket-5/1-harita.png` (390x844, 4 bölüm açık), `2-harita-hepsi-bitti.png` (390x844), `3-harita-360x640.png` (kısa ekran).
- 22 Ekim gecesi: ne geldi:
  - Eski "Bölümler" listesinin yerine harita. Giriş ekranındaki, duraklatmadaki, bölüm sonundaki "Bölümler" ve üst şeritteki "Bölüm 3" yazısı haritayı açar.
  - Bütün ekran deniz rengi; ortada Düzada'nın kaba biçimi (KKM'deki haritadan sadeleştirildi, kuzey yukarıda), mahalle sınırları kesik çizgi.
  - Yazılar yalnız künyedeki adlar: Liman, Stadyum, Çiftlik, İskele / Kemsköy, Merkez, Ada Tepesi (küçük üçgen), Dondurmacı Kızlar. Bölüm noktalarında yalnız numara.
  - Yol Sahil Yolu: 1. bölüm Dondurmacı Kızlar'ın önünde; saat yönünde Liman → Stadyum → Çiftlik → İskele; 10. bölüm İskele'de, otelin yakınında. Yön Kemal için önemli değil; böyle kalır (tasarım belgesi 0.12).
  - Geçilmiş bölüm koyu mor, altında kazanılan yıldızlar; sıradaki bölüm sarı; kilitli bölüm soluk, dokununca başlamaz. Yolun açılan bölüme kadarki kısmı sarı.
  - Sol üstte "Geri": harita nereden açıldıysa oraya döner (giriş ekranı, duraklatma seçenekleri, oyun ya da bölüm sonu).
  - Zeytinlik, kayalık, koylar ve çizim 7. pakette.
  - Yeni sayı yok.

### Oyun ekranına Dondurmacı Kızlar görselleri (29 Ekim 2026)

- Durum: bitti (PR #13 birleşti). Kemal: "Dondurmaci kizlar oyunundan ilgili assetleri cekip gameplay kismina bir arayuz hazirlayabilirsin basitce". Ayrıntı tasarım belgesi 0.13.
- Ne geldi: müşterilerin yerine Dondurmacı Kızlar'ın müşteri karakterleri (belden yukarısı, 10 kişi); bandın ortasında tezgâh (külahlar, sundae, külah figürü, krem şanti, yazar kasa); toplar dondurma topu gibi parlak. Kurallar ve sayılar aynı.
- Lisans: hepsi ücretsiz kullanılabilen (CC0) paketlerden; `docs/lisanslar.md`.
- Ekran görüntüleri: `docs/ekran/oyun-arayuzu/1-oyun-390x844.png`, `2-oyun-360x640.png`.
- Kimde: Oyun Geliştiricisi.

### Yeni diziliş ve yeni kurallar (çizimsiz)

- Durum: bitti (PR #15 birleşti). Kemal: "İkisi birlikte"; "Yatıyorum, limitler dahilinde çalışabilirsin". Ayrıntı tasarım belgesi 0.14 (kararlar) ve 0.15 (nasıl yapıldı).
- Ekran görüntüleri: `docs/ekran/yeni-dizilis/1-bolum1-390x844.png`, `2-bolum6-390x844.png`, `3-bolum9-360x640.png`.
- Diziliş: Kemal'in örnek ekranı gibi (`docs/gorseller/kemal-taslak/5-oyun-ekrani-29-10.jpg`): tezgâh ortada büyük, bant tezgâhın çevresinden döner, müşteriler tezgâhın arkasında, ortada dondurmacı. Sayaçlar şimdiki gibi; gönderme dokununca.
- Çeşitler: çikolata, çilek, limon, fıstık, vanilya (harflerin yerine).
- Yeni kurallar: 10 bölümün yarısından sonra iki çeşit isteyen müşteriler; sütunlarda dondurmaların altında tatlılar (dilim pasta, küçük kek, kâsede meyve) ve içecekler (limonata, gazoz, kahve, çay), zorluk arttıkça eklenir. Bölüm numaraları deneme değeri.
- Kimde: Oyun Geliştiricisi.

### 6. Görsel dil denemesi

- Durum: bitti; Kemal seçti (30 Ekim): "Parlak çizgi film iyi". Araç: önce Canva (Scenario sonra). İki tarz denendi: parlak çizgi film (seçildi) ve suluboya; bağlantılar ve önizlemeler `docs/gorseller/deneme-canva/README.md`. Seçilen tarzla 7. pakette parçalar çizilir.
- İçerik: yeni dizilişteki oyun ekranının el çizimi denemesi. Tarz Kemal'in örnek ekranına yakın ama Dondurmacı Kızlar temasında: mor-sarı çizgili tente, dükkânın logosu, mor-sarı tezgâh, dondurmacının önlüğü ve saç bandı dükkân renklerinde; arkada dükkândan dışarısı. Köşede "Dondurmacı Kızlar Lite" çalışma adı.
- Örnek oyunun görselleri, karakterleri ve adı kullanılmaz.
- Kimde: Asset Hazırlayıcı; oyuna yerleştirme Oyun Geliştiricisi.

### 7. Görsellerin oyuna girmesi

- Durum: oyun ekranı ve giriş ekranı geldi (30 Ekim, PR #17 birleşti; tasarım belgesi 0.17). Bantta dondurma külahın üstünde (Kemal, 30 Ekim: "Bantta"; öneri). Kemal: "Birleştirdim, başlayabilirsin". Kalan (bölüm haritasının çizimi, bölüm sonu kutusu) büyük pakette geldi (tasarım belgesi 0.19).
- Ekran görüntüleri: `docs/ekran/paket-7/1-bolum1-390x844.png`, `2-bolum7-390x844.png`, `3-bolum9-360x640.png`, `4-giris-390x844.png`.
- İçerik: 6. pakette beğenilen dille oyun ekranı, bölüm sonu ve harita çizilir, kutuların yerine geçer.
- Harita Düzada'ya göre çizilir: zeytinlik, maki, kayalık, koylar, Ada Tepesi; yanardağ ve palmiye yok. Dükkân kanondaki yerinde (Liman, iskelenin yakını).
- Kimde: Asset Hazırlayıcı ve Oyun Geliştiricisi.

### 8. Ses

- 1.0 sessiz çıkar, yalnız titreşim (Kemal, 7 Aralık 2026); ses sonra.
- İçerik: dokunma, gönderme, sipariş tamam sesleri; geçici lo-fi müzik. Kemal'in müziği gelince yerine geçer.
- Kimde: Asset Hazırlayıcı.

## Sonra (ilk sürümde yok; sırası Kemal'le)

- Aylık temalar ve etkinlikler (Kemal, 5 Kasım: "ondan sonra aylık temalar falan yaparız etkinlikler olur"): geldi (5 Aralık, öneri; tasarım belgesi 0.63). 19 etkinlik temasının adları geldi (Kemal, 5 Aralık). Sırada: kostüm ödülü (çizim gelince). 2028'in tarihleri geldi (8 Aralık); 2029'unkiler sonra.

Not (5 Kasım 2026): sandık, market, altın ve yeni malzeme kazanma artık "Neredeyiz"deki kazanç sırasında (tasarım belgesi 0.25).

- Can sistemi: geldi (5 Kasım 2026, tasarım belgesi 0.26). Canın parayla alınması gibi para modeli yayın döneminde.
- Can gerçek parayla satılacak (Kemal, 9 Kasım 2026: "Canı gerçek parayla satabiliriz sonrasında"). Yayın döneminde; fiyat, paket ve mağaza (Google Play, App Store) kararı Kemal'in. Oyun içi parayla can alma (bugün 90; onaylı, Kemal 7 Aralık 2026) bugünkü gibi kalır mı, o da sorulacak.
- Lig.
- Festival.
- Sandık.
- Market.
- Altın ve deneyim (seviye).
- Bölüm sonunda yeni malzeme kazanma.
- Başarımlar ve koleksiyon (adlar ve içerik [Kemal]).
- Hikâye bölümleri (metinler Kemal'in).
- Kısmi seslendirme (satırlar ve kim seslendirecek [Kemal]).
- Taslak ekranlardaki öbür düğmeler: Dükkânım, Etkinlikler, Ekip, Hediyeler, Bilgi/Galeri.
- Seçenek C (hazırla ve ver) yeni bir bölüm türü olarak.
- "Sonu yok": elle yapılmış bölümler bitince ne olacağı.

## Bitenler

- Kemal'in KKM oyun dosyası (21 Ekim 2026).
- Depo açıldı; ilk belgeler girdi (21 Ekim 2026).
- Tasarım kararları ve belgelerin son hâli (21 Ekim 2026). Kod yok.
- 1. paket: çizimsiz öneri oyunu; tek tek gönderme ve sınırlı görünüm dahil (21 Ekim 2026).
- 2. paket: erime kuralı, fazla top, en çok 5 müşteri (22 Ekim 2026). Kemal'in seçimi: "2 tur sonra", 1. tur sonunda puan yarıya.
- 3. paket: sayaçlar, puan, bölüm sonu (yıldız, Tekrar oyna, Devam et) (22 Ekim 2026).
- Ortak saklı yer düzeltmesi: saklı toplar ortak bir yerde, bir sütun azaldıkça alttan ona gelir; yarım puan yalnız erime açıkken (22 Ekim 2026).
- Gece işleri: renk, giriş ekranı, duraklatma, hızlandırma, 10 bölüm, daha yavaş zorluk (22 Ekim 2026 gecesi).
- 5. paket: çizimsiz bölüm haritası, Geri düğmesi (22 Ekim 2026 gecesi).
- Kemal'in harita ve hız cevapları belgelere işlendi (öneri, Kemal birleştirince biter; 28 Ekim 2026).
- Bölüm sonunda dondurmacı fişin üstünde; 30 bölüm (11–30 zorluğu deneme); eski kayıt uyumu; harita resmi önceden yükleniyor (öneri, Kemal birleştirince biter; 29 Ekim 2026).
- Yayındaki oyundan gerçek ekran görüntüleri, `docs/ekran-goruntuleri/` (öneri, Kemal birleştirince biter; 3 Kasım 2026).
- Görsel iyileştirme, 1. küçük paket: düğmelerde ve sütunlarda dokunma geri bildirimi, üst şerit düğmeleri, Ayarlar seçenekleri, bölüm sonu "Bölümler" yazısı (öneri, Kemal birleştirince biter; 4 Kasım 2026).

## Bilinen eksikler

- Örnek oyunun ekran görüntüsü depoda yok; tarif yazılı anlatımdan.

## Yayından önce (mağaza sürümü)

- Para modeli (canın gerçek parayla alınması) yayın döneminde konuşulacak.
- Oyunun adı "DK Lite" (Kemal, 7 Aralık 2026; 0.64).
- Mağaza adı (taslak, Kemal 9 Aralık 2026; 0.71): Türkçe "Dondurmacı Kızlar Lite", İngilizce "DK Lite Ice Cream Puzzle". Yayından önce Play'de (ve App Store'da) aynı ad var mı aranır.
- Play öne çıkan görseli (12 Aralık 2026, öneri; `ajans/play-one-cikan-gorsel`): Kemal'in 10 Aralık'ta seçtiği mor tenteli yapay zekâ taslağı `docs/magaza/gorseller/google-play-one-cikan-1024x500.jpg` olarak girdi (1024 × 500, yazısız, kırpılmadı); ad ve logo sonra sağdaki boş alana. Kemal Play Console önizlemesinde kenar kırpılmasına bakar. Ayrıntı `docs/magaza/one-cikan-gorsel.md`.
- Denemeye özel kolaylıklar (erime biçimi düğmesi gibi) kalkar.
- Gizli deneme anahtarı (tasarım belgesi 0.59, 0.78; Hakkında → Sürüm → Deneme kodu, `DENEME_KODU`) web deneme sürümünde kalır.
- **Mağaza paketinde deneme anahtarı kapalı, kapalı test sürümü dahil** (Kemal, 10 Aralık 2026; 0.75): Play'e giden her paket anahtarsız derlenir; web deneme sürümünde kalır. 13 Aralık'tan beri hazır: `npm run build:magaza` anahtarsız derler ve denetler (0.78, `docs/deneme-girisi.md`); paketleme yöntemi seçilince bu komutun çıktısı kullanılır, paket yüklenmeden önce telefonda denenir. Yöntem Capacitor (14 Aralık; `docs/magaza/android-paketi.md`).
- Örnek oyuna benzerlik denetimi: görsel, karakter, ad, ekran düzeni birebir kopya değil.
- Bütün yazıların ve haritanın kanon ve marka denetimi (kanonda olmayan Düzada bilgisi yok).
- Mağaza ve dil seçenekleri: [Kemal].
- Diller (15 Aralık 2026; 0.84): Türkçe, İngilizce, Portekizce (Brezilya) hazır. Portekizce mağaza adı `[Kemal]`; Portekizce çevirilere anadili Portekizce olan birinin bakması önerilir; Portekizce mağaza ekran görüntüleri çekilmedi.
- Çıkışa hazırlık (8 Aralık 2026; 0.65; durumlar `docs/cikis-hazirlik.json`): hukuki metinlerin kontrolü (veri sorumlusu ve destek e-postası doldu, 14 Aralık); renk körlüğü; sesler. Veri güvenliği formu / gizlilik etiketi, yaş anketi, mağaza açıklaması ve mağaza boyutlu ekran görüntüleri taslak olarak hazır (`docs/magaza/`, 0.66); Kapalı test adımları `docs/magaza/kapali-test.md` (10 Aralık). Play beyanları ve mağaza ayarları iki hâl için hazır, sıra `docs/magaza/BENIOKU.md` (11 Aralık). Kemal onaylayıp mağazaya kendisi girer. Mağaza sürümü paketlenince veri güvenliği cevapları yeniden denetlenir.

## Kemal'in kararını bekleyenler

7 Aralık 2026'da (sürüm 1.0, tasarım belgesi 0.64) Kemal'in "Hepsi önerildiği gibi" cevabıyla kapandı: bütün DENEME sayıları (bölüm zorluğu, 15–20. lokasyonlar, yeni öğeler, tempo, puan ve yıldız, can ve sandık, para ve mağaza, Sürekli Mod, Günlük Bölüm, aylık tema ve etkinlikler, renkler); yeni öğelerin ve paranın adı (adsız kalır); oyunun adı ("DK Lite"); teşekkür satırı (kalktı); yıldız ölçüsü (puana göre, %70 ve %90); ses (1.0 sessiz).

Açık:
- Müşteri sayısı ve onun yerine gelen zorluk (0.74, DENEME): normal 17, zor 19, çok zor 20 (391'den sonra 13–18); sabır 90 / 85 / 80 / 75 / 75 sn (511'den sonrası 10 Aralık'ta 70'ten 75'e, 0.75); buzlu, gizli, aceleci oranlarının artışı; bant 1 yer dar. Kemal telefonda (deneme anahtarıyla 511, 571, 591) dener, söyler.
- Bant hızı eğrisi (0.77, DENEME): 1. bölümde %120, 150'de %110, 270'te %100, 600'de ve Sürekli Mod'da %95. Kemal telefonda (deneme anahtarıyla 1, 300, 591) dener, söyler.
- Ana sayfa arka planları nasıl dönsün: hep A (C ve D yedek, şimdiki), her ay sırayla ya da etkinliklere göre (0.70).
- Galibiyet serisi afişinin süresi: 1,8 sn DENEME (0.70).
- Etkinliğin kostüm ödülü için çizim (0.63).
- Gerçek parayla can satışı: fiyat, paket, mağaza (yayın döneminde).
- Açıklama, fikir notları, karakter adları, ürün adları; müzik.
- Google Play (14 Aralık'ta kapandı: kapalı teste ödüllü reklamlı sürüm, kategori Bulmaca, ağ AdMob, dört ödül, PG, app-ads.txt kems.company'de, veri sorumlusu H. Kemal Gündoğdu (Kems Company)). AdMob kuruldu (14 Aralık; bireysel hesap, uygulama ve dört ödüllü birim; kimlikler `docs/magaza/admob-adimlari.md`). AdMob ödeme profili tamamlandı, hesap onaylandı (15 Aralık); kalan: uygulama Play'de yayınlanınca AdMob'da mağaza bağlantısı. Açık: DENEME sınırların onayı; Türkiye'de reklam onayı ve metinlerin hukuki kontrolü; reklam kodu 14 Aralık'ta öneri PR'ında (0.81); telefonda test reklamlarıyla deneme; AB onayını reddeden oyuncuda düğmenin davranışı.
- Mağaza taslakları (0.67, `docs/magaza/`): açıklamanın onayı ve App Store alt başlık, anahtar kelimeler, kategori; hedef yaş grubu / çocuklar kategorisi; "Sade Meyhane" adının yaş anketinde beyanı; Play öne çıkan görseli.
- Çıkışa hazırlık (0.65): renk körlüğü (topa şekil ya da desen; Kemal'in); tarayıcı yakınlaştırması açılsın mı (0.42 ile çelişki); emeği geçenler; ses dosyalarının kaynağı.

## Kemal'e sorular

Çıkışa hazırlıktan (8 Aralık 2026; tasarım belgesi 7. bölüm): renk körlüğü için topa şekil ya da desen konsun mu; oyunda tarayıcı yakınlaştırması açılsın mı (0.42'de kapatılmıştı); veri sorumlusu ve destek e-postası.

Önceki sorular kapandı. Yol yönü, Merkez, haritanın duruşu ve hızlandırma katı soruları kapandı (Kemal, 22 Ekim akşamı; tasarım belgesi 0.12).

Yıldız sorusu 7 Aralık 2026'da kapandı (1.0: puana göre, olduğu gibi).

## Geçmiş notlar (eski "Neredeyiz")

5 Kasım 2026'ya kadar "Neredeyiz" bölümünde duran notlar, olduğu gibi.

- Arayüz dili: bütün arayüz (5 Kasım 2026, öneri; ilk adım PR #27 ile birleşti, kalanı `ajans/arayuz-tamami` önerisinde). Kemal Pinterest'teki DK Lite görselleriyle "yeni arayüz hazırlığına gir" dedi; ilk adımda yalnız düğmeler değişince "tüm arayüz için bir güncelleme bekliyordum", "logoyu da külahlı logo yap", arka planlar için "Desenli mor zemin" ve "Hepsi tek pakette" dedi. Ne değişti (oynanış, sayılar değişmedi): giriş ekranında Kemal'in külahlı logosu ve koyu mor desenli zemin; oyun ekranının arkası açık lila desenli zemin (deniz manzarası yerine); bütün düğmeler şişkin hap düğme (yeşil ilerle, krem ikinci iş, mor yuvarlak, kırmızı ✕); ayarlar ve duraklatma pencerelerinde mor başlık şeridi ve köşede kırmızı ✕; üst şeritte simgeli sayaçlar; kalın hatlı müşteri balonları ve sütunlar; bölüm sonu fişinde külahlı logo, büyük yıldızlar, ikonlu düğmeler; bölüm haritasında mor üst şerit ve kalın taşlar; pencereler zıplayarak açılır; Poppins yazı tipi oyunda. Not ve ekran ekran liste: `docs/arayuz-dili.md`; ekran görüntüleri: `docs/ekran/arayuz-dili/`. Telefonda denenmedi.
- Görsel iyileştirme, 1. küçük paket (4 Kasım 2026, öneri; Kemal: "sıradaki adım görsel iyileştirme"). Oynanış, sayılar ve yazılar değişmedi; yalnız görünüm. Ne değişti: bütün düğmeler (Başla, Bölümler, Devam et, Tekrar oyna, duraklatma menüsü, ayarlar seçenekleri, 2× ve duraklatma, Geri, haritadaki bölüm noktaları) basınca hafifçe aşağı iner, parmak kalkınca geri çıkar (önceden basınca hiçbir şey değişmiyordu); sütuna dokununca sütun kısa bir an sarı parlar ve hafifçe içe basılır (önceden yalnız ortadaki dondurmacı zıplıyordu); üst şeritteki 2× ve duraklatma düğmeleri öbür düğmeler gibi kalın kahverengi hatlı oldu; Ayarlar'da seçili seçenek artık kalınlaşıp iki satıra kaymıyor ("2 tur sonra" tek satır, üç seçenek aynı boyda); bölüm sonunda fişin altındaki "Bölümler" yazısı karartılmış zeminde daha okunur; telefonun üst çubuğu (Android) lila yerine tentedeki mor. Ekran görüntüleri: `docs/ekran-goruntuleri/gorsel-iyilestirme-04-11/`. Giriş ekranına dokunulmadı (Kemal Canva'da çizecek).
- Belge tutarlılığı (3 Kasım 2026, öneri): README ve tasarım belgesindeki eski bölüm sayıları düzeltildi; oyunda değişen yok (ürün resimlerine ad eklendi).
- Ekran görüntüleri (3 Kasım 2026, öneri): yayındaki oyundan gerçek ekran görüntüleri `docs/ekran-goruntuleri/` altında (telefon ve masaüstü; açılış, oynanış, bölüm sonu, bölüm haritası); liste `docs/ekran-goruntuleri/liste.json`. KKM'nin oyun sayfası bunları gösterecek. Oyunda değişen bir şey yok.
- Aşama: bölüm sonunda sevinen dondurmacı artık fişin üst kenarında duruyor, hiçbir ekran boyunda ekrandan taşmıyor ve logoyu kapatmıyor; bölüm sayısı 10'dan 30'a çıktı (Kemal: "bölümleri 30'a çıkarabilirsin"; 11–30. bölümlerin zorluğu DENEME); 10 bölümü bitirmiş eski kayıtlarda 11. bölüm açılıyor; bölüm haritası resmi önceden yükleniyor, resim gelmezse düz mavi yerine denizden çimene geçiş görünüyor (29 Ekim 2026, öneri; tasarım belgesi 0.22). Önceki: müşteriler tam boy çizildi, bacakları barın arkasında; müşteri sabrı 90 saniye (deneme); giriş ekranı için Kemal'in fikirlerini çizeceği Canva sayfası hazırlandı (https://canva.link/09dz2aegf2mlsc9) (30 Ekim, öneri; tasarım belgesi 0.21). Önceki: müşteriler belden yukarı görünüyor, barın arkası dikdörtgen (30 Ekim, PR #21 birleşti; tasarım belgesi 0.20). Önceki: müşteriler barın arkasına sığdı, bant ve bar üç boyutlu, arka plan bütün sayfaya yayıldı (30 Ekim, PR #20 birleşti; tasarım belgesi 0.20). Önceki: büyük paket öneri olarak geldi (30 Ekim; tasarım belgesi 0.18 cevaplar, 0.19 nasıl yapıldı): bandın içi ahşap kafe barı ve ortada hareketli dondurmacı; bölümler 1,5 kat uzun; müşteri sabrı (60 sn, 3 giden kaybettirir); kalp, uçan puan, seri ek puanı; fiş gibi bölüm sonu, konfeti, sevinen dondurmacı; çizgi film kutular; ayarlar (erime, titreşim); sahil yolu bölüm ekranı. Önceki: 7. paket öneri olarak geldi (30 Ekim; tasarım belgesi 0.17): ürünler, müşteriler, dondurmacı ve arka plan parlak çizgi film tarzında el çizimi; giriş ekranında logo ve "Lite". Önceki: görsel tarzı seçildi (Kemal, 30 Ekim: "Parlak çizgi film iyi"; tasarım belgesi 0.16): 6. paketteki Canva denemelerinden parlak çizgi film. Önceki: yeni diziliş ve yeni kurallar (29 Ekim gecesi, PR #15 birleşti; tasarım belgesi 0.15): tente, dükkândan dışarısı, müşteriler tezgâhın arkasında, ortada dondurmacı, tezgâh önünde logo; harflerin yerine dondurma çeşitleri, tatlılar ve içecekler; 6. bölümden iki çeşit isteyen müşteriler. Önceki: Kemal'le oyun ekranının yeni hâli için uzun soru turu yapıldı (29 Ekim; tasarım belgesi 0.14): örnek ekrandaki gibi diziliş, gerçek çeşitler, tatlılar ve içecekler, Dondurmacı Kızlar teması. Önceki: oyun ekranına Dondurmacı Kızlar görselleri kondu (29 Ekim, PR #13 birleşti; tasarım belgesi 0.13): müşteriler karakter resmi, bandın ortası tezgâh (külahlar, sundae, kasa), toplar dondurma topu gibi. Geçici; el çizimi görseller gelince değişir. Önceki: Kemal'in 22 Ekim akşamı harita ve hız cevapları belgelere işlendi (28 Ekim gecesi, öneri; oyunda ekran değişmedi): hızlandırma 2 kat kesin; yolun yönü, Merkez ve haritanın duruşu şimdiki gibi kalır. Önceki: 5. paket (çizimsiz bölüm haritası) ve gece işleri ana dala birleşti (PR #10, #11). Gece işleri (22 Ekim gecesi): Dondurmacı Kızlar ile aynı mor-sarı tonlar, giriş ekranı, duraklatma, 2 kat hızlandırma, ilk sürüm 10 bölüm ve daha yavaş artan zorluk. Önceki: 4. paket (numaralı bölümler; PR #9 birleşti, 22 Ekim). Deneme olarak 10 bölüm, her biri biraz daha zor; kaldığı bölüm ve yıldızlar telefonda saklanıyor; sade bir "Bölümler" listesi var. Ortak saklı sıra artık top top karışık; aynı çeşit art arda en çok 2 kez geliyor.
- Son biten: 5. paket (çizimsiz bölüm haritası) ve gece işleri (PR #10, #11 birleşti).
- Kararlar: DK Lite, Dondurmacı Kızlar'ın hafif sürümü; el çizimi 2D; mor-sarı; oynanış dönen bant ve sütunlar; bölüm haritası Düzada; ilk sürümde yalnız bölümler, yıldız ve harita.
- Sıradaki: Kemal giriş ekranı fikirlerini Canva sayfasına çizer; ekip ona göre giriş ekranını yapar. Kemal büyük paketi oynayıp söyler (bölüm uzunluğu, sabır, seri sayıları deneme). Sonra: ses ve nasıl oynanır gösterimi yayına yakın. İlk sürüm 10 bölüm (Kemal, 22 Ekim); 30'a çıkarıldı (29 Ekim 2026, tasarım belgesi 0.22). Kemal 11–30. bölümleri oynayıp zorluğu söyler. Yıldız ölçüsü şimdilik böyle kalıyor (Kemal: "Sonra bakariz simdiki kalsin").
- Yayın: tarih yok, acele yok.
