# DK Lite — Oyun Tasarım Belgesi

**Proje:** DK Lite (Kems Company)
**Aşama:** Sürüm 1.0 (Kemal, 7 Aralık 2026; 0.64): 600 bölüm, sayılar onaylı, ekranda yer tutucu yok; telefon turu kaldı. Geçmiş: tasarım kararları verildi (Kemal, 21 Ekim 2026). 1.–5. paket (çizimsiz deneme oyunu, erime kuralı, sayaçlar ve bölüm sonu, numaralı bölümler, çizimsiz bölüm haritası) ve gece işleri (renk, giriş ekranı, duraklatma, hızlandırma, 10 bölüm ve daha yavaş zorluk; 0.10) bitti, ana dala birleşti. Kemal'in 22 Ekim akşamı harita ve hız cevapları işlendi (0.12; 28 Ekim 2026, öneri). Oyun ekranına Dondurmacı Kızlar görselleri kondu (0.13; 29 Ekim 2026). Oyun ekranının yeni hâli için soru turu yapıldı (0.14; 29 Ekim 2026). Sonraki kararlar 0.23'e kadar aşağıda işlendi (5 Kasım 2026 itibarıyla).
**Depo:** `hkemal94/DK-Lite`
**Yazan:** Oyun Şefi (Kems Ajans). Onay Kemal'in.
**Yol haritası:** `docs/yol-haritasi.md`

Ne istendi (21 Ekim 2026): belgeyi Kemal'in panodaki üç cevabıyla son hâline
getirmek. Kod yok.

Bakılan kaynaklar:
- Kemal'in panodaki cevapları (21 Ekim 2026; CEO iletti)
- Kems-Ajans deposunda `isler/dk-lite/kkm-oyun-dosyasi-21-10-2026.pdf` ve `isler/dk-lite/is-tarifi.md` (ilk taslakta okundu)
- KKM: `docs/02-marka-kiti.md`, `docs/03-duzada-kunyesi.md`
- Dondurmacı Kızlar deposu: `CLAUDE.md`, `docs/tasarim-belgesi.md` (yalnız okundu)
- Kemal'in taslak ekranları: `docs/gorseller/kemal-taslak/`

Ulaşılamayan: örnek oyunun (Tasty Travels) ekran görüntüsü depoda yok;
yalnız iş tarifindeki yazılı anlatım kullanıldı.

Okuma kuralı: "[Kemal]" yazan yer Kemal'in dolduracağı boş alandır. "Öneri"
yazan her şey seçenektir, karar değildir. Hiçbir ad, slogan ya da hikâye
yazılmadı. Dondurmacı Kızlar oyununun ayarları (fiyat, süre, oran) buraya
taşınmadı. Bölüm 0 belgenin geri kalanıyla çelişirse bölüm 0 geçerlidir.

---

## 0. Kararlar

En yeni karar en üstte. Çelişen yerde en yeni karar geçerlidir.

### 2.00 Sürüm 2.0.0: yeni ekran düzeni, ilk bölüm: sekiz ekran (Kemal'in onayladığı çizimler, 30 Aralık 2026; öneri, `ajans/2-0-0-yeni-ekranlar-1`)

**Denemede; Kemal deneyip onaylamadı. 2.0.0 için; 1.0.x yayını bitmeden birleşmez.** Oynanış, zorluk, para, can, reklam kuralları ve günlük sınırlar aynı. Mağazada satılanlar ve fiyatlar aynı. Eski kayıtlar olduğu gibi okunur. Sürüm numarası bu işte değişmedi.

- **Üç kalıp.** Sahne: resim ekranı doldurur (Ana ekran, Kaybettin). Kâğıt: oyun arkada kararır, alttan mor-sarı tenteli krem kâğıt çıkar (Mola, Ayarlar, "Baştan mı?", Kaybettin'in Ayrıntı'sı). Sayfa: düz krem, sol üstte geri (Günlük, Mağaza, Albüm). Büyük düğme her ekranda aynı yerde, iki satır: üstte iş, altta nereye.
- **Ana ekran.** Sol üstte can ve altın, sağ üstte Albüm ve Ayarlar. Altta "Oyna / Bölüm N" (bekleyen bölüm varsa "Devam et"), altında Bölümler, Günlük, Mağaza; en altta Düzada Games. Etkinlik yalnız etkinlik sürerken, sağ üstte adıyla bir rozet. Yeni logo ("Lite" resmin içinde) ve Ada'nın temiz çizimi.
- **Günlük.** Günlük Ödül, 1.0.5'teki "Al" satırından sayfanın en üstündeki şeride taşındı: yedi gün yan yana, bugünkü sarı, alınanlar mor; bekliyorsa "Al". Ödüller ve günde bir kez kendiliğinden açılma aynı. Altında ayın takvimi, en altta "Oyna / tarih". Günün altındaki sarı çizgi eskisi gibi etkinlik gününü gösterir (alttaki "Etkinlik" etiketiyle).
- **Mağaza.** Üç sekme aynı: Temalar, Kostüm, Yardım (yardımcılar, +5 hamle, +1 can burada). Altın sağ üstte; reklamla altın alttaki büyük düğmede (telefonda üst satırı "Reklam izle").
- **Albüm.** Sekmeler: Ürünler, Rozetler, Pullar (Kartlar 1.28'de kalktı); eski ya da etkinlik teması olanda dördüncü sekme Temalar. Sayaç sağ üstte.
- **Mola.** Devam et, Baştan, Ayarlar, Ana sayfa. Bölümler yok. "3 yıldız için" şartı bölümün kendi verisinden yazılır. "Nasıl oynanır" Ayarlar'da. Dört şart (puan, hamle, boşa giden top, giden müşteri) eksiksiz yazılır; aralarında nokta yok, satır sonunda asılı işaret kalmaz.
- **Ayarlar.** Ana ekrandan da Mola'dan da aynı kâğıt. Müzik, Efekt sesi, Ses seviyesi, Titreşim; altında Nasıl oynanır, Görünüm, Bozulma, Dil, Hakkında. Oyun duraklıyken Dil satırı eskisi gibi gizli. Titreşimin altındaki "Web'de iPhone (Safari) titreşimi desteklemez." notu yalnız web'de görünür; Android paketinde çıkmaz (1.0.x'te orada da yazıyordu).
- **"Baştan mı?"** Önce sorar: "1 can gider, N canın kalır." (sınırsız canda "can gitmez"; seri varsa "Galibiyet serisi sıfırlanır."). Büyük düğme "Vazgeç / Oyuna dön"; altında "Yine de baştan başla". Kural 1.27'deki gibi.
- **Kaybettin.** Tek cümle ve Ada; "Tekrar dene / Bölüm N", altında Bölümler (günlükte Takvim, etkinlikte Etkinlik), Ana sayfa, Ayrıntı. Sayılar (puan, ürünler, müşteri, hamle, boşa giden top, seri, can, kazanılanlar) Ayrıntı kâğıdında; hiçbiri kalkmadı. Kazandın ekranı bu bölümde değişmedi.
- **Renkler.** Yalnız "aydınlık krem" takımı. Yeni renkler `src/stil.css`'te `--m-…` değişkenlerinde; başka takım sonra eklenebilir. Renk seçme ekranı yok. Kırmızı ve kiremit üstünde yazı beyaz.
- **Telefonun geri tuşu** her yeni ekranda bir adım geri gider (Ayrıntı → Kaybettin, alt sayfa → Ayarlar → Mola, soru → Mola).
- **Yeni kısa yazılar aday** (üç dilde; Kemal görür): Mola, Devam et, Baştan, Ana sayfa, Günlük, Baştan mı?, Oyuna dön, Yine de baştan başla, Tekrar dene, Bir daha deneyelim, Ayrıntı, Tekrar oyna, "N. gün ödülü: …", "+N altın", "1 can gider, N canın kalır.", "Sınırsız canın var, can gitmez.", "Galibiyet serisi sıfırlanır.", "Etkinlik …".
- **Eksik görseller** (çizimdeki resimler örnekti, oyuna konmadı): ana ekranın gün batımı manzarası (şimdi 5 Kasım kararındaki desenli mor zemin), Ada'nın yanındaki dondurma kulesi (şimdi yok; Ada'nın elindeki külah ve logonun külahı duruyor), Mağaza'daki tema resimleri (şimdi oyunun küçük tema simgeleri).
- **Ek (Kemal'in 30 Aralık onayları; denemede).**
  - *Ana ekran:* arkada gün batımlı liman, Ada ayrı katman, aşağıda mora geçen gölge, logo 9,6 em; dondurma kulesi yok. Geniş ekranda (tablet) liman bütün ekranı kaplar. Kenar payı yanlarda 16.
  - *Bölüm sonu:* kazanınca da Sahne: yıldızlar, tek cümle, sevinen Ada; büyük "Sıradaki / Bölüm N", altında Tekrar, Ana sayfa, Bölümler. Günlükte büyük düğme Takvim; son bölümde Bölümler; sonsuzda "Sıradaki / Aşama N" (Tekrar yok, bugünkü kural). Sayılar başlığın altındaki "Ayrıntı" yazısıyla açılan kâğıtta; hiçbiri kalkmadı. "Yeni ürün" ve "Rozet" pencereleri Kâğıt kalıbında, altta büyük düğme. Yeni yazılar aday: Sıradaki, Tekrar.
  - *Müşteriler:* 24 kişi yeni çizim; 01–21 aynı kişiler, 22–24 yeni (ses: 22 erkek, 23 kadın, 24 erkek; yaş grubu verilmedi, eğilimsiz gelirler). Eski renk ve desen çeşitleri kalktı.
  - *Dükkân:* arkada sahne resmi, ortada Ada, önde tezgâh şeridi; arada boşluk yok. Eski raflar ve eşyaları kalktı. Resim ve Ada hiçbir ekranda ezilmez: oranı korunur, artanı üstten az, alttan çok kırpılır; aralık yüzü sığdırmayacak kadar alçaksa yalnız dükkân görünür (31 Aralık 2026). Tema renkleri dükkânın duvarını artık değiştirmez.
  - *Renkler (Kemal'in kesin kararı; 0. bölümdeki "Yalnız aydınlık krem takımı, renk seçme ekranı yok" maddesinin yerine):* Mağaza'nın ilk sekmesi "Renkler": **Krem** (başta açık, bedava), **Mor** ve **Koyu mor** (1000'er altın). Renk menüleri (Sayfa, Kâğıt, ödül penceresi), oyun ekranının zeminini ve tentenin çizgilerini değiştirir. Krem'de oyun zemini ayın temasıdır (eski başlangıç temasındaki kural). Koyu mor'da Sahne (Ana ekran, bölüm sonu) aynı kalır. Tonlar ekibin, **aday**. Kimlikler `renk-krem`, `renk-mor`, `renk-koyu-mor`; eski başlangıç temasının kimliği `mor` ("Dükkân") aynı kaldı, yeni Mor'la çakışmaz.
  - *Eski temalar:* Dükkân, Gece, Sonbahar, Deniz, Pamuk şeker, Kış ve etkinliklerden kazanılan temalar kayıttan silinmez, satılmaz, yeni oyuncuya görünmez. Sahibi Albüm'deki "Temalar" sekmesinden seçer; sekme yalnız böyle bir teması olanda görünür. Seçili tema güncellemede değişmez. Güncellemeden önce kaydı olana yeni Mor hediye; Gece'si olana Koyu mor açık. Geçiş bir kez yapılır (kayıtta `surum: 2`); iki kez çalışsa sonuç aynı. Eski temalar yalnız oyun ekranını değiştirir, menüleri krem kalır. Dükkânın duvarı resmin içinde olduğu için tema onu değiştirmez.
  - *Tente:* üst tente, tezgâhın önü ve kâğıtların (Mola, Ayarlar, "Baştan mı?", ödül pencereleri) tentesi aynı: aynı gölge, seçili rengin çizgileri (Krem mor-sarı, Mor mor-açık lila, Koyu mor koyu mor-sarı). Ay teması tenteyi artık değiştirmez (5 Aralık kararının yerine); zemin, bant ve süs dizisi ayın renginde kalır.
  - *24 rozet:* 8 konu (bölüm, müşteri, üç yıldız, üst üste kazanma, ürün, art arda gün, boşa top göndermeden, etkinlik), her birinde bronz, gümüş, altın. Hedefler: bölüm 30 / 300 / 1200 · müşteri 100 / 1000 / 10.000 · üç yıldız 10 / 50 / 300 · üst üste 5 / 10 / 25 · ürün 10 / 25 / hepsi · art arda gün 7 / 30 / 100 · boşa top göndermeden 1 / 10 / 50 bölüm · etkinlik 1 / 3 / 7. Ödül: bronz 100 altın, gümüş 200 altın ve 1 yardımcı, altın 300 altın ve 1 can (toplam 4800 altın). "Hepsi" oyundaki ürün sayısını koddan okur; bölümün altını oyundaki bölüm sayısına bakmaz, 1200'dür. Etkinlik rozeti toplam sayar: yıllar birikir, Ramazan ve Kurban ayrı sayılır, kalkan etkinliklerden tamamlanmış olanlar da sayılır. Çizimler onaylı (`public/gorseller/rozetler/`); kazanılmamış rozet aynı resim, gri ve soluk. Adlar konu ve hedef cümlesi ("300 bölüm geç"), süslü ad yok. Albüm'de her satır bir konu.
  - *Rozetlerde eski oyuncu:* karşılığı olan 10 eski rozet yeni takımda açık gelir (100 ve 1000 müşteri, 10 ve 50 üç yıldız, 5 ve 10 üst üste, 10 ürün, bütün ürünler, 7 gün, boşa top göndermeden); ödülü ikinci kez verilmez. "Bütün ürünler"i kazanmış olan, ürün eklenince altını kaybetmez. Karşılığı olmayan iki rozet (0. bölümü bitir, bir lokasyonda bütün yıldızlar) yalnız kazanmış olanda, Rozetler'in en altında durur; sayaca girmez. Sayısı dolmuş yeni rozet ilk açılışta ödülüyle, pencere açmadan gelir (lokasyon kartlarındaki gibi). Art arda gün ve boşa top göndermeden bitirilen bölüm 2.0.0'da sıfırdan sayılır. Art arda gün, günlük ödülün alındığı günlerdir; boşa top göndermeden kazanılan her bölüm sayılır (aynı bölümün tekrarı da).
  - *Etkinlik takvimi:* yalnız Yılbaşı, Sevgililer Günü, Bayram (Ramazan ve Kurban ayrı etkinlik, tek tema: Ramazan'ınki) ve Anneler Günü. Kabotaj, millî bayramlar, Sürek, hasat dönemleri ve öbürleri kalktı; Bahar, Dondurma Günü ve Cadılar Bayramı eklenmedi. Kalkan etkinliklerin temaları ve kayıtları silinmez; eski kayıt çökmeden okunur.
  - *1200 bölüm dalı 2.0.0'da:* `ajans/1200-bolum` bu dala birleştirildi (1.28–1.30: 1200 bölüm, 10 ürün, yıldız kilidi ve yer adları yok, otuzluk ödülü, reklamlar teker teker, üç yıldızın puan sınırı her yerde aynı). "Bütün ürünleri aç" 2.0.0'da ürün rozetinin altınıdır; hedefi koddan okunur (45).
  - *Bölümler ekranı:* Sayfa düzeninde. Üstte geri, ana sayfa, "Bölümler" ve altında sayfanın bölümleri ("31–60 · 9/30"), sağda can. Ortada 30 bölümün kartı; zemini o otuzluğun rengi (yanlarda 16 pay, köşeler yuvarlak). Altta sayfa okları ve "2 / 40". Zemin ve yazılar seçili rengin. Kutuların kendisi (geçilen mor, sıradaki sarı, kilitli açık) aynı. Onaylı çizimi yok; ekibin uyarlaması, **aday**.
  - *Sürekli Mod sayfası:* Bölümler'in son sayfası da yeni düzende: aşamanın rengindeki kartın içinde beyaz kart, büyük mor düğme ("Başla" / "Devam et"). İçerik ve kurallar aynı.
  - *Mağaza'da seçili renk:* seçili kart mor çerçeveli ve "Seçili" yazar. Seçili tema üç renkten biri değilse (eski kayıttan gelen Dükkân, Gece ya da bir etkinlik teması) o tema da dördüncü kart olarak "Seçili" görünür; satılmaz, değiştirmek Albüm → Temalar'da. Önceden böyle bir oyuncuda üç renkte de "Seç" yazıyordu.
  - *Sürüm:* 2.0.0 (versionCode 8); Hakkında'daki sürüm `android/app/build.gradle`'dan okunur. Mağaza sürüm listesi (`docs/magaza/surum-listesi.md`) 1.1.0'ı anlatmayı sürdürür; 2.0.0 yayına hazırlanırken güncellenir.
  - *Reklam düğmesi:* Mağaza'nın büyük düğmesi yarıda kapanan ya da açılmayan reklamda altın vermez (1200 dalındaki `odulIste` değişikliğiyle sonuç `'odul'` ile karşılaştırılır).
  - *Ana ekranda resim gelmezse:* liman katmanının kendi düz mor zemini var; arkadan oyun ekranı görünmez, kırık resim simgesi çıkmaz. Geniş ekranın resmi gelmezse önce dar resim denenir.
  - *Yeni yazılar aday (üç dilde):* Renkler, Krem, Mor, Koyu mor, "Albüm → Temalar'dan seçebilirsin.", "N bölüm geç", "N müşteriye hizmet et", "N bölümü üç yıldızla bitir", "Üst üste N bölüm kazan", "N ürün aç", "N gün art arda günlük ödül al", "Boşa top göndermeden N bölüm bitir", "N etkinlik tamamla".
  - *Eksik görseller:* Mağaza'daki üç rengin resmi (şimdi iki çizgili küçük renk örneği); Albüm'de eski temaların resmi (eski küçük simgeler).
  - *Denetim:* `araclar/gecis-denetimi.mjs` (her derlemede): renk geçişi, etkinlik takvimi, 24 rozet. `araclar/ekran-denetimi.cjs`: yeni renk durumları ve `giris-resimsiz`, `giris-genis-resimsiz` (390, 820, 1366 genişlik).
  - *"Can yok", "Hamle bitti" ve yardımcıda reklam sorusu (Kemal, 30 Aralık 2026):* Mola ve "Baştan mı?" ile aynı Kâğıt. Büyük düğme oyunu sürdüren iştir ("+1 can", "+5 hamle", "Reklam izle, 1 tane al"), "Tamam", "Bitir", "Vazgeç" altta yazı düğmesi; sürdürecek bir şey yoksa büyük düğme "Tamam" ya da "Bitir" olur. Yazılar, can, para, reklam kuralları ve geri tuşu aynı. Eski düzende kalan pencereler: "Çıkmak istiyor musun?", "Yeni!" tanıtımı, Günlük Ödül, Sandık, yardımcı ve can ödülü, etkinlik, yeni tema, pul, rozet bilgisi.
  - *Günlük Ödül ve telefonun tarihi (Kemal, 30 Aralık 2026):* tarih geri alınınca alınmış ödül yeniden açılmaz; son alınan gün geçilince seri kaldığı yerden sürer. Son alınan gün bir haftadan daha ilerideyse saat yanlışlıkla ileri alınıp düzeltilmiş sayılır: o gün ödül yok, ertesi gün var (oyuncu kilitli kalmaz; bir hafta teknik değerdir). Tarihi ileri almak eskisi gibi geçen gün sayılır.
  - *Ada'nın küçük resimleri (Kemal, 30 Aralık 2026):* Bölümler'deki baş temiz çizimden yenilendi. Tezgâhtaki mor önlüklü Ada'nın yalnız başı yenilendi, gövdesinin kenarı yumuşatıldı: temiz çizimlerde bu poz (bir elde kepçe, öbürü belde) yok. Öbür kostümler aynı.
- **Denetimler.** `araclar/ekran-denetimi.cjs` yeni ekranları da ölçer (yeni durumlar, 320x568 ve 430x932 boyları); `hata-denetimi`, `telefon-denetimi` ve emülatör denemesinin giriş yazıları yeni ekrana göre güncellendi, aradıkları şart aynı. Gerçek telefonda ve emülatörde denenmedi.
- **Kenar payı en küçük telefonda da 16** (Kemal, 30 Aralık 2026: yanlarda en az 16). 340 noktadan dar ekranda Günlük, Albüm ve Mağaza sayfalarının yan payı 14'ten, oyunun üst sırasının sağ payı 12'den 16'ya çıktı. Albüm ve Mağaza kutularında uzun ad ("Achocolatado") ortasından bölünmesin diye ad yazısı bu ekranda 11,5. 340'tan geniş ekranda değişen bir şey yok.
- **"Düzada Games" imzası yalnız açılışta ve ana sayfada** (Kemal, 31 Aralık 2026): Müşteriler gitti ve Bölüm tamamlandı ekranlarından kalktı, düğmeler aşağı indi, boşluk kapandı. Ana sayfada alt pay 54 noktaya çıktı ki imza telefonun tuşlarının üstünde kalsın: tuşlar oyunda gizli, kenardan kaydırınca birkaç saniye oyunun üstüne gelir. 700 noktadan kısa ekranda yer yok, eski yerinde kalır. Açılış ekranında (mor zemin, külahlı logo) en altta durur: Android 12 ve sonrasında telefon çizer (`values-v31`), eskisinde `drawable/acilis_ekrani.xml`. Ana sayfanın altı 28 temanın hepsinde aynı mor olduğu için imza tek renktir (karşıtlık 10,7).
- **Oyunun üst sırası sade, tek satır** (Kemal, 31 Aralık 2026; bütün bölümlerde). Solda bölüm adı; sağda müşteri ("0/17", toplam soluk), kalan hamle, 2× ve Duraklat. Çerçeve yok: ince çizgi sarı simge, beyaz rakam. Can, puan ve bant doluluk çubuğu üst sıradan kalktı; Bozulma Mola'ya geçti (Ayarlar'daki de duruyor). Şeridin boyu aynı (81), altındakiler yerinden oynamaz.
  - *Kalan hamle:* bölümün hamle sınırından geriye sayar (sınır = 3 yıldızın hamlesi × 2; örnek resimdeki 124 değil 248'den, Kemal, 31 Aralık 2026: kesin), sıfırda "Hamle bitti" açılır. 3 yıldızın hamlesi aşılınca sarı, son 10 hamlede kırmızı. Sınırı olmayan ilk 10 bölümde sayaç görünmez.
  - *Giden müşteri:* yalnız ilk müşteri gidince, bölüm adının altında küçük ("1/3").
  - *2× yardımcı gibi sayılır:* köşesinde kaç tane kaldığı yazar. Bir tanesi 3 dakika (`HIZ_SURE_SN`); süre düğmede yazar ve halkası kısalır. Yalnız oyun akarken, gerçek saatle düşer; Mola'da, pencere açıkken durur. Yeniden basınca normal hıza döner, kalan süre kaybolmaz (oyun kapanıp açılsa da). Sıfırken basınca sorar: 100 altınla 1 tane al (`magaza.hizFiyati`) ya da Vazgeç; kendiliğinden altın harcamaz.
  - *Nereden gelir:* yeni ve eski her oyuncuya 1 hediye (kayıtta yoksa 1 sayılır); Günlük Ödül, sandık ve gümüş rozette öbür yardımcılarla aynı şansla çıkar; Mağaza → Yardım'da 100 altın. Galibiyet serisinin ödülünde yok.
  - *Mağaza'da satın alma önce sorar* (Kemal, 1 Ocak 2027; 16 Aralık'taki "onay sormaz"ın yerine): Yardım'daki bütün ürünler (can dahil), Renkler ve Kostüm. Oyundaki 2× penceresinin aynısı: ad, resim, ne işe yaradığı, eldeki altın, "N altınla al" ve Vazgeç. Alınınca yine "Alındı." yazar. Fiyatlar aynı; açıklama cümleleri aday.
  - *Koyu mor:* tentenin mor dilimleri açıldı (#7d4bbf), zeminden ayrılır.
  - *Yeni yazılar aday (üç dilde):* 2× hız, Kalan hamle, "Elinde kalmadı. Bir tanesi N dakika sürer; Mola'da süre durur.", "N altınla 1 tane al", Nasıl oynanır'daki Bozulma maddesi.

### 1.30 Üç yıldızın puan sınırı her yerde aynı; tutan şart kırmızı yazmaz (Kemal, 30 Aralık 2026; öneri)

- **Puan sınırı:** bölüm başında, duraklatmada ve bölüm sonunda aynı sayı yazar. Önceden bölüm sonunda sınıra seri puanı da eklendiği için sayı büyüyordu (0.99'daki "seri puanı dahil" notunun yerine geçer). Yıldız hesabı değişmedi: seri puanı yıldıza sayılmaz. Seri puanı varsa sınırın altında yıldıza sayılan puan yazar: "seri puanı hariç 300" (EN "300 without streak points", PT "300 sem pontos de sequência").
- **Boşa giden top:** satır yalnız sınır aşılınca kırmızı olur. Sınırı az geçen oran yukarı yuvarlanır (%30,4 → %31); tutmayan şart sınırla aynı sayıyı göstermez.

### 1.29 Sürüm 1.1.0 (7); reklamlar teker teker yüklenir (30 Aralık 2026; öneri, `ajans/1200-bolum`)

- **Sürüm 1.1.0 (versionCode 7).** 1.28'deki işler ve aşağıdaki reklam düzeltmesi. Sürüm notu taslağı: `docs/magaza/surum-listesi.md`.
- **Hata (Android 15 emülatör denemesinde bir kez görüldü, 30 Aralık):** Mağaza'da "Reklam izle +25" düğmesi vardı, basınca reklam açılmadı, düğmede "Reklam şu an yok." yazdı.
  - **Neden: bilinmiyor (kanıtlanmadı).** Günlükten bilinenler: oyun reklamı hazır sanıyordu; düğmeye basınca ses durdu, yarım saniye sonra geri geldi; reklam ekranı hiç açılmadı; Google'ın kitaplığı hata satırı yazmadı (kitaplığın kendi retleri, "bu reklam zaten gösterildi" ve "uygulama önde değil", günlüğe yazar: elendi); hemen ardından yeni reklam istendi. Bu, reklam eklentisinin (`@capacitor-community/admob` 9.0.1) "bu reklam bende yok" reddiyle uyumlu.
  - **En güçlü aday (kanıtlanmadı):** eklenti yüklenen reklamları iş parçacığı güvenli olmayan bir tabloda, reklam birimine göre saklıyor; Google'ın kitaplığı "yüklendi" haberini arka plan iş parçacıklarında veriyor. Mağaza paketinde dört ayrı birim açılışta aynı anda yükleniyordu (deneme paketi de mağaza paketidir: dört ayrı gerçek birim, test cihazında test reklamı); iki haber aynı ana gelirse biri tablodan düşebilir. **Emülatörde üretilemedi:** Android 15'te altı parçalı tekrarlı denemede sayılabilen 388 açılışın hiçbirinde reklam kaybolmadı (dört "yüklendi" haberi sayfaya 0–2 ms arayla geldi); bir parçada 34 açılışın hiçbirinde reklam yüklenmedi, o parça deney sayılmadı. Deneme gerçek birimleri çok kez yüklediği için yinelenmedi ve depodan çıkarıldı.
  - **Önlem (`src/reklam.ts`; adayı kapatır, hatanın düzeldiği kanıtlanmadı):** reklamlar teker teker yüklenir, reklam ekrandayken yüklenmez; tabloya aynı anda iki yazı gelmez. Oyuncu için fark: dört ödül düğmesi açılıştan sonra birkaç saniye arayla, sırayla hazır olur (yardımcı, para, can, ek hamle).
  - **Eklenti yine reddederse** (ya da Google göstermezse): ödül verilmez, günün sayacı artmaz, düğme "Reklam şu an yok." yazar, yerine hemen yeni reklam istenir. Yardımcı sorusunda pencere artık sessizce kapanmaz: aynı yazı çıkar, oyuncu Vazgeç'le döner (yeni yazı yok; var olan cümle).
  - Hazır reklam ödül türüne göre değil reklam birimine göre tutulur (geliştirme derlemesinde dört ödül aynı test birimidir).
  - **Kalan zayıflık (eklentide; oyunda kapatılamaz):** reklam kapanırken eklenti tablodan siliyor; tam o anda başka bir reklamın yüklenmesi biterse aynı kayıp yine olabilir. Oyun buna karşı yalnız yukarıdaki yolu izler (mesaj ve hemen yeniden yükleme).
- **Denemeler:** `araclar/telefon-denetimi.cjs` 3f (dört reklam yeri: ödül bir kez, yarıda kapanınca ve reddedilince ödül yok, çift dokunuş, sırayla yükleme), açılış denemesi (dört reklam yerinin dördü de açılır ve ödül verir).
- **Paketin içindeki kimlikler** (`araclar/android/aab-denetimi.mjs`): manifestte tek uygulama kimliği, oyunda dört ayrı reklam birimi; hepsi gerçek ve aynı hesaptan, Google'ın test kimliği yok. Tutmazsa paket üretilmez.

### 1.28 1200 bölüm; yıldız kilidi, yer adları ve lokasyon kartları kalktı (Kemal, 30 Aralık 2026; öneri, `ajans/1200-bolum`)

Sürüm **1.1.0 (versionCode 7)**; numara 1.29'da yükseldi.

- **1200 bölüm.** Bölümler 1'den 1200'e numaralı. 0–600'ün dizilimi (sütunlar, saklı sıra, istekler) birebir aynı; bunu her derlemede `araclar/dizilim-denetimi.mjs` karşılaştırır (özet: `docs/denemeler/dizilim-ozeti-0-600.json`). Bir ayar 0–600'ü değiştirirse derleme durur.
- **601–1200'de yeni kural yok**, bugünkü altı öğenin (Meraklı müşteri, kilitli bant yeri, çabuk bozulan ürün, yön değiştiren bant, bağlı sütunlar, sıralı sipariş) karışımları. 30'luk dilimler sırayla Nefes, Orta, Orta, Zirve; beş kez döner. Her dilim üç onluk (sakin, orta, sıkı), her onlukta üç takım bölümden bölüme döner. Altısı birden yalnız Zirve'nin son onluğunda, üç bölümde bir. Ayar: `bolumler.yeniOgeler.birlikte.dilimler` (60 yeni dilim, **DENEME**). Müşteri sayısı, bant yeri, sabır ve bant hızı 571–600'deki gibi sürer.
- **10 yeni ürün** (Kemal, 30 Aralık; adlar ve bölümler onaylı): 615 Karpuz, 655 Milkshake, 700 Trileçe, 750 Nane çikolata, 805 Krep, 865 Meyveli buz, 930 Salep, 1000 Yaban mersini, 1075 Elmalı turta, 1155 Kâğıt helva. Ürün o bölüm kazanılınca açılır, bir sonraki bölümde gelir. Toplam 45 ürün; listenin sonuna eklendi, 0–600 değişmedi. Salep sıcak içilir, buzlu gelmez. Karpuz, Nane çikolata, Meyveli buz, Yaban mersini, Kâğıt helva "dondurma" türünde.
  - **Külah, onaylı (Kemal, 30 Aralık 2026):** Meyveli buz ve Kâğıt helva bantta külaha konmaz (`KULAHSIZ_URUNLER`); külahın üstünde çubuklu buz ve kâğıt helva yanlış duruyordu. Öbür dondurmalar külahta.
  - **Renkler, onaylı (Kemal, 30 Aralık 2026):** ürünlerin `renk` değerleri çizimlerden seçildi.
  - **Renk körlüğü işaretleri, onaylı (Kemal, 30 Aralık 2026; on yeni ürünün on işareti):** beş yeni şekil (üst yarım, yan kum saati, köşe, çerçeve, üç çizgi) ve boşta duran "kum saati, koyu". Dondurma türündekiler açık zeminde, şekilleri ayrı. 45 işaret küçük boyda ölçüldü: en yakın ikili eskisiyle aynı (fark 0,12).
  - **"Bütün ürünleri aç" rozeti** 45 ürünle kazanılır; 35 ürünle kazanmış olan kaybetmez.
  - Resimler Kemal ile Kol'dan geldi, olduğu gibi kondu (dosya başına 16–32 KB; eski ürün resimleri 9 KB dolayında). Kaynağı: Google Flow, Nano Banana 3 (`docs/lisanslar.md`).
- **Yıldız kilidi kalktı.** Bölümü geçen ilerler; sonraki sayfanın okunda kilit ve yıldız sayacı yok. Eski kilitte bekleyen oyuncu kaldığı bölümden sürer. `lokasyon.acmaYildizi` ayarı silindi.
- **Yer adları Bölümler'den kalktı.** Başlık "Bölümler", altında sayfanın bölümleri ve geçilen bölüm ("601–630 · 12/30"); altta sayfa numarası ("21 / 40"). 30 bölümde bir değişen zemin rengi kaldı; 20 renk 601'den sonra ikinci tur döner. Sürekli Mod sayfasında da yer adı yazmaz, renk şeridi durur.
- **Lokasyon kartları kalktı, 30 bölümde bir 150 altın sürer** (`para.kart`, tek sayı). Kart penceresi yerine bölüm sonu fişinde "+150" görünür. Albüm'de Kartlar sekmesi yok (Ürünler, Rozetler, Pullar). Ödülü verilen otuzluklar kayıtta eski `kartlar` listesinde durur; kartını almış oyuncuya aynı otuzluk için ikinci kez altın verilmez.
- **"Bir lokasyonda bütün yıldızlar" rozeti** artık verilmez; kazanmış olanın Albüm'ünde durur, kazanmamış olan görmez (rozet sayısı 11 görünür).
- **Sürekli Mod 1200. bölüm bitince açılır** (tek kural; kod aynı, sayı değişti). 600'ü bitirip Sürekli Mod'u açmış bir kayıt olursa (deneme girişiyle oynanmış olabilir) mod 1200 bitene dek kapanır; süren seri ve rekor kayıtta silinmeden durur, oyun hata vermez.
- **Eski oyuncunun kaydı:** ilerleme, yıldızlar, altın, temalar, kostümler, rozetler, pullar aynı; geçiş kodu yok, kayıt okunurken 1200'e uzar. `araclar/kayit-gecisi-denetimi.mjs` her derlemede bakar (45 denetim). Geri dönüş: yeni sürümün kaydını 1.0.5'in okuma kodu hatasız okur ama yalnız ilk 600 bölümü tanır; eski sürüm kaydı yeniden yazarsa 601 sonrasının yıldızı gider. Play'de eski sürüm yenisinin üstüne kurulamaz; bu yol yalnız web'de eski sayfa önbellekten açılırsa var.
- **Deneme aracı (Android):** reklam düğmesine dokunmadan önce reklam eklentisinin "gösterilemedi / yüklenemedi" haberi dinlenir; reklam ekranı açılmazsa hata iletisine kod ve ileti yazılır (`araclar/android/reklam-akisi.mjs`). Deneme gevşemedi; oyunun davranışı aynı.
- **Ayarlar:** "Web'de iPhone (Safari) titreşimi desteklemez." notu yalnız tarayıcıda görünür, Android uygulamasında görünmez.
- **Mağaza yazısı** (öneri, Play'e girilmedi): iki satır üç dilde düzeldi (`docs/magaza/magaza-girisi.md`).
- **Ölçüm (30 Aralık, bilgisayarda):**
  - Bölüm kurma: 601–1200'ün hepsi kazanma yolu bulunarak kuruluyor; en çok 11. denemede, en uzun 1,1 sn (bölüm 1170). Derlemedeki tavan 15 deneme.
  - Zamansız bot (`araclar/zamansiz-bot.mjs`; çözücünün kurallarıyla, her bölüm 20 kez, hamlelerin %20'si rastgele; 0.74'teki botun kendisi değil, aynı tarifle yeniden yazıldı): 571–600 %34; 601–1200 toplam %35, otuzluklar %25–43. Türler: rahat %45, normal %37, zor %26, çok zor %16. En düşük otuzluk 1171–1200 (%25); Zirve dilimleri %25–33, Nefes %31–37, Orta %32–43. Otuzlukların müşteri ve bant sayıları aynı; fark tek tek dizilimlerden geliyor (aynı bölümde bot ya çoğunu kazanıyor ya hiçbirini). Bağlı sütun bağını erken koparmak (6 → 4 müşteri) denendi, sonucu değiştirmedi; **ayar yumuşatılmadı**, 1171–1200 Kemal'in telefon denemesine bırakıldı.
  - Yukarıdaki bot ölçümü ve aşağıdaki oto-oyuncu ölçümü 10 ürün eklenmeden önce yapıldı. Ürünlü hâlde zamansız bot: 601–1200 %33, otuzluklar %26–50, en düşük 691–720 (%26). Zamanlı oto-oyuncu ürünlü hâlde yeniden ölçülmedi. Ürünlü kurulum: hepsi kuruldu, en çok 11. denemede, en uzun 1,0 sn (bölüm 1170).
  - Zamanlı oto-oyuncu (tarayıcıda, sabır ve bozulma açık; her otuzluğun 10., 18. ve 30. bölümü, birer kez): 481–600'de 12 bölümün 2'sini, 601–1200'de 60 bölümün 11'ini bitirdi. Normal (18.) bölümler 4'te 2 ve 20'de 9; çok zor bölümler 8'de 0 ve 40'ta 2. Nefes 15'te 3, Orta 30'da 7, Zirve 15'te 1. Kayıpların hepsi müşterinin sabrı bitmesiyle. 571–600'den zor çıkan dilim görülmedi; örnek küçük. Ayrıntı: `docs/denemeler/1200-bolum-2026-12-30.md`.
- Görüntüler ve denetimler PR'da. **Gerçek telefonda denenmedi.**

### 1.27 Sürüm 1.0.5: açılış, Baştan Başla sorusu, Günlük Ödül günde bir kez (Kemal, 26 ve 29 Aralık 2026; öneri, `ajans/1-0-5-duzeltmeler`)

Can, ödül, fiyat ve süreler aynı. Sürüm **1.0.5 (versionCode 6)**.

- **Açılışta oyun ekranı görünmez** (Kemal, 26 Aralık). Giriş ekranı 0,25 saniyede belirirken saydamdı, arkada bekleyen bölüm görünüyordu. Uygulama açılırken artık belirmeden, ilk karede dolu gelir. Oyundan girişe dönüşteki belirme kalır.
- **Mola'daki (duraklatma menüsü, ekranda "Duraklatıldı") "Baştan Başla" önce sorar** (Kemal, 29 Aralık). Numaralı, günlük ve etkinlik bölümünde var olan "Bölümü bırak?" penceresi çıkar (yazılar aynı, sınırsız can hâli de var). Vazgeç ve telefonun geri tuşu Mola'ya döner, hiçbir şey gitmez; onayda 1 can gider ve galibiyet serisi sıfırlanır (kural aynı, 0.26). 0. bölüm can harcamaz, sormaz. Sürekli Mod zaten soruyordu; yine bir kez sorar.
- **Günlük Ödül günde bir kez kendiliğinden açılır** (Kemal, 29 Aralık; 0.69'daki "her dönüşte yeniden açılır" kuralının yerine). Kapatılırsa Günlük Bölüm takviminin en üstünde "Günlük Ödül" satırı ve "Al" düğmesiyle bekler; "Al" aynı 7 günlük pencereyi açar, ödül oradan alınır, alınınca satır kalkar. Ödül o gün alınmazsa kural eskisi gibi: 1. güne dönülür.
  - Açıldığı günler telefonda saklanır; uygulama kapanıp açılınca aynı gün ikinci kez açılmaz. Eski kayıt olduğu gibi çalışır. Telefonun tarihi değiştirilip yerine getirilince aynı gün yeniden açılmaz, pencere takılı da kalmaz.
  - Ödül beklerken girişteki Günlük Bölüm düğmesinin köşesinde Bölümler'deki alınmamış hediye işareti ("?") durur. İşaret yeni değil, yeri yeni: ekibin önerisi, Kemal bakacak.
- **Donmada boşa giden dokunuş (1.24) düzeltilmedi.** Oyunun kodunda süre eşiği yok; dokunuşu uzun basma sayan tarayıcının kendisi. Bilgisayardaki tarayıcıda 0,7 saniyelik donmayla üretilemedi, dokunuş hep sayıldı. Emülatörde yeniden üretilip orada denenmeden değiştirilmez. Sütunlar parmak basılınca çalıştığı için bundan etkilenmez.
- Denetim: `araclar/telefon-denetimi.cjs` → 1d ve 5, `araclar/hata-denetimi.cjs` → 5 ve 6, `araclar/ekran-denetimi.cjs` (`bastan-basla-…`, `takvim-odul-…`, `giris-odul-bekliyor`). İlk kare tarayıcıda ölçülür: emülatörde sayfaya ancak açılış bittikten sonra bağlanılıyor. Gerçek telefonda denenmedi.

### 1.26 Gizlilik metnine üç ek (25 Aralık 2026; öneri, `ajans/1-0-5-gizlilik-ekleri`; 1.0.5'e girer)

- Google Play sürümünün gizlilik metnine üç bilgi girdi, üç dilde: telefonda saklanan ödül sayaçları; AdMob'un analiz amacı ve tanılama bilgileri; Google'ın Play Console'da gösterdiği çökme ve performans bilgileri. Oyunun davranışı aynı, yalnız metin.
- Dayanak: `src/reklam.ts` (`dk-lite-reklam`), Google'ın [AdMob veri açıklaması](https://developers.google.com/admob/android/next-gen/privacy/play-data-disclosure) ve [Android vitals](https://support.google.com/googleplay/android-developer/answer/9844486) sayfası (25 Aralık 2026'da okundu).
- Metin **TASLAK**, hukukçu bakmadı. kems.company'deki gizlilik sayfaları aynı cümlelerle ayrıca güncellenir.

### 1.25 Sürüm 1.0.4 (24 Aralık 2026; öneri, `ajans/surum-1-0-4`)

- Sürüm **1.0.4 (versionCode 5)**, kapalı testin ikinci güncellemesi: 1.22, 1.23 ve 1.24'teki işler. Ne zaman yükleneceğine Kemal karar verir. Üçüncüsü 1.0.5, testçi raporlarıyla (Kemal, 24 Aralık; 2 Ocak civarı).
- Herkese açılan sürüm, testçilere giden son sürümden bir sonraki numara olur; 1.21'deki "herkese açılan 1.0.4" geçersiz. Neden: test sürümleri AdMob'da test modundadır.
- Yükleme sırası ve üç dilde sürüm notu: `docs/magaza/surum-listesi.md`.

### 1.24 Telefonun geri tuşu her açılışta çalışır (24 Aralık 2026; öneri, `ajans/hata-avi-duzeltmeleri`; 1.0.4'e girer)

- **Ne oluyordu:** Android 13'te bazı açılışlarda geri tuşu uygulama kapanana kadar hiç çalışmıyordu (1.0.3, emülatör: 24 açılışın 7'si; Android 14, 15 ve 16'da 0).
- **Neden:** Capacitor sayfa açılırken bütün dinleyicileri siler (`Bridge.reset`). Oyun ondan önce kaydolduysa dinleyicisi de siliniyordu.
- **Düzeltme:** `MainActivity.java` geri tuşunu doğrudan sayfaya haber verir (`telefonGeri`), oyun onu dinler (Cards Club'daki yöntem). Geri tuşunun yaptığı işler aynı. Web'de değişen yok.
- **Denetim:** açılış denemesi her açılışta geri tuşuna basar, ayrıca 6 kısa açılış yapar; `araclar/telefon-denetimi.cjs` → 5.
- **Emülatörün kendi penceresi denemeyi bozmaz:** Android 16'da "Pixel Launcher isn't responding" penceresi oyunun üstünü örtüp denemeyi kırmızı yapıyordu. Pencereler emülatör açılır açılmaz gizlenir; açık kalmış yabancı pencere kapatılır, oyununki kapatılmaz. Oyunun çökmesi ve yanıt vermemesi günlükten okunur. Pencereler gizliyken bilerek yapılan çökme ve yanıt vermeme dört Android sürümünde yakalandı; kayıtlı günlük satırlarıyla her derlemede yeniden denenir (`araclar/android/gunluk-denetimi.mjs`).
- **Boşa giden dokunuş (25 Aralık 2026):** Android 16'da reklamsız oyun adımı bir kez "Play"e bastığı hâlde girişte kaldı. Oyun parmak basılıyken yarım saniyeden uzun donarsa tarayıcı bunu uzun basma sayar ve tıklamaz; aynısı Android 13 ve 16'da bilerek üretildi. Oyunun soğuk açılıştaki ilk dokunuşu yuttuğu görülmedi (Android 16, uçak modu, 176 açılış). Reklam akışındaki her dokunuş artık sonucunu bekler ve basma süresini yazar; yalnız tarayıcı uzun basma dediyse yeniden dokunulur, kısa dokunuşta sonuç yoksa deneme kırmızıdır. 1.22'deki süre ölçüsü yanlıştı: emülatörün dokunuşunda olayların saati aynı olduğu için hep 0 çıkıyordu.

### 1.23 Hata avı düzeltmeleri (24 Aralık 2026; öneri, `ajans/hata-avi-duzeltmeleri`; 1.0.4'e girer)

Can, ödül, fiyat ve süreler aynı.

- **Can 0 iken bekleyen bölüm oynanmaz.** Son canla bekleyen bölüm bırakılıp başka bölüm (numaralı, günlük, etkinlik) seçilince girişte "Devam Et" değil "Başla" yazar; o da "Can yok" der. Kural 0.93'teki kural: başka bölüm başlatınca bekleyen bölüm yarıda kalmış sayılır.
- **Kaydırma dokunuş sayılmaz.** Parmağı 10 pikselden çok oynayan hareket (teknik değer) tıklama vermez. Önceden art arda iki hızlı kaydırma Bölümler'de bölüm açıyor, Mağaza'da sormadan satın aldırıyordu. Hızlı gerçek dokunuşların hepsi sayılır; iPhone'daki büyütme engeli (0.42) durur.
- **Telefonun saati geri alınırsa:** can sayacı 15 dakikadan, ödülün beklemesi kendi süresinden baştan başlar; ikisi de takılmaz. Saati ya da tarihi geri alıp yerine getirmek can ya da ödül hakkı vermez. Saati ileri almak eskisi gibi geçen süre sayılır (oyunda sunucu yok).
- **Pencere başlığı** her ekranda telefondaki boyda (20 px); tablette köşedeki düğmeye binmez.
- **İki çeşitli balonda ×N rozeti** balonun kuyruğunun ve yandaki simgenin üstünde durur. Rozetler birbirine binmiyordu; rakamı örten kuyruktu (360, 390 ve 412 enli ekranda).
- Görüntüler `docs/ekran/hata-avi-24-12/`. Denetim: `araclar/hata-denetimi.cjs`; tablet boyu `araclar/ekran-denetimi.cjs` → `BOYUT='800x1280'`. Gerçek telefonda denenmedi.

### 1.22 Cevap vermeyen reklam isteği ve reklam denemesi (24 Aralık 2026; öneri, `ajans/deneme-reklam-bekleme`; 1.0.4'e girer)

- **Reklam isteğine süre sınırı: bir dakika** (teknik değer). İstek hiç cevap almazsa hata gibi sayılır, bir dakika sonra yeniden istenir. Önceden o ödülün düğmesi uygulama kapatılıp açılana kadar gelmezdi. Süreden sonra gelen reklam da kullanılır. Ödül sınırları, beklemeler ve reklamın kişiselleştirilmemesi aynı.
- **Emülatör denemesi** (`araclar/android/reklam-akisi.mjs`): reklam için 60 yerine 150 saniye beklenir (oyunun iki yeni isteğine yeter). Reklam gelmezse ekran ve günlük saklanır, neden özetlenir: Google vermedi, internet hatası, başka hata ya da günlükte hata yok. Sonuç yine kırmızıdır.
- Reklamın kapatma düğmesine yalnız "Test Ad" yazısı okunduysa basılır; okunmadıysa yalnız telefonun geri tuşu.
- Simülatör çok yavaşladığında kısa dokunuş "uzun basma" sayılabiliyor ve düğme tıklanmamış oluyor (Android 15'te bir turda yardımcı sorusu çıkmadı). Deneme basma süresini ölçer; yalnız uzun basma olduysa yeniden dokunur, kısa dokunuşta sonuç gelmezse kırmızıdır.
- **Play'in "yerel kod için hata ayıklama sembolleri yok" uyarısı kalır.** Paketteki tek yerel dosya `libnative_ui_png.so` (reklam eklentisinin getirdiği hazır `io.github.webview-native-ui:engine` 1.2.1); yayıncısı sembolleri silinmiş veriyor. `ndk.debugSymbolLevel 'FULL'` ile derlendi: pakete sembol girmedi, boyut aynı kaldı; ayar eklenmedi. Oyuna etkisi yok.
- Denetim: `araclar/telefon-denetimi.cjs` → 1c. Gerçek telefonda denenmedi.

### 1.21 Açılış çökmesi ve sürüm 1.0.3 (24 Aralık 2026; öneri, `ajans/acilis-cokmesi`)

- **Ne oldu:** testçilere giden 1.0.1 (2) ve 1.0.2 (3) açılır açılmaz kapanıyordu (Play Console: `Failed to create an instance of androidx.work.impl.WorkDatabase`).
- **Neden:** reklam kütüphanesi WorkManager'ı (work 2.7.0, room 2.2.5) getirir; o da uygulama açılırken veritabanı sınıfını adıyla bulup kurar. Android Gradle 9'dan beri küçültme (R8) "bu sınıfı tut" kuralını sınıfın kurucusunu tutmadan uyguluyor ([kaynak](https://developer.android.com/build/releases/agp-9-0-0-release-notes)); kütüphanelerin eski kuralları kurucuyu yazmadığı için silindi. Derleme uyarmadı, paket telefonda açılmadığı için görülmedi.
- **Düzeltme:** kütüphane kuralları eskisi gibi okunur (`android/gradle.properties` → `android.r8.strictFullModeForKeepRules=false`); çöken sınıflar için ayrıca açık kural (`android/app/proguard-rules.pro`).
- **Kalıcı kural (Kemal, 24 Aralık 2026): hiçbir oyun paketi emülatör denemesinden geçmeden imzalanmaz.** "Android paketi" iş akışı (`android-paketi.yml`) paketi önce imzasız üretir; içine bakar (`araclar/android/aab-denetimi.mjs`: adıyla kurulan bir sınıf eksik mi); Android 13, 14, 15 ve 16 emülatöründe dener (`acilis-denemesi.yml`). Hepsi yeşilse aynı paket, yeniden derlenmeden imzalanır; biri kırmızıysa imza işi hiç çalışmaz.
- **Deneme** (`araclar/android/acilis-denemesi.mjs`): ilk açılış, ikinci açılış, uçak modunda açılış; sonra oyuncu gibi ödüllü reklam: Mağaza'da para 0 → 25, bölümde soruyla yardımcı, internetsiz oyun. Çökme ya da "yanıt vermiyor" kırmızıdır. Google reklam vermezse ödül akışı denenmemiş sayılır, o da kırmızıdır. Google emülatörü kendiliğinden test cihazı sayar ([kaynak](https://developers.google.com/admob/android/next-gen/test-ads)); reklamda "Test Ad" yazar.
- **"Yanıt vermiyor" ölçümü:** ilk denemelerde düzeltilmiş paket emülatörde birkaç kez "yanıt vermiyor"a düştü. Neden emülatörün yazılımla çalışan ekran kartı: ana iş parçacığı, tarayıcının ilk karesinin çizilmesini bekliyor. Reklamsız ve küçültmesiz pakette aynı (4–6 saniye), boş sayfayla 1 saniyenin altında; aynı paket emülatörün başka bir ekran kartı ayarıyla 0,5–2,8 saniye. Yeni açılmış emülatör meşgulken ve Android'in tam ekran uyarısı üstteyken sınırı aşıyordu. Deneme artık o ayarla ve emülatör durulunca yapılır; "yanıt vermiyor" yine kırmızıdır. Gerçek telefonda ölçülmedi; Play Console → ANR'ye bakılır.
- Başka oyuna taşırken: `araclar/android/` klasörü ve iki iş akışı dosyası; değişen `deneme-ayari.mjs` (reklam varsa `reklam-akisi.mjs`).
- Sürüm **1.0.3 (versionCode 4)**, testçiler için. Herkese açılan sürüm **1.0.4** olur.

### 1.20 Kar tanesi yeniden çizildi (Kemal, 24 Aralık 2026; öneri, `ajans/kar-tanesi`)

- Kemal: kar simgesi ok gibi görünüyor, gerçek kar tanesi gibi olsun. Eski çizimde iki uçta ok başı vardı, öbür kollar düzdü. Yenisinde **altı eş kol**, her kolda iki çift yan dal; dallar uca varmadan biter.
- 24 piksel ve altında (Etkinlik düğmesi, zemindeki küçük taneler) sade hâli: her kolda bir çift dal; iki çift o boyda birbirine yapışıyor.
- Hepsi tek çizimden (`src/karTanesi.ts`): Etkinlik düğmesi ve penceresi, etkinlik temasının örneği, Mağaza → Kış, kış aylarının ve Kış temasının zemini. Renkler aynı; büyük çizimde çizgi biraz ince (1,8 yerine 1,5), dalların arası kapanmasın diye.
- Giriş ekranında logonun yanındaki kar süsü kapalı kalır (0.72); açılması Kemal'in kararı.

### 1.19 Ödül sınırları, fiyatlar, kişiselleştirilmemiş reklam, mağaza yazısı (Kemal, 24 Aralık 2026; öneri, `ajans/kemal-24-aralik`)

- **Ödül sınırları onaylı:** yardımcı, para ve can günde 5'er (önce 3); ek hamle günde 5, bölümde 1. Beklemeler (5, 5, 15 dakika, ek hamlede yok) ve reklam başına 25 para aynı. DENEME işareti kalktı.
- **Mağaza fiyatları iki katı:** yardımcı 100 → 200, can 90 → 180, tema 500 → 1000, kostüm 800 → 1600. Oyunun kazandırdığı para, oyuncunun parası ve aldıkları değişmez.
- **Kişiselleştirilmiş reklam kimseye istenmez;** her ülkede ve formda izin verilse de "npa". Google'ın Avrupa formu kalır, çünkü orada kişiselleştirilmemiş reklam da onay ister ([kaynak](https://support.google.com/admob/answer/9760862), 24 Aralık'ta okundu).
- **Türkiye'nin "Reklam tercihin" penceresi kalktı** (0.86): yalnız kişiselleştirme izni soruyordu. "Gizlilik seçenekleri" artık yalnız Avrupa'da görünür. Hukukçu Türkiye'de başka bir izin isterse pencere yeni metinle döner (`docs/hukuki-kontrol.md`, 5. soru).
- Gizlilik ve KVKK metinleri buna göre (Play sürümü, üç dil); TASLAK kalır.
- **Mağaza yazısı onaylı** (`docs/magaza/magaza-girisi.md`). Kemal: "600 bölüm olarak kalmayacak, yazılara girmesine gerek yok": bölüm ve lokasyon sayısı hiçbir mağaza yazısında geçmez. Oyunun içindeki sayılar aynı.

### 1.18 Küçük sağlamlık işleri (24 Aralık 2026; öneri, `ajans/kucuk-saglamlik`)

- **Çok eski telefonda boş ekran yerine uyarı.** Telefonun içindeki tarayıcı oyunu açamayacak kadar eskiyse "Tarayıcını güncelle" sayfası çıkar (`public/tarayici-guncelle.html`, üç dilde; yazı aday, Kemal onaylar). Sınır gerçek eski Chromium'larla bulundu: 79'da oyun boş kalıyor, 80'de açılıp oynanıyor. 80–83'te düğme araları dar, oyun çalışır; uyarı çıkmaz. Derlemenin sınırı da 80'e sabitlendi (`vite.config.ts`).
- **Ayar dosyasındaki iç notlar pakete girmez** ("aciklama", "durum", "not"); kaynakta kalır, KKM paneli onları görmeye devam eder. Denetim: `araclar/paket-denetimi.mjs`, her derlemede.
- **Reklamın kapanma haberi kaybolursa oyun duraklı kalmaz.** Süreye değil Android'in işaretine bakılır: reklam kapanıp oyunun ekranı öne dönünce, yoldaki haber için 3 saniye beklenir (teknik değer), sonra oyun sürer. Ödül yalnız AdMob "kazanıldı" dediyse verilir. Reklam açıkken ana ekrana çıkıp dönmek oyunu başlatmaz.
- **Pakette "oyun" işareti** (`appCategory="game"`). Android 16 ve sonrası büyük ekranda uygulamanın dik kilidini dinlemez; oyun işaretli uygulamalar bu kuralın dışındadır ([kaynak](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored), 24 Aralık'ta okundu). Tablette denenmedi.
- "Reklam izle" düğmesinin iki satırı (1.17) eski telefonlarda da doğru durur.

### 1.17 Reklamdan önce soru ve "Reklam izle" yazısı (24 Aralık 2026; öneri, `ajans/reklam-izle-sorusu`)

- **Yardımcıda reklam sormadan açılmaz** (yalnız Play paketi). Sayısı 0 olan yardımcıya dokununca oyun durur, küçük pencere gelir: yardımcının adı ve simgesi, "Reklam izle, 1 tane al", "Vazgeç". Vazgeç'te ve telefonun geri tuşunda oyun kaldığı yerden sürer. Pencere parmak kalkınca açılır; ilk 0,4 saniyede "Reklam izle" dokunuşu sayılmaz (teknik değer).
- **Para, can ve +5 hamle düğmelerinde "Reklam izle" yazar**, ödülle birlikte; üç dilde. Reklam yarıda kapanınca ya da hiç gelmeyince çıkan "Reklam şu an yok." yazısı İngilizce ve Portekizcede de düğmeye sığar.
- Gerekçe: Google, ödüllü reklamdan önce yapılacak işin ve ödülün açıkça yazılmasını ve oyuncunun açıkça kabul etmesini ister ([kaynak](https://support.google.com/admob/answer/7313578), 24 Aralık'ta okundu).
- **Web sürümü aynı:** reklam yok, ödül hemen gelir, düğmelerde reklam sözü geçmez. Ödül sınırları değişmedi.
- Albüm açılırken başlığı bir an ekranın üstünden 1-3 piksel taşıyordu; artık taşmaz.
- Denetim: `araclar/telefon-denetimi.cjs`. Gerçek telefonda denenmedi.

### 1.16 Sürüm 1.0.2 (Kemal, 23 Aralık 2026; öneri, `ajans/surum-1-0-2`)

- Android paketi **1.0.2 (versionCode 3)**, kapalı testteki testçiler için; 1.15'teki düzeltmeleri taşır. Herkese açılan sürüm **1.0.3** olur, çünkü 1.0.2 AdMob'da test modunda.
- **Hakkında'daki sürüm mağazadakiyle aynı:** "1.0" yerine paketin sürümü yazar, üç dilde. Tek yerden (`android/app/build.gradle`) okunur, ayrıca yazılmaz.

### 1.15 Kapalı test: emeği geçenler ve beş hata (23 Aralık 2026; öneri, `ajans/surum-1-0-2-hazirlik`)

- **Emeği geçenler** (Kemal): Hakkında → Lisanslar → Yapım'da yalnız "Kems Company", üç dilde. Üçüncü taraf lisansları aynı.
- **Reklam sorusu ve reklam ekrandayken oyun durur.** Soru internetten sonra geldiği için bölümün ortasında çıkabiliyor, arkasında müşteriler sıkılıyordu. Türkiye'nin sorusu ve Google'ın formu aynı.
- **Ödül kazanılınca oyun reklam kapanmadan başlamaz.** AdMob ödülü reklam kapanmadan bildirir; oyunun müziği ve saati reklamın arkasında başlıyordu.
- **İnternet sonradan gelirse ödül düğmeleri gelir.** İnternetsiz açılan oyunda onay bilgisi bir kez soruluyordu; düğmeler uygulama kapatılıp açılana kadar gelmiyordu. Artık dakikada bir yeniden denenir.
- **Android'in yazı boyutu ayarı oyunu etkilemez.** %130'da duraklatma penceresinin başlığı ekrandan taşıyordu. Büyük yazı isteyen için oyunun kendi ayarı var (Ayarlar → Görünüm → Yazı boyu).
- **Geniş telefonda (412) pencere başlığı köşe düğmesine binmez** ("Duraklatıldı" ile ✕ gibi); başlık dar telefondaki boyda.
- Denetim: `araclar/telefon-denetimi.cjs` (Android ve AdMob taklidi), `araclar/reklam-kurali-denetimi.mjs` (her derlemede). Sürüm numarası değişmedi. Gerçek telefonda denenmedi.

### 1.14 Gizlilikte veri silme cümlesi (23 Aralık 2026; öneri, `ajans/veri-silme-cumlesi`)

- Google Play sürümünün gizlilik politikasında "Saklama ve silme" bölümünün sonuna tek cümle, üç dilde: silme talebinin yazılacağı e-posta. Play'de veri silme bağlantısı olarak bu sayfa girildi. Bizde kopya olmadığı cümlesi kaldı. Yeni sürüm açılmadı; oyundaki metin sıradaki pakette görünür.

### 1.13 Yeni uygulama simgesi: göz kırpan Ada (Kemal, 23 Aralık 2026; öneri, `ajans/yeni-ikon`)

- **Simge:** elinde külah tutan, göz kırpan Ada; sarı zemin. Çizimi Kemal onayladı (Google Flow, "Sürüm 5"), çizime dokunulmadı. Web, Google Play ve Android'de aynı simge. 0.89 ve 0.90'daki külahlı mor simgenin yerine geçer.
- **"Lite" rozeti simgede yok** (0.89'daki "simgede büyük rozet" ve 0.90'daki "küçük boyda sarı şerit" kuralı kalktı). Giriş ekranındaki logoda rozet aynen durur (0.85).
- **Android:** görselin tamamı telefonun gösterdiği alana oturur; daire, yuvarlak kare ve damla kesimde külah, kep ve at kuyruğu içeride kalır. Zemin dışa doğru aynı sarıyla uzar (arka plan `#FCC566`).
- **Telefonun açılış ekranı değişmedi:** mor zeminde külahlı logo. Eskiden simgenin katmanını kullanıyordu; artık kendi dosyası var (`drawable-*/acilis_simgesi.png`).
- **Sürüm:** Android paketi 1.0.1 (versionCode 2). Oyunun Hakkında ekranındaki "1.0" değişmedi.
- Kaynak `araclar/ikon-kaynak/onayli-ikon-23-aralik-2000.png`; bütün boylar `python3 araclar/ikon-uret.py`. Önizleme: `docs/ekran/ikon/yeni-ikon-onizleme.png`. Gerçek telefonda denenmedi.

### 1.12 Mağaza adları kesin; reklamlı Android paketi denendi (Kemal, 23 Aralık 2026; öneri, `ajans/android-paket-denemesi`)

- **Mağaza adları** (Kemal, 23 Aralık 2026; 0.71'deki taslağın ve 1.00'daki Portekizce adın yerine geçer): Türkçe **Dondurmacı Kızlar Lite** (22 harf), İngilizce **DK Lite: Ice Cream Puzzle** (25), Portekizce **DK Lite: Puzzle de Sorvete** (26); sınır 30. Play'de varsayılan dil Türkçe.
- **Oyunun içi:** gizlilik, koşullar ve KVKK metinlerinde ilk geçişte mağaza adı ve yanında "(DK Lite)". Sonraki geçişlerde Türkçede "Dondurmacı Kızlar Lite", İngilizce ve Portekizcede "DK Lite". Telefonda ikonun altındaki kısa ad "DK Lite" kalır (uzun ad kesilir). Giriş ekranındaki logo değişmedi.
- **Ad araması:** 14 Aralık'ta Play'de birebir aynı ad çıkmadı; "Ice Cream Puzzle" sözü başka oyunlarda yaygın. Türk Patent'e bakılamadı. Portekizce ek ve Türkiye son kontrolü Kol'da.
- **Android paketi:** reklam, ses ve müzikle ilk kez üretildi ve denetlendi; 15,1 MB, telefona inen 8,8–9,2 MB. Sonuçlar `docs/magaza/android-paketi.md` → "Ne denendi". Telefonda denenmedi.

### 1.11 Hukukçu bekleyen iki cümlenin taslağı girdi (22 Aralık 2026; öneri, `ajans/gizlilik-iki-cumle`)

- Kemal: "Şimdilik girsin, girişe yakın gösteririz." Google Play sürümünün metinlerinde "henüz belirlenmedi" yazan iki yere ajansın taslağı girdi, üç dilde. Yurt dışına aktarım (gizlilik ve KVKK): bilginin ne için gittiği ve oyun kaydının içinde olmadığı yazar; yasal dayanağı söylemez. Kişiselleştirilmemiş reklam (yalnız KVKK): meşru menfaat (m.5/2-f).
- Metinler **TASLAK** kalır; iki konu da açık. **Yayından önce hukukçu bakacak**, dört soru `docs/hukuki-kontrol.md`'de. Web sürümü değişmedi.

### 1.10 Gizlilik ve koşullarda eksik cümleler (22 Aralık 2026; öneri, `ajans/gizlilik-eksik-cumleler`)

- Yalnız Google Play sürümünün metinleri, üç dilde. **Gizlilik:** iki yeni bölüm (Avrupa ve Birleşik Krallık'taki oyuncular; Saklama ve silme) ve gelen e-posta için söz: adres ve mesaj yalnız cevap için kullanılır (Kemal onayladı, 22 Aralık 2026). **Koşullar:** iki yeni bölüm (Yaş; Uygulanacak hukuk: Türkiye), tüketici hakları paragrafı; "reklamı yapılan üründen sorumlu değildir" cümlesi yumuşadı, uygunsuz reklam için yazılacak adres eklendi.
- Metinler **TASLAK**; yeni bölümlerin hukukçu soruları `docs/hukuki-kontrol.md`'de. "Henüz belirlenmedi" yazan iki yer (yurt dışına aktarımın dayanağı, kişiselleştirilmemiş reklamın sebebi), KVKK metni ve web sürümü değişmedi.

### 1.09 Arka müzik (Kemal, 22 Aralık 2026: "Öneriye iştirak ediyorum ilk etapta"; öneri, `ajans/arka-muzik`)

- **İki parça sırayla:** lo-fi (30 sn döngü, 4 tur) ve ninni gibi çan ezgisi (36 sn, 3 tur); yani kabaca iki dakikada bir, 4 saniyelik yumuşak geçişle öbürüne. Ukulele girmedi. Boşluksuz döner. Tur sayısı ve geçiş süresi DENEME.
- **Seviye:** Kemal dinledi, 22 Aralık: biraz daha kısık ("oyunun içinde, yani çubuktan kısık"). Müzik 6 dB indi: çubuk %100'deyken oyun seslerinden ölçümle yaklaşık 14 dB aşağıda (önce 8). "Ses seviyesi" çubuğu ikisini birlikte kısar; oyun sesleri aynı. Tek sabit: `src/muzik.ts` → `MUZIK_KAZANCI` (öneri, `ajans/muzik-kisik`).
- **Ayarlar → Müzik** hemen açar, kapatır; duraklatmadaki Ayarlar'da da. Kapalıysa dosyalar inmez. İlk dokunuştan önce hiçbir şey inmez, çalmaz. Duraklatma menüsünde müzik sürer.
- **Susar, sonra kaldığı yerden sürer:** oyun arka plana geçince, reklam açıkken, telefon yan duruyorken.
- **Başka uygulamanın müziği hiçbir yerde durdurulmaz** (Web Audio telefonun ses odağını istemez). **Android uygulamasında** oyun, telefonda müzik çalıp çalmadığına açılışta ve arka plandan dönünce bakar; çalıyorsa kendi müziği hiç başlamaz, oyun sesleri çalar. Oyun açıkken başka bir uygulamada müzik başlatılırsa (bildirimden, kulaklıktan) bunu bir sonraki dönüşe kadar bilmez, ikisi birlikte duyulur. **Web'de** (iPhone ve Android tarayıcısı) tarayıcı bunu söylemez: oyunun müziği oyuncunun şarkısıyla birlikte çalar; istemeyen Müzik'i kapatır.
- Play gizlilik metninin "Cihazdan okunanlar" bölümüne bu bakma işi yazıldı (üç dilde; taslak). Yeni izin istenmez.
- Kod `src/muzik.ts`, `src/ses.ts`, `src/baskaMuzik.ts`, `MuzikBilgisiPlugin.java`; denetimi `araclar/muzik-denetimi.mjs` (her derlemede). Kemal dinledi (22 Aralık).

### 1.08 Bekleyen bölüm varken dil; duraklatınca seri afişi (22 Aralık 2026; öneri, `ajans/dil-devam-afis`)

- **Dil:** ana sayfada "Devam Et" ile bekleyen bölüm varken dil değişirse önce sorulur: "Yarım kalan bölümün silinir. Can ve seri gitmez." Vazgeç / Değiştir. Dil için oyun yeniden açılıyor; süren bölümün kaydedilip geri kurulması bölüm kurallarının hepsine dokunurdu, bu yüzden soru seçildi. Bekleyen bölüm yoksa eskisi gibi hemen değişir.
- **Galibiyet serisi afişi:** bölümün ilk iki saniyesinde duraklatınca menünün üstünde kalıyordu; artık duraklatınca kalkar.

### 1.07 Duraklatmada Ayarlar (Kemal, 22 Aralık 2026; öneri, `ajans/duraklat-ayarlar`)

- Kemal (telefon denemesi): "oyunun pause menüsünde ayarlar yok." Duraklatma menüsüne **Ayarlar** düğmesi geldi; giriş ekranındaki aynı ekranı açar. Oyun duraklı kalır, saat ilerlemez; ✕ ya da telefonun geri tuşu duraklatma menüsüne döner, oradan geri tuşu eskisi gibi oyunu sürdürür. Bölüm, can, seri ve Sürekli Mod etkilenmez.
- Müzik, efekt, ses seviyesi, titreşim, yazı boyu, animasyon, renk körlüğü desteği ve Bozulma hemen geçerli olur (Bozulma üst şeritteki düğmeyle aynı seçim).
- **Dil duraklatmada görünmez:** dil değişince oyun yeniden açılır, süren bölüm silinirdi. Giriş ekranındaki Ayarlar'da durur. Web'deki gizli deneme kodu, deneme modu ve deneme tarihi de duraklatmada yok (süren bölümün kilidini, gününü değiştirir).

### 1.06 Hukuki metinlerde köşeli iç not yok (22 Aralık 2026; öneri, `ajans/hukuki-ic-notlar`)

- Gizlilik, koşullar ve KVKK'daki hukukçu notları ("[hukuki kontrol: …]") oyuncuya görünüyordu; ekrandan ve herkese açık sayfalardan kalktı. Sorular kaybolmadı: `docs/hukuki-kontrol.md`. **TASLAK işareti ekranda durur**, hukukçu bakmadı.
- Notu çıkınca kesin söz gibi kalan cümleler dürüst yazıldı (üç dilde): yurt dışına aktarımın dayanağı ve kişiselleştirilmemiş reklamın hukuki sebebi "henüz belirlenmedi". Yeni hukuki söz yok.
- Bu metinlere köşeli parantez girerse derleme durur (`araclar/hukuki-sayfalari.mjs`). Lisanslar sayfasındaki emeği geçenler satırı 23 Aralık 2026'da doldu (1.15).

### 1.05 Gizlilik metninde Android yedeklemesi; çalışan GitHub bağlantısı (22 Aralık 2026; öneri, `ajans/gizlilik-duzeltme`)

- **Yedekleme açık kalır** (oyuncunun yararına). Pakette `allowBackup="true"`, yedeği daraltan kural dosyası (`dataExtractionRules`, `fullBackupContent`) yok; Google'ın belgesine göre önbellek dışındaki uygulama verisi yedeğe girer. Oyunun kaydı (ilerleme, ayarlar, dil, Türkiye'deki reklam izni cevabı) uygulamanın içindeki tarayıcının klasöründe durduğu için o da girer. Koddan ve belgeden okundu, telefonda denenmedi.
- Play sürümünün gizlilik, koşullar ve KVKK metinleri buna göre düzeldi (üç dilde): kayıt cihazda durur, bize gönderilmez; telefonda Google yedeklemesi açıksa Android onu oyuncunun kendi Google yedeğine alabilir. Eskiden "yalnız cihazında", "bulut yedeği yoktur" yazıyordu. Web sürümünün bu cümleleri aynı (orada tarayıcı kaydı var, Android yedeği yok).
- Türkçe gizlilikte GitHub'ın gizlilik bağlantısı açılmıyordu (404); İngilizce sayfaya gider. Web ve Play metninin ikisinde de.

### 1.04 20. lokasyon "Sade Meze"; telefon yan çevrilince "Telefonu dik tut"; kişiselleştirilmiş reklam yalnız izinle (Kemal, 22 Aralık 2026; öneri, `ajans/sade-meze-dik-tut-reklam`)

- **20. lokasyonun oyundaki adı "Sade Meze"** (Kemal: yaşa takılacaksa ikinci bir isim, "Sade Meze gibi mesela"). Yalnız DK Lite'ta; **evrendeki yerin adı değişmedi** (künyede ve vikide Sade Meyhane). Yer adları çevrilmediği için İngilizce ve Portekizcede de aynı. Rengi, bölümleri, yıldızları ve kartı aynı; kayıt lokasyonu adıyla değil sırasıyla tutar, oyuncunun ilerlemesi etkilenmez. Lokasyonun kendine özel çizimi yok; dükkânın rafında, tezgâhta ve ürünlerde içki, kadeh ya da rakı yok (22 Aralık'ta bakıldı). Yaş anketinde alkol sorusu **Hayır**. Bu belgenin eski maddelerindeki "Sade Meyhane" o günkü adıdır.
- **Telefon yan çevrilince** oyunun mor zemininde küçük bir telefon ve "Telefonu dik tut" yazar (üç dilde). Oyunun saati, sabır ve bant durur, ses susar; dik tutulunca oyun kaldığı yerden sürer. Duraklatılmışsa duraklatılmış kalır. Yalnız dokunmatik ve dar ekranda; tablette ve bilgisayarda çıkmaz, orada görünüş eskisi gibi. Android paketi zaten dikey kilitliydi, dokunulmadı (`src/dikTut.ts`; denetimi `araclar/dik-tut-denetimi.cjs`).
- **Kişiselleştirilmiş reklam yalnız izin formu gösterilen yerde** (bugün Türkiye'de oyunun penceresi, Avrupa ve Birleşik Krallık'ta Google'ın formu) **ve oyuncu izin verdiyse.** İzin sorulmayan bütün öbür ülkelerde, Brezilya ve Hindistan dahil, reklam kişiselleştirilmemiş istenir (`npa`); ülke anlaşılamazsa da. Önceki kod bu ülkelerde kişiselleştirilmiş istiyordu (denemeyle doğrulandı). Avrupa'da formu reddeden oyuncuda kişiselleştirmeyi Google'ın kütüphanesi formun kaydına bakarak kapatır.
- **Türkiye'de olma ölçüsü artık telefonun saat dilimi** (0.86'da dil de yetiyordu): telefonu Türkçe ama Brezilya'da olan oyuncuya soru çıkmaz, reklamı kişiselleştirilmez.
- **Kural: reklam yalnız ödül için, oyuncu kendi basınca** (Kemal: "böyle haykıran reklamlar olmasına gerek yok"). Kendiliğinden açılan, bölüm arasına giren ya da ekranda duran (banner) reklam yok ve eklenmez. Kodda da yok; `araclar/reklam-kurali-denetimi.mjs` bunu ve ülke kuralını her derlemede denetler, tutmazsa derleme durur.
- **Hindistan ilk açılışta açık.** Mayıs 2027'den önce kural yeniden bakılacak: Hindistan'ın veri koruma yasasının (DPDP) 18 yaş altıyla ilgili hükümleri o ay başlıyor.
- **Gizlilik ve KVKK** (Play sürümü, üç dilde; oyunda ve `public/*-play.html`): kural yazıldı, "Brezilya'daki oyuncular" ve "Hindistan'daki oyuncular" bölümleri eklendi. Metinler hâlâ TASLAK; hukukçunun bakacağı yerler köşeli notta.
- Gerçek telefonda ve gerçek reklamla denenmedi. Görüntüler `docs/ekran/sade-meze-dik-tut/`.

### 1.03 Ses seviyesi çubuğu, renk körlüğü desteği, Portekizcede Türkiye'nin günleri (22 Aralık 2026; öneri, `ajans/ses-cubugu-renk-korlugu`)

- **Ses seviyesi** (Kemal, 8 Aralık 2026: "müzik ve efekt ayrı aç-kapa + ses seviyesi"): Ayarlar'ın ilk ekranında Efekt sesi'nin altında çubuk, yanında yüzdesi. Baştan %100; 5'er 5'er değişir, telefonda saklanır, bütün seslere uygulanır. Parmak kalkınca kısa bir örnek duyulur; %0'da hiçbir ses çalmaz.
- **Renk körlüğü desteği** (Kemal, 8 Aralık 2026: "renk körlüğüne uygun"; 9 Aralık: "Genel bir renk körlüğü modu da olsun"): Ayarlar → Görünüm'de anahtar, **kapalı gelir**. Açıkken her ürünün sol üst köşesinde küçük yuvarlak bir işaret durur; sütunda, bantta ve müşterinin balonunda aynı işaret. Bir ürünün işareti bütün bölümlerde aynıdır. Kapalıyken işaret hiç çizilmez, görünüş eskisi gibi.
- **İşaretler:** 35 ürün, 18 sade şekil (kare, üçgen, nokta, artı, halka, hilal ...) × iki zemin (beyaz üstüne koyu, koyu üstüne beyaz). Dondurmaların hepsinin şekli ayrı. Aynı şekli paylaşan iki ürünün zemini ve türü farklıdır (ör. çilek ile kazandibi); 600 bölümün 118'inde böyle bir çift yan yana gelir. Şekilleri ekip çizdi (`src/isaretler.ts`), Kemal değiştirebilir. Gizli topta ("?") işaret yok, açılınca gelir.
- **Denetim:** `araclar/isaret-denetimi.mjs` her derlemede çalışır: her ürünün işareti var ve tek; 595 ikili oyundaki en küçük boyda (11 piksel) karşılaştırılır, birbirine çok benzeyen çıkarsa derleme durur.
- **Portekizce gün adları** (Kemal, 15 Aralık 2026: "Ajans ikinci bir kontrol yapsın, yeter"): günler ve tarihler aynı; Brezilya'da başka günde kutlanan dördünün adı değişti: Sevgililer Günü "Dia de São Valentim" (14 Şubat'ın Brezilya'da bilinen adı), 23 Nisan "Dia das Crianças na Turquia", Babalar Günü "Dia dos Pais na Turquia", Öğretmenler Günü "Dia do Professor na Turquia". Uzun ad etkinlik penceresinin başlığında iki satıra iner.
- **Portekizce mağaza adı "DK Lite"** (Kemal, 15 Aralık 2026; Play'e girerken yine bakılacak). *(23 Aralık 2026'da değişti: "DK Lite: Puzzle de Sorvete", 1.12.)*
- **Müzik** (Kemal, 22 Aralık 2026): "Müzik" anahtarı kalır, oyuna ufak, sakin bir arka müzik gelecek (0.99'daki "arka müzik yok" yerine). Üç aday Kemal'de; seçilince ayrı PR (geldi: 1.09).
- **Deneme (bilgisayarda, telefon boyunda, 360×640 ve 390×844):** Ayarlar kaymadan sığıyor (üç dil; "Büyük" yazıda da). Çubuğun değeri çalan sesin düzeyinde ölçüldü. **Kulakla dinlenmedi, renk körü biriyle ve gerçek telefonda denenmedi.**

### 1.02 Maskotun adı: Ada (Kemal, 22 Aralık 2026; öneri, `ajans/magaza-belgeleri`)

- Maskotun adı **Ada**. Kişiliği [Kemal]; karakter kartı Kol'da.
- Oyun ekranına ad yazılmaz. Oyunda değişen yok.

### 1.01 İngilizcede tekil / çoğul (22 Aralık 2026; öneri, `ajans/ingilizce-cogul`)

- İngilizcede sayıyla gelen 14 yazı düzeldi: "1 customer(s) are served" yerine "1 customer is served" / "3 customers are served"; "Collect 1 more stars" yerine "Collect 1 more star"; saat, dakika, aşama, puan, hamle, bant yeri ve ürün de öyle. Yöntem 1.00'daki `{0|tekil|çoğul}` (`src/dil.ts`); kod, Türkçe ve Portekizce değişmedi.

### 1.00 Portekizce ikinci kontrol; Google Play mağaza paketi üç dilde (22 Aralık 2026; öneri, `ajans/portekizce-kontrol`)

- **Kontrol:** `src/ceviri/pt.ts`, hukuki metinlerin Portekizcesi ve mağaza metni Türkçe asıl ve İngilizceyle satır satır karşılaştırıldı. Hukuki metinlerde dil hatası bulunmadı, değişmedi. Anadili Portekizce olan biri okumadı.
- **Tekil / çoğul:** çeviride `{0|tekil|çoğul}` yazılabilir (`src/dil.ts`): "1 cliente" / "3 clientes", "resta 1" / "restam 2", "1 etapa" / "5 etapas", "Última 1", "1 estrela". Çeviri denetimi yazımı da denetler.
- **Tarih:** Portekizcede ay küçük harfle, ayın ilk günü "1º": "1º de janeiro de 2027", "14 de dezembro" (Türkçe ve İngilizce aynı). Yüzde işareti İngilizce ve Portekizcede sayının arkasında ("30%"); Türkçede "%30".
- **Albüm sekmeleri:** Portekizcede 360 px genişlikte sekme adları düğmenin kenarına dayanıyordu; Portekizcede yazı ve iç pay biraz küçük. Ekran denetimi artık buna da bakar.
- **Sözler:** can dolu "Cheias", sınırsız can "ilimitadas"; Karadut "Amora" ("amora-preta" böğürtlendir); Vişne suyu "Suco de cereja azeda" ("ginja" Portekiz'de kullanılır); Sıcak tahin helvası "Halva quente de tahine"; sıralı sipariş, bandın kilidi ve Nasıl oynanır'daki balon cümlesi düzeldi; Türkiye reklam penceresinde ödül her yerdeki gibi "prêmios".
- **Mağaza metni (TR, EN, PT):** can satırı 30 → 15 dakika (oyundaki değer); giden müşteri ve ses efekti birer kısa cümle.
- **Ekran görüntüleri:** Play için üç dilde altışar, tek betikle (`araclar/magaza-goruntuleri.cjs`).
- **Ekran denetimi:** `YAZI='buyuk'` ile her durum "Büyük" yazıyla da denetlenir. **Deneme (22 Aralık, bilgisayarda):** Portekizcede bütün durumlar (240), iki telefon boyunda (360×640, 390×844), hem Normal hem "Büyük" yazıyla: 960 görüntü. Yazılarda taşma yok. Araç iki şey işaretledi, ikisi de pencere açılırken yakalanan ara an: 390×844'te "Álbum" başlığı 1–2 piksel yukarıda (yerine oturunca ekranın içinde, 8 pikselde; İngilizcede de aynı), 360×640'ta bir kart penceresinde ad ile yıldız (yeniden denenince temiz). Sekme ve yüzde düzeltmesinden sonra bölüm sonu ve Albüm ekranları İngilizce ve Portekizcede yeniden denetlendi. `npm run build` ve `npm run build:magaza` temiz. **Gerçek telefonda denenmedi.**

### 0.99 Oyunda ses var; fişte "seri puanı dahil" notu (Kemal, 22 Aralık 2026; öneri, `ajans/sesler-ve-fis-notu`)

- **Dokuz ses** (Kemal seçti; 0.64'teki "oyun sessiz çıkar" kararının yerine geçer): sütuna dokunma, sipariş tamamlanınca, bölüm kazanılınca; kadın, erkek ve çocuk müşteri için memnun ayrılırken ve sıkılıp giderken birer ses. Dosyalar `public/sesler/` (toplam 161 KB), kaynak ve lisanslar `docs/lisanslar.md`. Arka müzik yok (Kemal istemedi).
- **Ne zaman çalar:** sipariş dolunca (kalp) sipariş sesi; müşteri yerinden ayrılırken memnun sesi, en erken sipariş sesinden 0,6 sn sonra. Sabrı bitince (üzgün yüz) sıkılma sesi hemen. Bölüm kaybında ayrı ses yok.
- **Sesler yığılmaz:** aynı anda en çok bir müşteri sesi çalar, sonraki atlanır; sıkılıp giden müşteri memnun sesini keser. Yeni sipariş sesi ya da kazanma sesi gelince süren müşteri sesi yumuşakça kısılır; bölümün son müşterisinde yalnız kazanma sesi duyulur. Aynı anda dolan iki sipariş (0,25 sn içinde) tek ses verir. 0,6 sn sipariş sesinin ölçülen duyulur süresi; 0,25 sn ekibin seçimi, Kemal dinleyince değişebilir.
- **Hangi müşteri hangi ses:** `KISI_SESI` (`src/ayarlar.ts`, `KISI_YAS`'ın yanında). Çocuk: 3, 7, 10, 13, 14, 20 (10 ve 13 isteklerde "genç" kalır). 17 (erkek) ve 19 (kadın) resme bakılarak ekipçe kondu; Kemal değiştirebilir.
- **Telefonda çalan müziği kesmez:** sesler `<audio>` yerine Web Audio ile, iPhone'da "ambient" oturumla çalar. iPhone sessizdeyken oyun da sessiz kalır.
- **Ayar:** "Efekt sesi" kapalıyken hiçbiri çalmaz, dosyalar da inmez. Dosya inmezse o ses çalmaz, oyun sürer. "Müzik" ayarı duruyor ama bugün bir şey çalmıyor (7. bölüm).
- **Hakkında → Lisanslar → Sesler:** atıf gereken üç ses (CC BY) yazar, eser, bağlantı ve lisansla; CC0 seslerin yazarları tek satırda (TR, EN, PT).
- **Fiş notu:** bölüm sonu fişindeki puan sınırı kazanılan seri puanını da içerdiği için bölüm başındakinden büyük çıkıyor (0.98). Hesap değişmedi; ek puan varsa sınırın altında "seri puanı dahil" yazar (EN "includes streak points", PT "inclui pontos de sequência"), yoksa yazmaz. Aceleci müşterinin ek puanı da aynı toplamdadır.
- **Deneme:** bilgisayarda, tarayıcıda telefon boyunda. **Kulakla dinlenmedi, gerçek telefonda denenmedi.**

### 0.98 3 yıldızın şartları ekranda; ilk 10 bölümde açılışta işe yarar bir top tepede (Kemal, 19 Aralık 2026; öneri, `ajans/uc-yildiz-ipucu-ilk-tepeler`)

Oyun Tasarımcısı'nın incelemesi (19 Aralık): 3 yıldız için üç şart var (puan, hamle, boşa giden top; 0.95'ten beri giden müşteri de), ekranda yalnız hamle hedefi görünüyordu. Ayrıca bölüm başında sütun tepeleri müşterilerin isteğine bakılmadan dağıtılıyor; ilk bölümlerde tepelerin hepsinin kimsenin istemediği çeşitten olması mümkündü. Kemal'in kararı (19 Aralık, KKM Onay): şartlar bölüm sonu fişinde, bölüm başında ve duraklatmada yazsın; ilk 10 bölümde ilk müşterilerin istediği çeşitlerden biri mutlaka bir sütunun tepesinde olsun; eski yıldızlar kalsın.

- **Yeni sayı yok.** Sınırlar bugünkü kuraldan, bölümün kendi sayılarından hesaplanır: puan en yüksek olası puanın %90'ı (`YILDIZ_ESIKLERI`), hamle bölümün hedefi (`hedefHamle`), boşa giden top hamlenin en çok %30'u (`ISABET_ESIKLERI`), giden müşteri 0 (0.95: her giden müşteri 1 yıldız götürür). Yıldız hesabı değişmedi. Puan şartı eskisi gibi yalnız ürünlerden gelen puana bakar (seri ek puanı yıldızı kolaylaştırmaz); ekrandaki puan seri ek puanını da içerdiği için yazılan puan sınırına o ana kadar gelen seri ek puanı eklenir (bölüm başında eklenecek bir şey yok). 0. bölüm (öğretici) yıldız kuralına girmediği için orada hiçbiri görünmez.
- **Bölüm sonu fişi:** bütün müşteriler bitince (kazanınca ve "Yıldız kalmadı"da) dört satırın sağında küçük etiket: Puan kutusunda "3★ ≥ 342", Giden müşteri "3★ = 0", Hamle "3★ ≤ 46", Boşa giden top "3★ ≤ %30"; tutan yeşil ✓, tutmayan kırmızı ✗. Etiketler alt alta aynı sütunda. Ekran okuyucu "3 yıldız için Hamle ≤ 46: tutmadı" diye okur. Öbür kayıplarda (müşteriler gitti, top kalmadı, bant doldu, hamle bitti) fiş eskisi gibi. Fiş yeni satır almadı; boyu aynı (Portekizcede uzun "Bolas desperdiçadas" iki satıra iner).
- **Bölüm başında:** bant hareket etmeye başlayınca bandın içinde (galibiyet serisi afişinin yerinde) kısa afiş: "3 yıldız için" ve altında "Puan ≥ 342 · Hamle ≤ 46 · Boşa giden top ≤ %30 · Giden müşteri yok". 3,5 sn durur ve söner (yalnız gösterim süresi; kural sayısı değil, Kemal değiştirebilir). Galibiyet serisi afişi varsa ondan sonra gelir; "Yeni!" tanıtım penceresi açıksa o kapanınca gelir. Dokunmayı engellemez. Oyun durunca (duraklatma, bölüm haritası, giriş) afiş kalkar. Numaralı bölümler, Günlük Bölüm, etkinlik ve Sürekli Mod'da aynı.
- **Duraklatmada:** "Duraklatıldı" başlığının altında, "Devam Et"in üstünde krem kutuda aynı kısa hâl (puan sınırına o ana kadarki seri ek puanı eklenir).
- **Yazı boyu Büyük:** fiş etiketi, afiş ve duraklatma kutusu biraz büyür. Üç dilde (TR, EN, PT): yeni yazılar "3 yıldız için" (EN "For 3 stars", PT "Para 3 estrelas"), "Giden müşteri yok" (EN "No customers lost", PT "Nenhum cliente perdido"); şartların adları fişteki satır adlarıyla aynı.
- **İlk 10 bölümün açılışı:** 1–10. bölümde bölüm kurulurken ilk müşterilerin (bölüm her zaman en az 2 müşteriyle açılır, `BASTA_MUSTERI`) istediği çeşitlerden biri hiçbir sütunun tepesinde değilse o deneme geçilir, sıradaki kurulur; kurulan her deneme yine çözücüden geçer (kazanma yolu bulunmadan bölüm verilmez). 11. bölümden sonrası değişmez (her bölümün kendi tohumu var). Denetim betiği: `node araclar/ilk-tepeler-denetimi.mjs` (her bölüm için ilk müşterilerin çeşitleri, tepeler, kazanma yolu, hedef hamle).
- **Bugünkü 1–10 zaten tutuyor:** betik ana daldaki bölümlerle de çalıştırıldı: on bölümün onunda da ilk iki müşterinin çeşitlerinden biri en az bir tepede (3. bölüm: tepeler limonata, limonata, limon, limonata; ilk iki müşteri çikolata ve limon istiyor). Bu yüzden kural bugün hiçbir denemeyi geçmiyor: **1–10'un dizilimi, hedef hamlesi ve yıldızları değişmedi**; kural bundan sonra (ayar ya da ürün değişince) güvence olarak durur. İncelemedeki "hepsi limonata" durumu ana dalda görülmedi; ilk iki müşteri dışında bölüm başında gelen 3. müşteri (2 ya da 3 müşteriyle açılır) kurala girmez. Kemal daha sıkı bir kural isterse (ör. her açılış müşterisinin çeşidi tepede) dizilim o zaman değişir; 7. bölümde soru.
- **Kayıt:** kazanılmış yıldızlara dokunulmadı (Kemal: "eski yıldızlar kalsın").
- **Deneme (19 Aralık, bilgisayarda, tarayıcıda telefon boyunda):** `npm run build` ve `npm run build:magaza` temiz. Ana daldaki ve bu daldaki bölüm kurucusu 0–600'ün hepsinde karşılaştırıldı: 601 bölümün hepsi birebir aynı (dizilim, müşteriler, hedef hamle). Fiş etiketleri betikle denendi: 3, 7, 12, 25. bölümde 8'er durum (hepsi tam, hamle 1 fazla, boşa top %31 ve %30, puan 10 eksik, seri ek puanıyla 1 eksik ve tam, 1 giden): her durumda dört etiketin hepsi ✓ ise yıldız 3, biri ✗ ise 3'ten az; uyuşmayan 0. Ekran denetimine 12 yeni durum (bölüm başı afişi: 3. bölüm Normal ve Büyük, seri afişinden sonra, 571. bölüm Büyük, Günlük Bölüm Büyük; duraklatma Günlük ve Sürekli Mod Büyük; fiş karışık ✓/✗ Normal ve Büyük, tam ✓ Büyük, Sürekli Mod ve etkinlik Büyük) ve denetim artık fişte değer ile etiketin birbirine binmesine de bakıyor. Bütün durumlar Türkçe, 360×640 ve 390×844'te (476 durum): sorun 0; yeni ve ilgili durumlar (afiş, duraklatma, bütün fişler, seri afişi, duraklatmadan Nasıl oynanır) İngilizce ve Portekizce, iki boyda (136 durum): sorun 0. İlk denemede fişte puan ile etiket geniş ekranda birbirine biniyordu; etiket puanın yanına akacak biçimde düzeltildi. Portekizcede "Bolas desperdiçadas" fişte iki satıra iniyor (taşma yok). Önce / sonra: `docs/ekran/uc-yildiz-ipucu/`. **Gerçek telefonda denenmedi.**

### 0.97 Canlar doluyken sandıktaki "+1 can" yerine 1 yardımcı (Kemal, 17 Aralık 2026; öneri, `ajans/sandik-can-dolu-yardimci`)

Kemal (17 Aralık, Onay): "Can 6'dayken (dolu) sandıktan +1 can çıkarsa → günlük ödüldeki gibi 1 yardımcıya dönsün." 0.93'te günlük ödül için yapılan çözümün aynısı sandığa da geldi.

- **Kural:** sandıktan "+1 can" çıktığında can hediye sınırındaysa (6; 0.36), can verilmez, yerine **1 yardımcı** verilir. Yardımcı günlük ödüldeki gibi beş yardımcıdan rastgele biridir (`rastgeleYardimci`). Sandığın her zaman verdiği yardımcı (0.26, onaylı 7 Aralık) ve para aynen kalır; yani can doluyken "+1 can" çıkan sandık 2 yardımcı ve para verir. Can 6'nın altındayken hiçbir şey değişmedi (+1 can). "Canlar doldu" ve "1 saat sınırsız can" sandıkları değişmedi.
- **Nerelerde:** sandık çıkan her yer aynı yolu kullanır: 10., 20., 30. ... bölüm ilk kez kazanılınca, Sürekli Mod'un sandıklı aşamaları, etkinliğin son bölümü ve Günlük Ödül'ün 7. günü.
- **Sandık penceresi:** sandıktan kalp yerine o yardımcının simgesi küçük krem kutuda yükselir; altında "Yardımcı: …" (yardımcının adı) ve kısa not **"Canların dolu: can yerine 1 yardımcı."** (EN "Your lives are full: 1 helper instead of a life.", PT "Suas vidas estão cheias: 1 ajuda no lugar de uma vida."; günlük ödüldeki notun "bugün"süz hâli). Altında eskisi gibi sandığın kendi yardımcısı ve para. 0.36'daki "6'dayken gelen +1 boşa gider" kuralı artık hiçbir hediye için geçerli değil (günlük ödül 0.93, sandık 0.97).
- **Deneme (18 Aralık, bilgisayarda, tarayıcıda telefon boyunda):** `npm run build` ve `npm run build:magaza` temiz. Betikle, şans "+1 can"a sabitlenerek: 10. bölüm kazanılınca can 6'da → can 6 kalıyor, yardımcı 2 artıyor, pencerede yardımcı ve not var; can 5'te → can 6 oluyor, pencere eskisi gibi; Günlük Ödül'ün 7. günündeki sandık da aynı (can 6'da yardımcı, can 4'te +1 can). Ekran denetimine 2 yeni durum (sandıkta can dolu, Normal ve Büyük yazı); bunlar ve ilgili eski durumlar (sandık, yeni ürün, günlük ödül ve can dolu hâlleri) üç dilde, iki boyda: 54 durum, sorun 0. Önce / sonra: `docs/ekran/sandik-can-dolu/`. **Gerçek telefonda denenmedi.**

### 0.96 Nasıl oynanır ilk açılışta ve duraklatmada; müşteri resmi balonla birlikte (Kemal, 16 Aralık 2026; öneri, `ajans/nasil-oynanir-musteri`)

Kemal'in 16 Aralık akşamı iPhone'da yapılan telefon denemesi. Deneyenler üst şeritteki "Bozulma: 2 tur"un ne olduğunu anlamadı, biri kuralların anlatılmasını istedi. Kemal: "Nasıl oynanır açılışta olsun ve pause menüsünde bir 'nasıl oynanır' tarzı 'nedir ne değildir' butonu olsun, açılır." Ayrıca Etkinlik 1/5'te bölüm başında sipariş balonu ve sabır çubuğu çıkmış, müşterinin kendisi geç gelmişti.

- **İlk açılışta bir kez:** oyunu ilk kez açan oyuncuya (0. öğretici bölüm henüz oynanmamışsa) giriş ekranının üstünde var olan **Nasıl oynanır** sayfası kendiliğinden açılır. Sıra: önce bu sayfa (kurallar yazıyla), ✕ ya da alttaki **"Tamam"** ile kapanınca giriş ekranı; "Başla" eskisi gibi 0. öğretici bölümü açar (el işareti, yazı yok). Öğretici kuralları yazıyla anlatmadığı için oyuncu aynı şeyle iki kez karşılanmaz. Sayfa gösterildiği anda telefonda saklanır (`dk-lite-nasil`); kapatmadan uygulama kapansa da bir daha kendiliğinden açılmaz. Öğretici bölümü bitmiş eski oyunculara kendiliğinden açılmaz; onlar duraklatmadan ya da Ayarlar → Hakkında'dan açar. İlk açılışta Günlük Ödül zaten gelmiyor (öğreticiden sonra başlar), iki pencere üst üste binmez. Play paketinde Türkiye'deki reklam onayı penceresi (0.86) çıkarsa onun arkasında kalır, o kapanınca görünür.
- **Duraklatmada:** "Duraklatıldı" menüsünde Bölümler ile Ana Sayfa arasına **"Nasıl oynanır"** düğmesi geldi. Basınca menü yerine aynı sayfa açılır; ✕, "Tamam" ya da telefonun geri tuşu sayfayı kapatır ve duraklatma menüsü geri gelir. Bu sırada oyun duraklı kalır (oyunun saati durur, sabır azalmaz). Ayarlar → Hakkında'dan açılınca eskisi gibi köşede geri oku Hakkında'ya döner, "Tamam" yok.
- **Maddeler kısaldı, Bozulma açık:** 1–3. maddeler kısaldı ("Üstte müşteriler bekler; balonda ne istediği ve kaç tane istediği yazar." · "Bir sütuna dokun: en üstteki top banda gider." · "Bant döner; müşteri istediği topu önünden geçerken alır."). 4. madde artık Bozulma'yı anlatır: "Üstteki "Bozulma: 2 tur": bantta kimsenin almadığı top, bant iki tur dönünce erir ve gider. "Bozulma yok"ta hiç erimez. Ayarlar'dan değiştirebilirsin." (EN, PT çevirili; üst şeritteki yazı her dilde kendi adıyla geçer). Eski 4. maddedeki "geç alınan top yarım puan" ve 3. maddedeki "kimsenin istemediği top puan götürür" kısa tutmak için çıktı; kural değişmedi. 5. maddeye dokunulmadı (giden müşteri işi 0.95 onu değiştirdi; birleşince onun yazısı kaldı). Yeni kurgu yok.
- **Müşteri balonla birlikte gelir (hata):** neden, müşteri resimlerinin önceden yüklenmemesi. 89 müşteri görünüşü (her biri ~20 KB) vardı ve her resim ancak o müşteri gelince indiriliyordu; balon ve sabır çubuğu oyunun kendi çizimi olduğu için hemen, kişi resmi indirilince görünüyordu. Yavaş bağlantıda (ekran görüntüsünde zayıf hücresel çekim) bu saniyeler sürer; etkinlik bölümüne özgü bir yol bulunmadı, her bölümde olabilir. Bilgisayarda resimler 2,5 sn geciktirilerek yeniden üretildi: bölüm başında üç balon var, kişi yok. Düzeltme: (1) oyun açılıp sayfa yüklenince bütün müşteri resimleri arka planda dörder dörder yüklenir (toplam ~2 MB, bir kez) ve bellekte tutulur; (2) gelen müşteriye mümkünse resmi yüklenmiş bir görünüş seçilir; (3) resmi yine de gelmemişse balon, sabır çubuğu ve kişi birlikte, resim gelince belirir; (4) aynı müşterinin resmi her yeniden çizimde baştan yaratılmaz. Aynı denemede düzeltmeden sonra balon kişisiz hiç görünmedi. Not: resmi beklenen müşteri o birkaç saniye görünmezken de sabrı işler ve bantta geçen topu alabilir (yalnız ilk açılışın ilk saniyelerinde, önyükleme bitmeden olabilir).
- **Deneme (16 Aralık, bilgisayarda, tarayıcıda telefon boyunda):** `npm run build` ve `npm run build:magaza` temiz. Ekran denetimine yeni durumlar: ilk açılışta Nasıl oynanır (Normal, Büyük, "Tamam"dan sonra), duraklatmadan Nasıl oynanır (Normal, Büyük, kapatınca menü), duraklatma menüsü Büyük. İlgili durumlar üç dilde, 360×640 ve 390×844'te (78 durum): sorun 0; ayrıca bütün durumlar Türkçe, iki boyda (424 durum): sorun 0. 0.94 ve 0.95 ana dala girdikten sonra birleştirilmiş hâlde ilgili durumlar (giden müşteri dahil, 114 durum) yeniden: sorun 0. Betikle: ilk açılışta sayfa açık ve saklandı, geri tuşu kapatıyor, ikinci açılışta gelmiyor; duraklatmadan açıkken oyunun saati duruyor, "Tamam" ve ✕ menüyü geri getiriyor, oyun duraklı, "Devam Et" ile sürüyor. Önce / sonra görüntüleri: `docs/ekran/nasil-oynanir-acilis/`. **Gerçek telefonda (iPhone) denenmedi.**
### 0.95 Giden müşteri: üst şeritte sayaç, her giden müşteri 1 yıldız götürür (Kemal, 16 Aralık 2026; öneri, `ajans/giden-musteri`)

Kemal'in telefon denemesi (16 Aralık; annesi "bölümler mecburen geçiliyor gibi" dedi). Kemal'in kararı: giden müşteri ekranda görünsün, her giden müşteri 1 yıldız götürsün, yıldız 0'a inerse bölüm kaybedilsin.

- **Sayaç:** bölüm sırasında üst şeridin solunda, Bozulma düğmesinin hemen yanında üzgün yüz (müşteri gidince uçan yüzün aynısı) ve **"giden / sınır"**: "0/3". 1 müşteri gidince sayı sarı, sınıra bir kala (2/3) kırmızı olur. Ekran okuyucu ve parmak bekleyince "Giden müşteri: 0/3" (EN "Customers lost: 0/3", PT "Clientes perdidos: 0/3"). Sınır `KACAN_EN_COK` (3; `src/ayarlar.ts`), değişmedi. Şeridin boyu, sağdaki dört sayaç, hız ve duraklatma düğmeleri aynı. Sığsın diye sayaç Büyük yazıda büyümez ve yalnız Büyük yazıda Bozulma düğmesinin yan payı biraz daraldı (Portekizcede "Derrete: 2 voltas" 360 px'te sığsın). Hamle sayacının rengi değişmedi: giden müşterinin uyarısı kendi sayacında (daha sade).
- **Kural:** yıldız eskisi gibi hesaplanır (puan, hamle, isabet yıldızının en düşüğü; 0.37), sonra **giden her müşteri için 1 yıldız düşülür**. Bölüm, bütün müşteriler bitince değerlendirilir: sonuç 1 ya da fazlaysa bölüm kazanılır (o kadar yıldızla), **0'a inerse bölüm kaybedilir:** 1 can gider (sınırsız candayken gitmez), galibiyet serisi sıfırlanır, Sürekli Mod'da seri biter; fişin başlığı **"Yıldız kalmadı"** (EN "No stars left", PT "Sem estrelas"). Örnek: 3 yıldızlık oyunda 2 giden → 1 yıldız; 1 yıldızlık oyunda 1 giden → kaybedilir; 2 yıldızlık oyunda 2 giden → kaybedilir.
- **3 müşteri gidince** bölüm eskisi gibi hemen kaybedilir ("Müşteriler gitti"). Bir düzeltme: üçüncü giden bölümün son müşterisiyse önceden bölüm "kazanılmış" sayılıyordu (önce "herkes bitti mi" bakılıyordu); artık bu durumda da "Müşteriler gitti".
- **Fiş:** "Giden müşteri" satırı kalır. Bütün müşteriler bitmişse (kazanınca ya da "Yıldız kalmadı"da) giden müşterinin götürdüğü yıldız da yazar: **"1 (−1 ★)"**, kırmızı. 3 müşteri gidince eskisi gibi yalnız sayı.
- **Nerelerde geçerli:** numaralı bölümler, Günlük Bölüm, etkinlik bölümleri ve Sürekli Mod'un hepsinde aynı kural (hepsi aynı yıldız hesabını ve aynı kaybetme akışını kullanıyor; yıldızın para, kilit ya da takvime etkisi her modda eskisi gibi). Günlük Bölüm'de kaybedince o güne yıldız konmaz; etkinlikte bölüm kazanılmış sayılmaz; Sürekli Mod'da seri biter. Her modda aynı kural **onaylı** (Kemal, 16 Aralık 2026: "Kural her modda aynı kalsın"; 7. bölümdeki soru kapandı). **0. bölüm (öğretici) bu kurala girmez:** orada giden müşteri yıldız götürmez (eskisi gibi; öğretici kaybedilmez).
- "Nasıl oynanır"daki son madde güncellendi (üç dilde): "Müşteriler bitince bölüm biter. Yıldızlar puana, hamleye ve boşa giden topa göre gelir; sabrı bitip giden her müşteri 1 yıldız götürür. Yıldız kalmazsa, 3 müşteri giderse ya da bant dolarsa bölüm kaybedilir ve 1 can gider." (3 sayısı `KACAN_EN_COK`'tan gelir.)
- **Deneme (16 Aralık, bilgisayarda, tarayıcıda telefon boyunda):** `npm run build` ve `npm run build:magaza` temiz. Kural betikle 14 durumda denendi (numaralı, Günlük, etkinlik, Sürekli Mod, öğretici; 0, 1, 2, 3 giden; 3, 2, 1 yıldızlık oyun): hepsi beklenen sonuç ve yıldızla. Sayacın canlı akışı: üç müşterinin sabrı sırayla bitirildi; 0/3 → 1/3 (sarı) → 2/3 (kırmızı) → 3/3 ve "Müşteriler gitti". Ekran denetimine 7 yeni durum (sayaç 0/3, 2/3, Büyük yazıda 2/3, 571. bölüm ve Günlük Bölüm Büyük yazıda, "Yıldız kalmadı" fişi, 1 giden ile kazanılan fiş); bunlar ve ilgili eski durumlar (Büyük yazılı bölümler, kaybedilen fişler, Nasıl oynanır) üç dilde, iki boyda: 114 durum, sorun 0. Önce / sonra: `docs/ekran/giden-musteri/`. **Gerçek telefonda denenmedi.**

### 0.94 Girişte geri: Play'de "Evet" uygulamayı kapatır, web'de soru yok (Kemal, 16 Aralık 2026; öneri, `ajans/cikis-play-web`)

- Kemal (16 Aralık, telefon denemesi 7. madde): giriş ekranında geri → "Çıkmak istiyor musun?" → "Evet" deyince oyun kapanmıyor, girişte kalıyordu. Karar: **"Play'de gerçekten kapansın, web'de soru çıkmasın."**
- **Play paketi (Android):** telefonun geri tuşu artık doğrudan oyunun kendi geri işine gelir (Capacitor'ın `@capacitor/app` eklentisi, 9.0.2, MIT; yalnız Play paketinde yüklenir). Girişte geri → "Çıkmak istiyor musun?" (Hayır / Evet); **"Evet" uygulamayı kapatır**, "Hayır" ya da yeniden geri soruyu kapatır. Öbür ekranlarda geri eskisi gibi (0.45): pencere kapanır, Ayarlar'ın alt sayfasından bir üst sayfaya, Bölümler'den geldiği yere, duraklatma menüsü kapanır, bölüm sonunda ana sayfaya, bölüm ortasında giriş (bölüm bekler, "Devam Et"). Play paketinde geçmişe ara kayıt konmaz (0.91'deki düzen yalnız web'de).
- Neden kapanmıyordu: Play paketinde de oyun web'deki gibi geçmişe ara kayıt koyuyordu; "Evet" geçmişte geri gitmeye çalışıyordu, uygulamanın içinde gidilecek önceki sayfa olmadığı için hiçbir şey olmuyordu. Oyunda uygulamayı kapatan kod yoktu.
- **Web:** giriş ekranında (üstünde pencere yokken) geri tuşu soru açmaz; **tarayıcının kendi geri davranışı** olur: önceki sayfa varsa oraya gider; yoksa oyun açık kalır, sonraki geri tarayıcının bildiği gibi davranır. Öbür ekranlarda geri eskisi gibi (pencere kapanır, Bölümler'den geldiği yere, bölüm ortasında giriş + "Devam Et"). Art arda hızlı basışta oyun takılmaz, boş ekran kalmaz; ama artık girişe gelen bir sonraki geri oyundan önceki sayfaya çıkar (soru olmadığı için).
- Ekran denetimindeki "geri-cikis-sorusu" görüntüsü sorunun kendisini doğrudan açar (soru yalnız Play'de çıkıyor).
- **Deneme (16 Aralık, bilgisayarda, tarayıcıda telefon boyunda, 390×844):** `npm run build` ve `npm run build:magaza` temiz. Web: girişte geri → önceki sayfa (önceki sayfa varken); önceki sayfa yokken oyun girişte kalır, soru çıkmaz, boş sayfa yok; bölüm → geri → giriş "Devam Et" → Devam Et → bölüm → geri → giriş → geri → önceki sayfa; bölümde art arda 3 hızlı geri (önceki sayfa yokken girişte "Devam Et"te kalır); Bölümler ve Mağaza'da geri pencereyi kapatır; girişte geri tarayıcıya bırakıldıktan sonra Mağaza ve bölüm geri tuşu yine oyunun içinde çalışır. Ekran denetiminin geri durumları üç dilde, iki boyda temiz. **Play uygulamasında (Android telefonda) denenmedi**; Android paketi bu bilgisayarda derlenemedi (Android araçları yok), "Android paketi" iş akışı derler.

### 0.93 Kemal'in 16 Aralık kararları: Ana Sayfa can götürmez, satın alınca "Alındı.", can doluyken günlük ödülde yardımcı, Büyük yazıda üst bilgiler, üç çeşitli balonda rozet altta (Kemal, 16 Aralık 2026; öneri, `ajans/kemal-16-aralik-kararlari`)

Kemal, 0.92'deki dört soruya ve geç bölümlerdeki balon önerisine cevap verdi (16 Aralık; Ajan Kolu iletti). Beşi de önerilen seçenek.

- **Bölümden çıkışta can gitmez:** duraklatma menüsündeki **"Ana Sayfa"** artık telefonun geri tuşu gibi (0.45, 8 Aralık güncellemesi): soru sormaz, bölüm giriş ekranının arkasında olduğu gibi bekler (oyunun saati durur), girişte "Başla" yerine **"Devam Et"** yazar ve kaldığı yerden sürer. Can ve galibiyet serisi gitmez; Sürekli Mod'da seri bitmez. Bölümler ekranının köşesindeki ev düğmesi de aynı. "Bölümü bırak? … 1 can gider" sorusu Ana Sayfa'dan kalktı. Değişmeyen: girişten ya da Bölümler'den **başka** bir bölüm, günlük ya da etkinlik bölümü başlatılırsa bekleyen bölüm eskisi gibi yarıda kalmış sayılır (1 can, seri; 0.45); "Baştan Başla" da eskisi gibi. "Bölümü bırak?" sorusu yalnız sonsuz bölümden başka bölüme geçerken ve bölüm sürerken Sürekli Mod'a geçerken çıkar. Sayfayı kapatmak ya da yenilemek eskisi gibi can götürmez (0.55).
- **Satın alma onay sormaz** (1 Ocak 2027'de değişti, artık önce sorar; 2.00)**:** Mağaza'da yardımcı, tema, kostüm ve +1 can tek dokunuşta alınır (eskisi gibi); alınınca pencerenin alt kenarında, "Yeterli para yok." uyarısıyla aynı yerde ve biçimde ~2 sn kısa **"Alındı."** çıkar (EN "Purchased.", PT "Comprado."). Tema ve kostüm alınınca eskisi gibi hemen seçilir. Bu sırada bir hata da düzeldi: sekme değişince ya da bir şey alınınca yeniden çizilen Mağaza penceresinde kısa uyarı hiç görünmüyordu (pencere "hareketsiz" açıldığı için uyarının belirme hareketi de kapanıyordu; 0.92'deki "Yeterli para yok." de başka sekmeye geçildikten sonra görünmüyordu). Artık her durumda görünür.
- **Can doluyken günlük ödül:** Günlük Ödül'ün "+1 can" günü (1. ve 3. gün) geldiğinde can hediye sınırındaysa (6; 0.36), o gün can yerine **1 yardımcı** verilir. Yardımcı, günlük ödülün yardımcı günlerindeki gibi beş yardımcıdan rastgele biridir (`rastgeleYardimci`; kodda başka tanım yok). Takvimde bugünün kutusu yardımcı ("?" ve "Yardımcı") görünür, notun başında "Canların dolu: bugün can yerine 1 yardımcı." yazar (EN, PT çevirili); "Al" deyince yardımcı penceresi gelir. Pencere açıkken can 6'nın altına inerse "Al" can verir. Can 6'nın altındayken hiçbir şey değişmedi. 0.36'daki "6'dayken gelen +1 boşa gider" kuralı günlük ödül için kalktı; sandıktan gelen +1 can için aynı (Kemal'e sorulmadı, değişmedi).
- **Yazı boyu "Büyük"te bölüm içi üst bilgiler:** bölüm no (ya da günlük bölümün tarihi, Aşama, etkinlik), Bozulma yazısı ve dört sayaç hapı biraz büyür (bölüm no 15 → 17 px, Bozulma 11 → 12,5 px, sayaç yazısı 13 → 15 px, hap 22 → 25 px; 360 px genişlikte bölüm no 14 → 17, Bozulma 10 → 12,5; 0.92'deki önizlemedeki ölçüler). Üst şeridin boyu aynı kalsın diye haplar arası ve şeridin iç payı biraz daraldı; şeridin alt kenarı Normal'deki yerinde, balonlara binmez. Günlük bölümün üstteki tarihi büyümez, Normal'deki boyda kalır: Portekizce ve İngilizce uzun tarihlerde ("30 de Novembro", "September 30") büyüyen yazı can kalbini sayaçlara bindiriyordu (Bozulma ve sayaçlar günlük bölümde de büyür). Hız ve duraklatma düğmeleri, oyun alanı (sütun, bant, müşteri, balon) aynı. "Normal"de hiçbir şey değişmedi. 0.65'teki "sayaçlar aynı kalır" kuralının yerine.
- **Üç çeşitli balonda ×N rozeti simgenin altında:** üç çeşit isteyen müşterinin balonunda kalan adet rozeti artık simgenin köşesine binmez, simgenin hemen altında küçük mor şerit olarak durur; rozetler yan yana binmez. Balonun boyu ve simgelerin boyu aynı; balonun üst ve alt iç payı daraldı, rozet çerçevesiz ve ince (9 px yazı). Tek ve iki çeşitli balonlar eskisi gibi. Sıralı siparişteki ok yerinde. Simgeler yeniden çizilmedi.
- **Deneme (16 Aralık, bilgisayarda, tarayıcıda telefon boyunda):** `npm run build` ve `npm run build:magaza` temiz. Ekran denetimine yeni durumlar: Ana Sayfa'dan bekleyen bölüm (numaralı ve günlük), "Bölümü bırak?" (Sürekli Mod'a geçerken), satın alınca "Alındı." (yardımcı, tema), can doluyken günlük ödül (pencere ve "Al"), Büyük yazıda numaralı, günlük, sonsuz ve etkinlik bölümü. İlgili 83 durum üç dilde, iki boyda (498 durum): 1 sorun (Portekizce, 360 px, günlük bölümün uzun tarihi can kalbini sayaca bindiriyordu; tarih Normal boyda bırakılarak düzeldi), sonra Büyük yazılı bütün durumlar yeniden (90 durum): 0. Ayrıca betikle: Ana Sayfa'dan sonra can ve seri aynı, "Devam Et" aynı bölümü sürdürüyor, başka bölüm başlatınca 1 can gidiyor; can 6'da günlük ödül yardımcı, can 5'te +1 can. Önce / sonra görüntüleri: `docs/ekran/kemal-16-aralik/`. **Gerçek telefonda denenmedi.**

### 0.92 Web denemesi düzeltmeleri: Mağaza'da "Yeterli para yok.", Albüm ve Mağaza'da sekmeler yerinde, Pullar'da çeyrek ayrımı (16 Aralık 2026; öneri, `ajans/web-denemesi-16-aralik`)

Ajan Kolu'nun web denemesi (16 Aralık, masaüstü Chrome, https://hkemal94.github.io/DK-Lite/). Sekiz bulgu; üçü burada düzeltildi, dördü Kemal'e soru (7. bölüm), biri yalnız rapor.

- **Mağaza, para yetmeyince:** fiyatlı düğme (tema, kostüm, yardımcı, +1 can) para yetmiyorsa eskisi gibi soluk durur, ama dokununca artık pencerenin alt kenarında kısa bir uyarı çıkar: "Yeterli para yok." (EN "Not enough coins.", PT "Moedas insuficientes."), ~2 sn sonra kendiliğinden kaybolur; ürünlerin üstünü örtmez. Önceden hiçbir şey olmuyordu. Can 6'dayken (hediye sınırı) +1 can düğmesi eskisi gibi tepkisiz (para yetiyorsa uyarı yok; ayrı soru değil, not). Satın almadan önce onay sorulsun mu: Kemal'e soru (7. bölüm). **16 Aralık 2026, Kemal: onay yok, alınca kısa "Alındı." (0.93).**
- **Albüm ve Mağaza'da sekmeler yerinde:** sekme değişince pencere boyu değişiyor, pencere ortalandığı için başlık ve sekmeler yukarı aşağı zıplıyordu (390×844'te Albüm'de Rozetler'e geçince 133 px, Mağaza'da Temalar → Yardım 63 px). Artık pencerenin üst kenarı sabit: Albüm her sekmede en üstte (30 px pay), Mağaza en uzun sekmesinin (Yardım) ortada duracağı yerde; sekmeden sekmeye yalnız alt kenar uzar ya da kısalır. İçerik kısa sekmede pencere boş alanla uzatılmadı (kompakt kuralı). Üç dilde ve yazı boyu Büyük'te ölçüldü.
- **Pullar:** çeyreğin adı ("Ocak–Mart 2027") satırın altında kalır (onaylı pul düzeni, Kemal 15 Kasım: "altında çeyrek ve yıl"), ama artık kendi satırına yapışık, çeyrekler arasında ince kesik çizgi ve daha geniş ara var; ad hangi satırın olduğu karışmaz. Adı satırın üstüne taşımak onaylı düzeni değiştireceği için yapılmadı.
- **Gizlilik ve "+25" (yalnız inceleme, değişiklik yok):** web sürümünde reklam yok. Mağaza'daki "+25" düğmesi web'de reklam açmadan 25 para verir (0.81: "aynı düğmeler reklamsız, hemen ödül verir"; günde 3, arada 5 dk, DENEME). Yayındaki sayfada denendi: dokununca para 75 → 100, oyun dışarıya hiçbir istek yapmadı. Web gizlilik metni ("reklam ya da analitik aracı yoktur") davranışla tutarlı; reklamlı metin yalnız Play sürümünde (0.87). "TASLAK · hukuki kontrol bekliyor" notları duruyor.
- **Sabır (yalnız inceleme):** sabır zamanla azalır, hamleyle değil (Kemal, 30 Ekim; 0.74, 0.75: 90 → 75 sn). Bilgisayarda ölçüldü: 5. bölümde hiç dokunmadan 30 sn beklenince çubuklar %100'den ~%67–74'e indi (90 sn'lik sabırda beklenen). Denemedeki "neredeyse azalmıyor" büyük olasılıkla denemenin tarayıcısından: oyunun saati her ekran karesinde en çok 0,05 sn ilerler (sekme arkadayken oyun dursun diye, bilerek); tarayıcı kareleri seyrek çizerse (pencere arkada ya da örtülü) saat yavaşlar, dokunuşla kare çizilince ilerler. Kod değişmedi.
- **Geç bölümlerde balonlar (yalnız görüntü ve öneri):** üç çeşitli balonda ×N rozetleri hem ürün simgesinin çoğunu örtüyor hem yan yana rozetler birbirine biniyor (360×640'ta 571. bölüm, 390×844'te 590. bölüm); su şişesi ve kahve fincanı küçük boyda soluk. Görüntüler `docs/ekran/web-denemesi-16-12/gec-bolum-*`. Bu PR'da değişmedi: rozeti büyütmek simgeyi daha çok örter; öneri (Kemal onaylarsa ayrı iş) üç çeşitli balonda rozetin simgenin altına, satır olarak inmesi. **16 Aralık 2026, Kemal onayladı: rozet simgenin altında (0.93).**
- **Deneme (16 Aralık, bilgisayarda):** `npm run build` ve `npm run build:magaza` temiz. Ekran denetiminin Albüm, Mağaza ve pul durumları üç dilde, iki boyda (162 durum): sorun 0. Uyarı üç dilde, 390×844 ve 360×640'ta görüntülendi. Önce / sonra: `docs/ekran/web-denemesi-16-12/`. **Gerçek telefonda denenmedi.**

### 0.91 Web'de tarayıcının geri tuşu oyundan çıkmaz (16 Aralık 2026; öneri, `ajans/web-geri-tusu`)

- Ajan Kolu'nun web denemesi (16 Aralık, masaüstü Chrome): bölüm ortasında tarayıcının geri tuşu oyundan tamamen çıkıp önceki sayfaya gidiyordu. Yeniden üretildi: dokunuşla bölüme girip geri → giriş ekranı doğru geliyor; **hemen ikinci geri** (girişte, "Çıkmak istiyor musun?" sorusu beklenirken) oyunun sayfasını atlayıp önceki siteye (geçmişsiz sekmede boş sayfaya) gidiyordu. Bölüme oyuncunun gerçek dokunuşu olmadan girilince (ör. betikle tıklanınca) ilk geride de çıkıyordu.
- Neden: oyun geri tuşu için geçmişe tek bir ara kayıt koyar (8 Aralık düzeni). Geri tuşundan sonra bu kayıt yeniden konuyordu; Chrome, oyuncu dokunmadan konan kaydın altındaki sayfayı geri tuşunda atlar. Android'deki oyunun içindeki tarayıcı da aynı motoru kullanır.
- Düzeltme: geri tuşundan sonra yeni kayıt konmaz, oyun var olan ara kayda **ileri** gider (ileri gitmek sayfayı "atlanacak" yapmaz). Yeni kayıt yalnız ara kayıt yoksa konur, mümkünse oyuncunun dokunuşunda ya da tuşa basışında. Dil değişince sayfa yeniden yüklenir; eski açılışın kaydı ayrı işaretle tanınır.
- Davranış aynı: bölümde geri → giriş (bölüm bekler, "Devam Et"); girişte geri → "Çıkmak istiyor musun?"; soruda geri → soru kapanır; duraklatma menüsünde geri → menü kapanır; pencerede geri → pencere kapanır; "Evet" önceki sayfaya gider. Art arda hızlı geri basışta da oyun kapanmaz; geçmiş uzamaz.
- Denendi: masaüstü Chrome (tarayıcının kendi geri işi, eklentiyle), geçmişli ve geçmişsiz sekme. Android telefonda denenmedi.
- **16 Aralık 2026 güncellemesi** (0.94): girişte geri artık web'de soru açmaz, tarayıcıya bırakılır; Play paketinde bu ara kayıt düzeni kullanılmaz.

### 0.90 Küçük sekme simgesinde "Lite" şeridi; Android ön katmanında çerçeve yok (Kemal, 16 Aralık 2026; öneri, `ajans/lite-rozeti-kucuk-boy-android`)

*(23 Aralık 2026'da simge değişti: 1.13.)*

- Kemal (16 Aralık): 16 ve 32 px sekme simgelerinde rozet kaybolmasın; külaha biraz daha yaklaşsın, gerekirse sarı şerit gibi olsun, o boyda "Lite" olduğu belli olsun. **Uygulandı:** `ikon-16`, `ikon-32` ve `favicon.ico`'nun 16 ve 32'lik hâllerinde küçültülmüş rozet yerine sade sarı şerit: kitteki rozetin sarısı `#FFC928` ve aynı "Lite" yazı yolu (koyu mor `#4E2470`), doğrudan o boyda çizilir. 32 px'te şerit 21 × 10 px, ince koyu mor kenarlı; 16 px'te 14 × 6 px, kenarsız (kenar o boyda yazıyı yer). İkisinde de şerit eski rozetten büyük ve külahın ucuna daha yakın. `favicon.ico`'nun 48'lik hâli ve 192 px ve üstü boylar değişmedi (normal rozet). 0.89'daki "16 px'ten küçük yazıda rozet konmaz" notu yerine bu geçerli.
- Kemal (16 Aralık): Android ön katmanında altın çerçeve çizgisi olmasın; kare ve web simgelerinde kalsın. **Uygulandı:** uyarlanabilir simgenin ön katmanında (`mipmap-*/ic_launcher_foreground`, telefonun maskesiyle daire, yuvarlak köşe ya da başka biçimde kesilen simge) çift altın çerçeve yok; çizgilerin yeri çevresindeki mor zeminle dolduruldu, logo, külah, ışık ve rozet aynı. Aynı daire maske sorunu olduğu için eski Android'in yuvarlak simgesinde (`ic_launcher_round`) de çerçeve kalktı. Kare Android simgesi (`ic_launcher`), web simgeleri, Google Play ve App Store ikonu ve eski Android açılış ekranı çerçeveli kaldı. Betik: `araclar/ikon-uret.py`.
- Önce ve sonra: `docs/ekran/lite-rozeti-sari/kucuk-boylar-v2.png`, `android-telefonda-maske-v2.png`. Bilgisayarda üretildi; gerçek telefonda ve tarayıcı sekmesinde denenmedi.

### 0.89 "Lite" rozeti her yerde sarı; uygulama simgesi koyu mor, büyük rozetli (Kemal, 15 Aralık 2026; öneri, `ajans/lite-rozeti-sari-simge`)

*(23 Aralık 2026'da simge değişti, rozet simgeden kalktı: 1.13.)*

- Kemal: "DK Lite 'Lite' rozeti her yerde SARI hâliyle olmalı (Android yuvarlak ikondaki kesilme dahil)." Simgede rozet olsun ama büyük (simge genişliğinin yaklaşık üçte biri); simgenin arka rengi paletteki koyu mor `#4E2470` (önceki `#5A2A7F` yerine).
- **Rozet:** simgedeki eski eğik, kabartmalı etiket kalktı; yerine marka kitinin tek kaynağındaki sarı rozet (`dk-lite_lite-rozeti.svg`, sarı `#FFC928`, koyu mor yazı ve kenar, Poppins Bold), simge genişliğinin 1/3'ü. Giriş ekranındaki rozet zaten bu hâldeydi (0.85), değişmedi.
- **Simge:** çizim yeniden yapılmadı, birleştirildi: 30 Kasım'da onaylanan simgenin mor zemini koyulaştı (kenarı `#4E2470`), ışık, çift sarı çerçeve ve külahlı logo aynı kaldı; eski rozetin yeri çevresindeki zeminle dolduruldu, kit rozeti kondu. Betik: `araclar/ikon-uret.py` (kaynaklar `araclar/ikon-kaynak/`).
- **Yer:** web, App Store, Google Play ve kare Android simgesinde rozet eski yerinde (sağ alt). Android'in yuvarlak simgesinde ve uyarlanabilir simgenin ön katmanında rozet biraz içeride (ortası simgenin %69'u sağa, %74,5'i aşağı): daire maskede kesilmez. Ön katmanda simge 70 dp (108 dp katmanda); rozetin en uzak noktası merkezden 31,7 dp, Android'in her maskede gösterdiği 66 dp'lik dairenin (yarıçap 33 dp) içinde.
- Değişen dosyalar: `public/ikon/*` (1024, 512, 192, 32, 16, favicon, apple-touch), `docs/magaza/gorseller/ikon-512.png` (o gün `google-play-ikon-512/` klasöründeydi) (köşeler `#4E2470` ile dolu), Android `mipmap-*/ic_launcher`, `ic_launcher_round`, `ic_launcher_foreground`, arka katman rengi `values/ic_launcher_background.xml` (`#4E2470`) ve eski Android açılış ekranı `drawable*/splash.png`. Küçük boylarda (16 ve 32 px site simgesi) de rozet var; kitteki "16 px'ten küçük yazıda rozet konmaz" önerisi onaylı olmadığı için uygulanmadı.
- Önce ve sonra: `docs/ekran/lite-rozeti-sari/`. Gerçek telefonda denenmedi.

### 0.88 Giriş ekranında alt pay da mor (Kemal, 16 Aralık 2026; öneri, `ajans/giris-alt-pay-mor`)

- Kemal'in kararı (15 Aralık bot denemesi): "Çentikli telefonda mor giriş ekranının en altında ince krem şerit kalıyor → Girişte alt pay da mor olsun."
- Giriş ekranı açıkken telefonun alttaki çubuk payı (0.82'de oyun bu payın içine alındı) zemin rengi değil, giriş ekranının alt kenarıyla aynı koyu mor. Giriş ekranının üstünde Ayarlar, Albüm, Mağaza ya da bir soru (ör. "Çıkmak istiyor musun?") açıksa pay, onların karartmasıyla aynı daha koyu mor.
- Öbür ekranlar değişmedi: Bölümler ekranı, oyun, duraklatma ve bölüm sonunda alt pay eskisi gibi zemin rengi. Çentiksiz telefonda pay yok, fark görünmez.
- Önce / sonra görüntüleri `docs/ekran/giris-alt-pay-mor/` (iPhone 14 boyu 390×844, çentik ve alt çubuk tarayıcıda taklit). Gerçek çentikli telefonda denenmedi.

### 0.87 Hakkında'daki hukuki metinler: Play sürümünde reklamlı, web'de reklamsız (15 Aralık 2026; öneri, `ajans/hukuki-reklamli`)

- Play paketinde ödüllü reklam (0.81) ve Türkiye onay penceresi (0.86) var, ama Ayarlar → Hakkında'daki gizlilik, koşullar ve KVKK hâlâ reklamsız web metnini ("reklam yok") gösteriyordu. Artık **iki sürüm**: `src/veri/hukuki.json`'da her sayfanın bugünkü üç dili web deneme sürümünün reklamsız metni; aynı sayfanın `magaza` bölümü Google Play sürümünün **ödüllü reklamlı** metni (kaynak `docs/magaza/gizlilik-politikasi-reklamli.md`, `kullanim-kosullari-reklamli.md`, `kvkk-aydinlatma-reklamli.md`; hukuki içerik taslaktaki gibi, yeni yükümlülük eklenmedi). Lisanslar tek sürüm.
- **Hangisi görünür:** mağaza derlemesi (`npm run build:magaza`, `.env.magaza` → `VITE_REKLAM=gercek`) ve telefon paketi reklamlıyı, web deneme sürümü (`npm run build`, GitHub Pages) reklamsızı gösterir. Ayrı bir ayar ya da düğme yok.
- **Portekizce:** reklamlı gizlilik, koşullar ve KVKK'nın Portekizcesi eklendi (TR/EN ile aynı yapı, başında "RASCUNHO · aguardando revisão jurídica", köşeli hukukçu notları Portekizcede de duruyor). İngilizcede eksik kalan iki hukukçu notu (AdMob listesi, "arızi" aktarım, toplama yöntemi) Türkçedekinden çevrildi ki üç dil aynı paragraf sayısında olsun. İngilizcede oyunun terimleri: "helper", "Endless Mode run" (0.84'teki gibi; taslakta "booster", "streak").
- **"Gizlilik seçenekleri"** köşeli parantezsiz: satırın adı oyunda bu (0.81, 0.86; Türkiye penceresi de böyle yazıyor). Türkçe gizlilikteki "[Kemal / hukuki kontrol: …]" notu "[hukuki kontrol: …]" oldu (içerik aynı; çeviri denetimi `[Kemal …]` boşluklarının her dilde birebir aynı olmasını istiyor).
- **Önceden yükleme cümlesi** (Kemal'in kararı, 15 Aralık): reklamlı gizlilikteki "Reklam izlemek isteğe bağlıdır; izlemezsen oyun bu bilgileri reklam için göndermez." doğru değildi (oyun reklamı açılışta önceden yükler). Üç dilde yerine: "Reklam izlemek isteğe bağlıdır. Oyun, reklam düğmesi hazır olsun diye reklamı açılışta önceden yükler; bu yüzden reklam izlemesen de reklam ağına (AdMob) bir miktar cihaz ve kullanım bilgisi gidebilir. Türkiye'de ve Avrupa'da bu bilgiler kişiselleştirilmiş reklam için yalnız onay verirsen kullanılır." Bu konudaki hukukçu notu "önceden yükleme cümlesi" diye kısaldı; aynı nottaki "arızi" aktarım soruları duruyor. KVKK metninde bu cümle yoktu, dokunulmadı.
- **Herkese açık sayfalar:** asıl adres kems.company'deki DK Lite gizlilik sayfası (Kems-Ajans deposu; Play Console'a o girilir). Oyunun GitHub Pages sayfaları reklamlı metni **ayrı adreste** gösterir: `public/gizlilik-play.html`, `kosullar-play.html`, `kvkk-play.html` (yayında https://hkemal94.github.io/DK-Lite/gizlilik-play.html gibi). Web sayfasının üstünde "Google Play", Play sayfasının üstünde "Web" bağlantısı; ikisi aynı üreticiden (`araclar/hukuki-sayfalari.mjs`), derleme dosyayla aynı değilse durur.
- **Çeviri denetimi** reklamlı metni de üç dilde aynı kurallarla denetler (bölüm ve paragraf sayısı, `{veriSorumlusu}`, `{destek}`, `[Kemal …]`). Ekran denetimine "metin-kosullar", "metin-kvkk", "metin-gizlilik-buyuk" durumları eklendi.
- **Deneme (15 Aralık, bilgisayarda):** `npm run build` ve `npm run build:magaza` temiz. Hakkında ve metin sayfaları (gizlilik, koşullar, KVKK, büyük yazıyla gizlilik, lisanslar) üç dilde, iki telefon boyunda (360×640, 390×844), web derlemesinde ve mağaza derlemesinde (denetim kapısı açık kopya): sorun 0. Görüntüler `docs/ekran/hukuki-reklamli/`. **Gerçek telefonda denenmedi.** Metinler hâlâ TASLAK: hukuki kontrol bekliyor; Portekizceyi anadili Portekizce olan biri okumadı.

### 0.86 Türkiye'de reklam onayı (Kemal, 15 Aralık 2026; öneri, `ajans/turkiye-reklam-onayi`)

- Kemal: "Türkiye'de de reklam onayı sorulsun" (seçenek A): kişiselleştirilmiş reklam yalnız açık rızayla; rıza yoksa reklam kişiselleştirilmemiş istenir (AdMob'a `npa`). Reklam yine isteğe bağlı, yalnız ödül için.
- Google'ın onay aracında (UMP, AdMob → Privacy & messaging) Türkiye için mesaj türü yok (yalnız Avrupa, ABD eyaletleri, iOS IDFA; 15 Aralık'ta Google'ın sayfasında bakıldı). Bu yüzden **oyunun kendi penceresi**: yalnız Play paketinde, Türkiye'deki oyuncuya (telefonun dili Türkçe, bölgesi Türkiye ya da saat dilimi İstanbul) ve yalnız Google'ın Avrupa formu çıkmıyorsa, ilk açılışta. Başlık "Reklam tercihin", üç kısa paragraf (reklam isteğe bağlı, Google gösterir; kişiselleştirmeye izin verir misin; seçimi nereden değiştirirsin, ayrıntı gizlilik politikasında), iki eş düğme **İzin verme** / **İzin ver**. Geri tuşu pencereyi kapatmaz. Cevap gelmeden reklam istenmez; cevap telefonda saklanır, bir daha sorulmaz.
- Ayarlar → Hakkında → **"Gizlilik seçenekleri"** Türkiye'deki oyuncuya da görünür, aynı pencereyi açar; izin değişince hazır reklamlar atılır, yenisi yeni izinle istenir. Avrupa akışı (0.81) aynen; internet yoksa ya da reklam hazır değilse düğmeler bugünkü gibi.
- Yazılar Türkçe, İngilizce ve Portekizce (0.84), `src/reklamOnayiTr.ts`'te; oyunun dili hangisiyse pencere o dilde. Yeni dil eklenince çevirisi yoksa derleme hata verir. Web deneme sürümünde pencere yok. Ekran denetimine 2 durum.
- Reklamlı gizlilik ve KVKK taslaklarındaki Türkiye onayı ve yurt dışı aktarım boşlukları dolduruldu; hukukçuya sorulacaklar köşeli notta. Gerçek telefonda denenmedi.

### 0.85 "Lite" rozeti tek tip (Kemal, 15 Aralık 2026; öneri, `ajans/lite-rozeti-tek-tip`)

- Kemal: C arka planındaki "Lite" etiketi de A ve D'deki sarı rozetin aynısı (sarı `#FFC928` zemin, koyu mor `#4E2470` yazı ve 2 px kenar, Poppins Bold, aynı gölge ve yer). 0.68'den kalan koyu mor, sarı çizgili ayrı hâl kalktı; oyunda tek "Lite" rozeti var.
- **Boyut logoyla orantılı** (Kems iletti; marka kiti tarifi, `marka-kiti/dk-lite/logo/dk-lite_lite-rozeti.svg`): rozetin genişliği logonun ~%22,8'i, yeri sağdan %3, alttan %6. Logo 280 px iken görünüş öncekiyle piksel piksel aynı (yazı 16 px). Logo küçülünce rozet de küçülür: etkinlik ayında (230 px) yazı ~13 px, önceden 16 px sabit kalıp logonun ~%28'ini kaplıyordu. Kenar en yakın tam piksele yuvarlanır (280'de ve 230'da 2 px, en küçük logoda 1 px).
- App Store ekran görüntüleri (6.7" ve 6.5", TR ve EN, 5'er) güncel oyunla yeniden çekildi (eski, eğik ve kabartmalı etiket gitti). Google Play görselleri ve uygulama ikonu değişmedi (ikonu Kemal çizecek). Gerçek telefonda denenmedi.
### 0.84 Portekizce (Brezilya) ve dil seçimi üç dilli (Kemal, 15 Aralık 2026; öneri, `ajans/dil-portekizce`)

- Kemal: yayından önce İngilizce ve Portekizce (Brezilya, pt-BR) hazır olsun.
- **Dil seçimi:** ilk açılışta telefonun diline bakılır: Türkçe → Türkçe, Portekizce (pt, pt-BR, pt-PT) → Portekizce, öbür bütün diller → İngilizce. Ayarlar → Dil'de **Türkçe / English / Português**; her dil kendi dilinde yazılır, seçim telefonda saklanır (seçince oyun yeni dilde yeniden açılır, 0.39'daki gibi). Sayfanın dil etiketi Portekizcede `pt-BR`. Sürekli Mod'daki çarpan Portekizcede de virgülle yazılır (1,5).
- **Çeviriler ayrı dosyalarda:** Türkçe kaynak yine tek yerde (koddaki `t('…')` metinleri ve ayar dosyası). İngilizce `src/dil.ts`'ten `src/ceviri/en.ts`'e taşındı (içerik aynı), Portekizce `src/ceviri/pt.ts`: bütün ekran yazıları, ürün, tema, kostüm, özel gün, rozet, yardımcı adları, bozulma yazıları, gün ve ay adları; etkinlik temalarının adları ayrı sözlükte (`PT_ETKINLIK_TEMASI`). Yer ve marka adları çevrilmez (Dondurmacı Kızlar, DK Lite, Düzada, Kemsköy, lokasyon adları; Hıdırellez, Sürek, Maraş, Dirlik özel ad olarak kalır).
- **Terimler** (oyundaki adlarla aynı; mağaza metninde de): Fase (bölüm), Fase Diária (Günlük Bölüm), Modo Infinito (Sürekli Mod, çalışma adı), Ajustes, Loja, Álbum, esteira (bant), coluna (sütun), bola (top), jogadas (hamle), vidas, moedas, ajuda (yardımcı), baú (sandık), selo (pul), emblema (rozet), bairro (mahalle), local (lokasyon), sequência (seri), Derretimento (Bozulma). Dondurmacı kız kostümlerinde dişil ("Sorveteira", "Marinheira").
- **Çeviri denetimi** (`araclar/ceviri-denetimi.mjs`, derlemede) iki dili de denetler: koddaki her `t('…')` metni ve veriden gelen adlar İngilizce ve Portekizce sözlükte var mı; Portekizce İngilizcenin bütün anahtarlarını taşıyor mu; her çeviride `{0}`, `{1}` yer tutucuları Türkçedekiyle aynı mı (yeni); hukuki metinlerin üç dili aynı yapıda mı ve `{veriSorumlusu}`, `{destek}`, `[Kemal …]` boşlukları her dilde aynı paragrafta mı (yeni). Eksik varsa derleme durur. Etiket denetiminin yer tutucu uyarısı çeviri dosyalarına da bakar.
- **Hukuki metinler** (`src/veri/hukuki.json`): gizlilik, koşullar, KVKK ve lisanslar sayfasının Portekizcesi eklendi; başında "RASCUNHO · aguardando revisão jurídica" (TASLAK · hukuki kontrol bekliyor). Herkese açık sayfalar (`public/gizlilik.html`, `kosullar.html`, `kvkk.html`) artık üç dil: üstte "English" ve "Português" bağlantısı. `[Kemal: emeği geçenler]` boşluğu olduğu gibi kaldı. İngilizce kontrol edildi: yapı Türkçeyle aynı, eksik yok; iki terim oyundakiyle aynı yapıldı ("boosters" → "helpers", "Endless Mode streak" → "Endless Mode run"). Metinler bugün de reklamsız hâli anlatıyor; reklamlı hâle göre yeniden yazılması ayrı iş (`docs/magaza/BENIOKU.md`).
- **Mağaza:** `docs/magaza/magaza-girisi.md`'ye Portekizce (Brezilya) kısa ve uzun açıklama; `kapali-test.md`'ye Portekizce sürüm notu. Mağaza adı `[Kemal]` (çevrilmedi). TR ve EN uzun açıklamada yalnız dil satırı değişti. Sayılar dosyada.
- Ekran denetimi (`araclar/ekran-denetimi.cjs`) artık üç dilde çalışır (`DIL='pt'` ile yalnız Portekizce, `BOYUT='360x640'` ile tek boy). **Deneme (15 Aralık, bilgisayarda):** Portekizcede bütün durumlar iki telefon boyunda (360×640, 390×844; 190 × 2 = 380): ilk turda 4 sorun, hepsi aynı: sonuç penceresinin uzun başlığı ("15 de Dezembro de 2026", "Tradição do Sürek · 1/5") sol köşedeki ev düğmesine biniyordu. Düzeltme: sonuç penceresinde 18 harften uzun başlığın yazısı biraz küçülür (22/20 → 17 px; dilden bağımsız, İngilizcede uzun etkinlik başlıklarında da küçülür). Sonuç pencereleri üç dilde, iki boyda yeniden denetlendi: sorun 0; tam tur yeniden çalıştırılmadı. Türkçe ve İngilizcenin tam turu bu işte yeniden çalıştırılmadı (yazıları değişmedi). Telefon dili denemesi (tarayıcı dili taklidiyle): pt-BR ve pt-PT → Portekizce, tr-TR → Türkçe, de-DE ve en-US → İngilizce; Portekizce telefonda English seçilince yeniden açılışta English kalıyor. Görüntüler: `docs/ekran/portekizce/`. **Gerçek telefonda denenmedi.**
- Çeviriler ekibin taslağı; anadili Portekizce olan biri okumadı. Emin olunmayanlar PR'da listelendi.
### 0.83 2027'nin 2. ve 3. çeyrek pulları oyunda (Kemal, 9–14 Aralık 2026; öneri, `ajans/pullar-2027-q2-q3`)

- Kemal'in onayladığı pullar: **2. çeyrek** Nisan, Mayıs, Haziran 2027 (10 Aralık 2026) ve büyük pulu (9 Aralık 2026); **3. çeyrek** Temmuz, Ağustos, Eylül 2027 ve büyük pulu (14 Aralık 2026, Onay bekleyenler'de "Uygula"). Renkli ağaç baskı tarzında, onaylı pul kalıbıyla aynı çerçeve. Pulların adı yok; dosya adlarındaki konu sözcükleri yalnız çalışma etiketi.
- Görseller `public/pullar/2027-04.webp` … `2027-09.webp`, `2027-Q2.webp`, `2027-Q3.webp`; kayıt `src/pul/pullar.ts`. İşlem 1. çeyrek pullarınınkiyle birebir aynı betik ve ayarlar: kenardaki bej zemin saydam (yalnız kenara değen bej), pul kenarına kırpıldı, küçültüldü (aylık 250×300, büyük 330×400), webp. Çizim değişmedi. Lisans: `docs/lisanslar.md` → Pullar.
- Ekranda: Albüm → Pullar'da Nisan–Haziran ve Temmuz–Eylül 2027 satırları artık boş çerçeve değil, kazanılınca gerçek pul, kazanılmamışken siluet. Günlük Bölüm takviminin altındaki "ayın pulu" kutusu ve "Ayın pulu!" / "Büyük pul!" pencereleri bu pulları gösterir. **2027'nin 16 pulunun hepsi oyunda.**
- Ekran denetimine durumlar: "album-pul-yil" (31 Aralık 2027, bütün yıl tam), "pul-odul-buyuk-q2" (30 Haziran 2027), "pul-odul-buyuk-q3" (30 Eylül 2027). Görüntüler (390×844 ve 360×640): `docs/ekran/pullar-2027-q2-q3/`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.82 Küçük ekran düzeltmeleri: çentik payı, Albüm kartları, uzun kostüm adı (14 Aralık 2026; öneri, `ajans/kucuk-ekran`)

- **Çentikli telefon:** oyun artık ekranın kamera / çentik payının ve alttaki çubuk payının içinde durur (sayfada `viewport-fit=cover` zaten vardı; payları kullanan kural eksikti). Çentiğin arkasındaki şerit koyu mor, alttaki pay zeminin rengi. Çentiksiz telefonda hiçbir şey değişmez.
- **Albüm → Kartlar:** kartın boyu ekranın boyuna göre; 390×844'te 20 kart kaydırmadan sığar, kart kısalınca içindeki yazı ve simgeler küçük telefondaki gibi küçülür. Sığmayan telefonda ızgara kayar, alt kenarı hafifçe solar (kart yarıda kesik görünmez).
- **Mağaza → Kostüm:** ad yazısı biraz küçüldü (10,5 px); "Maraş dondurmacısı" kartın kenarına dayanmıyor (360×640'ta iki yanda 6 px).
- Önce / sonra görüntüleri `docs/ekran/kucuk-ekran/` (çentik tarayıcıda taklit edildi: 390×844'te 47 px, 360×640'ta 24 px). Gerçek çentikli telefonda denenmedi.

### 0.81 Ödüllü reklam oyunda: dört ödül düğmesi, onay formu (14 Aralık 2026; öneri, `ajans/odullu-reklam-kod`)

- **Dört ödül düğmesi** (0.79): (1) **yardımcı**: alttaki şeritte sayısı 0 olan yardımcının köşesinde küçük reklam işareti; basınca reklam, sonuna kadar izlenince o yardımcıdan 1 gelir ve hemen kullanılır (bölümde her yardımcıdan en çok 1 kuralı aynı); (2) **para**: Mağaza'da paranın yanında "+25" düğmesi; (3) **can**: "Can yok" penceresinde "Tamam"ın yanında "+1 can" (yalnız can 5'in altındayken; reklamla gelen can en çok 5'e çıkar, hediye sayılmaz); (4) **ikinci şans**: "Hamle bitti" penceresinde elinde "+5 hamle" yoksa "+5 hamle" düğmesi (bölümde bir kez). (Yardımcıda önce soru, öbür düğmelerde "Reklam izle" yazısı: 1.17.)
- **Sınırlar ayar dosyasında, DENEME** (`src/veri/oyun-ayarlari.json` → `reklam`; 0.79'daki tablo): yardımcı ve para günde 3, arada 5 dk; can günde 3, arada 15 dk; +5 hamle günde 5, bölümde 1, bekleme yok; para 25. Gün telefonun gününe göre gece yarısı yenilenir. Sınır dolunca ya da beklerken düğme görünmez (uyarı yazısı yok).
- **Play paketinde (telefonda):** reklam AdMob'dan (`@capacitor-community/admob` 9). Açılışta önce Google'ın onay aracı (UMP): AB'deki oyuncuya onay formu çıkar; onay bilgisi izin vermeden reklam kütüphanesi başlatılmaz. Reklam hazır değilse, internet yoksa ya da onay izin vermiyorsa düğme görünmez; reklam yarıda kapanırsa ödül yok, gösterilemezse düğme "Reklam şu an yok." der. Gerektiğinde (AB) Ayarlar → Hakkında'da **"Gizlilik seçenekleri"** satırı onayı değiştirmeyi açar. Reklam içerik sınıfı PG kodda da verilir. Düğmelerde küçük "oynat" işareti reklam açılacağını gösterir.
- **Web sürümünde reklam yok** (Kemal, 9 Aralık): aynı düğmeler reklamsız, hemen ödül verir; sınırlar aynı. Yardımcı köşesinde işaret yerine "+1". Onay formu ve "Gizlilik seçenekleri" yok.
- **Kimlikler:** geliştirmede ve web'de Google'ın test reklam birimi ve test uygulama kimliği; gerçek dört birim yalnız mağaza derlemesinde (`.env.magaza`, `npm run build:magaza`), gerçek uygulama kimliği yalnız Android mağaza paketinde (`bundleRelease`). `araclar/reklam-denetimi.mjs` iki derlemenin sonunda denetler (web'de gerçek kimlik yok; mağazada dört gerçek birim var, test kimliği ve onay deneme ayarı yok).
- **Açık (Kemal):** AB onayını reddeden oyuncuda düğmenin davranışı (öneri: reklam gelmezse düğme görünmez, ödül reklamsız verilmez); `tagForUnderAgeOfConsent` hukuki kontrolde, kodda verilmedi. Gerçek telefonda denenmedi.

### 0.80 Android paketi: Capacitor (14 Aralık 2026; öneri, `ajans/play-paketi`)

- **Yöntem Capacitor** (TWA değil): ödüllü reklam AdMob ile (0.79) yerel reklam kütüphanesi ister, TWA'da çalışmaz. Oyunun mağaza derlemesi (`npm run build:magaza`; deneme girişi ve `?denetim` kapısı yok) paketin içine girer, internetsiz açılır. Capacitor 9 (reklam eklentisi `@capacitor-community/admob` 9.x onu istiyor).
- Paket adı `company.kems.dklite`, sürüm 1.0.0 (1); dikey, tam ekran (durum ve gezinme çubuğu gizli), ikon ve mor açılış ekranı web bildirgesinden. Telefondaki ad "DK Lite", mağaza adı "Dondurmacı Kızlar Lite" (0.71).
- Paket GitHub'daki "Android paketi" iş akışıyla üretilir; Play App Signing, yükleme anahtarı GitHub Secrets'ta (ajans görmez). Reklam kodu ve manifestteki AdMob kimliği ayrı PR. Ayrıntı `docs/magaza/android-paketi.md`.

### 0.79 Para modeli: ödüllü reklam, dört ödül; veri sorumlusu (Kemal, 14 Aralık 2026; öneri, `ajans/admob-hazirlik`)

- **Para modeli** (önceden "yayın döneminde" diye açıktı): oyun ücretsiz; **yalnız isteğe bağlı ödüllü reklam**, zorunlu reklam yok; ağ AdMob (hesap kuruldu, 14 Aralık: bireysel hesap, uygulama "Dondurmacı Kızlar Lite" ve dört ödüllü reklam birimi; kimlikler `docs/magaza/admob-adimlari.md` → "AdMob kimlikleri"; ödeme profili tamamlandı, hesap onaylandı, 15 Aralık; geliştirmede ve web'de Google'ın test birimleri, gerçek kimlikler yalnız mağaza paketinde); 13 yaş ve üstü; web'de reklam yok, ödül reklamsız; kapalı teste ödüllü reklamlı sürüm.
- **Dört ödül, dört ayrı reklam** (Kemal: "hepsini kazanabilsin, hepsi için izleyebilsin"): **1 yardımcı**, **para**, **1 can**, **ikinci şans: hamle bitince +5 hamle** (5 onaylı). Oyuncu dördünü de ayrı ayrı alabilir. İlk taslaktaki "günlük ödülü ikiye katla" ve "ek ipucu / geri al" kalktı; Günlük Ödül penceresi aynı.
- **Sınırlar DENEME** (ajansın önerisi; Kemal onaylayınca kesinleşir; gerekçeler `docs/magaza/admob-adimlari.md` → "Ödüller"): yardımcı günde 3, arada 5 dk; para 25 (günlük ödülün parası kadar), günde 3, arada 5 dk; can günde 3, arada 15 dk (can dolum süresi), yalnız can 5'in altındayken; +5 hamle bölümde 1 kez, günde 5, bekleme yok.
- **Reklam içerik sınıfı PG**; **app-ads.txt** kems.company'nin kökünde (Kems-Ajans deposunda `site/kems-company/app-ads.txt`; satır geldi, 14 Aralık; AdMob → Uygulamalar → app-ads.txt sekmesinde görünür).
- **Veri sorumlusu:** "H. Kemal Gündoğdu (Kems Company) · contact@kems.company" (destek e-postası da aynı; Kems Company kayıtlı şirket değil, Kemal bireysel geliştirici: düzeltme, 14 Aralık). Oyundaki gizlilik, koşullar ve KVKK metinlerinde (`src/veri/hukuki.json`) ve herkese açık sayfalarda yer tutucunun yerine geçti; reklamlı taslaklarda da. Hukuki kontrol hâlâ bekliyor.
- Oyunda reklam kodu yok; bu adım yalnız belge ve hukuki metindeki tek satır. Reklam kodu ayrı PR (paketleme yönteminden sonra).

### 0.78 Gizli deneme girişi iki aşamalı; mağaza derlemesinde yok (Kemal, 13 Aralık 2026; öneri, `ajans/deneme-kodu-iki-asama`)

- Kemal'in isteği (13 Aralık soru turu): "7 kere falan basmak istemiyorum. Bulması 2 aşamalı olsun: ayarlardan bir yere girelim, onun içinde bir butona basınca şifre alanı gelsin, orada da basit bir şifre olsun." Kod **komuta** (Kemal; önceki 4 haneli kodun yerine). 0.59'daki 7 dokunuş kalktı.
- **Akış:** Ayarlar → Hakkında → **Sürüm 1.0** satırı (yanında küçük ok) → **Sürüm** sayfası (sürüm ve "Deneme kodu" düğmesi) → düğmeye basınca kod alanı ve "Aç". Doğru kodda Ayarlar'a dönülür, "Deneme modu açık · Kapat" ve "Deneme tarihi" satırları görünür (0.59, 0.63 aynı). **Yanlış kodda alan sessizce kapanır**, düğme geri gelir; "Kod yanlış." yazısı kalktı. Büyük-küçük harf önemsiz. Deneme modu açıkken Sürüm sayfasında düğme yerine "Deneme modu açık · Kapat".
- **Mağaza derlemesinde giriş yok** (Kemal, 10 Aralık 2026; 0.75): derleme değişkeni `VITE_DENEME_GIRISI=kapali` (`.env.magaza`, `npm run build:magaza`). O pakette Sürüm satırı düz yazı, Sürüm sayfası yok, telefonda kayıtlı deneme modu açılmaz; kod ve girişin parçaları pakete girmez, `araclar/deneme-denetimi.mjs` derlemenin sonunda bunu denetler. Web deneme sürümü (GitHub Pages, `npm run build`) girişi taşır. Ayrıntı ve başka oyuna taşıma: `docs/deneme-girisi.md`.
- **Gerçek bir kilit değil:** kod kaynakta ve web sürümünün dosyalarında düz yazıyla okunabilir; yalnız yanlışlıkla açılmasın diye.
- Görüntüler (390×844): `docs/ekran/deneme-girisi/`. Gerçek telefonda denenmedi.

### 0.77 Bant hızı zorluk eğrisinde: kolay bölümde hızlı, zorlaştıkça yavaş (Kemal, 10 Aralık 2026; öneri, `ajans/bant-hizi-zorluk`)

- **Karar (Kemal, 10 Aralık):** "Hız da zorluğa girsin. Bölüm bölüm bant hızını zorluk eğrisine göre ayarla (kolay bölümlerde hızlı, zorlaştıkça yavaş gibi)." Bu oyunda hızlı bant kolaylaştırır (müşterinin sabrı saniyeyle, bandın yolu turla; 0.75'teki deneme).
- **Eğri (ayar dosyası `bolumler.bantHizi.noktalar`; hepsi DENEME):** bant bugünkü hızın (tur 12 sn) katı olarak 1. bölümde **%120** (tur 10 sn), 150'de **%110**, 270'te **%100**, 600'de **%95** (tur 12,6 sn). Aradaki bölümler düz çizgiyle geçer; bölümden bölüme sıçrama yok. Noktalar zorluk dilimlerinden (sabır ve yeni öğe dilimleri 151, 271, 391, 511). 10'luk dalganın zor, rahat, çok zor bölümlerine ayrıca hız farkı yok.
- **Sürekli Mod** son bölümün hızını alır (%95; sabır gibi). **Günlük Bölüm, etkinlik bölümleri, 0. bölüm** değişmedi (%100).
- **Turla sayılanlar aynı:** erime, yarım puan, çabuk bozulan top, kilitli bant yeri, yön değişimi bantla birlikte hızlanır ya da yavaşlar; tur sayıları değişmedi.
- **Ölçüm (bot, bilgisayarda; #104'ün 30 bölümü ve tohumları, ayar başına 90 oyun, dört ayar):** bugünkü sabit hız ile seçilen eğri: toplam 66 → 66 / 90; erken 28 → 29 / 30 (kaçan müşteri 1,1 → 0,7; kazanılan bölüm 141 → 124 sn); orta 23 → 25 / 30 (kaçan 1,5 → 1,5); geç 15 → 12 / 30 (kaçan 1,8 → 2,1; 510–598 grubu 5 → 3 / 15). Zorluk baştan alınıp sona kondu, toplam aynı. Ölçümün oynaması büyük (aynı ayar iki ölçümde 61 ve 66 / 90). Denenen öbür eğriler (%120 → %90, %115 → %95) ve tablo: `docs/denemeler/bant-hizi-zorluk-2026-12-10.md`.
- Ekranın görünüşü değişmedi; yalnız bant ilk bölümlerde biraz hızlı, ileri bölümlerde biraz yavaş döner. Görüntüler (390×844): `docs/ekran/bant-hizi-zorluk/`. Gerçek telefonda denenmedi; 511–600 ağır gelirse ilk ayarlanacak sayı son noktanın katı (0,95).

### 0.76 Tek tip "Düzada" yazımı ve marka imzası (Kemal, 10 Aralık 2026; öneri, `ajans/duzada-yazim`)

- **Karar (Kemal, 10 Aralık; tescil yerine önceki kullanım kanıtı):** her yerde aynı yazım **Düzada** (ü, D büyük); İngilizce alanlarda da. İmza satırı Kemal'in metni, harfiyen: TR "Düzada, bir Kems Company markasıdır." / EN "Düzada is a Kems Company brand."
- **Şart (Kemal, 10 Aralık düzeltmesi):** imza yalnız Düzada adının geçtiği ekrana ya da metne konur; Düzada geçmiyorsa eklenmez. Yazım düzeltmesi her yerde geçerli.
- **Nereye:** mağaza taslağında uzun açıklamaların sonu (ikisinde de "Düzada" geçiyor). Ayarlar → Hakkında ve hukuki metinler (gizlilik, koşullar, KVKK, lisanslar) Düzada'yı anmıyor; imza konmadı. Kısa açıklamada Düzada geçmiyor (ayrıca 78/80 harf); imza konmadı.
- **Taramada:** depoda farklı yazım yalnız dosya yolu olarak var (`03-duzada-kunyesi.md`, `duzada-duraklari`); yol olduğu için değişmedi. Oyun içi kanon metinlerine dokunulmadı.

### 0.75 Sabır 511'den sonra 75 sn; kapalı test cevapları; destek e-postası contact@kems.company (Kemal, 10 Aralık 2026; öneri, `ajans/kemal-10-aralik`)

- **Sabır (Kemal, 10 Aralık; KKM Onay bekleyenler):** 511. bölümden sonra ve Sürekli Mod'da müşterinin sabrı **70 → 75 sn** (`bolumler.sabir.dilimler`, 511 dilimi). Öbür dilimler aynı: 1–150: 90 · 151–270: 85 · 271–390: 80 · 391–510: 75 · 511'den ve Sürekli Mod: **75**. 75 DENEME (ilk dilim 90 onaylı). Aceleci müşteri bunun 0,6 katı (45 sn). Günlük Bölüm ve etkinlik bölümleri 90 (aynı).
- **Dizilim değişmedi:** sabır bölüm kurmaya girmez; 600 bölümün ve Sürekli Mod'un dizilimi, kazanma yolu bulunarak kurulması aynı. Kayıt etkilenmez.
- **Zamanlı oto-oyuncu (bilgisayarda, tarayıcıda gerçek oyun; sabır, bozulma "2 tur", yön değiştiren bant dahil):** 0,7 saniyede bir dokunur, istenen topu seçer, işe yarar dokunuş yoksa istenen topa en yakın sütunu kazar; yardımcı kullanmaz, galibiyet serisi yok. Saat hızlandırılmış; aynı bölüm iki sürümde aynı rastgelelikle oynandı (yalnız sabır farklı). Her bölüm 3 kez. 70 → 75: **511–540 %61 → %67 · 541–570 %58 → %60 · 571–600 %43 → %59 · Sürekli Mod (aşama 1–30) %23 → %30.** Karşılaştırma için 481–510 (sabır 75, değişmedi) iki sürümde de %76. 511–600'de botun hiç kazanamadığı bölüm 27 → 16 (90 bölümden). Kaybedilenlerin çoğu yine "müşteriler gitti"; birkaçı "top kalmadı". 511'den sonrası 481–510'dan hâlâ biraz zor (testere dişi ve yeni öğeler duruyor). Bot kaba; sayılar yönü gösterir, ölçüsü değil.
- **Kapalı test (Kemal, 10 Aralık; `docs/magaza/kapali-test.md`):** Play hesabı yeni kişisel hesap (12 kişi, 14 gün kesintisiz kuralı geçerli). Gizli deneme anahtarı (0.59) **kapalı test sürümünde de olmaz**: Play'e giden her paket anahtarsız; anahtar yalnız web deneme sürümünde kalır. Bugün paketleme yok, kod değişmedi; paketleme işiyle birlikte yapılır. Geri bildirim: destek e-postası ve Play'in özel geri bildirimi (Google Formu yok). Belgedeki üç açık soru kapandı.
- **Bant hızı:** zorluğa etkisi ayrı denemede ölçüldü (Kemal, 10 Aralık; `docs/denemeler/bant-hizi-2026-12-10.md`; 7. bölüm). Hızlı bant kolaylaştırıyor; karar Kemal'in.
- **Destek e-postası kurumsal adres (Kemal, 10 Aralık):** Kems Company'nin postası açıldı; Ayarlar → Hakkında → Destek satırı, oyundaki ve herkese açık sayfalardaki gizlilik, kullanım koşulları ve KVKK metinleri, mağaza ve kapalı test belgeleri artık **contact@kems.company** (8 Aralık'taki kişisel adresin yerine; kişisel adres oyunda ve belgelerde kalmadı). Veri sorumlusu yine `[Kemal: veri sorumlusu]`.
- Ekran değişmedi; yalnız 511'den sonra ve Sürekli Mod'da sabır çubuğu daha yavaş azalır. Gerçek telefonda denenmedi.

### 0.74 Müşteri sayısı en çok 20; zorluk yeni öğelerden ve hızdan (Kemal, 8 Aralık 2026; öneri, `ajans/musteri-sayisi`)

- Kemal (8 Aralık; 9 Aralık "uygula"; telefon turu beklenmeden): **"İleri bölümlerde 22–28 müşteri fazla; çoğu bölümde daha az, en çok 20 ve nadiren; zorluk yeni öğeler ve hızdan gelsin."**
- **Ölçüm (önce):** 31. bölümden sonra neredeyse her bölüm 20'nin üstündeydi: 31–390 normal bölüm 22, zor 24, çok zor 25; 391–600'de lokasyon dalgasıyla 19–25, zor ve çok zorda 26–28. 600 bölümün 555'i 20'nin üstünde, ortalama 22,4. Sürekli Mod 24–28, Günlük Bölüm 15, etkinlik bölümleri 15–19 (bunlar zaten 20'nin altında).
- **Yeni kural (ayar dosyası `bolumler`; sayılar DENEME):**
  - `musteriEnCok` = **20**: hiçbir bölümde 20 geçilmez (zor ve çok zor eklemesinden sonra da, etkinlik bölümleri dahil).
  - 11–390: normal bölüm en çok **17** (`kural.musteri.enCok` 22 → 17); zor 19, çok zor (sandıklı) **20**. Rahat bölüm 17.
  - 391–600 (testere dişi, 0.52): lokasyonun başı **13**, sonu **15** (19 / 22'den); her lokasyonda 1 artış 511'e kadar sürer (0.60), sonra 16 → 18'de durur. Zor ve çok zor üstüne biner, 20'yi geçmez.
  - **20 seyrek:** 600 bölümün 55'i (%9): 31–390'da yalnız çok zor (sandıklı) bölümler, 451'den sonra çok zor bölümler ve lokasyonun son zor bölümü. Bölümlerin %91'i 20'nin altında, ortalama 17,1. 1–18 aynı.
- **Zorluk nereden (var olan öğeler; yeni öğe yok; sayılar DENEME):**
  - **Hız, sabır:** müşterinin bekleme süresi (`bolumler.sabir`) 1–150: 90 sn (değişmedi) · 151–270: 85 · 271–390: 80 · 391–510: 75 · 511'den ve Sürekli Mod: 70 (10 Aralık'ta 75, 0.75). Aceleci müşteri bunun 0,6 katı (değişmedi). Günlük Bölüm ve etkinlik bölümleri 90.
  - **Yeni öğelerin sıklığı** (`yeniOgeler.*.dilimler`; aynı dilimler: 151, 271, 391, 511): buzlu top 0,12 → 0,14 → 0,16 → 0,18 → 0,20; gizli top 0,15 → 0,17 → 0,19 → 0,21 → 0,23; aceleci müşteri 0,20 → 0,23 → 0,26 → 0,29 → 0,32. 151'den önce oranlar aynı.
  - **Bant yeri:** 121'den normal bölümde bant 8 → **7** (`kural.bantYeri`); 391–600'de lokasyon başı 9 → **8**, sonu 8 → **7**. Zor ve çok zorun alt sınırı aynı (6).
  - **Bant hızı değişmedi.** Bu oyunda bant hızlanınca top müşteriye daha çabuk gider, bölüm kolaylaşır; erime ve yön değişimi de turla sayıldığından birlikte hızlanır. Hız isteğini "müşteri daha kısa bekler" olarak uyguladık. Bant hızı ayrıca istenirse Kemal'e soru (7. bölüm).
- **Dizilim:** müşteri sayısı değişen her bölümün dizilimi (sütunlar, saklı sıra, istekler) değişir; bu kaçınılmaz (top sayısı müşteriden gelir). 600 bölümün **582'si değişti**, **1–18 birebir aynı**. Tohumlar ve kurma yolu aynı; 0. öğretici, Günlük Bölüm, etkinlik bölümleri aynı. Süren Sürekli Mod serisinin sıradaki aşamaları yeni sayılarla kurulur. Kayıt (açılan bölümler, yıldızlar) etkilenmez.
- **Ölçüm (sonra, bilgisayarda):**
  - Bölüm kurma: 600 bölümün hepsi kazanma yolu bulunarak kuruluyor (en çok 8 deneme, en uzun 0,9 sn; önce 12 deneme, 1,3 sn). Sürekli Mod 90 aşama (3 seri × 30): hepsi kuruldu, hiçbiri kolaylaşmadı; müşteri 17–20.
  - **Zaman yok, yalnız dizilim (açgözlü bot):** her bölüm 20 kez, hamlelerin %20'si rastgele; sabır, erime, bant hızı oynamaz. Ölçtüğü: bant ve sütun sırasının zorluğu. 31–600 kazanma önce %26, sonra %35: müşteri azalınca dizilim biraz kolaylaştı; bant 1 yer daralınca farkın bir kısmı kapandı. Testere dişi yerinde: rahat %45 > normal %37 > zor %23 ≈ çok zor %20 (önce 29 / 29 / 16 / 8). 391–600'de lokasyonun 1–10. bölümleri %49, 11–30. bölümleri %37 (önce 33 / 29 / 22). Lokasyon lokasyon tablo PR'da.
  - **Zamanlı oto-oyuncu (tarayıcıda, sabır ve bozulma dahil):** 40 bölüm (her lokasyonun 10. bölümü, çok zor, ve 18. bölümü, normal), her biri bir kez; oto-oyuncu 0,7 saniyede bir dokunur, istenen topu seçer, bozulma "2 tur". Kazandığı: önce 25 / 40, sonra 21 / 40. Bölgelere göre: 1–150 önce 6 / 10, sonra 9 / 10; 151–390 önce 11 / 16, sonra 8 / 16; 391–600 önce 8 / 14, sonra 4 / 14. Normal bölümler önce 18 / 20, sonra 14 / 20; çok zor bölümler ikisinde de 7 / 20. Yani zorluk baştan alınıp ileriye taşındı: ilk lokasyonlar biraz kolaylaştı, 511'den sonra (sabır 70 sn) bot normal bölümleri de kaybetti. Kaybedilenlerin hepsi müşterilerin sabrı bitip gitmesiyle; "Bant doldu" ve "Top kalmadı" hiç olmadı. Bot kaba ve her bölümü bir kez oynadı; sayılar zorluğun yönünü gösterir, ölçüsü değil. 511'den sonrası telefonda ağır gelirse ilk ayarlanacak sayı sabır (70). Kemal 10 Aralık'ta 75 yaptı (0.75).
- Ekran değişmedi; üst şeritteki "Müşteri 0 / 20" sayısı küçüldü. Görüntüler (390×844, önce / sonra): `docs/ekran/musteri-sayisi/`. Ekran denetimi 728 durum, sorun 0. Gerçek telefonda denenmedi.

### 0.73 2027'nin 1. çeyrek pulları oyunda (Kemal, 9 Aralık 2026; öneri, `ajans/pullar-2027-q1`)

- Kemal 9 Aralık 2026'da İllüstratör'ün 2027 1. çeyrek pullarını onayladı ("beğendi, kullanılsın"): **Ocak, Şubat, Mart 2027 ve 1. çeyreğin büyük pulu.** Çerçeveleri onaylı Ekim pulununkiyle aynı. Pulların adı yok; dosya adlarındaki konu sözcükleri yalnız çalışma etiketi.
- Görseller `public/pullar/2027-01.webp`, `2027-02.webp`, `2027-03.webp`, `2027-Q1.webp`; kayıt `src/pul/pullar.ts`. İşlem Ekim–Aralık pullarındakinin aynısı: kenardaki bej zemin saydam (yalnız kenara değen bej; pulun içindeki açık renkler olduğu gibi), pul kenarına kırpıldı, küçültüldü (aylık 250×300, büyük 330×400), webp. Çizim değişmedi. Lisans: `docs/lisanslar.md` → Pullar.
- Ekranda: Albüm → Pullar'da Ocak–Mart 2027 artık boş çerçeve değil, kazanılınca gerçek pul; kazanılmamışken siluet. Günlük Bölüm takviminin altındaki "ayın pulu" kutusu ve "Ayın pulu!" / "Büyük pul!" pencereleri bu pulları gösterir. **Nisan–Eylül 2027 pulları henüz yok** (boş çerçeve).
- Ekran denetimine üç durum: "album-pul-q1" (31 Mart 2027, çeyrek tam), "pul-odul-ocak" (31 Ocak 2027, son gün kazanılınca Ocak pulu), "pul-odul-buyuk-q1" (31 Mart 2027, Mart pulu ve büyük pul). Görüntüler (deneme modunda Ayarlar → Deneme tarihi ile; 390×844 ve 360×640): `docs/ekran/pullar-2027-q1/`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.72 Giriş ekranında kar süsü kalktı; arka plan kışa, Kabotaj ve Hıdırellez'e göre döner (Kemal, 9 Aralık 2026; öneri, `ajans/kar-ve-etkinlik-arka-plan`)

- **Kar süsü kalktı:** Kemal, logonun yanındaki gri Aralık süsünün kar tanesine benzemediğini söyledi; kaldırılsın. Giriş ekranında ayın süsü `kar` olan aylarda (Aralık, Ocak, Şubat; ayar dosyası `takvim.aylar`) logonun yanında süs görünmez. Ay temasının öbür parçaları aynı: oyun ekranının zemin deseni ve süs dizisi, tente, etkinlik bölümleri. Kar şekli Sürek geleneği etkinliğinin düğmesinde ve penceresinde (Aralık) ve kış aylarının oyun ekranı deseninde durduğu için kodu silinmedi; yalnız giriş ekranında gösterilmiyor.
- **Öbür aylarda logonun yanındaki süs (dokunulmadı):** Mart–Nisan sis bantları (`sis`), Mayıs çiçek (`cicek`), Haziran–Ağustos güneş ve dalga (`gunes`), Eylül–Kasım yaprak (`yaprak`). Mağazadan bir etkinlik teması seçilmişse giriş ekranında o temanın süsü görünür (yıldız, kalp, çiçek, şeker, balon, bayrak, güneş, üzüm, zeytin); Sürek geleneği temasında (kar) görünmez.
- **Arka planın dönüşü, Kemal'in kararı:** önce "etkinliklere göre"; ajansın etkinlik tablosunu (Hıdırellez ve Kabotaj C, öbür 17 etkinlik D) görünce kesin kural (Kemal, 9 Aralık 2026): **"Kış ayları D, gerisi A, Kabotaj/Hıdırellez C".** Etkinlik tablosu kalktı; yerine sade kural, sırayla:
  1. adreste `?arkaPlan=a|c|d` varsa o (deneme için),
  2. o gün Kabotaj Bayramı ya da Hıdırellez etkinliği açıksa (`etkinlikBul`; etkinlik düğmesinin göründüğü günler) **C** (dalga),
  3. Aralık, Ocak, Şubat ise **D** (düz),
  4. geri kalan her gün **A** (öbür etkinlik günleri dahil).
- Kural tek yerde: `src/arkaPlan.ts` → `arkaPlanSec`. DENEME işareti kalktı (Kemal karar verdi).
- Sonuç: Aralık–Şubat D; Hıdırellez (5–6 Mayıs) ve Kabotaj (29 Haziran – 3 Temmuz) çevresinde C; yılın geri kalanı A.
- **Etkinlik düğmesindeki kar simgesi** (Sürek geleneği, Aralık): Kemal, 9 Aralık 2026: **"Kalsın".** Düğmede ve penceresinde kar şekli duruyor; giriş ekranında logonun yanında yine görünmez.
- Ekran denetimine giriş ekranının dört tarihli durumu eklendi: "giris-etkinlik-kabotaj" (1 Temmuz 2027, C), "giris-etkinlik-hidirellez" (6 Mayıs 2027, C), "giris-kis-ocak" (20 Ocak 2027, D), "giris-mart" (10 Mart 2027, A; o gün öbür bir etkinlik açık). Giriş ekranının bütün durumları iki telefon boyunda ve iki dilde temiz. Görüntüler (390×844; önce Aralık, sonra Aralık, 20 Ocak, 10 Mart, Kabotaj, Hıdırellez): `docs/ekran/kar-ve-etkinlik-arka-plan/`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.71 Mağaza adı (taslak, Kemal 9 Aralık 2026; öneri, `ajans/kemal-9-aralik-kararlar`)

*(23 Aralık 2026'da kesinleşti ve değişti: 1.12.)*

- Kemal: "Türkçede **Dondurmacı Kızlar Lite**, İngilizcede **DK Lite Ice Cream Puzzle** olabilir mi?" Olabilir: Google
  Play'de her dilin mağaza sayfasına ayrı uygulama adı yazılır; sınır 30 harf, bu adlar 22 ve 24 harf.
- **Taslak:** mağaza açıklama taslağındaki (`docs/magaza/aciklama-taslak.md`) Türkçe ve İngilizce "Uygulama adı"
  satırları bu adlarla güncellendi; "TASLAK · Kemal onaylayacak" notu duruyor. Mağazaya girilmedi.
- **Play'de aynı ad var mı aranmadı; yayından önce aranır.** App Store'daki ad ayrıca bakılır (yayın döneminde).
- **Oyunun içi değişmedi:** oyundaki ad "DK Lite" (0.64), giriş ekranındaki logo ve bütün oyun yazıları aynı; kod
  değişmedi.

### 0.70 Galibiyet serisi afişi kısaldı ve bandın içine taşındı; ana sayfa arka planı: varsayılan A, C (çapasız) ve D yedek (Kemal, 9 Aralık 2026; öneri, `ajans/afis-ve-arka-plan`)

- **Galibiyet serisi afişi** (0.34): Kemal, "Afiş daha kısa görünsün ve balonların üstüne binmesin." Afiş eskiden bölüm başında 3,2 saniye üst şeridin hemen altında duruyordu; küçük telefonda (360×640) ilk müşterilerin sipariş balonlarını kapatıyordu. Artık bandın içindeki boşluğun (dükkân resminin) ortasında çıkar: müşteriler ve balonları her ekran boyunda bandın üstünde kaldığından afiş onlara binmez. Dar ekranda alt satır " · " işaretinden ikiye bölünür. Süre 1,8 saniye (`SERI_AFISI_MS`, **DENEME**: onaysız; kesin süre Kemal'in). Afişin yazısı ve verdiği yardım aynı. Ölçüm (bilgisayarda): önce iki telefon boyunda da 2–3 balonun üstüne biniyordu (müşterilerin gelişine göre); ekran denetiminin yeni "oyun-seri-afisi" durumu bunu yakalıyor; sonra hiçbir balona binmiyor (320×568, 412×915, 768×1024, yatay 844×390 ve 1280×720'de de). Görüntüler: `docs/ekran/seri-afisi/`.
- **Ana sayfa arka planı, Kemal'in kararı** (9 Aralık 2026): "C'den çapayı kaldırsın. A ve D çok güzel. Üçünü de (A, C-çapasız, D) kullanabiliriz, yedekli dursun."
  - **Varsayılan A:** oyun adres eki olmadan açılınca giriş ekranında A (sade, ince nokta dokusu, düz sarı "Lite" rozeti).
  - **C ve D yedek, oyunda kalır:** adresin sonuna `?arkaPlan=c` ya da `?arkaPlan=d` (A için `?arkaPlan=a`) yazılınca giriş ekranı o arka planla açılır. Üç seçenek kodda tek yerde listelenir (`src/arkaPlan.ts`, `ARKA_PLANLAR`); ileride arka planların dönüşü (ör. aya ya da etkinliğe göre) kararlaşırsa tek satırla bağlanır. Dönüş kurulmadı; açık soru 7. bölümde.
  - **C çapasız:** çapa motifi tamamen çıktı; yalnız dalga çizgileri kaldı. Boşluk kalmasın diye her ikinci dalga sırası yarım dalga kaydırıldı; dalgalar ekranı düzenli aralıkla doldurur. C'nin ince sarı çizgili "Lite" etiketi aynı.
  - **B (dondurma ve kepçe) kalktı:** deseni, stili ve görüntüleri silindi.
  - **Eski filigranlı giriş zemini kalktı:** giriş ekranında artık kullanılmıyor; eski eğik "Lite" stili de silindi. Bölümler ekranının ve oyun ekranının desenli zemini bu işin dışında, aynı.
- **Desenlerin belirginliği** (0.68'in devamı; Kemal, "Ben bir fark göremiyorum."): taslakların desenleri çok soluktu (desen/zemin kontrastı ~1,2). Saydamlık %7–8'den %18–22'ye, çizgi 1,5 px'ten 2–2,4 px'e çıktı; A'nın noktaları büyüdü. Düğmelerin olduğu bölgede desen/zemin kontrastı A 1,88, C 1,72–1,79 (çapalı hâliyle ölçüldü; çapasız C'nin dalgaları aynı renk ve kalınlıkta). Krem düğme ile çevresindeki zemin 8,0–9,7. Ölçüm: `docs/ekran/ana-sayfa-arka-plan-2/olcum.txt`.
- **D, desensiz düz:** yalnız aynı ışıklı mor gradyan, filigran yok; "Lite" A'daki düz sarı rozet. Mevsim süsü (ör. Aralık'taki kar tanesi) arka plan değil, ay temasının parçası; üç arka planda da aynı durur.
- Yan yana karşılaştırma (A, C çapasız, D): `docs/ekran/ana-sayfa-arka-plan-2/karsilastirma.png`; tek tek görüntüler aynı klasörde (390×844, 360×640). Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.69 Günlük Ödül her girişte; kazanınca sevinen kız kalktı (Kemal, 8 Aralık 2026 soru turu; öneri, `ajans/odul-ve-kutlama`)

**29 Aralık 2026, Kemal (1.27): Günlük Ödül günde bir kez kendiliğinden açılır; aşağıdaki "her dönüşte" kuralı geçersiz.**

- **Günlük Ödül** (0.65'teki ✕ maddesinin tamamlayıcısı): ✕ ya da pencerenin dışına dokunarak kapatılsa da ödül alınana kadar giriş ekranına her dönüşte yeniden açılır. Önceden bölümden girişe dönünce açılıyor, Bölümler açılıp kapanınca açılmıyordu; artık Bölümler'den girişe dönüş de (köşedeki geri düğmesi ya da telefonun geri tuşu) bir giriş sayılır. Oyun yeniden açılınca da açılır (değişmedi). "Al"a basıldıktan sonra o gün bir daha kendiliğinden açılmaz. Albüm, Mağaza, Ayarlar gibi giriş ekranının üstünde açılan pencereler kapanınca açılmaz (giriş ekranından çıkılmadı). Ödülün kendisi, akışı ve 7 günlük sıra aynı.
- **Kazanınca sevinen kız kalktı:** bölüm kazanma penceresinin sol üstündeki sevinen dondurmacı görseli ve sallanma hareketi çıktı. Kutlama olarak zaten var olan yıldızlar (teker teker parlayarak gelir) ve konfeti kalır; yeni görsel eklenmedi. Kazanma titreşimi ve sesi (0.65, 0.66) aynı. Görsel dosyası (`public/gorseller/tezgah/dondurmaci-seviniyor.webp`) artık kullanılmadığı için silindi; `docs/lisanslar.md`'deki satırı kaldırıldı, kaynağı kostüm satırının notunda duruyor. 2. bölümdeki "fişin üstünde sevinen dondurmacı" satırı bu kararla geçersiz.
- Bilgisayarda tarayıcıda telefon boyunda (390×844, 360×640) denendi; gerçek telefonda denenmedi. Görüntüler: `docs/ekran/odul-ve-kutlama/`.

### 0.68 Ana sayfanın arka planı: üç taslak (Kemal, 8 Aralık 2026; öneri, `ajans/ana-sayfa-arka-plan`)

- Kemal (8 Aralık): "Bordo gibi bir renk sanırım o ya da koyu pembe, onunla ilgili bir sorun yok ama filigranlar falan çok kötü, Lite yazısı özensiz." Seçtiği yol: ajans kodla 2–3 taslak hazırlar, Kemal seçer.
- Zemin rengi dokunulmadı (0.23'teki ışıklı mor). Bugünkü desen (külah, yıldız, nokta) giriş ekranında yalnız bir kez, sol üstte görünüyordu (tekrar etmiyordu); taslaklarda desen düzenli tekrar eder.
- **A, sade:** çok ince nokta dokusu, şekil yok. "Lite" düz sarı rozet.
- **B, dondurma ve kepçe:** ince çizgiyle külah ve kepçe, seyrek, çapraz düzenle tekrar eder; çok soluk. "Lite" A'daki gibi.
- **C, dalga ve çapa:** yatay ince dalga çizgileri, aralarında seyrek çapa (liman). "Lite" koyu mor zeminde ince sarı çizgili etiket, sarı yazı.
- "Lite" yazısı aynı (yeni logo, yeni ad yok). İşçilik: eğiklik kalktı; yazı rozetin tam ortasında (iç boşluk eşit), harf aralığı düzenli, kalın kahve hat yerine ince mor hat, keskin kenar.
- Kontrast (WCAG oranı): "Lite" A/B mor yazı sarı rozet 7,5; C sarı yazı koyu etiket en kötü yerde 6,7 (ikisi de 4,5 sınırının üstünde). Desen çizgisinin zemine karşıtlığı 1,09–1,23 (bugünkü desen 1,12–1,26), yani daha soluk. Düğmeler değişmedi: krem düğmede mor yazı 11,2; krem düğme ile çevresindeki en açık zemin 5,5–6,0 (bugün 6,4).
- Deneme anahtarı: adresin sonuna `?arkaPlan=a|b|c` (`src/arkaPlan.ts`); yazılmazsa bugünkü hâl. Kemal seçince o varsayılan olur, anahtar ve öbür taslaklar silinir. Bölümler ekranı ve oyun ekranının zemini bu işin dışında.
- Görüntüler (390×844, 360×640) ve yan yana karşılaştırma: `docs/ekran/ana-sayfa-arka-plan/karsilastirma.png`. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.67 Nasıl oynanır ve mağaza hazırlığı (Mesai Modu, 8 Aralık 2026; öneri, `ajans/magaza-hazirligi`)

- Çıkış tablosunun (`docs/cikis-hazirlik.json`) Kemal kararı gerektirmeyen "yarım / yok" maddeleri. Kemal'in kararı olanlara (ses kaynağı, veri sorumlusu, destek e-postası, emeği geçenler, hukuki kontrol, renk körlüğü, yakınlaştırma) dokunulmadı.
- **Nasıl oynanır** (0.18 ve 0.19'da "yayına yakın" diye ertelenen gösterim): Ayarlar'da Hakkında'nın üstünde tek satır; açılınca Hakkında gibi alt sayfa (köşede geri ve ✕; telefonun geri tuşu Ayarlar'a döner). Üstte üç dondurma topu (var olan ürün çizimleri), altında numaralı 5 kısa madde: müşteriler ve balon; sütuna dokununca en üstteki top banda gider; bant döner, müşteri istediğini alır, kimsenin istemediği top puan götürür; uzun kalan top bozulur, geç alınan yarım puan, bozulma Ayarlar'dan; bütün müşteriler karşılanınca bölüm biter, yıldızlar puan, hamle ve boşa giden topa göre, bant dolar ya da müşteriler giderse 1 can gider. Kurallar bu belgedeki kararlardan (0.8, 0.9, 0.26, 0.37); kurgu yok. Türkçe ve İngilizce; yazı boyu "Büyük"te büyür. 0. öğretici bölüm aynı.
- **Mağaza taslakları** (oyuna girmez; `docs/magaza/`, hepsi "TASLAK · Kemal onaylayacak"): `veri-guvenligi.md` (Google Play veri güvenliği ve App Store gizlilik etiketi cevapları: veri toplanmaz, reklam, hesap, satın alma yok; paketleme sonrası yeniden denetim uyarısı), `yas-derecelendirmesi.md` (IARC ve App Store yaş anketi cevapları), `aciklama-taslak.md` (kısa ve uzun açıklama, TR ve EN; alt başlık, anahtar kelimeler, kategori `[Kemal]`), `gorseller/` (oyunun gerçek ekranlarından mağaza boyutlu görüntüler: Play 1080×1920, App Store 6.7" 1290×2796 ve 6.5" 1242×2688; her boyutta 5'er, iki dilde; yazı ve çerçeve yok).
- **Lisanslar:** oyundaki liste `docs/lisanslar.md` ile karşılaştırıldı, eksik paket ya da yazı tipi yok; belgede kayıtsız kalan `dondurmaci-bas.webp` eklendi.
- **İngilizce:** derlemedeki çeviri denetimi ve koddaki görünür yazıların taranması: eksik bulunmadı (yeni 6 yazının İngilizcesi eklendi). Ekran denetimine 2 durum (Nasıl oynanır, normal ve büyük yazı).
- Oynanış değişmedi. Bilgisayarda tarayıcıda telefon boyunda denendi; gerçek telefonda denenmedi. Görüntüler: `docs/ekran/magaza-hazirligi/`.
- **16 Aralık 2026 güncellemesi** (Kemal; 0.96): Nasıl oynanır ilk açılışta bir kez kendiliğinden ve duraklatma menüsünden de açılır; maddeler kısaldı, 4. madde Bozulma'yı anlatır. Portekizce de var (0.84).
### 0.66 Titreşim: sipariş, bölüm kazanma; dokunma yok (Kemal, 8 Aralık 2026; öneri, `ajans/titresim-siparis`)

- Kemal (8 Aralık; Ajan Kolu iletti; "Titreşim desenleri onaylanıyor mu?" sorusunun cevabı): bir müşterinin siparişi **tamamen dolunca** kısa, tatmin edici, abartısız bir titreşim.
- **Desen:** 18 ms titreşim, 30 ms ara, 28 ms titreşim (toplam 76 ms; onaylı, DENEME değil). İkinci vuruşun biraz dolgun olması "tamam" hissi verir; çok kısası bazı telefonlarda hissedilmez, 100 ms'yi geçmek abartılı olur.
- **Ne zaman:** müşterinin istediği bütün toplar gelince, başının üstünde kalp çıktığı anda, bir kez. Kısmi teslimde (iki çeşit isteyen müşteriye tek topu gidince) titremez.
- Ayarlar → Titreşim'e bağlı (varsayılan **Açık**); "Animasyonları azalt" açıkken de çalışır.
- Web'de iPhone (Safari) titreşimi desteklemez; Android'de ve ileride telefon uygulamasında çalışır.
- Kemal'in ikinci cevabı (8 Aralık; Ajan Kolu iletti; 7. bölümdeki "dokunma ve kazanma titreşimleri kalsın mı?" sorusu): **sütuna dokunma titreşimsiz** (eski 15 ms kalktı); **bölüm kazanınca belirgin bir kutlama titreşimi**: 30 ms, 50 ms ara, 30 ms, 50 ms ara, 70 ms (toplam 230 ms; Cards Club'ın kazanma deseniyle aynı, abartısız; onaylı, DENEME değil). Bölüm kaybında titreşim yok. Sipariş titreşimi aynen kalır. Hepsi Ayarlar → Titreşim'e bağlı (varsayılan Açık), "Animasyonları azalt" açıkken de çalışır. Ayarlar'da Titreşim açılınca örnek olarak sipariş titreşimi çalar.
- Sahte titreşimle tarayıcıda denendi; gerçek telefonda denenmedi.

### 0.65 Çıkışa hazırlık: ayarlar, Hakkında, hukuki taslaklar, ses altyapısı (Kemal, 8 Aralık 2026; öneri, `ajans/cikis-hazirligi`)

- Kemal (8 Aralık; Ajan Kolu iletti): DK Lite ve Düzada Cards Club çıkışa hazırlanır. Kems Ajans'ın denetimi 31 maddeye baktı; durumlar `docs/cikis-hazirlik.json`'da (KKM oyun sayfası okur).
- **Ayarlar gruplu ve kompakt:** Ses (Müzik aç-kapa, Efektler aç-kapa, Ses seviyesi kaydırma çubuğu) · Titreşim (aç-kapa; altında küçük yazıyla "Web'de iPhone (Safari) titreşimi desteklemez") · Görünüm (Yazı boyu: Normal / Büyük; Animasyonları azalt: Sistem / Açık / Kapalı) · Bozulma (eskisi gibi) · Dil (Türkçe / English) · Hakkında. Tek ayarlı gruplarda başlık satırın adıdır (yer kazanır). İçerik pencerenin içinde kayar; başlık ve ✕ yerinde kalır. Tema ayarı yok: temalar Mağaza'da (0.39). Seçimler telefonda saklanır (`dk-lite-ayarlar`).
- **Sade menü (8 Aralık 2026, ikinci tur; Kemal: "çok etli"; öneri, `ajans/menu-sade`)** — aşağıdaki "gruplu" düzenin yerine geçer. Ayarlar'ın ilk ekranında yalnız üç satır: **Müzik**, **Efekt sesi**, **Titreşim**; her biri tek dokunuşla aç-kapa anahtar (kapalıyken krem, açıkken mor). Titreşim'in altında tek küçük satır: "Web'de iPhone (Safari) titreşimi desteklemez." Altında birer satır: **Görünüm** (alt sayfa: Yazı boyu, Animasyonları azalt), **Bozulma** (oyun ayarı; bugünkü yerinde, Görünüm ile Dil arasında; alt sayfada üç seçenek, satırda seçili olan küçük yazıyla), **Dil** (alt sayfa: Türkçe / English; satırda seçili dil). En altta **Hakkında** (en üstte Nasıl oynanır (0.67, ilk ekrandan buraya taşındı), sonra hukuki metinler, lisanslar). Alt sayfa en çok bir seviye (Hakkında'nın metin sayfaları ikinci seviye, eskisi gibi); köşede geri oku ve ✕, telefonun geri tuşu bir üst sayfaya döner. Görsel ağırlık azaldı: grup kutuları, kalın çerçeveler ve gölgeler yok; satırlar ince çizgiyle ayrılır; grup başlığı yok. Pencere 360×640'ta kaymadan sığar. **Ses seviyesi çubuğu kalktı:** ses dosyası olmadığı için ilk ekrandan çıktı, başka yere de konmadı; ayar kayıtta duruyor (varsayılan 100), **ses dosyaları gelince geri gelir.** Gizli deneme satırları (yalnız deneme modunda) Hakkında'nın üstünde.
- **Günlük Ödül penceresi kapanır** (8 Aralık 2026, `ajans/menu-sade`): köşede ✕ ve pencerenin dışına dokunma. Kapatınca ödül kaybolmaz: bugün alınmadığı için giriş ekranına bir sonraki dönüşte ya da oyun yeniden açılınca pencere yine açılır. Giriş ekranında ödülü elle açacak bir düğme ya da rozet yok (Kemal'e soru, 7. bölüm). Telefonun geri tuşu ✕ gibi pencereyi kapatır, ödülü vermez (`data-geri` işareti "Al"dan ✕'e taşındı). Ödülün kendisi ve akışı aynı.
- **Hakkında** (tek alt sayfa; köşede geri oku ve ✕): "Kems Company", Gizlilik politikası, Kullanım koşulları, KVKK aydınlatma metni, Lisanslar ve emeği geçenler, Destek e-postası, Sürüm 1.0. Gizli deneme anahtarı (0.59) Sürüm satırıyla Hakkında'ya geçti (13 Aralık'tan beri iki aşamalı: Sürüm satırı → Sürüm sayfası → "Deneme kodu", 0.78); "Deneme modu açık" ve "Deneme tarihi" satırları Ayarlar'ın altında kalır. Telefonun geri tuşu metin sayfasından Hakkında'ya, oradan Ayarlar'a döner.
- **Hukuki metinler TASLAK** (her birinin başında "TASLAK · hukuki kontrol bekliyor"): içerik yalnız oyunun gerçekten yaptığını anlatır (denetim: yalnız telefonda yerel kayıt; hesap, analitik, reklam, dış istek yok; GitHub Pages'in sunucu günlüğü notu). Veri sorumlusu `[Kemal: veri sorumlusu]` (şirket kurulmadı); destek e-postası contact@kems.company, Kems Company'nin kurumsal adresi (10 Aralık 2026, Kemal; 8 Aralık'taki kişisel adresin yerine; Hakkında'da dokununca e-posta açılır). Tek kaynak `src/veri/hukuki.json` (Türkçe ve İngilizce); oyunun içinde seçili dilde açılır, herkese açık sayfalar aynı dosyadan üretilir: `public/gizlilik.html`, `kosullar.html`, `kvkk.html` (yayında https://hkemal94.github.io/DK-Lite/gizlilik.html gibi; tek sayfada TR ve EN). Üretici `araclar/hukuki-sayfalari.mjs`; derleme sayfalar dosyayla aynı değilse durur.
- **Lisanslar ve emeği geçenler** (oyunun içinde): Poppins (SIL OFL 1.1), Canva ile yapay zekâ ile üretilen çizimler notu, pullar (yapay zekâ taslağından), logolar ve ikon (Kems Company), Vite (MIT), TypeScript (Apache 2.0), "henüz ses yok". Emeği geçen kişi adları `[Kemal: emeği geçenler]`. Ayrıntılı liste `docs/lisanslar.md`'de kalır.
- **Ses ve titreşim altyapısı** (`src/ses.ts`): müzik ve efekt iki kanal, ortak seviye; kapalıyken hiçbir şey çalmaz, dosya yoksa sessiz. Olaylar bağlandı: dokunma (sütuna dokununca), eşleşme (müşterinin isteği tamamlanınca, başının üstünde kalp çıkınca), kazanma (bölüm kazanılınca). Dosya listeleri boş ve DENEME işaretli: 1.0 sessiz kalır (0.64). Gerçek sesler sonra: kaynağı Kemal'e sorulur, `docs/lisanslar.md`'ye girer. Müzik tarayıcı kuralı gereği ilk dokunuşta başlar.
- **Titreşim:** (0.66'da kesinleşti: dokunma titreşimsiz, sipariş ve kazanma desenleri onaylı) dokunmada eskisi gibi (15 ms); **eşleşme** (kısa çift titreşim) ve **kazanma** (uzunca üçlü titreşim) eklendi; desenler DENEME, Kemal telefonda deneyince kesinleşir. Ayardan kapanınca hiçbiri çalmaz. iPhone Safari web'de titreşimi desteklemez.
- **Yazı boyu "Büyük":** Ayarlar, Hakkında, metin sayfaları ve pencerelerdeki bilgi yazıları (ödül notları, pul notları, takvim gün adları) büyür; oyun alanı (sütun, bant, müşteri, sayaçlar) aynı kalır. **16 Aralık 2026, Kemal (0.93): bölüm içi üst bilgiler (bölüm no, Bozulma, sayaçlar) de biraz büyür; oyun alanı (sütun, bant, müşteri) yine aynı.** **Tarayıcı yakınlaştırması oyunda kapalı kaldı** (0.42, Kemal'in 9 Kasım kararı: iPhone'da oyun büyüyordu); çıkış listesindeki "yakınlaştırma açılsın" maddesiyle çelişiyor, Kemal'e soru (7. bölüm). Herkese açık hukuki sayfalarda yakınlaştırma açık.
- **Animasyonları azalt:** "Sistem" telefonun "hareketi azalt" ayarına uyar, "Açık" her zaman azaltır, "Kapalı" hiç azaltmaz. Azaltınca süs hareketleri durur (logo sallanması, dondurmacının nefesi, Başla düğmesinin ve sıradaki bölümün nabzı, Günlük Bölüm'de bugünün nabzı), pencereler zıplamadan belirir, pul açılışı yalnız yumuşak geçiş olur. Oynanışı anlatan hareketler (bant, uçan top, erime, yön uyarısı, öğretici eli) ve bölüm sonu ödül akışı aynı.
- **Eksik çeviri denetimi** (`araclar/ceviri-denetimi.mjs`, derlemede): koddaki her `t('…')` Türkçe metninin, veriden gelen adların (ürün, tema, kostüm, özel gün, rozet, yardımcı, bozulma, gün kısaltmaları; etkinlik temaları ayrı sözlükte) İngilizcesi `src/dil.ts`'te var mı; hukuki metinlerin iki dili aynı yapıda mı. Eksik varsa derleme durur. Bugün eksik yok.
- **Renk körlüğü:** toplar yalnız renkle ayrılıyor; bu iş Ayarlar'a seçenek koymadı. Topa şekil ya da desen eklemek Kemal'in kararı (7. bölüm).
- Oynanış, sayılar ve bölümlerin dizilimi değişmedi. Bilgisayarda tarayıcıda telefon boyunda denendi; gerçek telefonda denenmedi.

### 0.64 Sürüm 1.0 (Kemal, 7 Aralık 2026; öneri, `ajans/surum-1-0`)

- Kemal (7 Aralık): "bazı şeylerin nihayete erip ürün olması lazım." DK Lite 1.0 = webde bitmiş oyun. Mağaza sürümü sonra. Envanter ve sorular: Oyun Tasarımcısı, Kems Ajans Mesai 7 Aralık ("DK Lite 1.0: bitirme envanteri"). Kemal'in cevabı: "Hepsi önerildiği gibi."
- **Sayılar:** dokuz gruptaki 49 DENEME değeri (bölüm zorluğu, yeni öğeler, tempo ve dokunuş, puan ve yıldız, can ve sandık ve yardımcı, para ve mağaza, Sürekli Mod ve Günlük Bölüm, aylık tema ve etkinlikler, renkler ve küçük ayarlar) **olduğu gibi onaylı**. Değerler değişmedi; kodda, ayar dosyasında ve bu belgede "DENEME" işareti "onaylı (Kemal, 7 Aralık 2026)" oldu. Telefon turunda takılan olursa yalnız o grup değişir.
- **Adlar:** oyunun adı **"DK Lite"** kalır. Para ve yeni öğeler (buzlu top, gizli top, aceleci müşteri, kilitli sütun, kilitli bant yeri, çabuk bozulan ürün, yön değiştiren bant, bağlı sütunlar, sıralı sipariş) **adsız** kalır; ekranda ad satırı yok, eklenmedi. "Sürekli Mod" çalışma adı kalır.
- **Sonuç penceresi:** teşekkür satırı yer tutucusu kalktı (ekranda hiç yoktu; yalnız kodun planındaydı).
- **Ayarlar → Sürüm:** "Deneme sürümü" yerine **"1.0"** (İngilizcede de "1.0").
- **Ses:** oyun **sessiz** çıkar (yalnız titreşim); ses sonra. **Gizli deneme anahtarı** (0.59) mağaza sürümüne kadar kalır.
- **Pullar** (Kemal: "Pullar Ocak 2027 ile başlasın… çizilenler bir sene sonraya ötelenir, yalnız yıl değişsin"): koleksiyon **Ocak 2027**'den başlar; 2026'nın çeyreği Pullar'da görünmez. Onaylı 4 pul bir yıl ötelendi: Ekim, Kasım, Aralık 2026 ve 2026'nın son çeyreğinin büyük pulu → **Ekim, Kasım, Aralık 2027 ve 2027'nin son çeyreğinin büyük pulu** (resimler aynı, yalnız yıl ve dosya adı değişti). Ocak–Eylül 2027 pulları henüz çizilmedi (İllüstratör çizecek, Kemal onaylayınca girer); o zamana kadar Pullar'da boş çerçeve ve kilitli görünür (9 Aralık 2026: Ocak–Mart girdi, 0.73; 14 Aralık 2026: Nisan–Eylül girdi, 0.83). **Günlük Bölüm takvimi** yerinde kalır (geri ok en çok Ekim 2026'ya); 2026'nın aylarında takvimin altındaki "ayın pulu" kutusu görünmez ve ay tamamlansa da pul gelmez.
- **Belge düzeltmeleri:** 5. bölüm künyeyle uyumlu (dükkân 2020'de açıldı; sahibi Eylül Alimyeri). 0.60–0.62'deki "resim yer tutucu" satırları çizimlere göre düzeldi; 0.59'da Sürekli Mod 600 bölümle açılır; 7. bölümde kapanan sorular kapandı.
- **Kalan:** Kemal'in telefon turu (yol haritası, "1.0"); 2027 pulları tamam (Ocak–Mart 0.73, Nisan–Eylül 0.83). Dini bayram teyidi ve 2028 takvimi 8 Aralık'ta geldi (0.63).

### 0.63 Aylık tema ve etkinlikler (Kemal, 5 Aralık 2026; öneri, `ajans/aylik-etkinlik`)

- Kemal'in kararları (5 Aralık; ajansın planı Kems-Ajans Mesai 5 Aralık, "DK Lite 18–20. lokasyon planı ve aylık tema / etkinlik soru seti", B bölümü):
  - B1 Aylık tema **yalnız görünüm**; oynanış aynı. B2 **Her ay bir tema**. B4 Takvim: **mevsimler ve künyedeki hava** (yaz, sonbahar lodosu, kış poyrazı, bahar sisi) **ve gerçek takvimin günleri**.
  - B5 Ödül: **ikisi birlikte**: bugünkü ödüller (yardımcı, can, para, sandık) ve etkinliğe özel tema (adı Kemal'in). Etkinlik pul vermez; pul kuralı aynı (0.55).
  - B6 **Etkinlik günlerinde Günlük Bölüm o günün etkinlik bölümü olur**; takvim, yıldız ve pul aynı.
  - B7 Etkinlik **ayrı kısa bölüm dizisi** olarak da oynanır, etkinliğin ürünüyle (bölüm sayısı onaylı 7 Aralık).
  - **İlk öneriden sonra üç cevap (5 Aralık):** (1) **tente de aya göre renk değiştirir** (çizgiler ayın renklerini alır; 0.40'taki "mor-sarı değişmez" kuralının yerine, yalnız aylık temada); (2) aylık tema **yalnız "Dükkân" teması seçiliyken** (değişmedi); (3) "Uzun bir liste olsun, her özel günü kendimizce kutlayalım": **her özel gün kısa bir etkinlik** (günün çevresinde birkaç gün), kendi ürünü ve temasıyla; **aylık tema yine bütün ay**. B2'deki "etkinlik yalnız şenlik aylarında" ve B3'teki "ayın tamamı" bununla değişti.
- **Tarih:** telefonun tarihi (`src/tarih.ts`). Deneme için tarih taklit edilebilir; oyuncuya kapalıdır: deneme modu açıkken (0.59) Ayarlar'da **"Deneme tarihi"** satırı (tarih seçilir, "Bugün" telefonun tarihine döner), ekran denetiminde (`?denetim` adresi) adresteki `tarih=YYYY-AA-GG` ya da saklı deneme tarihi. Taklit yalnız günü değiştirir; can dolumu ve süreler gerçek saatle.
- **Aylık tema (yalnız görünüm, bütün ay):** oyun ekranının **zemini** (ayın rengi ve soluk süs deseni), **tentenin çizgileri** ve **bandın renkleri**, barın içindeki duvar, üst şeridin hemen altında küçük **süs dizisi** (flama; yılbaşında ışık) ve **giriş ekranında küçük süs** (logonun sol üstünde). Tezgâhın önündeki mor-sarı çizgiler ve logo marka renginde kalır.
  - Yalnız mağazada **"Dükkân"** (başlangıç) teması seçiliyken; başka tema seçildiyse o tema geçerli (Kemal).
  - 12 ay, ayar dosyası `takvim.aylar` (renkler ekibin, onaylı 7 Aralık): Ocak, Şubat, Aralık **kış · poyraz** (kar tanesi); Mart, Nisan **bahar · sis** (sis bantları); Mayıs **bahar** (çiçek; künyede Mayıs'a ait hava yok); Haziran, Temmuz, Ağustos **yaz** (güneş ve dalga); Eylül, Ekim, Kasım **sonbahar · lodos** (yaprak). Her ayın rengi ayrı.
  - Süsler ekibin basit şekilleri (`src/ayTemasi.ts`; kar, sis, çiçek, güneş, yaprak, yıldız, şeker, flama, kalp, üzüm, zeytin, balon); ad, yazı, logo yok.
- **Özel günler: her biri kısa bir etkinlik** (onaylı, Kemal 7 Aralık 2026; ayar dosyası `takvim.gunler` ve `takvim.etkinlikler`). Süre: özel günün **2 gün öncesinden 2 gün sonrasına** (5 gün); yılbaşı 3 gün önceden; bayramlarda arifeden bayramın ertesi gününe. Künyede günü yazmayan ada dönemleri (bağ bozumu, zeytin hasadı, sürek geleneği) **bütün dönem** sürer (gün uydurulmadı).
  - **Kabotaj Bayramı (Kemal, 8 Aralık 2026):** takvimdeki "Deniz şenliği" etkinliğinin adı **Kabotaj Bayramı** (İngilizcesi "Cabotage Day"). **Düzeltme (Kemal, 8 Aralık 2026): Kabotaj Bayramı Türkiye'de 1 Temmuz; ay boyu değil.** Oyunda artık ada dönemi (mevsimlik) değil, **yalnız 1 Temmuz günü olan resmî gün**: öbür özel günler gibi 2 gün öncesinden 2 gün sonrasına, **29 Haziran – 3 Temmuz**, 2027 ve 2028'de. Komşu etkinliklerle çakışmıyor (Babalar Günü 18–22 Haziran 2027 ve 16–20 Haziran 2028'de biter, Zafer Bayramı Ağustos'ta). Ürün (Kavun) ve süs (güneş) aynı. Temanın adı **Liman Akşamı** (Harbor Evening) değişmedi. Künyede "deniz şenliği" yazıyor, oyunda adı Kabotaj Bayramı (Kemal 8 Aralık); künyenin kendisi bu belgenin işi değil. İç kimlikler (`deniz-senligi`, tema `etk-deniz-senligi`) oyuncunun kaydında durduğu için değişmedi. Deneme (8 Aralık, bilgisayarda): ekran denetiminde 2 durum (1 Temmuz 2027 etkinlik penceresi açık; 10 Temmuz 2027 giriş ekranı, etkinlik düğmesi yok), iki telefon boyu ve iki dilde sorun 0; görüntüler `docs/ekran/kabotaj/`. Gerçek telefonda denenmedi.

  | Özel gün | 2026–2027 tarihi | 2028 tarihi | Ürün (onaylı 7 Aralık) | Süs | Kaynak |
  |---|---|---|---|---|---|
  | Zeytin hasadı | Ekim–Kasım (bütün dönem) | Ekim–Kasım (bütün dönem) | Ayva tatlısı | zeytin | künye |
  | Cumhuriyet Bayramı | 29 Ekim | 29 Ekim | Gazoz | flama | resmî |
  | Öğretmenler Günü | 24 Kasım | 24 Kasım | Küçük kek | yıldız | yaygın |
  | Sürek geleneği | Aralık (künye "kış başı"; ay onaylı 7 Aralık) | Aralık | Sıcak tahin helvası | kar | künye |
  | Yılbaşı | 1 Ocak (29 Aralık – 3 Ocak) | 1 Ocak 2029 (29 Aralık – 3 Ocak) | Kakaolu süt | yıldız | resmî |
  | Sevgililer Günü | 14 Şubat | 14 Şubat | Çilek | kalp | yaygın |
  | Dünya Kadınlar Günü | 8 Mart | 8 Mart | Profiterol | çiçek | yaygın |
  | Ramazan Bayramı | 9–11 Mart 2027 (arife 8 Mart; Diyanet takvimiyle teyit edildi, 8 Aralık 2026) | 26–28 Şubat 2028 (arife 25 Şubat; hesaplama, Diyanet ilanıyla kesinleşir) | Baklava | şeker | dini |
  | 23 Nisan (Ulusal Egemenlik ve Çocuk Bayramı) | 23 Nisan | 23 Nisan | Waffle | balon | resmî |
  | 1 Mayıs (Emek ve Dayanışma Günü) | 1 Mayıs | 1 Mayıs | Çay | çiçek | resmî |
  | Hıdırellez | 5–6 Mayıs | 5–6 Mayıs (Kurban Bayramı'nın içinde) | Kâsede meyve | çiçek | yaygın |
  | Anneler Günü | 9 Mayıs 2027 (Mayıs'ın 2. pazarı) | 14 Mayıs 2028 (Mayıs'ın 2. pazarı) | Dilim pasta | kalp | yaygın |
  | Dirlik kulüp günü | 12 Mayıs | 12 Mayıs | Şeftali suyu | flama | künye |
  | Kurban Bayramı | 16–19 Mayıs 2027 (arife 15 Mayıs; Diyanet takvimiyle teyit edildi, 8 Aralık 2026) | 5–8 Mayıs 2028 (arife 4 Mayıs; hesaplama, Diyanet ilanıyla kesinleşir) | Sütlaç | şeker | dini |
  | 19 Mayıs (Atatürk'ü Anma, Gençlik ve Spor Bayramı) | 19 Mayıs | 19 Mayıs | Limonata | flama | resmî |
  | Babalar Günü | 20 Haziran 2027 (Haziran'ın 3. pazarı) | 18 Haziran 2028 (Haziran'ın 3. pazarı) | Türk kahvesi | yıldız | yaygın |
  | Kabotaj Bayramı (künyede "deniz şenliği", ad Kemal 8 Aralık) | 1 Temmuz (29 Haziran – 3 Temmuz; Kemal 8 Aralık: yalnız 1 Temmuz) | 1 Temmuz (29 Haziran – 3 Temmuz) | Kavun | güneş | resmî gün |
  | Zafer Bayramı | 30 Ağustos | 30 Ağustos | Vişne suyu | flama | resmî |
  | Bağ bozumu | Eylül (bütün ay) | Eylül (bütün ay) | Üzüm | üzüm | künye |

  Tablo Ekim 2026'dan (oyunun takviminin başı) 1 Ocak 2029'a kadar yazıldı; 2026'nın dini bayramları ve Anneler / Babalar Günü takvimin başından önce kaldı. Dini bayramların ve Anneler / Babalar Günü'nün tarihi yıldan yıla değişir: liste yıl yıl yazılır, 2029'un satırları sonra. **Teyit ve 2028 (Kemal, 8 Aralık 2026: "hepsini başlat")**: 2027'nin Ramazan ve Kurban Bayramı tarihleri Diyanet takvimiyle karşılaştırıldı, doğru (kaynak: Diyanet'e dayanan haberler; Milli Gazete, Evrensel, İslam ve İhsan). 2028'in dini bayramları hesaplanmış takvimden (İyilik Öncüleri, Türbe, Vaktime, Tatildeyiz): Ramazan Bayramı 26–28 Şubat (arife 25 Şubat), Kurban Bayramı 5–8 Mayıs (arife 4 Mayıs); Diyanet'in ilanıyla kesinleşir. Anneler Günü 14 Mayıs 2028 ve Babalar Günü 18 Haziran 2028 pazar (kodla doğrulandı). 2028'e 19 satır eklendi (Sevgililer Günü'nden 1 Ocak 2029 yılbaşına; süreler 2027'deki gibi). Anma günleri (10 Kasım, 15 Temmuz) kutlama olmadığı için listeye alınmadı. Pencere başlıklarında kısa adlar ("23 Nisan", "19 Mayıs", "1 Mayıs") kullanıldı; uzun resmî ad küçük telefonda sığmıyor.
- **Çakışma kuralı (onaylı 7 Aralık):** bir anda tek etkinlik. Belli günü olan etkinlik, mevsimlik ada etkinliğine üstün gelir (ör. 29 Ekim zeytin hasadının içinde). İki belli günlü etkinlik çakışırsa **özel günü o güne yakın olan**; eşitse **özel günü daha sonra olan** (19 Mayıs, Kurban Bayramı'nın son gününe denk gelince 19 Mayıs). 2027'de bu kuralla: 6–8 Mart Kadınlar Günü, 9–12 Mart Ramazan Bayramı; 7–10 Mayıs Anneler Günü, 11–14 Mayıs Dirlik, 15–18 Mayıs Kurban Bayramı, 19–21 Mayıs 19 Mayıs. **2028'de** (kural değişmedi): 25–29 Şubat Ramazan Bayramı; 4–5 Mayıs Kurban Bayramı, **6 Mayıs Hıdırellez** (Hıdırellez'in günü Kurban'ın içinde: ikisinin de uzaklığı 0, eşitlikte özel günü daha sonra olan Hıdırellez öne geçer), 7–9 Mayıs yine Kurban Bayramı (aynı etkinlik, kazanılan bölümler yerinde); 10–12 Mayıs Dirlik, 13–16 Mayıs Anneler Günü, 17–21 Mayıs 19 Mayıs; 29 Aralık 2028 – 3 Ocak 2029 yılbaşı. Etkinlik penceresindeki "… açık" satırı etkinliğin kendi süresini yazar (Hıdırellez "5 Mayıs – 6 Mayıs"; 5 Mayıs'ta açık olan Kurban); 2027'deki çakışmalarda da böyleydi, değiştirilmedi.
- **Etkinlik bölümleri** (B7): giriş ekranında, yalnız etkinlik günlerinde, "Günlük Bölüm"ün altında **"Etkinlik"** düğmesi (etkinliğin süsüyle; dizi bittiyse önünde küçük yıldız). Pencerenin başlığı özel günün adı; etkinliğin ürünü ve "6 Mart – 10 Mart açık. Her bölümde bu ürün gelir."; **5 bölüm kutusu** (kazanılan mor ve yıldızlı, sıradaki sarı, sonrakiler kilitli); ödül kutusu (sandık, tema örneği ve temanın adı); **Oyna**. Geri sayım ve "kaçırma" dili yok; süre bitince etkinlik kapanır, cezası yok.
  - **Etkinlik bölümünde oyun ekranı etkinliğin temasıyla** görünür (zemin, tente, bant, süs); giriş ekranında ve numaralı bölümlerde ayın teması. ("Dükkân" teması seçiliyken.)
  - Bölümler sırayla açılır; günlük bölümün kurulumu (herkese aynı, kazanma yolu bulunmuş dizilim), tohum etkinlikten ve sıradan. Zorluk günlük bölümün ayarı (`gunluk`) ve **her bölümde 1 fazla müşteri** (15 → 19); hamle sınırı günlük bölümdeki gibi. Çeşitlerden biri **etkinliğin ürünü** (oyuncu açmamış olsa da), öbürleri oyuncunun açtığı ürünler. Yeni öğe yok. Oynamak için günlük bölümdeki gibi 4 ürün açık olmalı.
  - Üst şeritte "Etkinlik 1/5"; sonuç penceresinin başlığı "Yılbaşı · 1/5", "Etkinlik 1 / 5" satırı. Kazanınca **Devam Et** (sıradaki) ve **Etkinlik**; kaybedince **Tekrar Oyna** ve **Etkinlik**.
  - Can ister; kaybedince ya da yarıda bırakınca 1 can gider. Numaralı kayda, galibiyet serisine ve yıldız parasına girmez; rozet sayaçları (müşteri) sayar.
  - **Ödül (onaylı 7 Aralık):** her bölüm ilk kez kazanılınca **20 para**; son bölüm ilk kez kazanılınca **sandık** (bugünkü sandık: can, yardımcı, para) ve **etkinliğin teması** ("Yeni tema!" penceresi). Her özel günün kendi teması var (19 tema); her yıl aynı tema. Kazanılan tema mağazanın Temalar sekmesinde durur, satılmaz; seçilince oyun o temayla açılır. Adlar Kemal'in (aşağıda, 5 Aralık). Kostüm ödülü yapılmadı: yeni kostüm için Canva çizimi gerekir.
  - **Temaların adları (Kemal'in kararı, 5 Aralık 2026 gece: "Önerilenlerin hepsi girsin")**: Oyun Tasarımcısı'nın aday listesinden (Kems-Ajans Mesai 5 Aralık, "DK Lite: 19 etkinlik temasına ad adayları") önerilen adlar ve İngilizceleri; beğenmediğini Kemal sonra değiştirir. Yılbaşı **Yıl Dönerken** (As the Year Turns) · Sevgililer Günü **İki Kaşık** (Two Spoons) · Dünya Kadınlar Günü **8 Mart** (March 8) · Ramazan Bayramı **Bayram Tepsisi** (The Holiday Tray) · 23 Nisan **Bugün Çocukların** (The Day Is Theirs) · 1 Mayıs **Emeğe Bir Çay** (A Tea for Labor) · Hıdırellez **Dilek Gecesi** (Night of Wishes) · Anneler Günü **Anneme Bir Dilim** (A Slice for Mom) · Dirlik kulüp günü **Birlik ve Dirlik** (Unity and Harmony) · 19 Mayıs **19 Mayıs** (May 19) · Kurban Bayramı **Bayram Ziyareti** (The Holiday Visit) · Babalar Günü **Babama Bir Kahve** (A Coffee for Dad) · Kabotaj Bayramı (8 Aralık'a kadar "Deniz şenliği") **Liman Akşamı** (Harbor Evening) · Zafer Bayramı **30 Ağustos** (August 30) · Bağ bozumu **Bağ Zamanı** (Vineyard Season) · Cumhuriyet Bayramı **29 Ekim** (October 29) · Zeytin hasadı **Zeytin Vakti** (Olive Season) · Öğretmenler Günü **Öğretmenime** (For My Teacher) · Sürek geleneği **Sürek Akşamı** (Sürek Evening). Adlar ayar dosyasında (`takvim.etkinlikTemalari`), İngilizceleri `src/dil.ts`'te ayrı bir listede ("19 Mayıs" hem özel günün hem temanın adı; İngilizcede özel gün "Youth and Sports Day", tema "May 19"). Görüldükleri yerler: etkinlik penceresinin ödül kutusu, "Yeni tema!" penceresi, Mağaza → Temalar. **Sığma denetimi (5 Aralık, bilgisayarda):** 19 adın her biri üç yerde, iki telefon boyunda (360×640, 390×844) ve iki dilde ölçüldü (228 ölçüm): taşan, kesilen, sözcüğü bölünen ad yok; "Yeni tema!" penceresinde hepsi tek satır, etkinlik penceresinde ve mağazada en çok iki satır (uzun İngilizce adlar mağazada iki satır). Yazı boyu değişmedi. Ekran denetiminin etkinlik ve tema durumları (30 durum × 4) yeniden çalıştı: sorun 0. Görüntüler: `docs/ekran/etkinlik-tema-adlari/`. Gerçek telefonda denenmedi.
  - **Pul vermez**; pul kuralı aynı.
  - Kayıt telefonda: `dk-lite-etkinlik` (etkinlik başına kazanılan bölüm sayısı; etkinlik her yıl yeniden).
- **Günlük Bölüm etkinlik günlerinde** (B6): günün bölümü **o günün etkinlik bölümü**: bulmaca aynı (aynı tohum, sütunlar, saklı sıra, istekler, hedef hamle), yalnız çeşitlerden biri etkinliğin ürünü (yeri tarihten); ekran etkinliğin temasıyla. Takvimde etkinlik günlerinin altında sarı çizgi; seçili gün etkinlikse "Etkinlik" rozeti (ürünün küçük resmiyle); sonuçta "Etkinlik" satırı. Takvim, yıldız ve ayın pulu aynı. Geçmişteki etkinlik günleri (Ekim–Kasım 2026) de etkinlik bölümü olarak kurulur; kazanılmış yıldızlar yerinde.
- **Değişmeyenler:** 0–600 numaralı bölümlerin dizilimi birebir aynı (önce/sonra karşılaştırıldı: 601 bölümün kurulmuş hâli bayt bayt aynı). Etkinliksiz günlerin günlük bölümleri aynı (karşılaştırıldı). Sürekli Mod aynı. Oynanış, sayılar, mağaza temaları aynı.
- **Deneme (8 Aralık, bilgisayarda; 2028):** deneme tarihiyle 25 Aralık 2027 – 5 Ocak 2029 her gün hangi etkinliğin açık olduğu oyunun kendi koduyla listelendi (yukarıdaki çakışma sonuçları); 26 Şubat 2028 Ramazan Bayramı, 6 Mayıs Hıdırellez, 14 Mayıs Anneler Günü, 1 Ocak 2029 yılbaşı. Ekran denetimine 3 durum (2028 Ramazan penceresi, 6 Mayıs Hıdırellez penceresi, Mayıs 2028 takvimi); bunlar iki telefon boyutu ve iki dilde sorun 0 (tam tur çalıştırılmadı). Görüntüler: `docs/ekran/ozel-gunler-2028/`. Gerçek telefonda denenmedi.
- **Deneme (5 Aralık, bilgisayarda):** 12 ayın görünüşü, özel günlerin etkinlikleri ve çakışmaları deneme tarihiyle tarayıcıda görüldü (Ekim 2026 – Ocak 2028 her gün hangi etkinliğin açık olduğu listelendi); etkinlik penceresi, etkinlik bölümü, sonuç, sandık ve "Yeni tema!", mağazada etkinlik teması, takvimdeki etkinlik günleri, Ayarlar'daki deneme tarihi. Etkinlik bölümlerinin hepsi ilk denemede kazanma yolu bularak kuruluyor. Ekran denetimine 27 yeni durum (`araclar/ekran-denetimi.cjs`; tarih deneme tarihiyle sabit); bütün denetim iki telefon boyutu ve iki dilde 620 durum: ilk tam turda 6 sorun (uzun özel gün adı etkinlik penceresinin başlığında ✕ düğmesine biniyordu); başlık küçültüldü, İngilizce adlar kısaldı, etkinlikle ilgili 80 durum yeniden denetlendi, **sorun 0** (tam tur yeniden çalıştırılmadı). Tema ödülü görüntüsünde sandık penceresi elle kapatıldı; bölümlerin kazanılması elle tetiklendi (oynanarak bitirilmedi). Telefon boyunda görüntüler: `docs/ekran/aylik-etkinlik/`. **Gerçek telefonda denenmedi.**

### 0.62 20. lokasyon Sade Meyhane, sıralı sipariş, Sıcak tahin helvası; 600 bölüm (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-18-20`)

- Kemal'in kararları (5 Aralık; 0.60'taki karar turu): 20. lokasyonun yeni öğesi **sıralı sipariş**; adı **Sade Meyhane**; hediyesi **Sıcak tahin helvası** (Kemal'in kendi seçimi). Müşteri sayısı 17'deki gibi (0.60).
- **20. lokasyon:** bölüm 571–600, toplam **600 bölüm**. Adı **Sade Meyhane** (künyede İskele'de, otelin yanında, kıyıda; sahibi Dondurmacı Kızlar'ın da sahibi Eylül Alimyeri). Rengi ekip seçti (meyhane bordosu `#7a2f3f`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (19 × 75). Lokasyon kartı albümde 20. kart. Zorluk kuraldan: müşteri 22 → 25 (590 ve 600'de 27 / 28), bant 9 → 8, iki çeşit oranı 0,72 → 0,80 (tavan). 600 çok zor, kazanınca sandık. Sayılar onaylı 7 Aralık.
- **Sıralı sipariş** (adı [Kemal]; ekranda ad satırı yok, yalnız ne yaptığı yazar): birden çok çeşit isteyen bazı müşteriler istediklerini **sırayla** alır. Balonun kenarı mor; çeşitlerin arasında **küçük mor ok**; sıradaki çeşit parlak (sarı ışıltılı), sonrakiler soluk. Müşteri **yalnız sıradaki çeşidi alır**; sırası gelmeyen top önünden geçer (bantta kalır). Sıradaki bitince sonraki parlar.
  - **Oran (onaylı, Kemal 7 Aralık 2026; ayar dosyası `bolumler.yeniOgeler.siraliSiparis`):** birden çok çeşit isteyen müşterilerin kabaca **%30**'u sıralı. **571–580'de yalnız iki çeşitli** sıralı olur; **581'den** üç çeşit isteyen (Meraklı) müşteri de sıralı olabilir (planın önerisi).
  - "Bant doldu" kuralı sırayı bilir: sıralı müşterinin sırası gelmeyen çeşidi "istenen" sayılmaz.
  - Boşa giden top sayımı değişmedi: sıralı müşterinin sonraki çeşidini göndermek boşa sayılmaz (müşteri onu yine isteyecek).
  - **"Yeni!" penceresi 571'de:** iki çeşitli balon, aralarında ok, ilki parlak, ikincisi soluk; "Oklu siparişi olan müşteri sırayla alır: önce ilk çeşidi, o bitince sonrakini. Sırası gelmeyen top önünden geçer." İngilizcesi ekibin. 571'in **1. müşterisi mutlaka iki çeşitli ve sıralı** (öğe hemen görünsün).
  - **Sürekli Mod'da da gelir; Günlük Bölüm'de yok.**
  - **Bölümü kuran çözücü sırayı bilir:** çözücüde de sıralı müşteri sıradaki çeşit bitmeden sonrakini almaz; "kazanılabilir" kanıtı ve hedef hamle buna göre.
- **Öğelerin birlikteliği** (onaylı 7 Aralık): **571–580** sıralı sipariş, Meraklı müşteri ve bağlı sütunlar (yön değiştiren bant, kilitli bant yeri, çabuk bozulan ürün gelmez). **581–590** üç takım bölümden bölüme döner, her bölümde dört öğe ve hepsinde sıralı sipariş ile Meraklı: (1) + bağlı sütunlar + yön değiştiren bant, (2) + kilitli bant yeri + yön değiştiren bant, (3) + çabuk bozulan ürün + bağlı sütunlar. **591–600 zirve: altısı birden** (Meraklı, kilitli bant yeri, çabuk bozulan ürün, yön değiştiren bant, bağlı sütunlar, sıralı sipariş; 0.58'deki 491–510 zirvesi gibi). Planın "aynı anda 3–4 öğe" önerisi 591–600'de aşıldı: zirve dilimi bilerek; Kemal "zor" derse 591'den de dönen takımlara geçilir.
- **Sıcak tahin helvası** (tatlı; İngilizcesi ekibin: "Warm tahini halva"; rengi ekip seçti `#c79a62`, onaylı 7 Aralık): hediye sırasında **575. bölüm** (lokasyonun 5. bölümü; onaylı 7 Aralık). 575 ilk kez kazanılınca "Yeni ürün!" penceresi, 576'da mutlaka gelir. **Resim:** `public/gorseller/urunler/sicak-tahin-helvasi.webp`, Canva çizimi (5–6 Aralık 2026; önce soluk yer tutucuydu; kaynağı `docs/lisanslar.md`).
- **Değişmeyenler:** 0–570'in dizilimi birebir aynı (önce/sonra karşılaştırıldı: 0–510 bu işten önceki ana dalla, 511–570 18. ve 19. lokasyonun commit'leriyle bayt bayt aynı). Kayıt aynı; 570'i bitirmiş oyuncuda 571 açılır, Sürekli Mod girişi 600 bitene kadar kapanır.
- **Sürekli Mod'a etkisi:** en üst dilim artık 591–600; 20 lokasyonun rengi döner; altı öğe birden gelir (üç yeni öğe dahil). Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 571–600'ün hepsi kazanma yolu bulunarak kuruluyor (en çok 5 deneme, en uzun 0,5 sn: 600). Sürekli Mod 100 aşama (5 seri × 20): hepsi kuruldu, hiçbiri kolaylaşmadı; ortalama 0,2 sn, en uzun 1,3 sn (17'den sonra 1,5 sn idi). Ölçümler bilgisayarın yüküne göre oynuyor (yük altında en uzun 1,9 sn görüldü). Sıralı müşterinin balonu tarayıcıda görüldü; sırası gelmeyen topu almaması kodda ve çözücüde aynı kuralla, oynayarak izlenmedi. Kaba otomatik oyuncuyla ölçülmedi. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 12 yeni durum: 20. lokasyonun Bölümler sayfası, 571 tanıtımı, 571 oyunda, sıralı balonlar, 575'te Sıcak tahin helvası, 576 oyunda, 581'de dört öğe, 591'de altısı, 600 oyunda ve kazanınca, lokasyon kartı, albüm) ve 18–19'un durumlarıyla bütün denetim iki telefon boyutu ve iki dilde **512 durum, sorun 0**. Sıralı balonlar görüntüsünde ekrandaki çok çeşitli müşteriler elle sıralı yapıldı. Telefon boyunda görüntüler: `docs/ekran/lokasyon-20/`. Gerçek telefonda denenmedi.

### 0.61 19. lokasyon Kuzey Sırtı, bağlı sütunlar, Keçi sütlü (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-18-20`)

- Kemal'in kararları (5 Aralık; 0.60'taki karar turu): 19. lokasyonun yeni öğesi **bağlı sütunlar**; adı **Kuzey Sırtı**; hediyesi **Keçi sütlü**. Müşteri sayısı 17'deki gibi (0.60).
- **19. lokasyon:** bölüm 541–570, toplam 570 bölüm. Adı **Kuzey Sırtı**. Rengi ekip seçti (sırt grisi-mavisi `#6b7f99`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (18 × 75). Lokasyon kartı albümde 19. kart. Zorluk kuraldan: müşteri 22 → 25 (0.60'tan beri artmıyor; 550 ve 570'te 26 / 28), bant 9 → 8, iki çeşit oranı 0,70 → 0,80 (bu lokasyonun sonunda tavana dayanır), çeşit 6. Sayılar onaylı 7 Aralık.
- **Bağlı sütunlar** (adı [Kemal]; ekranda ad satırı yok, yalnız ne yaptığı yazar): yan yana iki sütun bağlı başlar. İki sütunun üst kenarında aralarına uzanan **sarı zincir**, ortasında **mor rozet** (bağın kopmasına kalan müşteri; kilitli bant yerindeki rozetin aynısı); bağlı sütunların kenarı sarı. Bağlı sütunlardan **birine dokununca ikisinin de en üstteki topu banda gider** (tek hamle sayılır; önce dokunulan, sonra eşi; bantta yer kalmadıysa yalnız dokunulan). Belli sayıda müşteri karşılanınca **bağ kopar** (zincir yukarı uçar), sütunlar ayrı çalışır.
  - **Doğru ve boşa giden top** her top için ayrı sayılır (0.37): ikinci top istenmiyorsa boşa giden top cezası alır; ikisi de isteniyorsa seri iki artar.
  - **Buz:** bağlı sütunlarda en üstteki toplardan biri buzluysa dokunuş önce buzu kırar, buzlu olanların hepsi birlikte çatlar; ikisi de buzsuz olunca ikisi birlikte gider (çözücünün "ikisi birlikte gider" kuralı bozulmasın diye; ekibin seçimi, onaylı 7 Aralık).
  - **Kilitli sütun bağlı olmaz** (planın önerisi; ekran karışmasın). Bağlı ikili, kilitli sütunun dışındaki yan yana sütunlardan; hangisi olduğu bölüm numarasından gelir (aynı bölüm hep aynı).
  - **Dilimler (onaylı, Kemal 7 Aralık 2026; ayar dosyası `bolumler.yeniOgeler.bagliSutun`):** 541–550'de bağ **4 müşteri** karşılanınca kopar, 551'den **6 müşteri**.
  - **"Yeni!" penceresi 541'de:** iki küçük sütun, en üstlerinde birer top, aralarında zincir ve rozet; "Bağlı sütunlar birlikte gider: birine dokununca ikisinin de en üstteki topu banda gider. Bağ 4 müşteri karşılanınca kopar." İngilizcesi ekibin.
  - **Sürekli Mod'da da gelir; Günlük Bölüm'de yok.**
  - **Bölümü kuran çözücü bağlı sütunu bilir:** bağ kopana dek bağlı sütunlardan birine dokunmak çözücüde de "tek hamlede iki top" (oyundaki sırayla, her topun yerine ortak sıradan top gelir). "Kazanılabilir" kanıtı ve hedef hamle bu yolla hesaplanır.
- **Yön değiştiren bant 541–550'de seyrek** (planın önerisi; onaylı 7 Aralık): her **2,5 turda** bir; 551'den yine 1,5 turda bir.
- **Öğelerin birlikteliği** (onaylı 7 Aralık): **541–550** bağlı sütunlar, yön değiştiren bant ve Meraklı müşteri (kilitli bant yeri ve çabuk bozulan ürün gelmez; yeni şey tek başına öğrenilsin). **551'den** iki takım bölümden bölüme döner, her bölümde en çok dört öğe (planın "aynı anda 3–4 öğe" önerisi): Meraklı + bağlı sütunlar + yön değiştiren bant + **kilitli bant yeri**, sonraki bölümde aynı üçü + **çabuk bozulan ürün**.
- **Keçi sütlü** (dondurma; İngilizcesi ekibin: "Goat's milk"; rengi ekip seçti `#f4efe2`, onaylı 7 Aralık): hediye sırasında **545. bölüm** (lokasyonun 5. bölümü; onaylı 7 Aralık). 545 ilk kez kazanılınca "Yeni ürün!" penceresi, 546'da mutlaka gelir. **Resim:** `public/gorseller/urunler/keci-sutlu.webp`, 30 Aralık 2026'da yenilendi (Kemal onayladı): keçi resimli mavi bayrağı olan top; öncekinde topun yanında süt şişesi ve keçi vardı. Yalnız resim değişti (kaynağı `docs/lisanslar.md`).
- **Değişmeyenler:** 0–540'ın dizilimi birebir aynı (önce/sonra karşılaştırıldı: 541 bölümün kurulmuş hâli bayt bayt aynı). Kayıt aynı; 540'ı bitirmiş oyuncuda 541 açılır, Sürekli Mod girişi 570 bitene kadar kapanır.
- **Sürekli Mod'a etkisi:** en üst dilim artık 561–570; 19 lokasyonun rengi döner; bağlı sütunlar (6 müşteri), yön değiştiren bant ve Meraklı gelir, dördüncü öğe son dilimin takımından. Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 541–570'in hepsi kazanma yolu bulunarak kuruluyor (en çok 12 deneme ve en uzun 1,3 sn: 560). Sürekli Mod 100 aşama (5 seri × 20): hepsi kuruldu, hiçbiri kolaylaşmadı; ortalama 0,2 sn, ama bir aşama (çok zor, 29 deneme) 2,8 sn sürdü (önce en uzun 1,5 sn). 20. lokasyon gelince Sürekli Mod'un dilimi değişti; son durum 0.62'de. Bağlı sütunun iki topu birlikte göndermesi ve bağın kopması tarayıcıda denendi. Kaba otomatik oyuncuyla ölçülmedi. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 11 yeni durum: 19. lokasyonun Bölümler sayfası, 541 tanıtımı, 541 oyunda, iki top birden gidince, bağ kopunca, 545'te Keçi sütlü, 546 oyunda, 551'de dört öğe, 570 oyunda, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde, sorun 0. Bağın kopması görüntüde elle tetiklendi (karşılanan müşteri 4'e çekildi). Telefon boyunda görüntüler: `docs/ekran/lokasyon-19/`. Gerçek telefonda denenmedi.

### 0.60 18. lokasyon Liman Balık Hali, yön değiştiren bant, Kola; müşteri sayısı artık artmıyor (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-18-20`)

- Kemal'in kararları (5 Aralık; ajansın planı Kems-Ajans Mesai 5 Aralık, "DK Lite 18–20. lokasyon planı", A bölümü):
  - 18–20'de yeni öğeler sırayla: **18 yön değiştiren bant**, 19 bağlı sütunlar, 20 sıralı sipariş.
  - Adlar: **18 Liman Balık Hali**, 19 Kuzey Sırtı, 20 Sade Meyhane. Hediyeler: **18 Kola** (Kemal'in kendi seçimi), 19 Keçi sütlü, 20 Sıcak tahin helvası.
  - **Müşteri sayısı 18'den sonra artmasın**, 17'deki sayıda kalsın; zorluğu yeni öğeler versin (onaylı 7 Aralık).
- **18. lokasyon:** bölüm 511–540, toplam 540 bölüm. Adı **Liman Balık Hali**. Rengi ekip seçti (koyu deniz yeşili `#1d6f6a`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (17 × 75). Lokasyon kartı albümde 18. kart.
- **Müşteri sayısı durdu** (ayar dosyası `bolumler.lokasyonDalgasi.artisDurur.musteri` = 511): 0.52'deki testere dişinde müşteri her lokasyonda 1 artıyordu; 511'den sonra artış durur, her lokasyon 17'nin sayılarını alır (müşteri 22 → 25; 10'luk dalgayla 520 ve 540'ta 26 / 28). Öbür değerler kuraldan gelmeye devam eder: bant 9 → 8, iki çeşit oranı 0,68 → 0,78 (tavan 0,8), çeşit 6. Sayılar onaylı 7 Aralık.
- **Yön değiştiren bant** (adı [Kemal]; ekranda ad satırı yok, yalnız ne yaptığı yazar): bant belli sayıda tur döndükten sonra yön değiştirir. Tezgâhın önünde, logonun iki yanında **yön oku** durur (saat yönünde dönen ok; bant ters dönerken aynası). Değişmeden az önce ok **yanıp söner** (sarıya döner, büyüyüp küçülür). Yön değişince bantta bekleyen top öbür uçtaki müşterilerin önünden önce geçer; müşteri topu yine aynı biçimde alır (yeni kural yok).
  - **Dilimler (onaylı, Kemal 7 Aralık 2026; ayar dosyası `bolumler.yeniOgeler.yonBant`):** 511–520 **her 2 turda** bir (bant bir turu 12 saniyede döner: yaklaşık 24 saniyede bir), 521'den **her 1,5 turda** bir (yaklaşık 18 saniye). Ok, değişimden **0,25 tur** önce (yaklaşık 3 saniye) yanıp söner. Hızlandırma açıkken hepsi iki kat hızlı.
  - Tur sayımı yönden bağımsız: erime, çabuk bozulan ürünün süresi ve turla açılan kilit ters dönerken de aynen işler.
  - **"Yeni!" penceresi 511'de:** bandın küçük bir parçası, ortada yön oku (yanıp söner, yönü döner) ve "Bant arada yön değiştirir; ok yanıp sönünce bant az sonra öbür yöne döner." İngilizcesi ekibin.
  - **Sürekli Mod'da da gelir; Günlük Bölüm'de yok** (öbür yeni öğeler gibi).
  - **Bölümü kuran çözücü** bandın yönünü bilmez (sabır, erime ve süre gibi, 0.50): "kazanılabilir" kanıtı bant ve sütun sırası içindir; yön, oyuncunun zamanlamasına bağlıdır.
- **Öğelerin birlikteliği sürer** (0.58'deki `birlikte` dilimleri; onaylı 7 Aralık): **511–520** yalnız yön değiştiren bant ve Meraklı müşteri (yeni şey tek başına öğrenilsin; kilitli bant yeri ve çabuk bozulan ürün gelmez; planın önerisi). **521'den** dördü birden: Meraklı müşteri, kilitli bant yeri (turla açılan 2 yer, 491'deki gibi), çabuk bozulan ürün, yön değiştiren bant. Takımda Meraklı olduğu için bölümün 2. müşterisi mutlaka Meraklı (0.58'deki kural).
- **Kola** (içecek; İngilizcesi ekibin: "Cola"; rengi ekip seçti `#4a2a1c`, onaylı 7 Aralık): hediye sırasında **515. bölüm** (lokasyonun 5. bölümü; onaylı 7 Aralık). 515 ilk kez kazanılınca "Yeni ürün!" penceresi, 516'da mutlaka gelir. **Resim:** `public/gorseller/urunler/kola.webp`, Canva çizimi (5–6 Aralık 2026; önce soluk yer tutucuydu; kaynağı `docs/lisanslar.md`).
- **Değişmeyenler:** 0–510'un dizilimi birebir aynı (önce/sonra karşılaştırıldı: 511 bölümün kurulmuş hâli bayt bayt aynı). Kayıt aynı; 510'u bitirmiş oyuncuda 511 açılır, Sürekli Mod girişi 540 bitene kadar kapanır.
- **Sürekli Mod'a etkisi:** en üst dilim artık 531–540; 18 lokasyonun rengi döner; yön değiştiren bant gelir (1,5 turda bir) ve öbür üç öğe birden (son dilim). Müşteri sayısı 17'deki gibi kaldığı için Sürekli Mod'un sayıları değişmedi. Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 511–540'ın hepsi kazanma yolu bulunarak kuruluyor (en çok 8 deneme, en uzun 1,0 sn: 516). Sürekli Mod 100 aşama (5 seri × 20): hepsi kuruldu, hiçbiri kolaylaşmadı; en uzun 1,5 sn, ortalama 0,22 sn. Bandın yön değiştirmesi tarayıcıda denendi (ok yanıp söner, yön döner, toplar ters yönde ilerler). Kaba otomatik oyuncuyla ölçülmedi. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 11 yeni durum: 18. lokasyonun Bölümler sayfası, 511 tanıtımı, 511 oyunda, ok yanıp sönerken, ters yönde, 515'te Kola, 516 oyunda, 521'de dört öğe, 540 oyunda, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde, sorun 0. Telefon boyunda görüntüler: `docs/ekran/lokasyon-18/`. Gerçek telefonda denenmedi.

### 0.59 Gizli deneme anahtarı (Kemal, 5 Aralık 2026; öneri, `ajans/deneme-anahtari`)

- Kemal'in isteği (telefon haftası): "deneme sürecinde bana tüm bölümler açık olsun, ben olduğumu anla". Seçimi: **gizli deneme anahtarı**, dört oyunda aynı (DK Lite, Dondurmacı Kızlar, Düzada Minigolf Club, Düzada Cards Club).
- **Nasıl açılır:** Ayarlar'ın altında yeni **Sürüm** satırı ("Deneme sürümü"; 1.0'dan beri "1.0", 0.64). Bu satıra 7 kez art arda dokununca (dokunuşlar arası en çok 1,5 saniye) küçük **Deneme kodu** penceresi açılır. Doğru 4 haneli kod girilince bu telefon "deneme" olur ve telefonda hatırlanır; Ayarlar'da küçük "Deneme modu açık · Kapat" satırı görünür. Kod dört oyunda aynı, tek yerde: `src/ayarlar.ts` → `DENEME_KODU` (kod onaylı, Kemal 7 Aralık 2026). Yanlış kodda "Kod yanlış." yazar. *(13 Aralık 2026'da değişti: iki aşamalı giriş ve kod `komuta`, 0.78.)*
- **Deneme modunda:** bütün numaralı bölümler (1–510; 18–20. lokasyondan sonra 1–600) ve bütün lokasyonlar kilitsiz; yıldız kilidi okta görünmez, kilitli lokasyon penceresi çıkmaz. Kazanma, yıldız, pul, sandık, can **normal işler**: kilit açmak ilerlemeyi doldurmaz; kaldığın bölüm (dondurmacının başı) kayıttan gelir. Sürekli Mod yine numaralı bölümler bitince açılır (600; 18–20. lokasyondan önce 510'du).
- "Kapat" deneme modunu kapatır; kilitler kayda göre geri gelir. Deneme modunda kazanılan bölüm normal kayda geçer (kayıttaki "açılan en ileri bölüm" de ilerler).
- **1.0'da kalır, mağaza sürümünden önce kalkar** (Kemal, 7 Aralık 2026; 0.64; yol haritası, "Yayından önce").
### 0.58 17. lokasyon Ada Tepesi: yeni öğe yok, üçünün birlikteliği; Çam balı (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-17`)

- Kemal'in kararları (5 Aralık; ajansın planı Kems-Ajans gece turu 5 Aralık, "DK Lite 15–17. lokasyon planı"):
  - 17. lokasyonda **yeni öğe yok**: Meraklı müşteri, kilitli bant yeri ve çabuk bozulan ürün **aynı bölümlerde, sırayla** (planda: 481–490 ikisi, 491'den sonra üçü). Final 510 çok zor + sandık (mevcut düzen). Sürekli Mod en üst dilimi alır. Sayılar onaylı 7 Aralık.
  - 17. lokasyonun hediyesi **tek ürün: "Çam balı"** (Kemal seçti; künyede Ada Tepesi yamaçlarında arıcılık ve çam balı). Çizimi Canva'dan (5 Aralık; kaynağı `docs/lisanslar.md`).
  - 16'daki kararlar burada da geçerli: sütunda yalnız en üstteki çabuk bozulan top bozulur; "Bozulma yok" seçiliyken çabuk bozulan ürün de bozulmaz.
- **17. lokasyon:** bölüm 481–510, toplam **510 bölüm** (30 Kasım'da konan hedef, 0.52). Son lokasyon. Adı **Ada Tepesi** (Kemal'in 1 Aralık'ta onayladığı ad, 0.53). Rengi ekip seçti (çam kabuğu kahvesi `#8c5a2b`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (16 × 75). Lokasyon kartı albümde 17. kart. Zorluk 0.52'deki testere dişi kuralından kendiliğinden geldi (müşteri 22 → 25, bant 9 → 8, iki çeşit oranı 0,66 → 0,76, tavan 0,8; 10'luk dalga üstüne biner; 490 ve 510'da müşteri 26 / 28, bant 7 / 6); kurala dokunulmadı. 510 çok zor, kazanınca sandık (10'luk dalganın düzeni).
- **Üçünün birlikteliği** (ekranda yeni yazı ya da "Yeni!" penceresi yok; öğeler oyuncunun tanıdığı biçimde gelir). Ayar dosyası `bolumler.yeniOgeler.birlikte` (onaylı, Kemal 7 Aralık 2026):
  - **481–490: ikili takımlar, bölümden bölüme sırayla:** 481 Meraklı müşteri + kilitli bant yeri · 482 kilitli bant yeri + çabuk bozulan ürün · 483 Meraklı müşteri + çabuk bozulan ürün · 484 yine ilk ikili … (490 Meraklı + kilitli bant). Takımda olmayan öğe o bölümde gelmez.
  - **491–510: üçü birden.**
  - Takımda Meraklı müşteri varsa bölümün **2. müşterisi mutlaka Meraklı** (öğe gerçekten görünsün diye; öbür müşteriler eskisi gibi %15 olasılıkla, onaylı 7 Aralık).
  - **Kilitli bant yeri:** 481–490'da 16'daki gibi turla açılan 1 yer; **491'den turla açılan 2 yer** (onaylı 7 Aralık; zirve dilimi). Dar bantlı bölümde eski kural sürer: kilitler açılmadan en az 4 yer açık kalır (500 ve 510'da bant 6, kilit 2).
  - **Çabuk bozulan ürün** 16'daki gibi (bantta 2 kat, sütunun yalnız en üstünde, %25 fazla top; onaylı 7 Aralık).
  - Not: 451–480'de de üç öğe zaten bir arada geliyordu (Meraklı müşteri 391'den, kilitli bant yeri 421'den sürüyor). Bu yüzden 481–490'daki ikili takımlar yeni lokasyonun başını biraz rahatlatır (testere dişi), 491'den sonra üçü birden ve iki kilitle zirve gelir.
- **Çam balı** (tatlı; İngilizcesi ekibin: "Pine honey"; rengi ekip seçti `#c9861a`, onaylı 7 Aralık): hediye sırasında **485. bölüm** (lokasyonun 5. bölümü; onaylı 7 Aralık). 485 ilk kez kazanılınca "Yeni ürün!" penceresi, 486'da mutlaka gelir. Resmi Canva çizimi (`public/gorseller/urunler/cam-bali.webp`; Canva'nın resim üretme aracıyla, öbür ürünler örnek verilerek; kaynak `docs/lisanslar.md`).
- **Değişmeyenler:** 0–480'nin dizilimi birebir aynı (önce/sonra karşılaştırıldı: 481 bölümün kurulmuş hâli bayt bayt aynı). Kayıt aynı; 480'i bitirmiş oyuncuda 481 açılır, Sürekli Mod girişi 510 bitene kadar kapanır.
- **Sürekli Mod'a etkisi:** en üst dilim artık 501–510; 17 lokasyonun rengi döner; üç öğe birden gelir (son dilim), kilitli bant yeri 2 yer, Çam balı ürünler arasında. Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 481–510'un hepsi kazanma yolu bulunarak kuruluyor (en çok 7 deneme, en uzun 1,0 sn: 500; 510 0,7 sn). Sürekli Mod 100 aşama (5 seri × 20): hepsi kuruldu, hiçbiri kolaylaşmadı; en uzun 1,5 sn (önceki sürümde 0,9 sn), ortalama 0,22 sn (önce 0,15). Kaba otomatik oyuncuyla ölçülmedi. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 11 yeni durum: 17. lokasyonun Bölümler sayfası, 481, 482, 483 ve 491 oyunda, 485'te Çam balı, 486 oyunda, 510 oyunda ve kazanınca, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde 376 durum, sorun 0. Telefon boyunda görüntüler: `docs/ekran/lokasyon-17/`. Gerçek telefonda denenmedi.

### 0.57 16. lokasyon Küçükçetmi Çiftliği, çabuk bozulan ürün, Üzüm (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-16`)

- Kemal'in kararları (5 Aralık; ajansın planı Kems-Ajans gece turu 5 Aralık, "DK Lite 15–17. lokasyon planı"):
  - 16. lokasyonun yeni öğesi **çabuk bozulan ürün**: **hem bantta öbür toplardan hızlı erir** (planda iki kat), **hem sütunda beklerken de süresi işler**. Sayılar onaylı 7 Aralık.
  - 16. lokasyonun hediyesi **tek ürün: "Üzüm"** (Kemal seçti). Çizimi Canva'dan (5 Aralık; kaynağı `docs/lisanslar.md`).
  - Öğeye ad konmadı (adı [Kemal]); ekranda ad satırı yok, yalnız ne yaptığı yazar.
  - **Kemal, 5 Aralık (ilk sürümden sonra üç cevap):** (1) sütunda **yalnız en üstteki** top bozulur, böyle kalsın; (2) **"Bozulma yok" açıkken çabuk bozulan ürün de bozulmaz**, böyle kalsın; (3) 451 tanıtım bölümünde halkalı top **baştan bir sütunun en üstünde** görünsün (yapıldı, aşağıda).
- **16. lokasyon:** bölüm 451–480, toplam 480 bölüm. Adı **Küçükçetmi Çiftliği** (Kemal'in 1 Aralık'ta onayladığı ad, 0.53). Rengi ekip seçti (zeytin yeşili `#6f7d33`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (15 × 75). Lokasyon kartı albümde 16. kart. Zorluk 0.52'deki testere dişi kuralından kendiliğinden geldi (müşteri 21 → 24, bant 9 → 8; 10'luk dalga üstüne biner; 470 ve 480'de bant 6); kurala dokunulmadı.
- **Çabuk bozulan ürün** (adı [Kemal]): her bölümde bölümün istenen çeşitlerinden **biri** çabuk bozulur (bölümden bölüme değişir; aynı bölüm hep aynı). O çeşidin toplarının çevresinde **ince halka** var: dolu kısmı kalan süreyi gösterir, süre azaldıkça sarıdan kiremide döner.
  - **Bantta:** öbür toplardan **2 kat hızlı** erir (onaylı 7 Aralık). "Bozulma: 2 tur"da 1 turda erir, yarım puana 0,5 turda düşer; "1 tur"da 0,5 turda erir.
  - **Sütunda:** yalnız sütunun **en üstünde (parlak) duran** çabuk bozulan topun süresi işler, bantta normal bir topun hızıyla (onaylı 7 Aralık); alttaki soluk toplarınki işlemez. Süresi biterse top **sütunda erir**: yerinde solup kaybolur, öbürleri yukarı kayar, ortak saklı sıradan sıradaki top alta gelir. Sütunda geçen süre bantta sürer (top banda yarı bozulmuş gider). Kilitli sütunda süre işlemez.
  - **"Bozulma yok" seçiliyse** çabuk bozulan ürün de bozulmaz, halkası dolu durur (Kemal, 5 Aralık).
  - **Fazla top:** o çeşitten istenenin %25'i kadar top (onaylı 7 Aralık) fazla toplardan o çeşide ayrılır; toplam top sayısı değişmez. %50 denendi: bölüm kurma bilgisayarda 3,8 saniyeye çıktı, bu yüzden %25.
  - Eriyen toplar kalanları yetmez yaparsa bölüm eskisi gibi **"Top kalmadı"** ile biter.
  - **451'de halkalı top baştan açık bir sütunun en üstünde** (Kemal, 5 Aralık): bölüm kurulurken öyle olmayan dizilim geçilir; o top buzsuz ve açık gelir. Yalnız 451 değişti (bölüm yine kazanma yolu bulunarak kuruluyor, 2. denemede); 0–450 ve 452–480 birebir aynı (önce/sonra karşılaştırıldı).
  - **"Yeni!" penceresi 451'de:** halkası bir kısmı boşalmış bir top ve "Halkalı top çabuk bozulur: bantta öbürlerinden hızlı erir, sütunun en üstünde beklerken de süresi işler." İngilizcesi ekibin.
  - **Sürekli Mod'da da gelir; Günlük Bölüm'de yok** (öbür yeni öğeler gibi).
  - **Bölümü kuran çözücü** süreyi bilmez (sabır ve erime gibi, 0.50): "kazanılabilir" kanıtı bant ve sütun sırası içindir; bozulma oyuncunun hızına bağlıdır, payı fazla toplar verir.
- **Kilitli bant yeri 451'den seyrek** (planda "sürer, seyrek"; onaylı 7 Aralık): yeni dilim 451'den turla açılan **1 yer** (444–450'de 3 yerdi). Sürekli Mod son dilimi aldığı için orada da 3 yerden 1 yere indi.
- **Üzüm** (dondurma; İngilizcesi ekibin: "Grape"; rengi ekip seçti `#6a4c9c`, onaylı 7 Aralık): hediye sırasında **455. bölüm** (lokasyonun 5. bölümü; onaylı 7 Aralık). Resmi Canva çizimi (`public/gorseller/urunler/uzum.webp`; Canva'nın resim üretme aracıyla, 3. tur dondurma çizimi örnek verilerek; Karadut'tan ayrılsın diye menekşe tonunda; kaynak `docs/lisanslar.md`).
- **Değişmeyenler:** 0–450'nin dizilimi birebir aynı (önce/sonra karşılaştırıldı: 451 bölümün kurulmuş hâli bayt bayt aynı). Kayıt aynı; 450'yi bitirmiş oyuncuda 451 açılır, Sürekli Mod girişi 480 bitene kadar kapanır.
- **Sürekli Mod'a etkisi:** en üst dilim artık 471–480; 16 lokasyonun rengi döner; çabuk bozulan ürün gelir, kilitli bant yeri 1 yer. Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 451–480'nin hepsi kazanma yolu bulunarak kuruluyor (en çok 5 deneme, en uzun 0,4 sn: 480). Kaba otomatik oyuncu (basit kurallarla dokunan, insandan hızlı ama akılsız; her bölüm 4 kez, "Bozulma: 2 tur"): 451–480'de 120 oyunun 42'si kazanıldı; aynı bölümler bozulma kapalıyken 27; karşılaştırma için 421–450'de 54. Kaybedilenlerin hepsi müşterinin sabrı bitip gitmesiyle ("kaçtı"); **"Top kalmadı" hiç olmadı**. Sütunda eriyen top 20 oyunda toplam 24. Otomatik oyuncu kaba olduğu için bu sayılar zorluk ölçüsü değil, yalnız "çabuk bozulan ürün bölümü kazanılmaz yapıyor mu" sorusuna bakar. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 7 yeni durum: 16. lokasyonun Bölümler sayfası, 451 tanıtımı, 456'da çabuk bozulan top bantta ve sütunda, 455'te Üzüm, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde 332 durum, sorun 0. Sütunda erime görüntüsünde süre elle sona yaklaştırıldı. Telefon boyunda görüntüler: `docs/ekran/lokasyon-16/`. Gerçek telefonda denenmedi.

### 0.56 15. lokasyon Düzada İlkokulu, kilitli bant yeri, Kakaolu süt (Kemal, 5 Aralık 2026; öneri, `ajans/lokasyon-15`)

- Kemal'in kararları (5 Aralık; ajansın planı Kems-Ajans gece turu 5 Aralık, "DK Lite 15–17. lokasyon planı"):
  - 15. lokasyonun yeni öğesi **kilitli bant yeri**; **iki açılma biçimi de olacak, farklı bölümlerde farklı zorlukla:** (a) belli sayıda müşteri karşılanınca kendiliğinden açılır, (b) bant her tur döndüğünde bir kilit açılır. Hangi bölümde hangisi ve sayılar onaylı 7 Aralık.
  - 15. lokasyonun hediyesi **tek ürün: "Kakaolu süt"** (Kemal seçti). Çizimi Canva'dan (5 Aralık).
  - Yalnız 15. lokasyon; 16 ve 17 sonra, ayrı iş.
- **15. lokasyon:** bölüm 421–450, toplam 450 bölüm. Adı **Düzada İlkokulu** (Kemal'in 1 Aralık'ta onayladığı ad, 0.53; ayar dosyasına bu adla girdi). Rengi ekip seçti (arduvaz mavisi `#56708a`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (14 × 75). Lokasyon kartı albümde 15. kart. Zorluk 0.52'deki testere dişi kuralından kendiliğinden geldi (müşteri 20 → 23, bant 9 → 8, iki çeşit oranı 0,62 → 0,72; 10'luk dalga üstüne biner); kurala dokunulmadı.
- **Kilitli bant yeri** (adı [Kemal]; ekranda ad satırı yok, kilitli sütundaki gibi yalnız ne yaptığı yazar): bantta bazı yerler asma kilitli başlar; kilit bantla birlikte döner, oraya top konmaz. "Bant" sayacı kilitli yerleri saymaz. Kilit açılınca yukarı uçup kaybolur, yer boşalır.
  - (a) **Müşteriyle açılan:** kilidin köşesindeki mor rozette kaç müşteri kaldığı yazar; o kadar müşteri karşılanınca kilitlerin hepsi birden açılır. Sabrı bitip giden müşteri sayılmaz (kilitli sütundaki gibi).
  - (b) **Turla açılan:** kilidin çevresinde sarı bir halka bandın turuyla dolar (yalnız sıradaki kilidinki); bant bir tur dönünce o kilit açılır, sonra sıradakinin halkası dolmaya başlar. Bekleyen oyuncu bütün kilitleri açar; bant dolu olsa da "Bant doldu" ile bölüm bitmez, kilit açılması beklenir.
  - **Dilimler (onaylı, Kemal 7 Aralık 2026; ayar dosyası `bolumler.yeniOgeler.kilitliBantYeri`):** 421–428 müşteriyle, 1 yer, 3 müşteri · 429–435 müşteriyle, 2 yer, 4 müşteri · 436–443 turla, 2 yer · 444–450 turla, 3 yer. Dar bantlı bölümde kilit sayısı azalır: kilitler açılmadan en az 4 yer açık kalır (onaylı 7 Aralık; 440 ve 450'de bant 6, kilit 2).
  - **"Yeni!" penceresi iki kez:** 421'de (müşteriyle açılan: "Kilitli bant yerine top konmaz; 3 müşteri karşılanınca açılır.") ve 436'da (turla açılan: "Kilitli bant yerine top konmaz; bant her tur döndüğünde bir kilit açılır."). Pencerede bandın küçük bir parçası: iki top, ortada kilitli yer. İngilizceleri ekibin.
  - **Sürekli Mod'da da gelir** (son dilim: turla, 3 yer; bant darsa az). **Günlük Bölüm'de yok** (öbür yeni öğeler gibi).
  - **Bölümü kuran çözücü:** müşteriyle açılan kilitte bant o kadar müşteri karşılanana dek dar sayılır; turla açılanda dar sayılmaz (bant kendiliğinden döner, oyuncu bekleyerek bütün kilitleri açabilir; çözücü zaten sabrı ve erimeyi hesaba katmıyor, 0.50). Yani turla açılan kilit "kazanılabilir" kanıtını değiştirmez, yalnız oyuncuyu bekletir.
- **Kakaolu süt** (içecek; İngilizcesi ekibin: "Cocoa milk"; rengi ekip seçti, onaylı 7 Aralık): hediye sırasında **425. bölüm** (lokasyonun 5. bölümü, 14'teki 395 gibi; bölüm onaylı 7 Aralık). 425 ilk kez kazanılınca "Yeni ürün!" penceresi, 426'da mutlaka gelir. Resmi `public/gorseller/urunler/kakaolu-sut.webp`: Canva çizimi (5 Aralık; Kemal "eksik ikonları Canva'dan"), öbür ürünlerle aynı tarzda; önce soluk yer tutucuydu.
- **Değişmeyenler:** 0–420'nin dizilimi birebir aynı (önce/sonra karşılaştırıldı: bütün bölümlerin kurulmuş hâli aynı). Kayıt aynı; 420'yi bitirmiş oyuncuda 421 açılır, Sürekli Mod girişi 450 bitene kadar kapanır, süren seri saklanır (0.50).
- **Sürekli Mod'a etkisi:** en üst dilim artık 441–450; 15 lokasyonun rengi döner; kilitli bant yeri gelir. Süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (5 Aralık, bilgisayarda):** 421–450'nin hepsi kazanma yolu bulunarak kuruluyor (en çok 7 deneme, en uzun 0,7 sn: 450). Sürekli Mod 100 aşama (5 seri × 20): hepsi kuruldu, hiçbiri kolaylaşmadı, en uzun 0,5 sn. Kaba otomatik oyuncuyla ölçülmedi. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 11 yeni durum: 15. lokasyonun Bölümler sayfası, 421 ve 436 tanıtımı, 421 ve 436 oyunda, iki kilidin açılışı, 425'te Kakaolu süt, 426 oyunda, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde 304 durum, sorun 0. Açılış görüntülerinde kilit elle açtırıldı (müşteri sayısı 3'e, bandın turu 1'e çekildi); oynayarak açılması bilgisayarda izlenmedi. Telefon boyunda görüntüler: `docs/ekran/lokasyon-15/`. Gerçek telefonda denenmedi.

### 0.55 Günlük Bölüm: takvim, yıldız, pul (Kemal, 1 Aralık 2026; öneri, `ajans/gunluk-bolum`)

- Kemal'in kararları (1 Aralık, KKM; ajansın planı Kems-Ajans `oneriler/pul-kazanim-plani-01-12-2026.md`; örnek kart oyunundaki günlük mücadele):
  1. **Günün bölümü herkese aynı:** bulmaca tarihten çıkan sabit tohumla Sürekli Mod'un kazanılabilir bölüm kurulumuyla kurulur; çeşitler oyuncunun açtığı ürünlerle eşlenir. Tek orta zorluk, kendi ayarı.
  2. **Giriş ekranında yeni düğme** → günlük bölüm takvim penceresi (kart oyunundaki gibi; geri ok en çok Ekim 2026'ya). Bugün ve geçmiş günler oynanır; kazanılan güne yıldız.
  3. **Kaybedince 1 can gider** (oyunun can sistemiyle).
  4. **Pul:** ayın takvimi (bütün günleri) tamamlanınca o ayın pulu; çeyreğin üç pulu tamamlanınca büyük pul (`src/pul/seri.ts`). Geçmişe dönük tamamlanabilir.
  5. **Ayın görevi kalkar** (belgeden ve koddan: `src/gorev.ts` ve bağlı her şey). "Oyun o ay açılınca pul" DENEME kuralı (`src/main.ts`) kalkar. Kemal: "Daha oyunu yayınlamadığımız için kayıp olacak bir şey yok": geçiş ya da koruma kodu yazılmadı; eski kayıtlar (`dk-lite-pul`, `dk-lite-gorev-bolum`) artık okunmuyor.
- **Ekranda:**
  - Giriş ekranında "Bölümler"in altında **"Günlük Bölüm"** düğmesi (İngilizcesi "Daily Level"; ad Kemal'in, 1 Aralık 2026). Takvim penceresinin başlığı da "Günlük Bölüm". Bugün kazanıldıysa yazının önünde küçük sarı yıldız.
  - **Takvim penceresi:** üstte ay ve yıl, altında yıldız sayısı ("★ 12 / 31"); iki yanda önceki / sonraki ay okları (geri en çok Ekim 2026, ileri en çok bu ay). Pazartesi'den başlayan ızgara: kazanılan gün sarı ve yıldızlı, bugün mor çerçeveli, seçili gün mor, gelecek günler soluk ve kapalı. Altta seçili günün tarihi ("Bugün" ya da "★ Kazanıldı") ve **Oyna** (kazanılmışsa **Tekrar Oyna**). En altta ayın pulu: ay tamamsa resmiyle "Ayın pulu kazanıldı.", değilse soluk çerçeve ve "Ayın bütün günlerini kazan, ayın pulu gelsin." Geri tuşu ve ✕ pencereyi kapatır.
  - **Oyun:** üst şeritte bölüm numarası yerine günün tarihi ("1 Aralık"). Bölüm numaralı bölümlerdeki gibi oynanır; yardımcılar kullanılır.
  - **Sonuç penceresi:** başlıkta tarih ("1 Aralık 2026"); yıldızlar, puan, müşteriler, hamle; "Takvim" satırında bu ayın yıldızları. Kazanınca **Takvim**; kaybedince **Takvim** ve **Tekrar Oyna**. Ay tamamlandıysa ardından **"Ayın pulu!"** penceresi (çeyrek de tamamsa **"Büyük pul!"**, iki pul yan yana).
  - Albüm → Pullar'ın altındaki not yeni kurala göre: "Bir ayın bütün günlük bölümleri kazanılınca o ayın pulu gelir. …"
- **Bölüm kurma** (`src/bolum.ts` → `gunlukBolumKur`): tohum tarihten (`src/gunlukBolum.ts` → `gunlukTohum`). Bulmaca hep aynı ilk çeşitlerle kurulur, çözücü kazanma yolu bulamazsa sıradaki deneme; sonra her çeşit oyuncunun açtığı ürünlerden birine eşlenir (hangisi de tarihten). Böylece sütunlar, saklı sıra ve müşterilerin istekleri herkeste aynı, ürün resimleri oyuncunun kendi ürünleri. Yeni öğe yok (buzlu top, gizli top, aceleci müşteri, kilitli sütun, üç çeşit); sade bulmaca (öneri, karar değil).
- **Zorluk** (ayar dosyası `gunluk`; `docs/ayar-dosyasi.md`): onaylı, Kemal 7 Aralık 2026: 10. bölümün değerleri: 4 sütun, 4 çeşit, 15 müşteri, istek 3–5, bant yeri 10, iki çeşit oranı 0,5; hamle sınırı açık (Sürekli Mod'daki gibi). Bir sayı değişirse bütün günlerin bulmacası değişir.
- **Ne zaman oynanır:** 4 çeşit için oyuncunun en az 4 ürünü açık olmalı (başlangıçtaki 3 dondurma ve 0. bölümün hediyesi; yani 0. bölüm bitince). Daha önce takvim açılır, "Oyna" yerine "4 ürün açılınca oynanır." yazar.
- **Can:** başlamak can ister (can yoksa "Can yok" penceresi). Kaybedince ya da yarıda bırakınca (~~Ana Sayfa,~~ Baştan Başla, başka bölüm başlatmak) 1 can gider; sınırsız candayken gitmez. Uygulamayı kapatmak kaybetmek değildir. **16 Aralık 2026, Kemal (0.93): "Ana Sayfa" artık yarıda bırakmak değil; günlük bölüm de bekler, girişte "Devam Et", can gitmez.**
- **Neye girmez** (öneri, karar değil): numaralı bölümlerin kaydına, galibiyet serisine, sandığa ve yıldız parasına girmez; rozet sayaçları (karşılanan müşteri) sayar. 7 günlük "Günlük Ödül" (0.34) olduğu gibi durur.
- **Kayıt:** kazanılan günler telefonda (`dk-lite-gunluk-bolum`). Ayrı pul kaydı yok: kazanılan aylar bu yıldızlardan hesaplanır (`src/pul/kazanma.ts`). Gelecek bir güne yıldız konmaz.
- **Değişmeyenler:** 0–420'nin dizilimi birebir aynı (önce/sonra karşılaştırıldı). Sürekli Mod aynı.
- **Kaldırılanlar:** `src/gorev.ts` (ayın görevi sayacı) ve sonuç penceresindeki görev sayımı; `src/main.ts`'teki "oyun açılınca pul" çağrısı; `pulAyiniKazan`; belgedeki ayın görevi kuralları (0.49, 0.50).
- **Deneme (1 Aralık, bilgisayarda):** Ekim 2026 – Aralık 2027 arasındaki 457 günün hepsi kazanma yolu bulunarak kuruldu (en çok 2 deneme; ortalama 2 ms, en uzun 0,16 sn); aynı gün iki kez kurulunca aynı, az ürünlü ve çok ürünlü oyuncuda yapı aynı. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 13 yeni durum: giriş düğmesi, takvim, kazanılmış gün, ay tamam, ilk ay, yeni oyuncu, oyun, bırakma sorusu, sonuç kazandı / kaybetti, ayın pulu, büyük pul, sonuçtan takvim) iki telefon boyutu ve iki dilde, sorun 0. Görüntüler: `docs/ekran/gunluk-bolum/`. Gerçek telefonda denenmedi.

### 0.54 Güney Burnu'nun içeriği: Meraklı müşteri, üç yeni hediye ürün (Kemal, 1 Aralık 2026; öneri, `ajans/guney-burnu-icerik`)

- Kemal'in üç cevabı (0.52'deki açık sorular; KKM'den):
  - **Üç çeşit isteyen müşterinin adı: "Meraklı müşteri"** (açıklaması: her şeyden biraz tatmak ister). Ekrandaki yer tutucunun yerine; 391. bölümün "Yeni!" penceresinde ad ve "Her şeyden biraz tatmak ister: üç çeşit ister, üçü de tamamlanınca gider." yazar. İngilizcesi ekibin önerisi: "Curious customer" (açıklaması "Wants a little taste of everything: asks for three kinds and leaves once all three are done."); öbür öğelerin İngilizcesi gibi düz anlatım. Kemal değiştirebilir.
  - **Yeni hediye ürünler: Kaymak ve İncir (dondurma), Şeftali suyu (içecek);** sırayla 395, 405 ve 415. bölümde (Kemal onayladı). Ayar dosyasında `urunler` ve `hediyeler`e girdi; ürün o bölüm ilk kez kazanılınca "Yeni ürün!" penceresiyle açılır ve sonraki bölümde mutlaka gelir. İngilizce adları ekibin: Clotted cream, Fig, Peach juice. Renkleri ekip seçti (onaylı 7 Aralık).
  - **Zorluk: bugünkü testere dişi kalır;** 391–420'nin sayılarına dokunulmadı (müşteri, bant, iki ve üç çeşit oranı aynı).
- **Görseller yer tutucu:** üç ürünün çizimi yok (İllüstratör çizecek, Kemal onaylayınca girer). Şimdilik `public/gorseller/urunler/kaymak.webp`, `incir.webp`, `seftali-suyu.webp`: türün mevcut simgesinin (dondurma topu, içecek bardağı) soluk, ürün rengine boyanmış hâli, üstünde baş harf (K, İ, Ş). Yer tutucu olduğu bakınca belli. Gerçek çizim gelince yalnız bu dosyalar değişir, kod değişmez.
- **Etkisi:** 396–420'nin ürün karışımı değişti (yeni ürün sonraki bölümde gelir ve bir süre sık gelir; 0.38, `yeniUrun`). Bölümleri kuran çözücü her bölümü yine kazanma yolu bularak kurar. 0–395 aynı. Sürekli Mod açılmış bütün ürünlerden seçtiği için orada da yeni ürünler gelir.
- **Not (Kemal, 1 Aralık):** 2. lokasyonun adı "Stadyum" kalır; Stadyum bir yer ya da bina değil, **Stadyum Mahallesi**'nin adıdır. 9. lokasyon Dirlik Stadı ayrı yerdir (stadın kendisi).
- Gerçek telefonda denenmedi.

### 0.53 Lokasyon adları 6–17 (Kemal, 1 Aralık 2026; öneri, `ajans/lokasyon-adlari`)

- Kemal, künyeden önerilen 12 adı onayladı (sırayla; yazım aynen): 6 **Kuzey Plajı** · 7 **Kemsköy Caddesi** · 8 **Deniz Feneri** · 9 **Dirlik Stadı** · 10 **Merkez Pazarı** · 11 **Liman İdare Binası** · 12 **Sahil Yolu** · 13 **Sahil Merdiveni** · 14 **Güney Burnu** · 15 **Düzada İlkokulu** · 16 **Küçükçetmi Çiftliği** · 17 **Ada Tepesi**.
- Oyunda 14 lokasyon var: 6–14'ün adı ayar dosyasında (`src/veri/oyun-ayarlari.json`, `lokasyon.liste`) "Lokasyon N" yerine geldi. Ad gösteren her yer oradan okur: Bölümler ekranının başlığı, albümdeki lokasyon kartları, "Yeni kart!" penceresi, Sürekli Mod'daki lokasyon adı.
- **15–17 henüz oyunda yok:** adları bu belgede ve `docs/ayar-dosyasi.md`'de durur; o lokasyonlar açılınca ayar dosyasına bu adlarla girer. Ayar dosyasına şimdi yazılmadı (listeye girmek lokasyonu oyunda açar; Sürekli Mod'un renk dönüşü de listeyi sayar).
- **İngilizce:** yer adları çevrilmez (0.39); 1–5 gibi 6–14 da İngilizcede Türkçe adıyla görünür. "Lokasyon N" → "Location N" çevirisi adı konmamış lokasyon için durur.
- **Uzun adlar sığsın** (yalnız yazı boyu): albümdeki kartlarda ad biraz küçüldü ve iki satıra dengeli kırılır, küçük telefonda (360×640) ürün simgeleri de biraz alçaldı; yıldız etiketi artık kırpılmaz. Bölümler ekranının başlığında ad ev düğmesiyle can göstergesinin arasına sığmazsa yazı küçülür (ör. "Liman İdare Binası", "Kemsköy Caddesi"). Ekran denetimine kartın içine taşan ad / yıldız denetimi ve iki yeni durum (7. ve 11. lokasyonun Bölümler sayfası, 11. lokasyonun kart penceresi) eklendi. Görüntüler: `docs/ekran/lokasyon-adlari/`. Gerçek telefonda denenmedi.
- Not: 2. lokasyon "Stadyum" (Stadyum Mahallesi; mahallenin adı, bir yer ya da bina değil; Kemal, 1 Aralık), 9. lokasyon "Dirlik Stadı" (stadın kendisi); ikisi ayrı lokasyon olarak duruyor (Kemal'in onayladığı liste aynen).

### 0.52 Yeni bölümler: 14. lokasyon, testere dişi zorluk, üç çeşit isteyen müşteri (Kemal, 30 Kasım 2026; öneri, `ajans/lokasyon-14`)

- Kemal'in cevapları (30 Kasım; ajansın planı Kems-Ajans `oneriler/oyun-30-11-2026-dk-lite-yeni-bolumler.md`): **4 yeni lokasyon, 120 bölüm** (510'a kadar; sayılar onaylı 7 Aralık); zorluk **"testere dişi gibi"**: her lokasyonun başı kolay, 30 bölümde zorlaşır; yeni lokasyonda biraz düşer, ama her seferinde bir öncekinden biraz yüksekten başlar; **yeni hediye ürünler** (hangi ürünler: Kemal seçecek) ve **yeni öğe**: üçü de ("üçü de müthiş"): üç çeşit isteyen müşteri, kilitli bant yeri, çabuk bozulan ürün; her yeni lokasyona bir tane. Adlar [Kemal] (lokasyon adları için künyeden aday listesi gelecek).
- **Bu adımda yalnız ilk yeni lokasyon:** 14. lokasyon, bölüm 391–420. Toplam 420 bölüm. Adı "Lokasyon 14" (öbür adsızlar gibi; [Kemal]); rengi ekip seçti (çivit, `#5b6bd1`; onaylı 7 Aralık). Kilidi öbürleri gibi toplam yıldızla (13 × 75). Lokasyon kartı albümde 14. kart olarak gelir, bitince para verir (0.39, 0.43).
- **Testere dişi** (ayar dosyası `bolumler.lokasyonDalgasi`; bütün yeni lokasyonlar için kural, oyunda bugün yalnız 14 açık): 391'den sonra her lokasyonun 1. bölümü "başlangıç", 30. bölümü "bitiş" değerinde; aradakiler düz artar. Sonraki her lokasyonda ikisi de `lokasyonBasiArtis` kadar yukarı kayar. 10'luk dalga (5. zor, 6. rahat, 10. çok zor ve sandık; 0.27) üstüne eskisi gibi biner. Sayılar onaylı (Kemal, 7 Aralık 2026):
  - 14. lokasyon: müşteri 19 → 22, çeşit 6, bant yeri 9 → 8, iki çeşit oranı 0,60 → 0,70 (390'da müşteri 22 ve bant 8 idi; 391'de biraz düşer).
  - Her yeni lokasyonda: müşteri +1, iki çeşit oranı +0,02 (15. lokasyon 20 → 23 gibi; iki çeşit oranı en çok 0,8).
  - Çeşit 6'da kalır (4 sütunla daha fazlası sütunları tıkar; 29 Ekim'den beri sınır).
- **Üç çeşit isteyen müşteri** (adı "Meraklı müşteri"; Kemal, 1 Aralık; 0.54): 391'den sonra müşterilerin kabaca %15'i (onaylı 7 Aralık) istediği toplamı üç farklı çeşide böler, her birinden en az bir tane. Balonda üç simge yan yana, kalan adetler köşede küçük rozette (0.37'deki iki çeşit balonu gibi; simgeler balona sığacak kadar küçülür). 391. bölümde "Yeni!" penceresiyle tanıtılır; o bölümde 2. müşteri mutlaka üç çeşit ister. Sürekli Mod'da da gelir.
- **Hediye ürünler:** bu adımda yeni ürün yok; hangi ürünlerin geleceğini **Kemal seçecek**, çizimleri gelince hediye sırasına girer (ayar dosyası `hediyeler`). Cevaplandı (Kemal, 1 Aralık; 0.54): Kaymak 395, İncir 405, Şeftali suyu 415; çizimleri gelene kadar yer tutucu.
- **Değişmeyenler:** 0–390'ın dizilimi birebir aynı (önce/sonra karşılaştırıldı: bütün bölümlerin kurulmuş hâli aynı). Kayıt aynı; 390'ı bitirmiş oyuncuda 391 açılır, Sürekli Mod girişi 420 bitene kadar kapanır, süren seri saklanır (0.50).
- **Sürekli Mod'a etkisi:** sonsuz bölümler en üst dilimin zorluğunu alır (bugün 411–420; önceden 381–390) ve üç çeşit isteyen müşteri orada da gelir; 14 lokasyonun rengi döner. Bu yüzden süren bir serinin sıradaki aşamaları önceki sürümden farklı dizilimle kurulur.
- **Deneme (30 Kasım, bilgisayarda):** 0–420'nin hepsi kazanma yolu bulunarak kuruluyor (bölümü kuran çözücü; 391–420'de en çok 5 deneme, en uzun 0,3 sn). Kaba otomatik oyuncu (sabır ve erime yok sayılır, açgözlü seçer; dikkatli bir insan kadar iyi değil, yalnız karşılaştırma için): 361–390'da 11/30, 391–420'de 13/30 kazandı; yani 14. lokasyon 13. lokasyondan sert değil. Ekran denetimi (`araclar/ekran-denetimi.cjs`; 5 yeni durum: 14. lokasyonun Bölümler sayfası, 391 tanıtımı, 391 oyunda, lokasyon kartı, albüm) iki telefon boyutu ve iki dilde 176 durum, sorun 0. Telefon boyunda görüntüler: `docs/ekran/lokasyon-14/`. Gerçek telefonda denenmedi.
- **Sıradakiler** (her biri ayrı PR): 15. lokasyon (421–450) ve kilitli bant yeri; 16. lokasyon (451–480) ve çabuk bozulan ürün; 17. lokasyon (481–510) ve üçüncü öğenin sonrası. Hangi öğenin hangi lokasyona gideceği sırası ajansın önerisi; Kemal değiştirebilir.

### 0.51 Uygulama ikonu (Kemal, 30 Kasım 2026)

- Bütün oyunlar için ortak dilde, Google Play'e hazır ikonlar (ajans hazırladı; Kemal onayladı: "ikisine de koysun"). DK Lite'ınki: mor zemin, ince çift sarı çerçeve, Kemal'in külahlı logosu hiç değişmeden ortada, sağ altta sarı "Lite" etiketi.
- Görsele dokunulmadı, yalnız boyutlandırıldı (`araclar/ikon-boyutlari.py`): `public/ikon/` altında 1024 (asıl), 512 (Google Play), 192 (Android ana ekran), 32 ve 16 (sekme), `favicon.ico`, `apple-touch-icon.png` (180). Tek istisna iPhone ikonu: iPhone saydam köşeleri siyaha boyadığı için yalnız o boyda köşeler kenarın moruyla doldu; iPhone köşeyi kendisi yuvarlar.
- `manifest.webmanifest` eklendi: telefonda "ana ekrana ekle" denince ikon ve "DK Lite" adıyla, tam ekran ve dik açılır. Ad çalışma adı; yayın adı [Kemal].
- Denendi: tarayıcı manifesti hatasız okuyor, "ana ekrana ekle"ye engel yok, bütün ikon dosyaları açılıyor. Boylar: `docs/ekran/ikon/dk-lite-ikon-boylari.png`. Gerçek telefonda ana ekrana eklenip denenmedi.
- Not: ikonun asıl PNG'si bu oturuma sıkıştırılmış kopya olarak geldi; asıl dosya gelirse aynı araçla yeniden boyutlandırılır.

### 0.50 Sonsuz bölümler (Sürekli Mod): numaralı bölümler bitince kaybedene kadar (Kemal, 16 Kasım 2026; belge kesinleşti; kod 16 Kasım; ad, çarpan ve açık soru 3 Kemal 17 Kasım; görev sayımı Kemal 19 Kasım teyit)

- Kemal: "boşu eksiği olmayan, yanana (kaybedene) kadar ilerleyebileceğin mod, kart oyunundaki gibi". Modun adı şimdilik "Sürekli Mod" (İngilizcesi "Endless Mode"; çalışma adı; Kemal, 17 Kasım); bu belgede "sonsuz bölümler" de aynı mod için kullanılır. Kemal'in 6 cevabı (S1–S6) aşağıya işlendi; ajansın taslağı: Kems-Ajans `oneriler/dk-lite-sonsuz-mod-16-11-2026.md`.
- **Ne zaman açılır (sigorta; Kemal, S1):** oynanacak numaralı bölüm kalmadığında. Bugün bu, 390. bölüm kazanılıp yeni bölüm kalmayınca demektir. İleride yeni numaralı bölüm eklenirse önce onlar oynanır; sonsuz bölümler yalnız oynanmamış numaralı bölüm kalmadığında açıktır. Yeni bir yıldız kilidi yok. Bölümler ekranında son lokasyondan sonra bir giriş; giriş ekranında "Başla" oynanmamış numaralı bölüm kalmamışsa sonsuz bölümleri açar (öneri, karar değil).
- **Bir sonsuz bölüm nasıl kurulur:** numaralı bölümlerle aynı yolla (0.9, `bolumKur`): ürünler o ana kadar açılmış bütün ürünlerden aynı dönüşümlü seçimle, müşteri ve top dizilimi tohumdan, yeni öğeler (buzlu top, gizli top, aceleci müşteri, kilitli sütun; 0.33) 390. bölümdeki gibi açık. **Her seri yeni dizilimle başlar** (Kemal, S4); seri içinde her sonsuz bölüm bir öncekinden farklıdır.
- **"Boşu eksiği olmayan" nasıl garanti edilir:** numaralı bölümlerdeki kanıt yöntemiyle. Kurulan her dizilim bölümü kuran çözücüden geçer; çözücü bütün müşterileri karşılayan bir yol bulamazsa o dizilim atılır, sıradaki deneme kurulur. Oyuncuya yalnız kazanma yolu bulunmuş dizilim gelir. 3 yıldız hedefi ve hamle sınırı (0.37) bu yoldan hesaplanır, yani sınır her zaman yetecek kadardır. Sınırlar: çözücü erimeyi ve müşterinin sabrını hesaba katmaz (0.7, 0.8); "kazanılabilir" kolay demek değildir (0.47'de otomatik oyuncu 330 ve 390'ı kaybetti). Bölüm kurulurken sonsuza kadar beklenmesin diye deneme sayısına bir sınır konur; sınır aşılırsa bölüm bir kademe kolay kurulur (sınır onaylı, Kemal 7 Aralık 2026).
- **Seri ve aşama** (kart oyunundaki gibi, kart oyunu 8.3): sonsuz bölümler bir seri olarak oynanır. Kazanılan her sonsuz bölüm aşamayı bir artırır (Aşama 1, 2, 3…); sıradaki sonsuz bölüm hemen açılır.
- **Kaybedince (Kemal, S2):** numaralı bölümlerdeki gibi 1 can gider (0.26) ve seri biter: Aşama 1'e dönülür, seri puanı sıfırdan başlar, sıradaki seri yeni dizilimle kurulur. Yarıda bırakmak (duraklatmadan ana sayfa, baştan başla) kaybetmek sayılır ve numaralı bölümlerdeki gibi önce sorar (0.36). Uygulamayı kapatmak kaybetmek değildir; seri kaldığı aşamadan sürer (öneri, karar değil).
- **Zorluk (Kemal, S3):** sonsuz bölümler 390. bölümün en üst zorluğunda kalır; aşama ilerledikçe zorluk artmaz. Yalnız 10'luk dalga sürer: her 10 aşamada 5. zor, 6. rahat, 10. çok zor (0.27). Galibiyet serisinin yardımı (0.34; bant yeri, sabır) sonsuzda da geçerli (öneri, karar değil).
- **Görünüm (Kemal, S5):** 13 lokasyonun zemini ve rengi sırayla döner; her 30 aşamada bir sonraki lokasyon (Aşama 1–30 Liman, 31–60 Stadyum …; 13. lokasyondan sonra yine Liman). Yeni lokasyon, yeni ürün ya da yeni öğe yok.
- **Yıldız, puan ve ödül (Kemal, S6):**
  - Yıldız sonuç penceresinde görünür (0.37 kuralıyla); yıldız parasına, lokasyon kilidine ve toplam yıldıza girmez.
  - Seri puanı kazandıkça birikir: her sonsuz bölümün puanı aşamayla çarpılarak eklenir (kart oyunundaki formül a gibi). Çarpan yarım kat (Kemal, 17 Kasım): katsayı 1 + (aşama − 1) × 0,5; Aşama 2 ×1,5, Aşama 3 ×2.
  - Her 10 aşamada sandık (0.26'daki sandık).
  - En iyi seri (en yüksek aşama) ve en iyi seri puanı saklanır; Bölümler ekranındaki girişte ve sonuç penceresinde görünür (öneri, karar değil).
- **Ayın göreviyle ilişkisi:** kalktı (Kemal, 1 Aralık 2026; 0.55). Ayın görevi belgeden ve koddan çıktı; pul günlük bölümle gelir. Sürekli Mod bir şey saymaz.
- **Kayıt:** telefonda, numaralı bölümlerin kaydından ayrı: o anki aşama ve seri puanı (seri sürüyorsa), serinin tohumu, en iyi seri ve en iyi seri puanı. Numaralı bölümlerin yıldızları ve kaldığı bölüm değişmez.
- **Seri sürerken yeni numaralı bölüm eklenirse (Kemal, 17 Kasım):** seri saklanır. Oynanmamış numaralı bölüm olunca Sürekli Mod girişi kapanır, "Başla" yeni bölümü açar; sonsuz kayıt silinmez, yeni bölümler bitince seri kaldığı aşamadan sürer.
- Sayılar: çarpan yarım kat (Kemal, 17 Kasım), deneme sınırı onaylı (Kemal, 7 Aralık 2026). Açık soru 7. bölümde. İş planı `docs/yol-haritasi.md` → "Bölüm 51 ve sonrası".
- **Kod (16 Kasım 2026; öneri, `ajans/sonsuz-bolumler`):** yukarıdaki kararlar oyunda. Ayrıntı ve kodun seçtikleri:
  - Ayarlar tek yerde, ayar dosyasının `sonsuz` bloğunda (`docs/ayar-dosyasi.md`): aşama başına artış 0,5 (yarım kat: Aşama 2 ×1,5, Aşama 3 ×2; Kemal, 17 Kasım), deneme sınırı 40 (onaylı, Kemal 7 Aralık 2026), sandık her 10 aşamada, lokasyon her 30 aşamada (Kemal'in kararı).
  - Seri puanı: kazanılan sonsuz bölümün puanı × aşama katsayısı (1 + (aşama − 1) × artış).
  - Zorluk: son 10'luk dilimin (381–390) sayıları; 5. aşama 385, 6. aşama 386, 10. aşama 390 gibi kurulur. Kademe kolaylaşması: çok zor → zor → normal → rahat. Ölçüm (16 Kasım, 800 sonsuz bölüm, 20 seri × 40 aşama): hepsi kazanma yolu bulunarak kuruldu, hiçbiri kolaylaşmadı; ortalama 2 deneme, en çok 12; kurulma ortalama 0,1 sn, en uzun 1,4 sn (bilgisayarda; telefonda daha uzun olabilir).
  - Ürünler bütün açılmış ürünlerden, numaralı bölümlerdeki dönüşümlü seçimle; dönüşümün başlangıcı seriden gelir (her seri ayrı sırayla).
  - Sonsuz bölümde buzlu top, gizli top, aceleci müşteri, kilitli sütun ve hamle sınırı açık; "Yeni!" tanıtım penceresi çıkmaz.
  - Galibiyet serisi sonsuzda da sayılır ve yardımı geçerli (öneri, karar değil).
  - Uygulamayı kapatmak kaybetmek değildir; aynı aşama aynı dizilimle açılır (öneri, karar değil).
  - Yarıda bırakmak (ana sayfa, Baştan Başla, sonsuz sürerken Bölümler'den başka bölüme geçmek) önce sorar; evet denirse 1 can gider, seri biter. ~~Numaralı bölümlerde Baştan Başla ve~~ Bölümler'den geçiş eskisi gibi sormaz. **29 Aralık 2026, Kemal (1.27): Baştan Başla numaralı, günlük ve etkinlik bölümünde de sorar.**
  - Bölümler ekranı: 13. lokasyondan sonra bir sayfa; başlık "Sürekli Mod" (İngilizcesi "Endless Mode"; Kemal, 17 Kasım), altında aşamanın lokasyonu, zemin o lokasyonun rengi; ortada kart: aşama, seri puanı, en iyi seri, en iyi puan, 13 lokasyonun sırası, sonraki lokasyonun aşaması, "Başla" / "Devam Et". Giriş ekranında "Başla" sonsuzu açar (öneri, karar değil). Oyun ekranının kendisi lokasyonla değişmez (numaralı bölümlerde de değişmiyor; zemini mağazadaki tema verir).
  - Sonuç penceresi: başlıkta "Aşama N"; yıldız görünür; "Seri puanı" (eklenen ve katsayı) ve "En iyi seri" satırları. Kazanınca "Devam Et" sıradaki aşama; kaybedince "Tekrar Oyna" yeni seri Aşama 1.
  - Ayın görevi sayımı (`src/gorev.ts`) 1 Aralık 2026'da kalktı (0.55).
  - Seri sürerken yeni numaralı bölüm eklenirse: seri saklanır (Kemal, 17 Kasım; kod zaten böyle): oynanmamış numaralı bölüm olunca sonsuz giriş kapanır, "Başla" yeni bölümü açar; sonsuz kayıt silinmez, yeni bölümler bitince seri kaldığı aşamadan sürer.
  - 17 Kasım (öneri, `ajans/surekli-mod`): ekrandaki yer tutucu yerine "Sürekli Mod" / "Endless Mode"; aşama başına artış 0,5. Sonuç penceresinde katsayı Türkçede virgülle (×1,5) yazılır.
  - Deneme (16 Kasım, bilgisayarda): ekran denetimi iki telefon boyutu ve iki dilde 37 durum, sorun 0 (sonsuz için 5 yeni durum). Akış denemesi 26 madde geçti (açılış, kazanma, kaybetme, yarıda bırakma, sandık, lokasyon, kayıt, görev sayımı). Kaba otomatik oyuncu 3 seride Aşama 1'i kazandı, Aşama 2'yi kaybetti; numaralı 390'ı da kaybetti; bu oyuncu dikkatli oynamadığı için zorluk ölçüsü değildir.
  - Gerçek telefonda denenmedi.

### 0.49 Ödül: pul koleksiyonu (Kemal, 15 Kasım 2026)

- Posta pulları bütün oyunlarımızın **ortak ödül sistemi**; DK Lite da buna katılır.
- **Her ay bir pul.** Bir çeyreğin üç aylık pulu toplanınca daha büyük ve süslü **4. pul** gelir ("3+1" seri). Kazanılan pul kaybolmaz.
- Gerçek posta pulu gibi (tırtıklı kenar, ince çerçeve); **her pul ayrı tasarlanır**, tek şablon yok. **Pulun üstünde yazı yok**; çeyrek ve yıl pulun altında, sayfada yazar. Tasarlanana kadar sade yer tutucu durur; görseller Kemal onaylayınca girer.
- Oyunlar arasında ortak bir **koleksiyon sayfası** dili: her yıl bir bölüm, her çeyrekte üç aylık pul ve yanında büyük pul; kazanılan tam renkli, kazanılmayan soluk.
- **Ayın pulu, o ayın takvimi tamamlanınca gelir** (Kemal, 1 Aralık 2026; 0.55): ayın bütün günlerinin günlük bölümü kazanılınca o ayın pulu; çeyreğin üç pulu tamamlanınca büyük pul. Geçmiş ay sonradan tamamlanabilir. (15 Kasım'daki "ayın görevi bitince" kuralı ve ayın görevi kalktı.)
- **Mevcut ödüller pulla birlikte durur, pula dönüşmez** (Kemal, 15 Kasım 2026): rozetler, lokasyon kartları, günlük ödül ve albüm olduğu gibi kalır.
- Ayrıntı: Kems-Ajans deposunda `docs/pul-koleksiyonu.md`. Kod yapısı kart oyunundaki `src/pul/` klasörü örnek alınarak kurulacak.
- Kayıt yapısı oyunda (27 Kasım 2026, öneri; `ajans/pul-kaydi`): `src/pul/seri.ts` (3+1 hesabı) ve `src/pul/pullar.ts` (görsel kaydı, boş; onaylı pul yok), kart oyunundaki düzenle aynı. Pul ekranı, pulun kazanılması ve ayın görevi henüz kodda yok.
- Pul ekranı oyunda (1 Aralık 2026, öneri; `ajans/pul-koleksiyonu`): Albüm'de dördüncü sekme **Pullar**. Koleksiyon Ekim 2026'dan başlar (Kemal onayladı; 7 Aralık 2026'da Ocak 2027'ye alındı, 0.64); her yıl bir kutu (yeniden eskiye), her çeyrek bir satır: üç aylık pul ve yanında büyük pul, altında çeyreğin ayları ve yılı. Kazanılan pul resmiyle (resmi yoksa dolu yer tutucu çerçeve), kazanılmayan soluk, gelecek ay soluk ve kilitli; üstte kazanılan / görünen pul sayısı. Kemal'in onayladığı 4 pul resmiyle oyunda (Ekim, Kasım, Aralık 2026 ve 2026'nın 4. çeyreğinin büyük pulu; `src/pul/pullar.ts`). Pul çerçevesi kart oyunundakinin DOM hâli (`src/pul/pul.ts`). Soluk pul ve açılış (Kemal, 1 Aralık 2026; üç oyunda aynı): kazanılmamış pulda kenar (tırtık, kâğıt) her durumda tam ve net, soluk olan yalnız resim (neredeyse tek renk, çok düşük kontrastlı siluet; sürpriz); takvimdeki ayın pulu resmi varsa siluetle görünür. Pul kazanılınca "Ayın pulu!" penceresinde ~1 sn açılış: soluktan renkliye, hafif büyüyüp yerine oturur; ses yok; "hareketi azalt" açıksa yalnız yumuşak geçiş. Bir kez oynar (`src/pul/acilis.ts`). O günkü DENEME kazanma kuralı ("oyun o ay açılınca pul") 1 Aralık'ta kalktı; pul günlük bölümle gelir (0.55).

### 0.48 Ayarlar tek dosyada (KKM paneli 1. adım) (Kemal, 9 Kasım 2026; öneri)

- Kemal: KKM'de bölümleri, arka planları, hediyeleri "sürükle bırakla" değiştirebileceği bir panel; seçimleri: panel KKM'de Oyunlar ekranında; ilk etapta hediyeler ve sırası, lokasyonlar, mağaza, bölüm ayarları. 1. adım (bu öneri): bu ayarlar kodun içinden tek dosyaya taşındı: `src/veri/oyun-ayarlari.json`. Biçimi: `docs/ayar-dosyasi.md`.
- Ekranda bir şey değişmedi: 0–390 bölümün hepsi önceki hâliyle birebir aynı kuruluyor (karşılaştırıldı). Lokasyon zemin renkleri artık dosyadaki tek renkten türetiliyor; görünüş aynı, albümde Stadyum kartı bir ton açık (haritadaki renkle aynı oldu). Lokasyona resim de verilebilir.
- Derlemeden önce ayar denetimi çalışır (`araclar/ayar-denetimi.mjs`): yanlış değer varsa (sırası bozuk hediye, olmayan ürün, resmi olmayan kostüm, görünüşü olmayan tema ...) Türkçe uyarıyla durur, oyun yayına çıkmaz.
- 2. adım: panel KKM deposunda yapılır (Kems'e iş). Panel dosyayı düzenler ve DK Lite'a öneri açar; Kemal birleştirir.

### 0.47 390 bölüm, 13 lokasyon (Kemal, 9 Kasım 2026; öneri)

- Kemal: "3 lokasyon daha ekleyebilirsin 390 olsun bakalım". Her biri 30 bölüm: Lokasyon 11 (301–330), Lokasyon 12 (331–360), Lokasyon 13 (361–390); adları [Kemal]. Renkleri ekip seçti: turkuaz, bordo, tarçın. Kilidi toplam yıldızla (her lokasyon için 75). Albümde 13 kart; küçük telefonda kartlar biraz alçalır, hepsi sığar.
- Yeni ürün ya da yeni zorluk öğesi yok; son hediye yine 290. bölümde. Zorluk kuralı 300'den önce en üst değerine varmıştı, yeni bölümlerde aynı kalır.
- **Ürün karışımı düzeltmesi:** "son açılan 3 ürün sık gelsin" kuralı (0.39) hediyeler bitince 100 bölüm boyunca hep aynı üç tatlıyı (waffle, ayva tatlısı, künefe) öne çıkarıyordu; bölümler tatlıya boğuluyor, otomatik oyuncu 300'den sonra çok kaybediyordu. Artık bir ürün açıldıktan sonra 30 bölüm "yeni" sayılır (onaylı 7 Aralık); sonra karışım dengeye döner (dondurma, içecek, tatlı eşit). 0–390'ın hepsi kazanılabilir kuruluyor (çözücüyle denendi). Dikkatli otomatik oyuncu: 251–259'da 6/6, 301–390'dan seçilen 12 bölümde 9/12 kazandı (kayıplardan ikisi "çok zor" 330 ve 390).
- Gerçek telefonda denenmedi.

### 0.46 Sandıktan çıkan kalp ortaya oturuyor (Kemal, 9 Kasım 2026; öneri)

- Kemal: "sandıktan çıkıp yükselmesine bayılıyorum ama yükseldikten sonra biraz daha aşağıya inip ortalamalı sanki kendini". Kalp sandıktan çıkıp yükselir, sonra yumuşakça aşağı inip sandığın ağzının ortasına oturur (hareket 0,6 saniyeden 1,2 saniyeye uzadı). Kareler: `docs/ekran/koleksiyon/sandik-kalp.png`. Gerçek telefonda denenmedi.

### 0.45 Telefonun geri tuşu (Kemal, 9 Kasım 2026; öneri)

- **Sorun** (Kemal: "Geri tuşuna basınca komple sayfada geri gidiyor onu istemiyorum, bir önceki menüye dönebileyim"): geri tuşu oyundan çıkıp tarayıcıda önceki sayfaya gidiyordu.
- **Şimdi geri tuşu:** açık pencereyi kapatır (albüm, mağaza, ayarlar, rozet; ödül penceresinde "Tamam" gibi davranır); Bölümler ekranından giriş ekranına döner; oyun sürerken duraklatır, duraklatma menüsündeyken oyuna döner; bölüm sonunda ana sayfaya döner. Giriş ekranında bir şey yapmaz; oyundan çıkmak için tarayıcının sekmesi kapatılır.
- Telefon benzetimiyle denendi. Gerçek telefonda denenmedi; bazı tarayıcılar art arda çok hızlı basılan geri tuşunu farklı işleyebilir.
- **8 Aralık 2026 güncellemesi** (Kemal: "geri hiçbir zaman oyunu kapatmaz, bir önceki ekrana döner"; Cards Club ile aynı düzen; öneri, `ajans/geri-tusu`): bölüm oynanırken geri tuşu artık duraklatmaz, **giriş ekranına döner**; bölüm arkada olduğu gibi bekler (oyunun saati durur), can ve seri gitmez. Girişte "Başla" yerine **"Devam Et"** yazar, kaldığı yerden sürer. Girişten başka bir bölüm, günlük ya da etkinlik bölümü başlatılırsa bekleyen bölüm eskisi gibi yarıda kalmış sayılır (1 can, seri). Giriş ekranında geri tuşu küçük bir soru açar: **"Çıkmak istiyor musun?"** (Hayır / Evet); Hayır ya da yeniden geri soruyu kapatır, Evet tarayıcının geri davranışına bırakır (önceki sayfa varsa oraya gider). Günlük Ödül penceresinde geri tuşu "Al" gibidir (ödül kaybolmaz). Pencere geri tuşunun işini `data-geri` işaretli düğmeyle seçebilir; yoksa ✕, o da yoksa "Tamam". Öbür pencereler, Ayarlar → Hakkında → metin sayfası, Bölümler ekranı, duraklatma menüsü ve bölüm sonu eskisi gibi. Bütün geri işleri tek dinleyicide (`oyun.ts` → `geriTusu`), geçmişte en çok bir ara kayıt durur. Bilgisayarda telefon boyunda denendi; gerçek telefonda denenmedi.
- **16 Aralık 2026 güncellemesi** (Kemal; 0.93): duraklatma menüsündeki "Ana Sayfa" ve Bölümler ekranındaki ev düğmesi de geri tuşu gibi: bölüm bekler, girişte "Devam Et", can ve seri gitmez, soru sorulmaz.
- **16 Aralık 2026 güncellemesi, çıkış** (Kemal: "Play'de gerçekten kapansın, web'de soru çıkmasın"; 0.94): girişteki "Çıkmak istiyor musun?" sorusu yalnız Play paketinde çıkar ve "Evet" uygulamayı kapatır. Web'de girişte geri soru açmaz, tarayıcının kendi geri davranışına bırakılır. Yukarıdaki "Evet tarayıcının geri davranışına bırakır" kuralı kalktı.

### 0.44 Kompakt ekranlar, rozet simgeleri, tema simgeleri (Kemal, 9 Kasım 2026; öneri)

- **Kompakt** (Kemal: "bu kadar altlara kadar yayılmak zorunda değil derdim kompakt olsun her şey"): 0.43'teki "pencere ekranı doldursun" ve giriş ekranının büyümesi geri alındı. Giriş ekranı eski toplu hâlinde; albüm ve mağaza pencereleri içerikleri kadar. Eksik son satırı son kutunun doldurması kaldı. Kalıcı kural da buna göre yazıldı: ekranlar dolu ve derli toplu, içlerinde boş delik yok ama ekrana yayılmazlar.
- **Rozetler** (Kemal: "yalnızca birer ikon ekleyelim üzerine basıldığında açıklamaları görünsün, ikonlar kilitliyken ... sansürlü gibi blurlu olsun"): albümde yalnız simgeler var: bayrak, kişi, kalabalık, yıldız, taç, alev, şimşek, harita iğnesi, külah, kupa, takvim, elmas (simgeleri ekip seçti). Dokununca rozetin adı, ödülü ve "Alındı" ya da "Kilitli" yazan pencere açılır. Kilitli rozetin simgesi bulanık.
- **Tema simgeleri** (Kemal: "kışta kar taneleri, yazda güneş, sonbaharda yaprak, gecede ay"): tema örneklerinde yarı saydam simge var: Gece ay, Sonbahar yaprak, Deniz güneş, Kış kar tanesi; Dükkân külah, Pamuk şeker şeker (ikisini ekip seçti).
- Görüntü: `docs/ekran/koleksiyon/kompakt-rozet-tema.png`. Gerçek telefonda denenmedi.

### 0.43 İki kostüm, Kış teması, ev simgesi, lokasyon kartları, dolu ekranlar (Kemal, 9 Kasım 2026; öneri)

- **Kızın iki yeni kostümü** (Kemal seçti): Kışlık (bere, atkı, kazak) ve Yazlık (hasır şapka, çiçekli elbise); 800 para (onaylı 7 Aralık). Canva, dondurmacı çizimi örnek verilerek; arka planı Canva'da silindi; "DK Lite çalışma" tasarımının 25. sayfası.
- **Kış teması** (Kemal seçti): buz mavisi zemin, kar taneleri; bant, bar duvarı, üst şerit ve sütunlar temaya uyar, tente mor-sarı kalır; 500 para (onaylı 7 Aralık).
- **Ev simgesi** (Kemal: "çatıyla ev aynı renk olsun o aradakini beğenmedim"): çatı ve gövde tek parça, aynı renk.
- **Lokasyon kartları** (Kemal: "ekrana sığacak şekilde 3 veya 4"; "kartların bir mantığı olsun"; seçim "Lokasyon kartı + ödül"): albümde 3'erli dizilir, 10 kart ekrana sığar. Lokasyonun 30 bölümü bitince kart açılır, "Yeni kart!" penceresi çıkar ve 150 para verir (onaylı 7 Aralık). Kartta o lokasyonda kazanılan ürünler (en çok 3) ve lokasyonun yıldızı (ör. 72/90) yazar; 90/90 olunca kart altın çerçeveli ve parlak olur. Kartlar gelmeden önce bitirilen lokasyonların kartı ve parası oyun açılınca bir kez verilir.
- **Ekranda boşluk kalmasın** (Kemal: "Ekranlarda boşluk kalmaması ve dolu olması benim için önemli"; kalıcı kural): albüm ve mağaza penceresi ekranın boyunu doldurur, içindeki kutular ve resimler kalan yere göre büyür; son satır eksik kalırsa son kutu kalan yeri kaplar (10. kart, can). Giriş ekranında logo ve düğmeler ekranın boyuna göre büyür. Görüntü: `docs/ekran/koleksiyon/dolu-ekranlar.png`.
- Görüntü: `docs/ekran/koleksiyon/kostum-tema-kart.png`. Gerçek telefonda denenmedi.

### 0.42 iPhone'da oyun büyümesin, yıldız kilidi toplanarak (Kemal, 9 Kasım 2026; öneri)

- **Sorun** (Kemal: kardeşinin iPhone'unda 2. bölümde ekran büyüdü, görüntü): iPhone'un tarayıcısı sayfadaki "yakınlaştırma kapalı" ayarını dinlemiyor; iki parmakla ya da sütunlara hızlı çift dokunuşla sayfa büyüyor.
- **Çözüm:** iki parmakla büyütme ve hızlı çift dokunuşla büyütme oyunda kapatıldı. Sütunlara ve düğmelere hızlı art arda dokunuşlar yine sayılıyor (telefon benzetimiyle denendi).
- Gerçek iPhone'da denenmedi; bilgisayardaki benzetim iPhone'un büyütmesini birebir yapmıyor.
- **Yıldız kilidi toplanarak** (Kemal: "yıldız kilitlerini toplayarak ilerletelim"): sonraki lokasyon artık bütün bölümlerden toplanan yıldızla açılır. 2. lokasyon 75, 3. lokasyon 150, 4. lokasyon 225 ... toplam yıldızla (her lokasyon için 75, onaylı 7 Aralık). Bir lokasyonda fazla toplanan yıldız sonrakine sayılır. Kilit penceresi yıldızı az olan bölümleri bütün açık lokasyonlardan önerir. Eskiden her lokasyon yalnız bir öncekinin 75 yıldızıyla açılıyordu; yeni kural hiçbir açık lokasyonu kilitlemez.

### 0.41 Hedef biraz daraldı, karakter kenarları temizlendi (Kemal, 9 Kasım 2026; öneri)

- **3 yıldız hedefi** (Kemal: "Fazla kolay oldu bu sefer"; seçim "Geçen seferki %15'in 10'unu geri al"): hedef genişliği %15'ten %5'e indi (onaylı 7 Aralık). Hamle sınırı hedefin 2 katı olduğu için o da biraz daralır. Otomatik oyuncu: dikkatli oynayan 1, 10, 15, 23. bölümde 3 yıldız, 40'ta 2 yıldız; rastgele basan 1 yıldız.
- **Karakterlerin kenarı** (Kemal: "siyah arkaplanda beyaz beyaz görünüyor"): ilk 10 müşterinin dış çizgisinin dışında çıkartma gibi beyaz bir şerit vardı; silindi. Bütün müşterilerde ve dondurmacı kızın resimlerinde yarı saydam kenarın beyazı da temizlendi (`araclar/kenar_temizle.py`; müşteri resimleri `musteri_isik.py` ile yeniden üretilir). Beyaz giysi ve ayakkabılara dokunulmadı. Görüntü: `docs/ekran/koleksiyon/musteri-kenar-once-sonra.png`.
- Gerçek telefonda denenmedi.

### 0.40 Sipariş balonu, mağaza sekmeleri (Kemal, 9 Kasım 2026; öneri)

- **Sipariş balonundaki koyu yuvarlaklar** (Kemal: "bunları kaldır"): iki çeşit isteyen müşterinin balonundaki küçük adet işareti, yeni rozetlerin görünüşünü almıştı (aynı adı taşıyordu); düzeldi, balonda yine küçük "×2" işareti var.
- **Mağaza ve albümde sekme değişince** pencere yeniden açılır gibi olmuyor; yalnız içi değişir.
- **"Yakında" sekmesi kaldırıldı** (Kemal: "onu yalnızca biz bilelim"): ürün kaplamaları, müşteri kaplamaları, oyun temaları sonraki iş olarak burada durur; oyuncu görmez. Mağazada üç sekme kaldı (Temalar, Kostüm, Yardım), yazıyla sığıyor; simgeye gerek olmadı.
- **Eski yıldızların parası** (Kemal: "Bir kerelik ver"): para gelmeden önce toplanan her yıldız için oyun açılınca bir kez 10 para (onaylı 7 Aralık) verilir. 0.39 ile 0.40 arasında oynanan bölümlerin yıldızları iki kez sayılabilir (birkaç yıldız).
- **Temalar daha belirgin** (Kemal: "Tente ve tezgâh da değişsin"; "barın içindeki duvar rengi değişebilir"): tema; bant, barın içindeki duvar, üst şerit ve sütunların rengini de değiştirir. Tente ve tezgâhın önündeki mor-sarı çizgiler marka rengi, hiçbir temada değişmez (Kemal: "Tentelerin mor sarı çizgisi değişmesin onlar marka rengi"). Pencereler ve düğmeler aynı kalır. Renkleri ekip seçti. Görüntü: `docs/ekran/koleksiyon/temalar-oyunda.png`.
- Gerçek telefonda denenmedi.

### 0.39 Para, mağaza, rozetler, kartpostallar, İngilizce, kostümler (Kemal, 9 Kasım 2026; öneri)

- **3 yıldız kolaylaştı** (Kemal: "Hedef %15 büyüse yeter gibi"): hamle hedefi %15 büyüdü.
- **Bir bölümde en çok 6 çeşit** (Kemal: "6 kalsın, yeniler sık gelsin"): son açılan 3 ürün bölümlerin yaklaşık %78'inde çıkıyor.
- **"Başla" kaldığı yerden:** 0. bölüm gelmeden önce oynamaya başlayanlar artık 0. bölüme dönmüyor.
- **Albüm sürpriz:** kilitli ürünün kaçıncı bölümde açılacağı yazmıyor; yalnız "?".
- **Para** (adı [Kemal]): yeni yıldız başına 10, sandıktan 20 ya da 50, günlük ödülden 25 (7. gün 100), rozetlerden 50–200. Ana sayfada can göstergesinin altında durur.
- **Mağaza:** arka plan temaları (Dükkân, Gece, Sonbahar, Deniz, Pamuk şeker; 500), dondurmacı kızın kostümleri (Maraş dondurmacısı, Denizci, Aşçı; 800), yardımcılar (100), can (80; en çok 6). "Yakında" sekmesi: ürün kaplamaları, müşteri kaplamaları, oyun temaları (Kemal: "şu an için sadece yolu açılsın"). Tema ve kostüm adları [Kemal]; Denizci ve Aşçı'yı ekip seçti.
- **Maraş dondurmacısı adam iptal** (Kemal: "Maraş dondurmacısı iptal olsun kızlar olsun çalışan ilk etapta sürekli olarak"; "Kızın kostümleri olsun satılan"): tezgâhta hep kız; kostümleri satılır. Canva, 24. sayfa.
- **Rozetler (12, Kemal "Uygun"):** 0. bölüm, 100 / 1000 müşteri, 10 / 50 bölüm 3 yıldız, 5 / 10 üst üste galibiyet, bir lokasyonda bütün yıldızlar, 10 ürün / bütün ürünler, 7 gün art arda, boşa top göndermeden bitir. Kazanınca pencere ve para; bazıları yardımcı ya da can da verir.
- **Lokasyon kartpostalları (10):** lokasyondaki bütün bölümler bitince açılır; albümde "Kartlar" sekmesi.
- **İngilizce** (Kemal: "Ayarlarda dil seçimi: Türkçe / English"): ayarlarda dil seçimi; telefonun dili Türkçe değilse ilk açılışta İngilizce. Yer adları çevrilmez. Çeviriler ekibin; Kemal görür.
- **Müşteri ışığı** (Kemal: "Hepsine aynı ışık ayarı"): 21 kişiye aynı üstten ışık ve aynı vurgu (`araclar/musteri_isik.py`); renk ve desen çeşitleri yeniden üretildi.
- **Dondurmacı:** kolun içindeki ve boyundaki beyaz lekeler temizlendi.
- **Bar arka planı daha albenili:** pastel çizgili duvar, sıcak ışık, üstte renkli bayrak dizisi, kalın raf.
- Sayıların hepsi onaylı (Kemal, 7 Aralık 2026). Ekran görüntüleri `docs/ekran/koleksiyon/`. Ekran denetimi Türkçe ve İngilizce, iki telefon boyutunda sorunsuz. Gerçek telefonda denenmedi.

### 0.38 Tente, 300 bölüm, 10 lokasyon, 23 hediye (Kemal, 9 Kasım 2026; öneri)

- **Tente** (Kemal: "Alttaki açık lila şerit" rahatsız ediyor; "mor sorun yaratmayacak mı"): koyu mor üst şerit dilimlerin arkasına uzandı, aradan açık zemin görünmez; dilimlerin altında koyu kahve kenar, mor dilimler mor şeride karışmaz.
- **300 bölüm, 10 lokasyon** (Kemal: "300 bölüm yapalım o zaman 10 adet lokasyon olsun şimdilik isimleri lokasyon 6, lokasyon 7 gibi ilerlet"): her biri 30 bölüm; 6–10'un adı şimdilik "Lokasyon 6" … "Lokasyon 10" [Kemal]. Renkleri ekip seçti: lacivert, hardal, mercan, lavanta, çam yeşili. Mahalle kilidi (75 yıldız) hepsinde geçerli. Yeni zorluk öğesi yok (Kemal: "var olanlar yeter").
- **Yeni 8 ürün** (Kemal seçti): karadut ve kavun dondurma, vişne suyu, buzlu kahve, kazandibi, künefe, ayva tatlısı, waffle. Canva (kaynak `docs/lisanslar.md`). Toplam 26 ürün: 3 başlangıç + 23 hediye.
- **Hediyeler baştan artarak dağıldı** (Kemal: "10'da bir devam etmeyelim ... arttırarak"; "Baştan artarak dağıt"): 0, 5, 11, 17, 25, 33, 42, 51, 62, 73, 85, 98, 111, 126, 141, 157, 174, 191, 209, 228, 248, 269, 290 (aralık 5'ten 21'e; onaylı 7 Aralık). Sandık her 10 bölümde devam eder.
- **Aynı anda kaç ürün:** bir bölümde en çok 6 çeşit gelir (zorluk ayarı); 26 ürün aynı bölümde gelmez. 0–300 bölümün hepsi kazanılabilir kuruluyor (çözücüyle denendi); her hediye ertesi bölümde mutlaka gelir.
- Ekran görüntüleri: `docs/ekran/300-bolum/`. Gerçek telefonda denenmedi.

### 0.37 Müşteri tonları, ince yardımcı şeridi, siparişler yan yana (Kemal, 6 Kasım 2026; öneri)

Kemal telefonda (yaklaşık 450x1000, Bölüm 14) üç şey gördü ve çözümleri seçti.
- **Müşteri tonları** ("önce eşitle"): çizimler aynı kaldı, yalnız tonlar eşitlendi. Her kişinin beyaz bölgelerinin rengi (krem ile kar beyazı arası kırık beyaz), çizgilerinin koyuluğu, genel parlaklığı ve renk canlılığı ölçüldü ve ortak bir hedefe çekildi; saydam kenarlar aynı. Bir kişinin düzeltmesi onun bütün renk ve desen çeşitlerine de uygulandı (89 resim). Parlaklık ve canlılık kıyafete ve tene de bağlı olduğu için (siyah tişört, açık mavi elbise) bu ikisi sınırlı çekildi; tam eşitleme çizimi bozardı. Araç: `araclar/musteri_ton.py` (`olc` yalnız ölçer, `esitle` düzeltir; eşitlenen dosyaya ikinci kez dokunmaz, kayıt `araclar/musteri_ton_kayit.json`). Orijinaller git geçmişinde.
- **Yardımcı düğmeleri** ("ince şerit"): alttaki 5 düğme eskisinin yaklaşık yarı boyu (46 px'ten 26 px'e), tek ince sıra; sayı rozetleri duruyor; dokunma alanı görünmez kenarla 44 px. Şerit 26 px kısaldı, yer sütunlara gitti; sütundaki dondurmaların üst sınırı 54 px'ten 68 px'e çıktı (450x1000'de 50 px'ten 64 px'e büyüdü).
- **Siparişler yan yana** ("siparişler yan yana"): iki çeşit isteyen müşterinin siparişleri balonda yan yana; kalan adet simgenin köşesinde küçük mor rozet. Balon herkeste aynı yükseklikte, bütün müşteriler aynı boyda görünür (önceden iki siparişli müşteri 32 px aşağıda kalıyordu). Tek siparişli balon eskisi gibi (simge ve yanında "×4").
- Üç ve dört çeşit oyunda şimdilik yok (bölümler en çok iki çeşit kuruyor). Elle denendi: üç çeşit 450 genişlikte okunuyor ama simgeler küçük (17 px), 360 genişlikte rozetler sıkışık; dört çeşit okunmuyor. İleride üç çeşit gelirse balonun genişlemesi gerekir ([Kemal] kararı).
- Bilgisayarda telefon boyutunda (450x1000, 390x844, 360x640) denendi; gerçek telefonda denenmedi. Ekran görüntüleri: `docs/ekran/ton-dugme-balon/`.

### 0.37 Hamle ve puanlama (Kemal, 9 Kasım 2026; öneri)

Kemal: "Bölümlerde hamle sayısının hiç önemi yok, sürekli bir şeylere basarak da bölüm geçilebiliyor ... sürekli 3 yıldız alınıyor." Ölçüm: rastgele dokunan otomatik oyuncu 1, 5, 10, 15, 25 ve 40. bölümleri 3 yıldızla geçti (yıldız yalnız puana bakıyordu, boşa dokunuşun bedeli yoktu). Kemal'in seçimi: üçü birlikte ("Hepsi olur"), eşik "Rahat", sınır "Hedefin 2 katı, 11. bölümden", hamle bitince "+5 hamle".
- **Hamle:** top gönderme ve buz kırma. Yardımcı kullanmak ve sallanma (bant dolu, kilitli sütun) sayılmaz.
- **Hedef hamle:** her bölümde oyun kendisi hesaplar: bölümü kuran çözücünün bulduğu yolun hamlesi + buz kırma dokunuşları, × 1,1 + 2 (onaylı 7 Aralık). Örnek: 1. bölüm 39, 10. bölüm 87, 40. bölüm 166.
- **Sayaç:** üst şeritte sayaçlar 2x2 (Kemal: "2 2 yap altlı üstlü"): üstte müşteri ve puan, altta hamle ("23/39") ve bant. Hedef aşılınca turuncu, 1 yıldıza düşünce kırmızı; sınırlı bölümde son 10 hamlede "Son 7" gibi kalan hamle.
- **Yıldız:** üç yıldızın en düşüğü: hamle yıldızı (hedefe kadar 3, hedefin 1,5 katına kadar 2, fazlası 1), puan yıldızı (eskisi gibi) ve isabet yıldızı (boşa giden topun hamleye oranı: %30'a kadar 3, %40'a kadar 2, fazlası 1; onaylı 7 Aralık).
- **Neden isabet yıldızı:** yalnız puan cezası iki oyuncuyu ayıramadı. 2 puanlık cezada rastgele dokunan 2 yıldız aldı, 5 puanlıkta dikkatli oynayan da 2 yıldıza düştü (dikkatli oyuncu da istenen topu çıkarmak için kazı yapar). Boşa oranı ise ayırıyor: dikkatli oynayan %10–26, rastgele dokunan %31–69.
- **Ölçüm (otomatik oyuncu, 1, 5, 10, 15, 40. bölümler):** rastgele dokunan 1, 5, 10, 15'te 1 yıldız, 40'ta 2 yıldız (boşa oranı %31); dikkatli oynayan 4 bölümde 3 yıldız, 10'da 2 yıldız (yavaş oynadığı için geç kalan toplar yarım puan).
- **Boşa giden top:** hiçbir müşterinin istemediği her gönderiş 2 puan götürür (onaylı 7 Aralık); "−2" kırmızı uçar.
- **Hamle sınırı:** 11. bölümden itibaren hedefin 2 katı. Sınırda yeni hamle yapılamaz, "Hamle bitti" penceresi: elinde varsa "+5 hamle" ile devam, yoksa "Bitir" (bölüm kaybedilir, 1 can gider). 0.–10. bölümde sınır yok.
- **Yeni 6. yardımcı "+5 hamle":** alttaki şeritte değil, yalnız hamle bitince sunulur; başta 1 tane; sandık, günlük ödül ve seriden de çıkar.
- **Sonuç penceresi:** "Hamle 38 / 39" ve "Boşa giden top 8 (%22)" satırları. Ekran görüntüleri: `docs/ekran/hamle/`. Gerçek telefonda denenmedi.
- Bölümlerin dizilimi değişmedi; 0–150 hepsi kazanılabilir kuruluyor.

### 0.36 Kemal'in 6 Kasım listesi (öneri)

Kemal (6 Kasım): "Yazdıklarımı direkt yapma, ben sana tamam dediğimde toplu halledersin." Liste soru turlarıyla netleşti; "Bunları bir hazırla bakalım" ile yapıldı.
- **Ana sayfaya dönüş:** ev simgeli yuvarlak düğme: bölüm sonu penceresinin sol üst köşesi, duraklat menüsü ("Ana Sayfa"), Bölümler ekranında geri okunun yanı. ~~Duraklat menüsünden dönmek bölümü yarıda bırakmaktır: önce sorar ("Bölümü bırak?"), 1 can gider, galibiyet serisi sıfırlanır.~~ **16 Aralık 2026, Kemal (0.93):** duraklat menüsünden dönmek bölümü bekletir (geri tuşu gibi): soru yok, can ve seri gitmez, girişte "Devam Et".
- **"Erime" yerine "Bozulma":** ayarlarda "Bozulma" (Yok / 1 tur sonra / 2 tur sonra), üst şeritte "Bozulma: 2 tur" ya da "Bozulma yok". Ürünlerin solması aynı.
- **Mahalle kilidi:** sonraki mahalle, bulunulan mahallede 75 yıldızla açılır (en çok 90; 0. bölüm sayılmaz). Bölümler ekranında sağ alttaki ok kilitli, yanında "★ 60/75". Oka basınca "Mahalle kilitli" penceresi: "Sonraki mahalle: ?", yıldız çubuğu, yıldızı az olan en çok 8 bölüm (dokununca başlar). Kilit oynamayı da kapatır: yıldız yetmezse 31. bölüm başlamaz, aynı pencere çıkar.
- **Buzlu top:** çay ve Türk kahvesi buzlu gelmez; öbür ürünler gelebilir.
- **Yaşa göre istekler:** istekler aynı; isteğe göre gelen kişinin yaşı değişir. Dondurmada herkes eşit. Öbür ürünlerde yaş grubunun sevdiği bir ürün istekteyse o gruptan biri 2 kat (onaylı 7 Aralık) daha sık gelir; herkes her şeyi isteyebilir. Gruplar (Kemal onayladı): çocuk 3, 7, 14, 20 (muzlu süt, pasta, kek, profiterol); genç 1, 10, 11, 13, 16, 17, 19 (gazoz, limonata); yetişkin 4, 5, 8, 9, 12 (çay, Türk kahvesi, baklava); yaşlı 2, 6, 15, 18, 21 (çay, Türk kahvesi, sütlaç, lokma).
- **Görünüm denetimi:** ışık haleleri artık sahnesinin içinde kalır ve kenarlara doğru silinir; pencere başlığı hep üstte. `araclar/ekran-denetimi.cjs` bütün ekranları ve pencereleri 360x640 ve 390x844'te açıp yana taşma, ekrandan taşma, kesilen yazı, bölünen düğme yazısı, üst üste binme ve halenin başlığa binmesine bakar. Değişiklikten önceki oyunda 10 sorun buldu (dört pencerede hale başlığa biniyordu; "Duraklatıldı" başlığı ✕'e değiyordu); şimdi 0. Her değişiklikten sonra çalıştırılır.
- **Hazır ürün etiketi:** gazoz şişesinde Birlik Zeytin etiketinden (KKM) esinli etiket: üstü kavisli pano, krem zemin, lacivert çerçeve, üstte kiremit alan, birkaç kabarcık; yazı, ağaç, ay yıldız yok. İleride gelecek şişe/kutu ürünler aynı etiket ailesinden.
- **Can sınırı:** zamanla dolan can en çok 5. Hediyeler (günlük ödül, sandıktaki +1) 6'ya kadar çıkarır; 6'dayken gelen +1 boşa gider. **16 Aralık 2026, Kemal (0.93): günlük ödülün +1 canı 6'dayken o gün 1 yardımcı olur. 17 Aralık 2026, Kemal (0.97): sandıktaki +1 can da 6'dayken 1 yardımcı olur.** "Canlar doldu" 5 yapar (6 varsa 6 kalır). 6. can altın kalp.
- **Müşteriler:** 12. kişi yeniden çizildi: orta yaşlı, başı fular gibi şehirli eşarpla kapalı, hardal ceket, krem tişört, bol zeytin yeşili pantolon (Kemal: "ferace sevmiyorum"). 21. kişi: gevşek bağlı oyalı yazmalı nene. Toplam 21 kişi.
- 12. kişi, sonra (Kemal: "Boyun göğüs arasının kapalı olması lazım. Fuları aşağı indir biraz, yanda bağlı olmasın, atkı gibi sağa sola atsın"): fular yanda düğümsüz, uçları atkı gibi iki omzun üstüne atılı; boyun ve göğüs arası kapalı. Önce/sonra: `docs/ekran/yeni-liste/fular-boyun-once-sonra.png`.
- Bilgisayarda telefon boyutunda denendi; gerçek telefonda denenmedi. Ekran görüntüleri: `docs/ekran/yeni-liste/`, `docs/ekran/denetim/`.

### 0.35 Müşteri çeşitliliği: desenler ve 10 yeni kişi (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal: "Desenler ve renkler ayrıca etnik kökenler ve saçlar falan etkili olabilir"; desenler "çizgili, puantiyeli, çiçekli, ekose"; "10 yeni kişi".
- Parça parça renk ve desen: 8 kişinin kıyafetinde üst ve alt ayrı boyanır, bazı parçalara desen giydirilir (gölge ve çizgiler korunur). 32 yeni görünüş (`araclar/musteri_desen.py`; renkler ve hangi kişiye hangi desen ekibin seçimi).
- 10 yeni kişi Canva'da aynı tarzda çizildi: kıvırcık saçlı genç kadın, başörtülü kadın, Doğu Asyalı genç adam, kızıl saçlı çilli kız çocuk, bastonlu yaşlı adam, sarı örgülü genç kadın, örgü saçlı genç adam, gözlüklü yaşlı kadın, mor saçlı genç kadın, yağmurluklu erkek çocuk. Adları yok ([Kemal]).
- Toplam 20 kişi, 88 görünüş. Ekranda aynı kişi iki kez görünmez.
- Yeni oyuncuda günlük ödül 0. bölüm bittikten sonra başlar (Başla'nın önüne çıkmasın diye).
- Ekran görüntüleri: `docs/ekran/musteri-desen/`, `docs/ekran/yeni-kisiler/`. Telefonda denenmedi.

### 0.34 Yardımcılar, galibiyet serisi, günlük ödül, albüm (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal'in seçimleri: yardımcılar "Bandı boşalt, Sütunları karıştır, Sabrı durdur, Fazla bant yeri, +1 sütun"; kazanım "Sandıktan, Günlük ödülden, Başlangıçta her birinden 1, Galibiyet serisinden"; seri "3 kazançta yardım"; günlük "7 günlük takvim"; albüm "Şimdilik yalnızca ürünler". Sayılar onaylı 7 Aralık (`src/ayarlar.ts`).

- **Yardımcılar:** oyun ekranının altında beş düğme, köşesinde elde kaç tane olduğu. Başlangıçta her birinden 1. Bir bölümde her birinden en çok 1 kullanılır; bitince ya da kullanılınca düğme soluklaşır. 0. bölümde yok.
  - Bandı boşalt: banttaki toplar kalkar ve sıranın başına döner (kaybolmaz; sonra sütunlara geri gelir).
  - Sütunları karıştır: sütunlardaki toplar (buzları ve gizlilikleriyle) karışır.
  - Sabrı durdur: 30 saniye müşterilerin sabrı azalmaz; sabır çubukları maviye döner.
  - Fazla bant yeri: o bölüm için banda 2 yer eklenir.
  - +1 sütun: sıradaki toplardan dolan bir sütun eklenir (sıra bittiyse kullanılamaz).
- **Galibiyet serisi:** art arda kazanılan bölümler (0. bölüm sayılmaz). Sonraki bölümde: 1 kazanç +1 bant yeri; 2 kazanç +1 bant yeri ve bölüm başında sabır 30 saniye durur; 3 ve üstü +2 bant yeri ve sabır durur. Bölüm başında kısa bir afiş söyler (9 Aralık 2026'dan beri bandın içinde, 1,8 sn DENEME; 0.70). Kaybedince ya da yarıda bırakınca sıfırlanır. Her 5 art arda kazançta 1 yardımcı ("Seri ödülü!"). Sonuç penceresinde "Galibiyet serisi" satırı.
- **Sandık:** can ödülüne ek olarak 1 yardımcı da verir (rastgele). Can 6'dayken çıkan "+1 can" yerine 1 yardımcı daha (0.97).
- **Günlük Ödül:** giriş ekranında, o gün alınmadıysa 7 günlük takvim açılır: 1. gün +1 can, 2. yardımcı, 3. +1 can, 4. yardımcı, 5. 30 dakika sınırsız can, 6. yardımcı, 7. sandık. "Al" deyince ödül penceresi. Bir gün atlanırsa 1. güne dönülür; 7. günden sonra yeniden 1. gün. Gün telefonun saatine göre.
- **Albüm:** giriş ekranında "Albüm" düğmesi. 18 ürün (3 başlangıç + 15 hediye): açılanlar resmi ve adıyla, açılmayanlar "?" ve hangi bölümden sonra geleceği; üstte "6 / 18" gibi sayaç.
- Simgeler ekibin basit çizimleri. Bilgisayarda telefon boyutunda denendi: beş yardımcının hepsi, seri afişi, seri ödülü, sandıktan yardımcı, günlük takvim ve ödülü, albüm. Ekran görüntüleri: `docs/ekran/yardimcilar/`. Telefonda denenmedi.

### 0.33 Yeni öğeler: her mahallede bir (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal: yeni öğeler "Her mahallede bir". Adlar [Kemal]; aşağıdaki adlar yalnız ne olduğunu anlatır. Oranlar onaylı 7 Aralık (`src/ayarlar.ts`).
- Mahallenin ilk bölümünde "Yeni!" penceresi: öğenin küçük resmi ve ne yaptığı (tek satır); oyun pencere kapanınca başlar. Bölüm geçildiyse bir daha çıkmaz. O bölümden sonra öğe bütün bölümlerde gelebilir (birikir).
- **Buzlu top** (Stadyum, 31. bölüm): topların ~%12'si buz içinde. İlk dokunuş buzu çatlatır, ikincisi çözer, sonra top normal gider. 31. bölümde ilk sütunun en üstündeki top buzlu (hemen denensin).
- **Gizli top** (Çiftlik, 61. bölüm): topların ~%15'i mor "?" top; sütunun en üstüne gelince ne olduğu görünür.
- **Aceleci müşteri** (İskele, 91. bölüm): müşterilerin ~%20'si; balonunda şimşek, sabrı normalin %60'ı; karşılanınca istediği topların puanının yarısı kadar ek puan (yıldız hesabına girmez).
- **Kilitli sütun** (Merkez, 121. bölüm): bir sütun kilitli başlar (soluk, ortada kilit ve "1"); 1 müşteri karşılanınca kilit uçar, sütun açılır. Kilitliyken dokununca sallanır.
- Bütün bölümler (0–150) bu öğelerle de kazanılabilir kuruluyor; kilitli sütun çözücüde hesaba katıldı. Eski bölümlerin dizilimi değişmedi.
- Bilgisayarda denendi: dört tanıtım penceresi, buzun iki dokunuşta çözülmesi, kilidin ilk müşteriden sonra açılması, aceleci ek puanı. 121. bölümü otomatik oyuncu kaybetti (zorluk sayıları Kemal oynayınca ayarlanır). Ekran görüntüleri: `docs/ekran/yeni-ogeler/`. Telefonda denenmedi.

### 0.32 Hediyeler onluk sırada, 150 bölüm, mahalleler, 0. bölüm (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal: "Hediyeleri 1 - 10 - 20 - 30 gibi bölümlerde ver ilk onda başka hediye istemiyorum"; "hediye sandığının içinde neden bir hediye kutusu var sil onu yalnızca ışık kalsın"; "muzlu sütü take away yap pipetli ve üzerine etiket olarak muz koy"; "kaç adet yeni ürünümüz varsa ona göre onluk sistemde yeni bölüm hazırla". Soru turunda: "0. Bölüm yap istersen tutorial gibi onu yenince hediyeyi ver ve 1. Bölüme geç"; "1'er 1'er"; "150 bölüm"; "İpuçlu kolay bölüm"; sandık "Birlikte kalsın"; "Künyedeki yerleri kullan bir mahalleye de 30'ar bölüm koyabilirsin".

- Oyun 3 dondurmayla başlar (çikolata, çilek, limon). 15 hediye birer birer gelir: 0. bölüm kazanılınca limonata, 10. bölümde fıstık, sonra her 10 bölümde bir: pasta, gazoz, vanilya, kek, çay, sakızlı, meyve, Türk kahvesi, sütlaç, muzlu süt, lokma, profiterol, baklava (140. bölüm). "Yeni ürün!" penceresi yalnız bunlarda çıkar. Sıra (dondurma, içecek, tatlı karışık) ekibin önerisi; değiştirilebilir.
- Her bölüm, o ana kadar açılmış ürünlerden seçer; yeni gelen ürün hediyeden sonraki bölümde mutlaka vardır.
- Sandık her 10 bölümde hediyeyle birlikte kalır. Açık sandık yalnız ışık (içinde kutu yok; Canva'da yeniden çizildi).
- Muzlu süt: pipetli, kapaklı karton bardak, üstünde muz etiketi (Canva).
- 150 bölüm; 5 mahalle × 30 bölüm, her biri kendi renginde: Liman 1–30 (mor), Stadyum 31–60 (deniz mavisi), Çiftlik 61–90 (zeytin yeşili), İskele 91–120 (şeftali), Merkez 121–150 (gül pembesi). Yer adları künyeden.
- 0. bölüm (öğretici): Liman sayfasının ilk kutusu; Başla'ya ilk kez basınca açılır. Kolay (3 müşteri, 3 dondurma), bir el işareti dokunulacak sütunu gösterir, kaybedilmez (kaybederse sessizce yeniden başlar), can harcatmaz. Kazanınca limonata hediyesi, "Devam Et" ile 1. bölüm.
- 0–150 bütün bölümler kazanılabilir kuruluyor (bilgisayarda denendi). Sayılar deneme.
- Ekran görüntüleri: `docs/ekran/ogretici-ve-mahalleler/`. Telefonda denenmedi.

### 0.31 Düzada durakları, yeni tatlılar, sade Türk kahvesi, muzlu süt (Kemal, 5 Kasım 2026 gecesi; öneri)

Bölümler ekranı (araştırma ve soru turu; Kemal: "Düzada durakları (Önerilen)"):
- Her sayfa (20 bölüm) adanın bir yeri; sıra Sahil Yolu'nun sırası: 1–20 Liman, 21–40 Stadyum, 41–60 Çiftlik (sonra İskele). Yer adları yalnız künyeden.
- Başlıkta yerin adı ve altında o sayfadaki ilerleme ("11/20"). Kaldığın bölümün kutusunun üstünde dondurmacının başı hafifçe zıplar.
- Arka plan: Canva'da her yerin manzarası çizildi ama Kemal beğenmedi ("görsel dilimize uygun değil ... renkler olsun arka plan olarak"); her durak kendi renginde desenli zemin: Liman mor, Stadyum deniz mavisi, Çiftlik zeytin yeşili.

Ürünler (Kemal: "Türk kahvesi fincanı daha sade olsun"; "Dondurmacıda ayrana gerek yok onu muzlu süte çevir biraz krem rengi yaparak"; "Biraz daha tatlı çizebilirsin"):
- Türk kahvesi sade beyaz fincanda yeniden çizildi. Ayran çıktı; yerine krem rengi muzlu süt. Yeni tatlılar: sütlaç, lokma, profiterol. Hepsi Canva (kaynak `docs/lisanslar.md`).
- Yeni tatlılarla her zorlu bölüm (10'dan sonra her 5 bölümde bir) bir hediye verir (sıra onaylı, Kemal 7 Aralık 2026): 10 çay, 15 sütlaç, 20 Türk kahvesi, 25 lokma, 30 sakızlı, 35 profiterol, 40 baklava, 45 muzlu süt. Ürün sonraki bölümde ilk kez gelir.
- "Biraz daha tatlı çizebilirsin" ekip tarafından "birkaç tatlı daha" diye anlaşıldı; Kemal "daha sevimli çiz" demek istediyse ona dönülecek.
- 50 bölümün hepsi kazanılabilir kuruldu (en yavaşı 45. bölüm).
- Ekran görüntüsü: `docs/ekran/duraklar/`.

### 0.30 Sandık açılır, zor bölümler yazısız (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal: "Sandık işini sevmedim. Çünkü açılmıyor, duruyor, durduğu yerden üzerine bir kalp geliyor. Onu ... ışıklar içinde geldiği gibi yapalım, hediye gibi. Zor bölümlerin renklenmesini sevmedim. ... çok daha soft ... bir ton kırmızıya yakınını zorluk ayırt etmeksizin hiçbir bilgi vermeden koyabilirsin. ... gidecek olan kişi onun biraz daha zorlu olduğunu bilir."

- Sandık: Canva'da açık hâli de çizildi (içinden ışık ve hediye kutusu). Penceredeki sıra: sandık yukarıdan düşerek gelir, sallanır, beyaz bir parlamayla açık hâline geçer, arkasında dönen sarı ışık açılır, parıltılar saçılır, ödülün kalbi içinden yükselir, sonra ödülün yazısı belirir.
- Zor bölümler: kırmızı kutular, "Zor" / "Çok zor" etiketleri, bölüm başındaki "Zor bölüm" afişi ve üst şeritteki kırmızımsı numara kalktı. Bölümler ekranında zor ve çok zor bölümler aynı, yumuşak bir kırmızımsı mor tonda (kilitliyken soluk pembemsi krem); hiçbir yazı yok.
- Hediye ürünler (Kemal: türler "Türk kahvesi, Yeni dondurma çeşitleri, Ege tatlıları, Soğuk içecekler"; "On bölümde bir yeni ürün gelirse kurtarıyor aslında"; çay "Evet, taşınsın"): her çok zor bölüm (10, 20, 30, 40, 50) bir ürün hediye eder; ilk kez kazanınca "Yeni ürün!" penceresi çıkar, ürün sonraki bölümde ilk kez gelir. Sıra (onaylı 7 Aralık): 10 çay, 20 Türk kahvesi, 30 sakızlı dondurma, 40 baklava, 50 ayran (51. bölüm gelince). (0.31 ile değişti: ayran çıktı, yeni tatlılar geldi, her zorlu bölüm hediye verir.) Çay ve kahve artık ilk 9 bölümde yok (8. bölümde gazoz, 9.'da limonata). Kahve resmi Türk kahvesi olarak yeniden çizildi; sakızlı, baklava, ayran yeni (Canva; kaynak `docs/lisanslar.md`).
- Bölümler ekranında hediye, onu veren bölümün kutusunun köşesinde: kazanılmamışsa "?", kazanılmışsa ürünün resmi. İlk bölümlerdeki ürün resimleri de aynı mantıkla bir kutu öne kaydı (ör. fıstık 1. bölümün köşesinde: 1'i kazanınca açılır). Ekran görüntüsü: `docs/ekran/hediye-urunler/`.
- 50 bölümün hepsi kazanılabilir kuruldu (en yavaşı 35. bölüm, 1 saniyenin altında).
- Ekran görüntüleri: `docs/ekran/sandik-acilis/`.

### 0.29 Müşteri renk çeşitleri (Kemal, 5 Kasım 2026 gecesi; öneri)

Kemal: "Bu arada insanlar çok güzel gerçekten fakat daha da çeşitlenme imkanı var mı? Özellikle renkler falan kombinasyonlu renkler yaparsak işimize yarayabilir çeşitte". Üç yol soruldu (renk çevirme, parça parça kombinasyon, yeni kişiler); cevabı: "Hepsi".

1. adım, renk çevirme (yapıldı, öneri; `ajans/musteri-renk`):
- Her müşteri resminde kıyafetin mavi kısımları kırmızı, mor, yeşil ve pembeye çevrildi; yüz, saç, beyaz ve sarı kısımlar aynı. Mavisi olmayan 2. müşterinin çeşidi yok. 10 kişi, 46 görünüş (10 asıl + 36 çeşit). Araç: `araclar/musteri_renk.py`.
- Gelen müşterinin görünüşü rastgele seçilir; ekranda o an olan kişi (rengi farklı da olsa) ve bir önceki gelen kişi gelmez.
- Ekran görüntüleri: `docs/ekran/musteri-renk/`.
Sırada: parça parça kombinasyon (gömlek, pantolon, şapka ayrı renk; kıyafetlerin ayrılması gerekir) ve Canva'da yeni kişiler (aynı tarzda farklı yaş, saç, kıyafet). Kemal'in notu (5 Kasım gecesi): "Desenler ve renkler, ayrıca etnik kökenler ve saçlar falan etkili olabilir": kıyafet desenleri, renk kombinasyonları, farklı kökenler ve ten renkleri, saç biçimleri ve renkleri.

### 0.28 Kemal'in kararları (5 Kasım 2026 gecesi; soru turu)

Kemal: "Vermem gereken kararları bana çoktan seçmeli sor". Cevapları:
- İlk zor bölüm: "10. bölüm (Önerilen)". İlk dilimde (1–10) 5. bölüm artık normal, 6. bölüm rahat değil normal; ilk zor bölüm 10. bölüm (çok zor, sandık). 11. bölümden sonra düzen aynı (5. zor, 6. rahat, 10. çok zor).
- Zor bölümler ne kadar zor: "Şimdiki gibi, oynayıp söylerim".
- Sandık şansı: "Sınırsız can nadir". +1 can %50, canlar dolar %35, 1 saat sınırsız can %15 (oranlar ekibin; onaylı, Kemal 7 Aralık 2026).
- Sandık çizimi: "Canva'da çizilsin" (Canva hesabına "DK Lite çalışma" tasarımı kaydetme izniyle). Yapıldı: mor-sarı, yazısız sandık (`public/gorseller/sandik.webp`; kaynak `docs/lisanslar.md`). Sandık penceresinde önce sallanır, sonra üstünden kalp yükselir. Ekran görüntüleri: `docs/ekran/kararlar/`.
- Duraklatma başlığı: "Duraklatıldı" kalır.
- Oyunun adı: "Yurt dışından indirmek isteyen biri için çok zor bir isim, o yüzden DK ile ilgili bir şey düşünmüştüm"; sonra: "Dondurmacı Kızlar oyunu zaten bir keyif meselesi benim için, bu lite oyundan para kazanma ihtimalim var ama o yüzden düşünmedim şu anda". Ad henüz yok; [Kemal]. Şimdilik giriş ekranı aynı.
- Yıldız: "Puana göre kalsın". Bu soru kapandı.
- Mevsim: "Şimdilik yaz kalsın, ondan sonra aylık temalar falan yaparız, etkinlikler olur". Bu soru kapandı (yaz); aylık temalar ve etkinlikler "sonra" listesinde.
- Bölümler ekranı: "Daha küçük sayfalar, mesela 20'li veya 12'li gibi". 20'li sayfa seçildi (satırda 4, 5 satır; telefona sığar); açılınca kaldığın bölümün sayfası gelir, altta önceki/sonraki sayfa okları ve "1–20" yazısı.
- Eski dallar: "Sil". (Bu oturumdan silme izni yok; GitHub 403 verdi. Kemal GitHub'da siler ya da sonraki oturum.)

### 0.27 Geri bildirim, araştırma, 10'luk dilim zorluk, sonuç penceresi (Kemal, 5 Kasım 2026 akşamı; öneri)

Kemal'in geri bildirimi: "Butonlarda yazının üzerindeki beyaz ... line'ı beğenmedim. Kapalı bölümlerdeki sürpriz ürünleri soru işareti olarak göster ... Gün sonundaki o fiş ... tutmuyor ... O olmamış. Ayrıca dakikayı yarım saatten 15 dakikaya düşür. Bölümleri de 50'ye getir şu an için. Ama ... nasıl zorluk olacak bilmiyorum. Bu tarz oyunları araştır ... Dükkan kısmını sevmedim. Onu koymayalım hiç."

Araştırma: `docs/arastirma-zorluk-ve-baglilik.md` (kaynaklarıyla). Soru turundaki cevapları: zorluk "10'luk dilim (Önerilen)"; yeni öğeler "Buzlu top, Gizli top, Aceleci müşteri, Kilitli sütun" (dördü de); bölüm sonu "Sonuç penceresi (Önerilen)"; sıradaki bağlılık özellikleri (yardımcılar, galibiyet serisi, günlük ödül, koleksiyon albümü): "Hepsi uygun".

Ne değişti:
- Düğmelerin, yuvarlak düğmelerin ve bölüm kutularının üstündeki beyaz parlaklık çizgisi kalktı.
- Bölümler ekranında kapalı bölümdeki sürpriz ürün resim yerine mor yuvarlakta "?"; açılmış bölümde ürünün resmi.
- Can 15 dakikada 1 dolar (önce 30).
- 50 bölüm (önce 30). Hepsi kazanılabilir dizilimle kuruldu; en yavaşı 38. bölüm (1 saniyenin altında).
- Zorluk 10'luk dilimlerde testere dişi: her dilimde 5. bölüm "Zor" (2 müşteri fazla, bantta 1 yer az, iki çeşit isteyen biraz fazla), 6. bölüm rahatlatan (sayıları 3 bölüm öncekininki kadar), 10. bölüm "Çok zor" (3 müşteri fazla, bantta 2 yer az; kazanınca sandık). Bant en az 6 yer. Artışlar onaylı 7 Aralık. Bölüm 1–4 değişmedi.
- Zor bölümler Bölümler ekranında kırmızı kutu ve altında "Zor" / "Çok zor" etiketi; bölüm başlarken ekranda kısa "Zor bölüm" afişi; üst şeritte bölüm numarası kırmızımsı.
- Fiş kalktı; yerine sonuç penceresi: üstte mor şeritte "Bölüm 3", büyük yıldızlar (ortadaki büyük), sonuç yazısı, içe gömük kutuda puan, satılan ürünler tek sırada simge ve adetle, hizmet edilen ve giden müşteri, kaybedince can; kazanılanlar (yeni ürün, sandıktan çıkan) sarı küçük haplar hâlinde. Sevinen dondurmacı pencerenin sol üstünde. Fişteki teşekkür satırı ([Kemal]) fişle birlikte kalktı.
- Dükkânı süsleme kazanç planından çıktı.
- Henüz yapılmayanlar (sırada): yeni öğeler (buzlu top 11., gizli top 21., aceleci müşteri 31., kilitli sütun 41. bölümde tanıtılır; öneri), sonra yardımcılar, galibiyet serisi, günlük ödül, koleksiyon albümü.

### 0.26 Can ve ödül sandığı (Kemal, 5 Kasım 2026 akşamı; öneri)

Kemal: "Sandıktan hak çıkabilir ama oyunun oynanmasında can barı olması lazım yani bölüm bitmeyince yeniden oyna falan olması lazım". Soru turundaki cevapları: can sayısı "5 can (Önerilen)"; can ne zaman gider "Yalnız kaybedince (Önerilen)"; can bitince "Zamanla dolar, 30 dk (Önerilen)"; sandık "10 bölümde bir sandık açılsın ve bazen bir can versin bazen canı doldursun bazen 1 saat süresiz can versin". Bu, 4.1'deki "can sistemi" maddesini ve 7. bölümdeki "can sistemi sakin oyuncu ile nasıl bağdaşır" sorusunu kapatır.

Ne yapıldı (öneri; `ajans/can-sandik`):
- En çok 5 can. Bölüm kaybedilince (bant doldu, top kalmadı, müşteriler gitti) ya da yarıda bırakılınca (duraklatmadan "Baştan Başla", ya da oyun sürerken Bölümler'den bir bölüm seçmek) 1 can gider. Kazanınca can gitmez. Uygulama kapatılınca giden can yok (yarıda bırakma sayılmaz).
- Can 5'ten azsa her 30 dakikada 1 can kendiliğinden dolar, oyun kapalıyken de. Can yokken bölüm başlamaz; "Can yok" penceresinde sonraki canın süresi ve "Her 30 dakikada 1 can dolar" yazar.
- Can göstergesi (kalbin içinde sayı): giriş ekranında sol üstte ve Bölümler ekranında sağ üstte, yanında sonraki canın süresi ya da "Dolu"; oyunda üst şeritte "Bölüm 3"ün yanında küçük kalp. Kaybedince fişte "Can −1 (kalan 4)".
- Sandık: 10., 20., 30. ... bölüm ilk kez kazanılınca "Sandık!" penceresi çıkar; sandığın kapağı açılır, içinden kalp yükselir. Üç ödülden biri: +1 can (5'i geçebilir), canlar dolar (5'e), 1 saat sınırsız can (bu sürede can gitmez; kalpte ∞ ve kalan süre). Üçü eşit şansla: bu oran ekibin; onaylı, Kemal 7 Aralık 2026 (Kemal "bazen" dedi).
- Aynı bölüm sonunda hem sandık hem yeni ürün varsa önce sandık, "Tamam" deyince yeni ürün gelir.
- Sandığın çizimi ekibin basit şekli, geçici; Canva'da çizilirse yerine geçer.
- Dondurmacı Kızlar'ın can ayarları buraya taşınmadı; sayılar Kemal'in bu soru turundaki seçimleri.
- Ekran görüntüleri: `docs/ekran/can-sandik/`.

### 0.25 Kazanç: dört tür, ilk paket "yeni ürün açılır" (Kemal, 5 Kasım 2026 akşamı; öneri)

Kemal: "Oyun sadece başarı üzerine kurulu ve bölümleri geçtikçe bir kazancı yok". Sorulan dört kazanç türüne (yeni ürün açılır, ödül sandığı, dükkânı süsleme, para ve market) cevabı: "Hepsi güzel". Önerilen sıra soruldu: "Bu sırayla (Önerilen)": 1) yeni ürün açılır, 2) ödül sandığı, 3) dükkânı süsleme, 4) para ve market. Her biri ayrı küçük paket; Kemal görüp onaylar. 0.4'teki "ilk sürümde yalnız bölümler, yıldız ve harita" kararı bu cevapla genişledi.

1. paket, yeni ürün açılır (yapıldı, öneri):
- Bir ürün, ilk geldiği bölümden bir önceki bölüm **ilk kez** kazanılınca açılır. Bölüm sonunda, yıldızlar geldikten sonra fişin üstünde "Yeni ürün!" penceresi çıkar: arkasında dönen sarı ışık, ürünün resmi ve adı, "Sonraki bölümde gelir", yeşil "Tamam". Aynı bölüm tekrar kazanılınca çıkmaz.
- Bölümler ekranında, bir ürünün ilk geldiği bölümün kutusunun köşesinde o ürünün küçük resmi durur (kilitli kutuda sarı zeminde): oyuncu ileride ne açılacağını görür.
- Hangi ürünün hangi bölümde geldiği zorluk tablosundan çıkar (onaylı, Kemal 7 Aralık 2026): 2. bölüm fıstık; 3. vanilya ve dilim pasta; 4. küçük kek; 5. kâsede meyve; 6. limonata; 7. gazoz; 8. kahve; 9. çay. 1. bölümün ürünleri (çikolata, çilek, limon) başlangıçta açık.
- Kayıt değişmedi: açılan ürünler açılan bölümden çıkar.
- Not: 12 ürünün hepsi 9. bölüme kadar açılıyor; 10–30. bölümlerde yeni ürün yok. Oralardaki kazanç sıradaki paketlerden (sandık, süs) gelecek. Yeni ürün çizilmedi.
- Ekran görüntüleri: `docs/ekran/yeni-urun/`.

Kemal'in kararını bekleyenler: sandığın kaç bölümde bir açılacağı ve içinden ne çıkacağı; süs eşyalarının neler olacağı; para modeli.

### 0.24 Bölüm seçme: kutulu bölümler, sabit zemin (Kemal, 5 Kasım 2026 akşamı; öneri)

Kemal (telefondan bölüm seçme ekranının görüntüsüyle): "Bu yolu beğenmediğimden bahsediyordum, kutulu olarak bölümleri koy, sabit arka zeminde". 0.19'daki sahil yolu çizimi kalktı.

- Bölümler numaralı kutular hâlinde, satır satır dizilir (satırda 4 kutu); 1. bölüm en üstte solda.
- Arkada desenli mor zemin (0.23) yerinde durur, kaymaz; yalnız kutular kayar. Açılınca kaldığın bölüm ortaya gelir.
- Geçilmiş bölüm mor kutu, beyaz numara, altında kazanılan yıldızlar; sıradaki sarı ve yavaşça büyüyüp küçülür; kilitli bölüm soluk krem, numaranın altında küçük kilit, dokununca başlamaz.
- Üstte mor şerit, "Bölümler" başlığı ve mor yuvarlak geri düğmesi (0.23 gibi).
- Bölüm sayısı artınca kutular kendiliğinden çoğalır (`BOLUM_SAYISI`).
- Sahil yolu resmi (`sahil-yolu.webp`) artık görünmüyor; dosya 10 Kasım 2026'da depodan silindi (Kemal).
- Ekran görüntüleri: `docs/ekran/kutulu-bolumler/`.
- Açık soru (0.22'deki "500 bölüme giderken harita" sorusu) bununla daralır: harita yok, kutular uzar. Çok bölümde sayfalara mı bölünsün: [Kemal].

### 0.23 Arayüz dili: bütün arayüz, külahlı logo, desenli mor zemin (Kemal, 5 Kasım 2026; öneri)

Kemal'in isteği (CEO iletti): "Pinterest'te DK Lite için menü ve asset görselleri yükledim ... Butonlar falan da var gölgeli böyle. Yan bir konuşmada yeni arayüz hazırlığına gir." Panodaki "DK Lite" bölümünden (9 görsel) bir arayüz dili notu çıkarıldı: `docs/arayuz-dili.md`. Başka oyunların görseli, logosu, adı alınmadı; yalnız üslup.

Kemal'in cevapları (sohbette soru turu): ilk adım "Düğme + giriş (Önerilen)"; düğme renkleri "Yeşil ve kırmızı da olsun"; Poppins "Evet, ilk adımla"; pencerelerde kapatma "Köşede ✕ (Önerilen)".

Ne değişti (1. adım; oynanış, sayılar, yazılar aynı):
- Bütün büyük düğmeler tek ortak biçimde: iki ucu yuvarlak hap, kalın kahverengi hat, altta düğmenin kendi renginin koyu tonunda kalın taban, üstte ince parlaklık. Basınca taban incelir, düğme aşağı iner.
- Renk anlamı: yeşil = oyna / ilerle (Başla, Devam Et; yazı beyaz), krem = ikinci iş (Bölümler, Tekrar Oyna, Baştan Başla), sarı = tamam (ayarlardaki Kapat), mor = küçük yuvarlak düğmeler (giriş ekranındaki ayarlar dişlisi), kırmızı = kapat / vazgeç (köşedeki ✕ ile 2. adımda gelecek). Yeşil ve kırmızının tonları taslak.
- Palet notu: bölüm 6'daki mor-sarıya yeşil ve kırmızı düğme rengi eklendi (yalnız düğmelerde).
- Giriş ekranında "Başla" büyük ve yeşil, "Bölümler" krem.
- Yazı tipi Poppins artık gerçekten oyunda (önceden yüklenmiyor, telefonun yazısı görünüyordu).
- Ekran görüntüleri: `docs/ekran/arayuz-dili/` (önce / sonra).

İkinci tur (aynı gün). Kemal: "Sadece butonlar için değil tüm arayüz için bir güncelleme bekliyordum açıkçası. Logoyu da külahlı logo yap, arka planları daha uygun bir görsel dille revize et." Cevapları: logo "Dondurmacı Kızlar'daki logo"; arka plan "Desenli mor zemin (Önerilen)"; kapsam "Hepsi tek pakette (Önerilen)". Ne değişti:
- Logo: giriş ekranında ve bölüm sonu fişinde Kemal'in külahlı logosu (Dondurmacı Kızlar deposundaki `logo-kulahli.webp`, 14 Ekim; yalnız küçültüldü). Tezgâh önünde yazı logo kaldı (yer dar).
- Arka planlar: giriş ekranı koyu mor, oyun ekranı açık lila; ikisinde de soluk külah-yıldız-nokta deseni ve ortada ışık. Giriş ve oyun ekranındaki deniz manzarası resmi (`arka-plan.webp`) artık görünmüyor; dosya 10 Kasım 2026'da depodan silindi (Kemal). Bölüm haritasının sahil yolu çizimi kaldı.
- Pencereler (ayarlar, duraklatma): üstte mor başlık şeridi, köşede kırmızı ✕; ayarlardaki "Kapat" kalktı. Duraklatma penceresinin başlığı "Duraklatıldı".
- Oyun içi: üst şerit koyu mor; sayaçlar simgeli hap; 2× ve duraklatma mor yuvarlak. Müşteri balonları kalın hatlı ve kuyruklu; sütunlar kalın hatlı.
- Bölüm sonu: ikonlu düğmeler, büyük yıldızlar, "Bölümler" küçük düğme. Kaybedince "Tekrar Oyna" yeşil (tek ileri yol).
- Bölüm haritası: mor üst şerit, yuvarlak geri, kalın tabanlı bölüm taşları.
- Geçişler: pencere zıplayarak açılır, giriş ve harita yumuşak belirir; logo ve "Başla" hafif hareketli.
- Ayrıntı ve ekran ekran liste: `docs/arayuz-dili.md`.

### 0.22 Bölüm sonunda dondurmacı fişin üstünde, 30 bölüm, harita önlemi (öneri; 29 Ekim 2026)

Kemal'in istekleri (CEO iletti): bölüm sonunda sevinen dondurmacı havada asılı kalıyor; "bölümleri 30'a çıkarabilirsin" (ileride yaklaşık 500 bölüm); telefonda "Bölümler" ekranı mavi düz ekran kaldı.

Bölüm sonu:
- Neden değişti: dondurmacı fişin dışında, fişin üstüne yapıştırılmış gibi duruyordu; telefonda fiş uzun olunca başı ekranın üstünden taşıyor, logonun üstünde havada duruyordu.
- Şimdi: dondurmacı fişin sol üstünde, fişin üst kenarına basıyormuş gibi durur (alt kenarı fişin arkasına biraz girer). Kısa ekranda küçülür; hiçbir ekran boyunda ekrandan taşmaz, logoyu kapatmaz. Yer yetmezse fiş kısalır ve kendi içinde kayar; "Tekrar Oyna", "Devam Et" ve "Bölümler" hep görünür. Sevinç hareketi yalnız hafif sallanma.

30 bölüm:
- Bölüm sayısı 10'dan 30'a çıktı. 1–10. bölüm değişmedi. Sayı yalnız `src/ayarlar.ts`'te (`BOLUM_SAYISI`); ileride artırılırsa harita, kayıt ve zorluk kendiliğinden uyar.
- 11. bölümden sonrası tabloyla değil kuralla gelir (500'e kadar uzayabilsin diye). Hepsi onaylı (Kemal, 7 Aralık 2026). İlke (Kemal, 22 Ekim): her adımda yalnız bir şey biraz zorlaşır.
  - Müşteri: her 4 bölümde bir fazla (11. bölümde 16, 30. bölümde 20); en çok 22.
  - Çeşit: 4; 16. bölümden 5; 25. bölümden 6 (en çok 6).
  - Bant yeri: 10; 14. bölümden 9; 22. bölümden 8 (en az 7).
  - İki çeşit isteyen müşteri oranı: 0.5; 18. bölümden 0.6; 26. bölümden 0.7 (en çok 0.7).
  - Sütun 4 ve istek 3–5 değişmedi.
  - Ürünler: yeni ürün yok; her bölümde iki dondurma çeşidi, kalanı tatlı ve içecekten dönüşümlü. Aynı bölüm hep aynı ürünlerle gelir. Hangi bölümde hangi ürün: onaylı 7 Aralık.
- 30 bölümün hepsi kurulup ölçüldü: hepsi kazanılabilir dizilimle kuruldu, en yavaşı 25. bölüm (4. denemede, yaklaşık 0,3 saniye).
- Eski kayıt: 10 bölümün hepsini bitirmiş kayıtta 11. bölüm kilitli kalmaz, açılır.
- "Bütün bölümler bitti" yazısı artık 30. bölüm kazanılınca çıkar.
- Bölüm haritası (sahil yolu) 30 noktaya uzadı; manzara alt alta tekrar eder.

"Bölümler" ekranında mavi düz ekran:
- Kök neden doğrulanamadı: bilgisayarda harita düzgün açılıyor, yayındaki sitede resim var. En olası neden: yavaş bağlantıda harita resmi geç geliyor, o sırada yalnız düz mavi zemin görünüyor.
- Önlem: oyun açılırken harita resmi önceden indirilir; resim gelmediyse düz mavi yerine denizden kuma ve çimene yumuşak bir geçiş görünür. Kemal telefonda tekrar görürse hangi düğmelere bastığını söyler.

Açık sorular (Kemal'in; karar verilmedi):
- 11–30. bölümlerin zorluk eğrisi böyle mi olsun (oynayınca çok kolay ya da çok zor gelen bölüm var mı)?
- 500 bölüme giderken harita ve zorluk nasıl olsun (yol hep aynı manzarada mı uzasın; zorluk bir yerde dursun mu, dalgalı mı gitsin)?

### 0.21 Tam boy müşteriler, daha uzun sabır, giriş ekranı için Canva sayfası (öneri; 30 Ekim 2026)

Kemal'in isteği (telefondan bir ekran görüntüsüyle; bandın sol köşesindeki kesik gövdeyi işaretlemiş): "en sondakilere urunler kalmadan ondekiler aliyor bununla ilgili nasil bir yol izlemeliyim ayrica insanlari tam boy olarak ciz bu sekildeki bosluklar hosuma gitmiyor. Giris sayfasi biraz daha cezbedici olsun ve canvada bunun icin bir tasarim belgesi hazirla ben yanlarina kendi fikirlerimi cizip verebileyim sana."

Kim alır sorusu (sohbette soruldu: en çok bekleyen mi alsın, oyuncu mu seçsin, böyle mi kalsın). Kemal'in cevabı, olduğu gibi: "O zaman sabirlar biraz daha uzun olsun ve boyle kalsin".
- Bant ürünü yine önünden ilk geçtiği müşteriye verir (değişmedi).
- Müşteri sabrı 60 saniyeden 90 saniyeye çıktı. 90 deneme değeridir; Kemal oynayıp söyleyince kesinleşir.

Tam boy müşteriler:
- Aynı 10 müşteri Canva'da baştan ayağa yeniden çizildi (eski belden yukarı resimleri örnek verildi, yüzleri ve kıyafetleri aynı). Boyları birbirine göre doğal: çocuklar biraz kısa.
- Müşterinin üst yarısından biraz fazlası (kalçaya kadar) barın üstünde görünür, bacakları barın arkasında kalır. Bandın yuvarlak köşesinde kalan boşlukta artık kesik gövde değil, kişinin bacakları görünür.
- Müşteriler büyüdü: büyük telefonda en çok 110 piksel görünür; kısa ekranda (360x640) bar sıkışmasın diye küçülür.
- Ekran görüntüleri: `docs/ekran/tam-boy/`.

Giriş ekranı: Kemal'in kendi fikirlerini çizebileceği bir Canva sayfası hazırlandı: https://canva.link/09dz2aegf2mlsc9 (5 sayfa: kapak, şimdiki giriş ekranı, ekibin önerileri, boş çizim sayfası, oyun ekranı; her sayfada sağ taraf çizim için boş). Öneriler: açılışta dondurmacı el sallar ve deniz dalgalanır; logo zıplayarak gelir; Başla düğmesi yavaşça büyüyüp küçülür, üstünde kaldığı bölüm ve yıldızlar; alt yarıda dondurma dolabı ya da tezgâh; giriş müziği (ses paketiyle). Giriş ekranı Kemal'in çizimleri gelince değişecek; bu öneride değişmedi.

### 0.20 Müşteriler barın arkasında, üç boyutlu bant ve bar, saydam arka plan (öneri; 30 Ekim 2026)

Kemal'in isteği (telefondan iki ekran görüntüsüyle): "Insanlar barin arkasina sığmıyor bant ve bar da biraz uc boyutlu olsun ayrica arkaplan gorseli biraz daha seffaf ve tum sayfaya yayilsin".

Öneri oyununda böyle yapıldı:
- Bant artık yuvarlak uçlu değil, köşeleri yuvarlatılmış bir dikdörtgen; üst kenarı uzadı. Müşteriler bandın dış eni boyunca dizilir, hepsi barın arkasında durur (eskiden ekranın enine dizilip kenardakiler barın dışında kalıyordu). Toplar bandın yeni biçimi üstünde döner.
- Müşteri resmi biraz büyüdü; belden aşağısı barın arkasında kalır.
- Üç boyut: bandın altında koyu mor bir yan yüz ve yere düşen gölge; bandın üstü üstten ışık alır gibi; iç kenarda içe doğru gölge. Bar: arka duvar kenarlara doğru koyulaşır, rafların altında gölge, bar tezgâhında ışık alan üst yüz ve öne bakan ahşap yüz. Tezgâhın önündeki mor-sarı çizgiler aşağı doğru koyulaşır.
- Arka plan resmi (dükkândan dışarısı) bütün sayfaya yayılır ve biraz saydamdır (yarıdan biraz fazla görünür); sütunlar da onun üstünde durur.
- Kurallar ve sayılar değişmedi.
- Ekran görüntüleri: `docs/ekran/bar-3b/`.
- Müşteri boyu (Kemal, 30 Ekim: "Musteriler boyunlarindan yukari gorunuyor boylari daha cok gorunmeli"): müşteri resmi büyüdü (büyük telefonda 86 piksel; kısa ekranda bar sıkışmasın diye ekran yüksekliğine göre küçülür, en az 60), barın arkasında kalan kısmı azaldı; müşteriler belden yukarı görünür. Ekran görüntüleri: `docs/ekran/musteri-boyu/`.
- Barın arkası (Kemal, 30 Ekim: "Ve bar dikdortgen ama arkaplan elips kaldi"): bandın iç alanı artık bandın iç köşesi kadar yuvarlak (dış köşe eksi bant kalınlığı), elips gibi görünmüyor; sarı iç çizgi ve içe doğru gölge barın çerçevesi olarak en üstte.

### 0.19 Büyük paket: bar, sabır, fiş, ayarlar, sahil yolu (öneri; 30 Ekim 2026)

Kemal: "Başla" (0.18'deki iki soru turundan sonra). Öneri oyununda böyle yapıldı:

Bar ve dondurmacı:
- Bandın içi ahşap kafe barı: ahşap duvar, iki raf, önde ahşap bar tezgâhı. Üst rafta kahve makinesi, bardaklar, şeker kavanozu, külah yığını, saksı, kâse; alt rafta kâsede meyve, dilim pasta, kırmızı ve sarı şurup, küçük kek, limonata. Eşyalar Canva ile aynı tarzda çizildi.
- Dondurmacı tam ortada, orta boy, barın arkasında; belden aşağısı bar tezgâhının arkasında kalır. Yerinde hafifçe nefes alır gibi oynar; sütuna dokununca kısa bir zıplama yapar.
- Bandın altındaki mor-sarı çizgili ön yüz ve logo kaldı.

Bölüm uzunluğu (onaylı 7 Aralık): müşteri sayısı 10–15 (eskiden 8–12), müşteri başına adet 2–4'ten 3–5'e kadar; bölümdeki toplam istek yaklaşık 1,5 kat (ör. Bölüm 1: 21 → 32). Çeşit sayısı, bant yeri, iki çeşit oranı aynı. Bütün bölümler kazanılabilir kuruldu.

Sabır:
- Her müşterinin balonunun altında sabır çubuğu: 60 saniyede biter (Kemal'in seçimi). Yarıdan azında sarı, dörtte birden azında kırmızı (eşikler deneme).
- Sabrı biten müşteri istediğini alamadan gider; başında küçük üzgün yüz çıkar, solar. Onun puanı alınamaz.
- Bir bölümde 3 müşteri giderse bölüm kaybedilir ("Müşteriler gitti"). 16 Aralık 2026'dan beri ayrıca her giden müşteri 1 yıldız götürür (0.95).
- Oyunun saati durunca (duraklatma, harita, giriş) sabır da durur; hızlandırınca sabır da 2 kat hızlı akar.

Müşteri tepkileri ve seri:
- Müşteri bir şey alınca kazanılan puan ("+10") küçük yeşil bir yazıyla yukarı uçar; isteği tamamlanınca başında kalp çıkar.
- Seri (onaylı 7 Aralık): görünen bir müşterinin hâlâ istediği (bantta olanlar düşüldükten sonra) bir şeyi göndermek "doğru" sayılır; art arda 3. doğru gönderimden itibaren her doğru gönderim +2 ek puan getirir ve sütunun üstünde "Seri ×3 +2" yazısı uçar. Yanlış gönderim seriyi sıfırlar.
- Yıldız eskisi gibi puana göre (Kemal: "Puana göre kalsın"); seri ek puanı yıldız hesabına girmez ki yıldız kolaylaşmasın (şefin yorumu).

Bölüm sonu fişi:
- Kâğıt fiş: üstte logo ve "Bölüm 3", sonuç yazısı; bölümün ürünleri simgeleriyle ve kaç tane satıldığı; hizmet edilen müşteri (11 / 14 gibi) ve giden müşteri (varsa kırmızı); "TOPLAM PUAN"; kazanınca yıldızlar; en altta teşekkür satırının yeri `[Kemal]`.
- Kazanınca: yıldızlar teker teker parlayarak gelir, konfeti dökülür. (Fişin üstündeki sevinen dondurmacı 8 Aralık 2026'da kalktı, 0.69.)
- Kaybedince de fiş çıkar (sonuç: "Bant doldu", "Top kalmadı" ya da "Müşteriler gitti"); yalnız "Tekrar Oyna".
- Duraklatma, bölüm sonu ve ayarlar kutuları çizgi film tarzında: krem zemin, kalın kahverengi hat, gölgeli düğmeler.

Ayarlar: giriş ekranının sağ üstünde dişli. İçinde "Erime" (Erime yok / 1 tur sonra / 2 tur sonra) ve "Titreşim" (Açık / Kapalı; açıkken sütuna dokununca telefon çok kısa titrer, telefon destekliyorsa). Seçimler telefonda saklanır; erime seçimi artık sayfa yenilenince de kalır. Üst şeritteki erime düğmesi de duruyor (Kemal: "Şimdilik kalsın"), ikisi aynı seçimi kullanır.

Bölüm seçme ekranı: sahil yolu. Arkada çizilmiş sahil manzarası (solda deniz ve tekneler, sağda zeytinlik, kayalar, beyaz evler; Canva). Üstünde aşağıdan yukarı kıvrılan kum rengi yol, ortasında kesik beyaz çizgi; açılan bölüme kadarki kısmı sarı. 1. bölüm en altta, altında "Dondurmacı Kızlar" yazısı. Ekran yukarı kaydırılır; açılınca kaldığın bölüm ortaya gelir. Bölüm sayısı artınca yol kendiliğinden uzar (manzara alt alta tekrar eder; dikiş görünmesin diye üst yarısı alt yarısının aynadaki hâli). Geçilmiş bölüm mor ve yıldızlı, sıradaki sarı, kilitli soluk; dokununca başlar. Eski ada haritası ve onu üreten araç kaldırıldı (`src/haritaVerisi.ts`, `araclar/haritaUret.mjs`).

Yapılmayanlar (Kemal'in kararıyla sonraya): sesler ve nasıl oynanır gösterimi yayına yakın.

Ekran görüntüleri: `docs/ekran/buyuk-paket/`.

### 0.18 İki soru turu: oynanış, ekranlar, bar (Kemal, 30 Ekim 2026; sohbette)

Kemal'in cevapları:
- Zorluk: bölümler "Kısa geldi". Nasıl uzasın: "İkisi birden, az az" (müşteri sayısı ve müşteri başına adet); ne kadar: "Biraz (1,5 kat)".
- Müşteri sabrı: "Sabir bitince gider ama cok hizli bitmesin sabir"; süre "Uzun: 60 saniye"; gidince "1 ve 2 beraber" (o müşterinin puanı alınamaz ve bir bölümde 3 müşteri giderse bölüm kaybedilir).
- Sabır nasıl anlaşılsın: "Çubuk renk değiştirsin", "Giderken el sallasın" (gidenin başında üzüntü işareti).
- Nasıl oynanır gösterimi: "Şimdi için değil yayına yakın yaparız".
- Erime düğmesi: "Şimdilik kalsın".
- Bölüm seçme ekranı: "Sahil yolu çizimi"; bölüm sayısı için "Uzayabilir yol".
- Bölüm sonu: "Parlak yıldızlar", "Konfeti", "Sevinen dondurmacı", "Kaçan müşteri sayısı" ve "Bir receipt ekrani olabilir bolum sonu gibi". Fişte: satılan ürünler, puan ve yıldız, müşteri sayıları, dükkân başlığı. Teşekkür satırı: "Boş kalsın [Kemal]".
- Kutular çizgi film tarzına: "Evet".
- Ayarlar: "Şimdi, basit"; içinde erime seçimi ve titreşim aç/kapa.
- Sesler: "Yayına yakın".
- Yıldız: "Puana göre kalsın".
- Sıra: "Hepsi bir arada".
- Telefonda: "Bağlantıdan açıyorum".
- Bar (Kemal'in isteği: "bantın ortasını bir bar gibi tasarla ve barmaid biraz daha ortalansin ve gorunur olsun"): "Ahşap kafe barı"; dondurmacı "Ortada, orta boy"; yan ürünler "Raflara gitsin"; hareket "İkisi de" (hafif sallansın ve dokununca tepki).
- Seri: "Ek puan". Müşteri isteğini alınca: "İkisi de" (kalp ve uçan puan). Tezgâh önü (logolu mor-sarı çizgili yüz): "Kalsın".

### 0.17 7. paket: görseller oyuna girdi (öneri; 30 Ekim 2026)

Kemal'in isteği: "Birleştirdim, başlayabilirsin" (30 Ekim) ve Canva hesabına "DK Lite çalışma" tasarımı kaydetme izni ("Evet, izin veriyorum"; yalnız 7. paket boyunca, yalnız ekibin açtığı çalışma tasarımı).

Öneri oyununda böyle yapıldı (tarz: parlak çizgi film, 0.16):
- Canva ile dört resim çizildi: ürünler (12), müşteriler (10), dondurmacı, arka plan; gazoz kolaya benzediği için ayrıca yeniden çizildi. Resimler tek tek kesilip oyuna kondu. Kaynaklar ve bağlantılar: `docs/lisanslar.md`.
- Ürünler: dondurma topları, tatlılar ve içecekler artık el çizimi resim (eski düz şekiller kalktı). Limon topu vanilyadan ayrılsın diye biraz daha sarı.
- Müşteriler: 10 farklı kişi, belden yukarısı; Dondurmacı Kızlar'dan alınan geçici 3B resimlerin yerine.
- Dondurmacı: sarı tişört, mor önlük, mor kasket, elinde dondurma kaşığı; tezgâhın ortasında. İki yanında tezgâhta kâsede meyve, dilim pasta, küçük kek, limonata.
- Arka plan: dükkânın açık kapısından deniz, taş iskele, deniz feneri (künyede Liman'da Deniz Feneri var), zeytin ağaçları, beyaz evler. Yer adı yok.
- Tente, bant, tezgâh önü ve sütunlar aynı tarzda: koyu kahverengi kalın hat; sütunlar ahşap raf gibi; sütunların arkası sıcak krem (eskiden açık lila). Üst şeridin arkasına okunsun diye yarı saydam açık zemin.
- Giriş ekranı: arkada aynı manzara; oyunun adı yerinde dükkânın logosu ve mor "Lite" (0.14: "Dondurmacı Kızlar Lite" şimdilik çalışma adı). `[Kemal]` yer tutucusu kalktı.
- Oyunun kuralları, sayılar, düğmeler değişmedi. Bölüm haritası ve bölüm sonu kutusu bu pakette değişmedi (haritanın çizimi sıradaki adım).
- Ekran görüntüleri: `docs/ekran/paket-7/`.
- Bantta külah (Kemal, 30 Ekim: "Itemleri banta attığımda top dondurmalar külahın üzerinde görünecek değil mi"; seçimi "Bantta"): banda giden dondurma topu külahın ağzında döner, müşteriye külahıyla gider. Sütunlarda ve istek balonunda çıplak top kalır. Tatlı ve içecek değişmedi. Külah Canva ile aynı tarzda çizildi (`public/gorseller/kulah.webp`). Kural değişmedi. Ekran görüntüsü: `docs/ekran/paket-7/5-bantta-kulah-390x844.png`.

### 0.16 Görsel tarzı: parlak çizgi film (Kemal, 30 Ekim 2026)

6. paketteki iki Canva denemesinden (`docs/gorseller/deneme-canva/`) Kemal'in seçimi, olduğu gibi: "Parlak cizgi film iyi".
- DK Lite'ın görsel tarzı: parlak çizgi film; kalın hatlar, canlı renkler, el çizimi 2D (0.4 sürer), Dondurmacı Kızlar teması (0.14).
- Örnek resim: https://www.canva.com/M/MAHZWRtI0gY (Kemal'in Canva hesabında). Resim birebir oyuna girmez; 7. pakette oyunun parçaları bu tarzda ayrı ayrı çizilir.
- Suluboya denemesi seçilmedi.

### 0.15 Yeni diziliş ve yeni kurallar, çizimsiz (öneri; 29 Ekim 2026 gecesi)

Kemal'in isteği: 0.14'teki soru turu ve "Yatıyorum, limitler dahilinde çalışabilirsin" (29 Ekim gecesi). Öneri oyununda böyle yapıldı:

Ekran (yukarıdan aşağı):
- En üstte mor-sarı çizgili tente, alt kenarı dalgalı.
- Arkada dükkândan dışarısı: açık mavi gök, altında deniz (bandın ortasına kadar). Yer adı yok.
- Üst şerit (bölüm, erime düğmesi, müşteri / puan / bant sayaçları, hız ve duraklatma) tentenin altında; eskisi gibi.
- Müşteriler tezgâhın arkasında: istek balonu başlarının üstünde, belden aşağısı tezgâhın (bandın) arkasında kalır.
- Ortada tezgâh: mor bant tezgâhın çevresinden döner (iç kenarında sarı çizgi). Tezgâhın üstünde ortada dondurmacı, iki yanında külahlar, sundae, krem şanti, yazar kasa.
- Dondurmacı: Dondurmacı Kızlar'ın dükkân üniforması (sarı tişört, mor önlük, mor kasket). Resim Dondurmacı Kızlar'daki çalışan modelinden bu iş için çekildi; adı yok. Geçici.
- Tezgâhın önü: bandın altından görünen mor-sarı dikey çizgiler, ortada dükkânın logosu (Dondurmacı Kızlar deposundaki logo).
- Altta sütunlar; dokununca gider (değişmedi).

Ürünler:
- Harfler kalktı. Dondurma çeşitleri yuvarlak, alttan dalgalı top: çikolata (kahverengi), çilek (pembe, kırmızı benekli), limon (sarı), fıstık (yeşil), vanilya (krem, ince benekli). Tatlılar ve içecekler açık renk bir tabağın üstünde sade simge: dilim pasta, küçük kek, kâsede meyve, limonata, gazoz, kahve, çay. Hepsi düz şekil (çizimsiz); çizimler gelince yerine geçer.
- Hangi bölümde hangi ürünler (onaylı 7 Aralık): çeşit sayısı eski tablodaki gibi kaldı (1–5: 3 çeşit, 6–10: 4 çeşit) ki zorluk değişmesin; yalnız türler değişir. 1: çikolata, çilek, limon; 2: çikolata, çilek, fıstık; 3: limon, vanilya, dilim pasta (ilk tatlı); 4: çilek, fıstık, küçük kek; 5: çikolata, vanilya, kâsede meyve; 6: çilek, limon, dilim pasta, limonata (ilk içecek); 7: çikolata, fıstık, küçük kek, gazoz; 8: vanilya, çilek, kâsede meyve, kahve; 9: limon, çikolata, dilim pasta, çay; 10: fıstık, vanilya, küçük kek, limonata. Her bölümde en az iki dondurma çeşidi var.
- Tatlı ve içecek de bir "top" gibidir: sütunda bir yer, bantta bir yer kaplar, bir topun puanını getirir, erime kuralı ona da uyar (0.14'teki şef notu böyle uygulandı).
- Tatlılar ve içecekler sütunlarda dondurmalarla aynı karışık sırada gelir (0.9'daki karıştırma kuralı sürer).

İki çeşit isteyen müşteri:
- 6. bölümden başlar ("Ortalardan itibaren"). Oran (onaylı 7 Aralık): 6–7. bölümde müşterilerin yaklaşık %30'u, 8–9'da %40'ı, 10'da %50'si.
- Müşterinin istediği toplam adet (tablodaki gibi, ör. 2–4) iki çeşide bölünür; her birinden en az bir tane. Balonda iki satır: her çeşidin simgesi ve kalan adedi. Bir çeşit bitince o satırda ✓ olur ve soluklaşır; ikisi de bitince müşteri gider.
- Bütün bölümler yeni kurallarla kazanılabilir kuruldu (denetim iki çeşidi de biliyor). 1., 6., 9. ve 10. bölüm baştan sona kendiliğinden oynatılıp kazanıldı.

Ekran görüntüleri: `docs/ekran/yeni-dizilis/` (1. bölüm 390x844; 6. bölüm 390x844, iki çeşit isteyen müşteri, dilim pasta ve limonata; 9. bölüm 360x640).

### 0.14 Oyun ekranının yeni hâli (Kemal, 29 Ekim 2026; sohbette soru turu)

Kemal bir örnek oyun ekranı paylaştı (`docs/gorseller/kemal-taslak/5-oyun-ekrani-29-10.jpg`; köşesinde "Dondurmacı Kızlar Lite" simgesi var) ve "Ekran mantığı olarak buna benzememesi normal mi?" diye sordu. Ardından uzun bir soru turu yapıldı. Kemal'in cevapları:

Ekranın dizilişi:
- Diziliş: "Resimdeki gibi". Tezgâh ortada büyük, bant tezgâhın çevresinden döner, müşteriler tezgâhın arkasında durur.
- Tezgâhın ortasında dondurmacı bir kız görünür: "Evet, ortada dursun". Adı ve hikâyesi yok, yalnız görüntü.
- Sayaçlar: "Şimdiki sayaçlar" (müşteri, puan, bant doluluğu); yalnız görünüşleri güzelleşir.
- Gönderme: "Dokununca gitsin" (şimdiki gibi; resimdeki "Oynamak için tutun" alınmaz).
- Bölüm başında sütunların üstü: "Karışık kalsın" (0.9 sürer).

Çeşitler ve yeni kurallar:
- Harflerin yerine gerçek dondurma çeşitleri: çikolata, çilek, limon, fıstık, vanilya.
- Bir müşteri kaç çeşit ister: "İleriki bölümlerde 2". İki çeşit isteyen müşteriler "Ortalardan itibaren" gelir (bölümlerin yarısından sonra; tam bölüm deneme değeri, Kemal oynayıp söyler).
- Sütunlarda tatlılar da olur: dilim pasta, küçük kek, kâsede meyve. Kemal: "İçecekler de; zorlaştıkça çeşitler eklensin işte". İçecekler: limonata, gazoz, kahve, çay. Hangi bölümde hangisinin geleceği deneme değeri.
- Tatlılar ve içecekler: "Resimdeki gibi"; aynı sütunlarda, dondurmaların altında karışık sırada gelir.
- Yeni kurallar (iki çeşit isteyen müşteri, tatlılar, içecekler) yeni dizilişle birlikte gelir.

Görünüş:
- Tarz: "Yakın ama Dondurmacı Kızlar temasında". Resimdeki el çizimi tarza yakın; resmin görselleri, karakterleri birebir alınmaz.
- Dondurmacı Kızlar teması: mor-sarı çizgili tente, dükkânın logosu, mor-sarı tezgâh (resimdeki gökkuşağı renkli tezgâh önü yerine), dondurmacının önlüğü ve saç bandı dükkân renklerinde.
- Arka plan: "Dükkândan dışarısı gibi" (dükkân Liman'da, iskelenin yakını; künyede olmayan yer adı yazılmaz).
- Oyunun adı: "Şimdilik çalışma adı". Ekranda "Dondurmacı Kızlar Lite" çalışma adı olarak kullanılır; son ad sonra belli olur.

Sıradaki iş:
- "İkisi birlikte": çizimsiz yeni diziliş (yeni kurallarla) ve 6. paket görsel denemesi, iki ayrı öneri olarak aynı anda.
- Görsel denemesi aracı: "Önce Canva ile" (Scenario sonra; 0.4'teki 22 Ekim kararı böyle daraldı).

Bunlardan çıkanlar (şefin notu):
- 0.13'teki geçici Dondurmacı Kızlar resimleri yeni dizilişte de kullanılabilir; çizimler gelince yerine geçer.
- 0.6'daki "en çok 5 müşteri" ve 0.7'deki fazla top oranı sürer. Tatlı ve içecek de bir "top" gibi sayılır (bir yer kaplar, bir puan getirir); kesin kural yeni dizilişin önerisinde Kemal'e gösterilir.

### 0.13 Oyun ekranına Dondurmacı Kızlar görselleri (Kemal, 29 Ekim 2026)

Kemal'in isteği, olduğu gibi: "Dondurmaci kizlar oyunundan ilgili assetleri cekip gameplay kismina bir arayuz hazirlayabilirsin basitce"

Öneri oyununda böyle yapıldı (geçici; el çizimi 2D görseller 6. ve 7. pakette gelince yerine geçer):
- Müşteriler: koyu mor kutuların yerine Dondurmacı Kızlar'daki müşteri karakterlerinin belden yukarısı (10 kişi). Art arda gelen müşteriler sırayla farklı görünür. Kişinin altında ince bir tezgâh çizgisi.
- Bandın ortası tezgâh oldu: Dondurmacı Kızlar'dan külahlar, iki sundae, ortada büyük külah figürü, krem şanti ve yazar kasa yan yana.
- Toplar dondurma topu gibi: sol üstte hafif parlaklık. Renkler ve harfler aynı.
- Oyunun kuralları, sayılar, düğmeler, giriş ekranı, harita değişmedi.
- Resimler Dondurmacı Kızlar deposundan alındı (oradaki hazır, ücretsiz kullanılabilen 3B paketlerden çekilmiş resimler); müşteri resimleri oradaki modellerden bu depo için çekildi. Liste ve lisans: `docs/lisanslar.md`. Dondurmacı Kızlar'ın oyun ayarları (fiyat, süre, oran) taşınmadı.
- 0.4 ile ilişkisi (şefin notu): 0.4'te görsel stil el çizimi 2D, ana oyunun 3B modelleri doğrudan kullanılamaz deniyordu. Bu resimler o modellerin düz resmi; Kemal istediği için geçici olarak kondu. Son görsel dil 6. pakette Kemal seçince belli olur.
- Ekran görüntüleri: `docs/ekran/oyun-arayuzu/` (390x844, 360x640).

### 0.12 Harita ve hız cevapları (Kemal, 22 Ekim 2026 akşamı; panodaki cevaplar)

Kemal'in cevapları, olduğu gibi:
- Hızlandırma katı: "2 kat (şimdi oyunda böyle)"
- Bölüm yolunun yönü: "Bunun cidden bir onemi yok"
- Haritada Merkez: "Belki yuzlerce bolum yapacagiz bunun onemi yok"
- Haritanın ekrandaki duruşu: "Cizim yapariz bunun icin harita olmak zorunda degil"

Bunlardan çıkanlar (şefin notu; oyunda ekranda hiçbir şey değişmedi):
- Hızlandırma 2 kat artık Kemal'in kararı, öneri değil (`src/ayarlar.ts`, `HIZ_KATI`; yalnız not değişti).
- Yolun yönü (saat yönünde, İskele'de biter) ve Merkez'in bölüm noktasız durması şimdiki gibi kalır; Kemal için önemli değil, soru kapandı. Bölüm sayısı ileride çok artabilir ("belki yüzlerce bölüm"); yolun nasıl uzayacağı o zaman konuşulur.
- Haritanın duruşu (kuzey yukarıda) şimdiki gibi kalır. Kemal'in cevabından şefin yorumu: 7. pakette harita ekranı çizimle yapılır; KKM haritasının biçimine birebir bağlı kalmak zorunlu değil. Künyedeki yer adları kuralı (2.3) sürer.

### 0.11 Bölüm haritası, çizimsiz (Kemal, 22 Ekim 2026; panodaki soru turu)

Kemal'in kararları (CEO iletti):
- Harita Düzada'ya uyarlanır: Ege; zeytin, kayalık, koylar; yanardağ ve palmiye yok.
- Yol dükkânın olduğu Liman'dan başlar, Sahil Yolu boyunca öbür mahallelere gider (Kemal'e sorular 1'in (a) seçeneği; soru kapandı).
- 5. paket çizimsiz: basit şekiller ve renklerle bölüm haritası. Bölüm noktaları, yol, mahalle adları künyedeki gibi. Yeni yer adı yazılmaz; adı olmayan yer adsız kalır.
- Kilitli ve açık bölümler, kazanılan yıldızlar görünür; bir bölüme dokununca o bölüm başlar.
- Giriş ekranındaki "Bölümler" ve duraklatmadaki "Bölümler" bu haritayı açar; haritada geri dönüş düğmesi olur.

Öneri oyununda böyle yapıldı:
- Eski "Bölümler" listesinin (numaralı kutular) yerine harita geldi. Her yerdeki "Bölümler" (giriş ekranı, duraklatma, üst şeritteki "Bölüm 3" yazısı, bölüm sonu) haritayı açar.
- Ekran: bütün zemin deniz rengi (açık mavi). Ortada Düzada'nın kaba biçimi, açık zeytin yeşiline çalan toprak rengi; mahalle sınırları beyaz kesik çizgi. Adanın biçimi, mahalle sınırları, Sahil Yolu, Ada Tepesi ve Dondurmacı Kızlar'ın yeri KKM'deki Düzada haritasından bir kez alınıp sadeleştirildi (`src/haritaVerisi.ts`, üreten `araclar/haritaUret.mjs`). Kuzey yukarıda.
- Yazılar yalnız künyedeki adlar: mahalleler "Liman", "Stadyum", "Çiftlik", "İskele / Kemsköy", "Merkez"; zirve "Ada Tepesi" (küçük üçgen); dükkân "Dondurmacı Kızlar". Başka yer adı yok; bölüm noktalarında yalnız numara.
- Yol: Sahil Yolu, 1. bölüm Dondurmacı Kızlar'ın önünde (Liman). Yol saat yönünde gider: Liman → Stadyum → Çiftlik → İskele; 10. bölüm İskele'de, The Imperial Kemsköy'ün yakınında biter (otelin adı haritada yazmaz). 10 nokta yol boyunca eşit aralıklı: 1–3 Liman, 4–5 Stadyum, 6–7 Çiftlik, 8–10 İskele tarafında. Yön Kemal için önemli değil; böyle kalır (0.12).
- Yolun açılan en ileri bölüme kadarki kısmı sarı, kalanı beyaz.
- Bölüm noktaları: yuvarlak, içinde numara. Geçilmiş bölüm koyu mor, altında kazanılan yıldızlar (3 küçük yıldız, kazanılanlar sarı). Sıradaki (açık ama henüz kazanılmamış) bölüm sarı, çevresinde hafif sarı hale. Kilitli bölüm soluk; yıldızı görünmez, dokununca başlamaz.
- Bir bölüme dokununca o bölüm baştan başlar, harita kapanır.
- Sol üstte "Geri" düğmesi (ok ve yazı). Harita nereden açıldıysa oraya döner: giriş ekranından açıldıysa giriş ekranına; duraklatmadan açıldıysa duraklatma seçeneklerine (oyun duraklı kalır); oyun sırasında üst şeritteki "Bölüm 3"ten açıldıysa oyun kaldığı yerden sürer (harita açıkken oyunun saati durur); bölüm sonundan açıldıysa bölüm sonu ekranına.
- Bütün bölümler bittiyse başlığın altında "Bütün bölümler bitti" yazar (eskisi gibi).
- Zeytinlik, kayalık, koylar ve çizim 7. pakette (görsellerin oyuna girmesi); bu pakette yalnız renk ve şekil.
- Ekran görüntüleri: `docs/ekran/paket-5/` (390x844: 4 bölüm açık; bütün bölümler bitmiş; 360x640 kısa ekran).

### 0.10 Gece işleri: renk, giriş, duraklatma, hız, bölüm sayısı ve zorluk (Kemal, 22 Ekim 2026; panodaki istekler)

Kemal'in istekleri (CEO iletti):
- Renk: DK Lite'ın mor-sarı tonları Dondurmacı Kızlar'ınkine yaklaşsın.
- Giriş ekranı: oyun açılınca önce giriş ekranı gelsin (oyunun adı yerine yer tutucu, "Başla" ve "Bölümler").
- Duraklatma: oyun sırasında köşede duraklatma düğmesi; basınca oyun durur, "Devam Et", "Baştan Başla", "Bölümler" seçenekleri çıkar.
- Hızlandırma: oyun sırasında bir hızlandırma düğmesi; basınca oyun 2 kat hızlanır, tekrar basınca normale döner. 2 kat öneri; Kemal onaylayınca kesinleşir.
- Bölüm sayısı: ilk sürüm 10 bölüm (Kemal'in 22 Ekim cevabı).
- Zorluk: bölümlerde zorluk daha yavaş artsın (Kemal'in 22 Ekim cevabı).

Öneri oyununda böyle yapıldı:
- Renk: koyu mor `#4e2470` (yazılar, müşteri kutuları), mor `#7a3fa8` (bant ve B çeşidi), sarı `#ffc928` (düğmeler, A çeşidi, yıldız). Tonlar Dondurmacı Kızlar ile aynı; açık lila zemin ve öbür çeşit renkleri değişmedi, ekranın genel görünüşü aynı.
- Giriş ekranı: oyun açılınca ilk o gelir. Ortada oyunun adı yerine kesik çerçeveli `[Kemal]` yer tutucusu (ad Kemal'in), altında "Başla" ve "Bölümler". "Başla" kaldığı bölümü (açılan en ileri bölüm) baştan başlatır; bütün bölümler bittiyse Bölümler listesini açar. "Bölümler" listeyi açar. Giriş ekranı açıkken oyun akmaz. Eskiden oyun açılınca bölüm doğrudan başlıyordu.
- Duraklatma: üst şeridin sağ köşesinde iki dik çizgili yuvarlak düğme. Basınca oyun tamamen durur (bant, erime, müşteri gelişi, havadaki toplar); üstüne "Devam Et", "Baştan Başla" (aynı bölüm baştan) ve "Bölümler" çıkar. Oyunun kendi saati var; duraklatınca, giriş ekranında ve Bölümler listesinde bu saat durur, devam edince her şey kaldığı yerden sürer.
- Hızlandırma: duraklatma düğmesinin solunda "2×" yazan yuvarlak düğme. Basınca oyunun bütün akışı (bant, erime, müşteri gelişi, uçuşlar) 2 kat hızlanır ve düğme sarı dolar; tekrar basınca normale döner. Seçim bölüm değişince de kalır, sayfa yenilenince normale döner. 2 kat Kemal'in kararı (0.12; `src/ayarlar.ts`, `HIZ_KATI`).
- Bölüm sayısı: ilk sürüm 10 bölüm; artık Kemal'in kararı, deneme değeri değil. Oyunda zaten 10 bölüm vardı; kodda yalnız not değişti. 0.9'daki "bölüm sayısı Kemal'in kararı" açık sorusu kapandı.
- Zorluk: artış adımı eskisinin yaklaşık yarısı; her bölümde yalnız bir şey biraz zorlaşır. Bölüm 1'den 10'a toplam artış: müşteri 8 → 12 (eskiden 16), çeşit 3 → 4 (eskiden 5), sütun 4'te kalır (eskiden 5'e çıkıyordu), istek 2–3 → 3–4, bant yeri 12 → 10 (eskiden 9). Son bölüm eski tablonun 4.–5. bölümü kadar zor. Bölüm 1 aynı kaldı; öbür bölümlerin dizilimi değişti. Yeni tablo (bölüm: sütun / çeşit / müşteri / istek / bant yeri): 1: 4 / 3 / 8 / 2–3 / 12; 2: 4 / 3 / 9 / 2–3 / 12; 3: 4 / 3 / 9 / 2–4 / 12; 4: 4 / 3 / 10 / 2–4 / 12; 5: 4 / 3 / 11 / 2–4 / 12; 6: 4 / 4 / 11 / 2–4 / 12; 7: 4 / 4 / 11 / 2–4 / 11; 8: 4 / 4 / 12 / 2–4 / 11; 9: 4 / 4 / 12 / 2–4 / 10; 10: 4 / 4 / 12 / 3–4 / 10. Sayılar deneme değeri; Kemal oynayıp söyler. Bütün bölümlerin kazanılabilir kurulduğu denendi.
- Üst şerit: sağ köşeye iki düğme sığsın diye erime düğmesi "Bölüm 3" yazısının altına indi.
- Ekran görüntüleri (telefon boyutu, 390x844): `docs/ekran/gece-22-10/` (giriş, oyun içi, duraklatma).

### 0.9 Ortak sıra tek tek, numaralı bölümler (Kemal, 22 Ekim 2026; panodaki cevaplar)

Kemal'in cevapları, olduğu gibi:
- Ortak sıra: "Toplar tek tek karıştırılsın; art arda aynı çeşit daha az gelsin"
- Sıradaki: "4. paket: numaralı bölümler (her biri biraz daha zor; kaldığın bölüm ve yıldızlar telefonda saklanır)"

Önceki açık karar sürüyor: ilk sürümde kaç bölüm olacağı Kemal'in ("Deneme oyununu oynadıktan sonra karar vereyim"). Yıldız ölçüsü şimdiki gibi kalıyor (0.8).

Öneri oyununda böyle denendi (4. paket; sayılar deneme değeri):
- Ortak saklı sıra öbek olmadan, top top karıştırılır; aynı çeşit art arda en çok 2 kez gelir (deneme değeri). Bölüm başında sütunlara dizilen toplar da aynı sıranın başıdır; öbek kuralı kalktı.
- Numaralı bölümler: deneme olarak 10 bölüm (sayı Kemal'in kararı). Her bölüm kendi numarasından çıkan sabit bir dizilimle kurulur; aynı bölüm her açılışta aynı başlar. Kazanılabilirlik denetiminden geçmeyen dizilimin yerine yine her açılışta aynı olan bir sonraki dizilim gelir.
- Zorluk bölümden bölüme yavaşça artar (çeşit, müşteri, istek adedi artar; bant yeri azalır). Bölüm 1 3. paketteki oyundan biraz kolay, son bölüm biraz zor. Fazla top oranı (0,5; Kemal'in kararı) her bölümde aynı.
- Kayıt: kaldığı bölüm ve her bölümün en iyi yıldızı telefonda saklanır. Bir bölüm kazanılınca sonraki açılır. Saklama çalışmazsa oyun yine açılır, Bölüm 1'den.
- Ekranlar: harita 5. pakette; şimdilik sade bir "Bölümler" listesi. Üst şeritte "Bölüm 3" gibi yalnız numara (ad yok).

### 0.8 Ortak saklı yer, yarım puan, yıldız (Kemal, 22 Ekim 2026; panodaki cevaplar)

Kemal'in cevapları, olduğu gibi:
- Saklı toplar: önce yazdığı: "16 top gorunuyor ya hani baslangic guvertesinde kalan toplar bitene gore dagilsin mesela". Sonra seçeneklerden seçtiği: "Saklı toplar ortak bir yerde dursun; bir sütun azaldıkça alttan ona gelsin. Böylece sütunların içi baştan belli olmaz."
- "Erime yok" seçiliyken de 1 turu geçen top yarım puan getirsin mi: "Hayır, yalnız erime açıkken"
- Yıldız ölçüsü: "Sonra bakariz simdiki kalsin"

Öneri oyununda böyle denendi:
- Bölüm başında her sütunda yalnız görünen kadar top durur (sütunda görünen top 4, deneme değeri). Geri kalan bütün toplar (fazla toplar dahil) tek bir ortak sırada saklıdır; sayısı yazmaz (0.6 sürüyor).
- Bir sütundan top gidince kalanlar yukarı kayar, ortak sıradaki sıradaki top o sütunun en altına gelir. Ortak sıra bitince sütunlar kısalır.
- Ortak sıra bölüm kurulurken karıştırılır ve sabittir; "Tekrar Oyna" aynı sırayı getirir. Kazanılabilirlik denetimi bu kurala göre yapılır.
- Yarım puan (0.7) yalnız erime açıkken ("1 tur sonra", "2 tur sonra"). "Erime yok"ta her top tam puan getirir, 1 turu geçen top soluklaşmaz. 0.7'deki "puan kuralı her erime biçiminde aynıdır" yorumu bununla değişti.
- Yıldız ölçüsü şimdiki deneme olarak kalır (0.7); soru ertelendi.

### 0.7 Erime biçimi, puan ve 3. paket (Kemal, 22 Ekim 2026; panodaki cevaplar)

Kemal'in cevapları, olduğu gibi:
- Erime biçimi: "2 tur olsun ama 1. turun sonunda kazanacağın puan %50'ye düşsün"
- Fazla top: "Şimdiki gibi, istenenin yarısı kadar fazla"
- Müşteri arası: "1–5 saniye (şu anki)"
- Sıradaki: "3. paket (sayaçlar ve bölüm sonu: yıldız ekranı, Tekrar Oyna, Devam Et) şimdi başlasın"

Öneri oyununda böyle denendi (3. paket):
- Bantta alınmayan top 2. turun sonunda erir; erime düğmesi denemede kalır, başlangıçta "2 tur sonra".
- Banttan müşteriye giden her top puan getirir (bir topun puanı deneme değeri). 1. turun sonunu geçmiş top alınırsa puanın %50'si. Böyle bir top bantta hafif soluk, alttan biraz erimiş görünür.
- Puan kuralı her erime biçiminde aynıdır (şefin yorumu; "Erime yok"ta da 1 turu geçen top yarım puan getirir, yalnız erimez). 0.8 ile değişti: yarım puan yalnız erime açıkken.
- Fazla top oranı 0,5 ve müşteri arası 1–5 saniye artık Kemal'in onayladığı değerlerdir.
- Üstte sayaçlar (karşılanan / toplam müşteri, puan, bant doluluğu); bölüm sonunda yıldız, puan, Tekrar Oyna ve Devam Et (kaybedince yalnız Tekrar Oyna).
- Yıldız ölçüsü hâlâ Kemal'in kararı (bölüm 7). Denemede puana göre: en yüksek olası puanın %70'i 2, %90'ı 3 yıldız; kazanınca en az 1. Deneme değeri.

### 0.6 Müşteri sayısı, sütunda görünen top, fazla top (Kemal, 22 Ekim 2026; panodaki cevaplar)

Kemal'in cevapları, olduğu gibi:
- Müşteri sayısı: "Maksimum 5 ama her saniye maksimum musteri olmak zorunda degil"
- Sütunda görünen top: 4 kalsın. Saklı top sayısı: gösterilmesin.
- Sıradaki iş: "Erime kurali gelirse cok daha fazla top koyulmali ki insanlarin hata yapma luksu olsun"

Öneri oyununda böyle denendi (2. paket; sayılar deneme değeri):
- Ekranda en çok 5 müşteri yeri. Yerler her an dolu değil: bölüm birkaç müşteriyle (2–3) başlar, ötekiler arayla gelir; giden müşterinin yerine yenisi rastgele birkaç saniye (1–5) sonra gelir.
- Sütunda görünen top 4; gizli top sayısı yazmaz (0.5 sürüyor).
- Sütunlarda müşterilerin istediğinden fazla top var (istenenin yarısı kadar fazla); fazlalar çeşitlere eşit dağılır. Bütün müşteriler karşılanınca kazanılır; top artması sorun değil.
- Erime: bantta alınmayan top seçilen tur sayısından sonra solup kaybolur. Biçim oyun içindeki küçük düğmeyle seçilir ("Erime yok", "1 tur sonra", "2 tur sonra"); Kemal 0.7'de "2 tur" seçti.
- Toplar eriyip kalanlar kalan istekleri karşılayamazsa bölüm biter ("Top kalmadı"; basit durum yazısı).

### 0.5 Sınırlı görünüm (Kemal, 21 Ekim 2026; öneri oyununun ikinci denemesi)

Kemal'in cümlesi, olduğu gibi: "Önümüzde yolumuz var ya, bütün gelecekleri
görmemem lazım benim ve alttan gelmeye devam etmesi lazım; aynı zamanda
müşteriler çoğalınca yani maksimumda 4-5 taneyi görmem lazım ve ben
tıkladıkça alttan gelmeye devam etmesi lazım."

Şefin yorumu (öneri oyununda böyle denendi; sayılar deneme değeri):
- Sütunların tamamı baştan görünmez. Her sütunda yalnız üstten birkaç top görünür (deneme değeri 4); gerisi gizlidir, sayısı yazmaz.
- Oyuncu gönderdikçe kalanlar yukarı kayar, alttan gizli bir top gelir.
- Ekranda aynı anda en çok birkaç müşteri görünür (deneme değeri 4; Kemal "4-5" dedi).
- Önceki karar sürer: görünen alt toplar soluk; gönderme dokununca, tek tek.
- Bölüm 2.1'deki "sütunların en üstü her an görünür ama altı kapalıdır" kalıbıyla örtüşür.

### 0.4 Tasarım kararları (Kemal, 21 Ekim 2026; panodaki soru turu)

Kemal'in cevapları kesin. Önceki taslakta "Kemal onaylarsa" diye duran
maddeler bununla kesinleşti.

- **Oyun:** DK Lite, Dondurmacı Kızlar'ın hafif sürümüdür. ("Evet, hepsi kesin.")
- **Görsel stil:** el çizimi 2D. Düşük poligon değil. KKM dosyasındaki "Düşük poligon 2D" satırı geçersiz.
- **Palet:** dükkânın mor ve sarı renkleri (kanondaki logo renkleri; tonlar taslak).
- **Oynanış:** Seçenek A — dönen bant ve sütunlar (bölüm 3).
- **Bölüm haritası:** Düzada'ya uyarlanır (Kemal: "Ege: zeytin, kayalık, koylar"). Taslak ekrandaki yanardağ ve palmiyeler çıkar. Haritada yalnız künyede yazan gerçek yerler, künyede yazdığı kadarıyla kullanılır; künyede olmayan yer adı uydurulmaz, gerekirse [Kemal]. Ayrıntı bölüm 2.3.
- **İlk sürüm:** yalnız bölümler, yıldız ve harita (Kemal: "gerisi sonra"). Can, lig, festival, sandık, market, altın ve deneyim ilk sürümde yok; "Sonra" listesine taşındı (bölüm 4.1).

Bu kararlardan çıkanlar (şefin notu; yeni karar değil, kararların sonucu):
- **Mekân:** DK Lite Dondurmacı Kızlar'ın hafif sürümü olduğu için "tek bir mekân" Dondurmacı Kızlar dükkânıdır. Kanondaki yeri Liman Mahallesi, iskelenin yakını. Taslak ana ekrandaki "sahilde ahşap dükkân" kanona göre çizilir.
- **Ana oyunla ortak görseller:** 0.2'deki "görseller ana oyunla ortak" maddesi bu kararla daralır. Ana oyun 3B düşük poligon, DK Lite el çizimi 2D; ana oyunun modelleri doğrudan kullanılamaz. Ortak kalan: dükkân, mor-sarı renkler ve kanon.
- **Palet ve marka:** KKM dosyasındaki "marka paleti (lacivert, kiremit, krem)" oyunun ağırlıklı rengi değil. Yazı tipi önerisi Poppins sürüyor (bölüm 6).

### 0.1 Kemal'in KKM oyun dosyasında doldurdukları (21 Ekim 2026, olduğu gibi)

Künye ve konsept:
- Ad: DK Lite
- Tür: Bulmaca
- Platform: Mobil
- Hedef oyuncu: Sakin, rahat oynayan
- Oyuncu sayısı: Tek oyunculu
- Düzada'da nerede: Tek bir mekân
- Zaman aralığı: Tek bir sezon
- Kamera: 2D yandan
- Görsel stil: El çizimi 2D
- Oyun süresi: Sınırsız
- Takvim: Belirsiz
- Ekip: Tek kişi
- Özet: boş [Kemal]
- Açıklama: boş [Kemal]
- Tek cümlelik özet: Kaynak seçiminden sipariş karşılama

Karakterler:
- Oyuncu kim: Adsız, oyuncunun kendisi

Mekanikler ve notlar:
- Bir oturum: 5–10 dakika
- Zaman nasıl akar: Bölüm bölüm
- Ana mekanikler: Envanter
- Kontrol: Dokunmatik

İlerleme ve ödül:
- Oyuncu ne kazanır: Hikâye bölümleri açılır, Başarımlar, Koleksiyon
- Oyunun sonu: Sonu yok (açık uçlu)

Görsel dil:
- Görsel stil: El çizimi 2D
- Palet: Marka paleti (lacivert, kiremit, krem) — 0.4 ile mor-sarıya döndü
- Ayrı bir satırda: "Düşük poligon 2D" — 0.4 ile geçersiz

Ses:
- Müzik: Lo-fi
- Seslendirme: Kısmi

Riskler:
- Motivasyon düşer, Finansman

Boş bırakılanlar:
- Fikir notları: boş [Kemal]
- Yapım aşaması ve işler: boş [Kemal]

### 0.2 Dondurmacı Kızlar deposunda geçen DK Lite kararları (21 Ekim 2026)

Dondurmacı Kızlar deposunun açık işler soru turunda (belge bölüm 0.16)
Kemal'in verdiği cevaplar:

- Ayrı küçük oyun; kendi bağlantısı var, görseller ana oyunla ortak (0.4 ile daraldı, yukarıda).
- Dik ekran, 2B çizim.
- Numaralı bölümler; her bölüm biraz daha zor, yıldız var.
- Oynanış: "Raftan gönder"; örnek Tasty Travels (adı ve görselleri kanon değil).
- Dondurma erir: "eriyen dondurma bir tur sonra yok olur". Kuralı öneri oyunu üzerinden konuşulacak.
- Can sistemi var (ana oyundan farklı); sayıları o soru turunda yazılı. Denemede can yok; 0.4 ile ilk sürümde de yok.
- Can bitince ne olacağı (bekleme ya da reklam) yayın döneminde konuşulacak.
- Depo: açıldı (`hkemal94/DK-Lite`).

### 0.3 Kemal'in taslak ekranları (21 Ekim 2026 akşam)

Kemal dört taslak ekran paylaştı (`docs/gorseller/kemal-taslak/`). Bunlar
yön gösteren taslaklardır; içlerindeki sayılar (altın, puan, can, bölüm
sayısı) ve İngilizce etiketler karar değildir. 0.4'e göre ilk sürüme giren
ve girmeyen parçalar her ekranın altında yazılı.

- **Ana ekran:** "Dondurmacı Kızlar" yazısı, sahilde ahşap dükkân, mor-sarı
  çizgili tente, önde önlüklü dondurmacı kız; OYNA düğmesi; Dükkânım,
  Etkinlikler; altta Ayarlar, Bilgi/Galeri, Ekip, Market. Üstte gün ve saat,
  seviye, altın.
  - İlk sürümde: oyuna giriş (OYNA). Dükkân kanondaki yerine göre çizilir (Liman, iskelenin yakını).
  - Sonra: Dükkânım, Etkinlikler, Ekip, Market, Bilgi/Galeri, seviye, altın, gün ve saat.
- **Oyun ekranı:** üstte beş müşteri, her birinin konuşma balonunda istediği
  çeşitler ve adetleri; ortada dondurmacı kızın durduğu yuvarlak tezgâh ve
  çevresinde dönen bant; altta beş sütun, her sütunda külah üstünde aynı
  çeşit toplar, altlarında pasta ve başka tatlılar. İki sayaç (karşılanan /
  toplam ve bir ilerleme çubuğu). Köşede "Dondurmacı Kızlar Lite" simgesi.
  - Seçenek A'nın ekranı; ilk sürümün asıl ekranı.
- **Bölüm sonu:** "Bölüm tamamlandı", üç yıldız, kazanılanlar (altın ve
  yeni bir malzeme, ör. çilek sosu), deneyim çubuğu; Tekrar Oyna, Devam Et.
  - İlk sürümde: yıldız, Tekrar Oyna, Devam Et.
  - Sonra: altın, yeni malzeme, deneyim çubuğu.
- **Bölüm haritası:** adada yukarı kıvrılan yol üstünde numaralı bölümler,
  kilitli olanlar, sandıklar; üstte can, altın, seviye; yanda Lig ve
  Festival; altta Hediyeler, Dükkân, Git / Oyna.
  - İlk sürümde: Düzada haritası, kıvrılan yol, numaralı bölümler, kilitli olanlar, kazanılan yıldızlar, Git / Oyna.
  - Sonra: sandık, can, altın, seviye, Lig, Festival, Hediyeler, Dükkân.
  - **Düzada'ya uyarlanacak:** yanardağ ve palmiyeler çıkar; tropik bitkiler, şelale ve saz damlı kulübeler de künyede olmadığı için çıkar. Yerine bölüm 2.3'teki kanon doğası gelir.

![Ana ekran](gorseller/kemal-taslak/1-ana-ekran.jpg)

![Oyun ekranı](gorseller/kemal-taslak/2-oyun-ekrani.jpg)

![Bölüm sonu](gorseller/kemal-taslak/3-bolum-sonu.jpg)

![Bölüm haritası](gorseller/kemal-taslak/4-bolum-haritasi.jpg)

## 1. Oyunun özeti ve vizyonu

### 1.1 Tek cümlelik özet

Kaynak seçiminden sipariş karşılama. (Kemal'in cümlesi, olduğu gibi.)

Açıklama: [Kemal]

### 1.2 Temel tasarım sütunları (öneri, Kemal'in alanlarından çıkarıldı)

Yeni bilgi eklenmedi; Kemal'in doldurduğu alanlar üç başlıkta toplandı.

- **Sakin bulmaca:** hedef oyuncu "sakin, rahat oynayan". Zorluk acele etmekten değil, doğru sırayı düşünmekten gelir.
- **Kısa oturum:** bir oturum 5–10 dakika; oyun bölüm bölüm akar, her bölüm tek oturuma rahat sığar.
- **Biriktirme hissi:** sonu yok; ilk sürümde oyuncu yıldız biriktirir ve haritada ilerler. Hikâye bölümleri, başarımlar ve koleksiyon sonra gelir.

---

## 2. Ekranlar ve oynanış senaryoları

### 2.1 Örnek oyundaki kalıp (yalnız tür ve oynanış örneği)

Kemal'in paylaştığı örnek (Tasty Travels) şöyle çalışıyor. Görseli,
karakterleri ve adı DK Lite'a alınmaz; yalnız oynanış kalıbı örnektir.

- **Müşteriler (üstte):** tezgâhın çevresinde müşteriler. Her birinin üstünde istediği ürün ve kaç tane istediği yazar.
- **Bant (ortada):** tezgâhın önünde dönen bir bant. Oyuncunun gönderdiği malzemeler bantta döner; isteyen müşteri kendi istediğini banttan alır.
- **Sütunlar (altta):** dikey sütunlar; her sütunda malzemeler üst üste dizili. Oyuncu bir sütuna dokunup tutunca o sütunun en üstündeki aynı türden malzemeler birlikte banda gider.
- **Sayaçlar (en üstte):** iki sayaç. Ne saydıkları yazılı tariften kesin okunmuyor; tahmin: biri karşılanan sipariş, öbürü kalan malzeme ya da bant doluluğu.

Bulmacanın özü: sütunların en üstü her an görünür ama altı kapalıdır. Oyuncu
yanlış sütunu açarsa bant istenmeyen malzemeyle dolar. Sakin ama düşündüren
bir "hangi sırayla?" sorusu.

### 2.2 İlk sürümün ekranları

- **Bölüm haritası:** Düzada; yol üstünde numaralı bölümler sırayla açılır, her bölümde kazanılan yıldız görünür. Ayrıntı 2.3.
- **Oyun ekranı (dik):** üstte müşteriler ve sayaçlar, ortada tezgâh ve dönen bant, altta sütunlar. "2D yandan" kamera: tezgâh ve müşteriler yandan görünür.
- **Bölüm sonu:** kaç yıldız; Tekrar Oyna, Devam Et.

Sonra gelecek ekranlar (bölüm 4.1): koleksiyon ve başarımlar, hikâye
bölümleri, market, dükkânım, etkinlikler.

### 2.3 Bölüm haritası: Düzada

Harita Düzada'dır (Kemal, 21 Ekim). Haritada kullanılabilecekler yalnız
künyede yazanlardır (KKM `docs/03-duzada-kunyesi.md`), yazdığı kadarıyla:

- **Ada:** Ege'de, zeytin ağaçlarıyla çevrili. En yüksek noktası Ada Tepesi.
- **Mahalleler:** Merkez (adanın ortası; meydan, taş çeşme, yaşlı çınar), Liman (kuzeybatı ucu; Deniz Feneri, mendirek, Dondurmacı Kızlar iskelenin yakınında), İskele / Kemsköy (liman caddesi, otel, koy), Stadyum (Dirlik Stadı, Kuzey Plajı), Çiftlik (zeytinlikler, taş çiftlik evleri, şaraphaneler).
- **Zirveler ve burunlar:** Ada Tepesi, Kuzey Sırtı ve Çetmi Sırtı (Merkez); Fener Burnu (Liman); Güney Burnu (İskele).
- **Yol:** Sahil Yolu beş mahalleden geçer.
- **Doğa:** zeytinlik, maki, Ada Tepesi yamaçlarında çam ormanı, çıplak kayalık; İskele koyu, Stadyum kıyısı, gizli koylar.

Kurallar:
- Taslaktaki yanardağ, palmiye, tropik bitki, şelale ve saz damlı kulübe çizilmez.
- Künyede olmayan bir yer adı haritaya yazılmaz; gerekirse yer [Kemal] diye boş kalır.
- Bölüm yolu (Kemal, 22 Ekim; 0.11): dükkânın olduğu Liman'dan başlar, Sahil Yolu boyunca öbür mahallelere gider. Yönü saat yönünde, İskele'de biter; Kemal için önemli değil (0.12).
- Sahil Yolu künyede beş mahalleden geçer; KKM haritasında halka Liman, Stadyum, Çiftlik ve İskele'den geçiyor, Merkez'in sınırına girmiyor. Haritada Merkez adıyla ortada durur, bölüm noktası yok; Kemal için önemli değil (0.12).
- Bölüm noktalarına yer adı yazılır mı, yalnız numara mı: [Kemal]; ilk sürümde yalnız numara.

---

## 3. Ana mekanik: kaynak seçimi ve sipariş karşılama

### Seçenek A — Dönen bant ve sütunlar (seçildi, Kemal 21 Ekim 2026)

- Sütuna dokunup tut: en üstteki aynı çeşitler banda gider.
- Bant döner; istediği çeşit önünden geçen müşteri onu alır.
- Bantta yer sınırlı; bant dolunca bölüm zorlaşır ya da biter.
- Erime: banda gönderilen dondurma bir tur içinde alınmazsa erir ve kaybolur (Kemal'in "bir tur sonra yok olur" cümlesine en yakın biçim). Kesin kural öneri oyununda denenip seçilir (yol haritası, 2. paket).
- Dikkat: dönen bant sürekli hareket ister; "sakin oyuncu" için hızı yavaş tutmak gerekir.

### Seçenek B — Envanter tepsisi (seçilmedi)

Bant yerine gözlü bir tepsi; erime hamleyle. Seçilmedi.

### Seçenek C — Hazırla ve ver (seçilmedi; ileride bölüm türü olabilir)

Sütunlarda parçalar (külah, kap, top, sos gibi); müşteri bir bileşim ister.
İlk sürüm için seçilmedi. İleri bölümlerde A'nın üstüne eklenebilecek bir
bölüm türü olarak not edildi (bölüm 4.1).

### 3.1 Sayaçlar (öneri)

Oyuncu bölümün nerede olduğunu üst şeritten görür (3. pakette denendi):
- Karşılanan müşteri / bölümdeki toplam müşteri
- Bant doluluğu (ince çubuk)
- Puan (0.7)

---

## 4. İlerleme ve ödül

İlk sürümde yalnız bölümler, yıldız ve harita var (Kemal, 21 Ekim).

- **Bölümler:** numaralı; her bölüm biraz daha zor. İlk sürüm 10 bölüm (Kemal, 22 Ekim; 0.10); 30'a çıkarıldı (0.22).
- **Yıldız:** sayısı ve neye göre verildiği [Kemal] (bkz. Kemal'e sorular, 6). Öneri: kalan hamle ya da hiç erimeden bitirme gibi bir ölçü. Öneri oyununda deneme olarak üç yıldız, puana göre (0.7).
- **Harita:** bölüm geçildikçe yol üstünde bir sonraki bölüm açılır.
- **Kayıt:** oyuncunun kaldığı bölüm ve yıldızları telefonda saklanır (4. pakette denendi, 0.9).

### 4.1 Sonra (ilk sürümde yok; sırası Kemal'le)

- Can sistemi: geldi (0.26). Para modeli: ödüllü reklam, dört ödül (14 Aralık 2026, 0.79).
- Lig.
- Festival.
- Sandık.
- Market.
- Altın ve deneyim (seviye).
- Bölüm sonunda yeni malzeme kazanma.
- Hikâye bölümleri (KKM dosyasında ödül olarak seçili). Kaç bölümde bir açılacağı ve metinleri [Kemal].
- Başarımlar: neler olacağı ve adları [Kemal].
- Koleksiyon: ne toplanacağı [Kemal]. Biçim seçenekleri (adsız): dükkânın ürünleri, müşteri kartları, dükkâna eklenen süs eşyaları.
- Taslak ekranlardaki öbür düğmeler: Dükkânım, Etkinlikler (etkinlik düğmesi geldi, 0.63), Ekip, Hediyeler, Bilgi/Galeri.
- Kısmi seslendirme.
- Seçenek C (hazırla ve ver) yeni bir bölüm türü olarak.
- "Sonu yok": kapandı (0.50): numaralı bölümler bitince sonsuz bölümler açılır (adı şimdilik "Sürekli Mod", çalışma adı; Kemal, 17 Kasım). Kod 16 Kasım'da geldi (öneri).

---

## 5. Dünya ve kurgu

- **Yer:** Dondurmacı Kızlar dükkânı; kanonda Liman Mahallesi, iskelenin yakını; dükkân 2020'de açıldı (künye; Kemal, 2 Aralık 2026).
- **Zaman:** tek bir sezon. Hangi sezon: [Kemal]. Kanonda Dondurmacı Kızlar kışın tatlıcı / kafe olur; tek sezon seçilirse bu ayrım oyunun dışında kalır.
- **Oyuncu:** adsız, oyuncunun kendisi (Kemal'in seçimi).
- **Karakterlerin adları (müşteriler, çalışanlar):** [Kemal]
- **Ürün adları (çeşitler):** [Kemal]
- **Hikâye bölümlerinin konusu ve metni:** [Kemal] (sonra)
- Kanondan yalnız tutarlılık için: Dondurmacı Kızlar'ın sahibi Eylül Alimyeri'dir; Sade Meyhane'nin de sahibidir (künye). Bu belgede bu kişi hakkında başka bir şey yazılmadı.
- Kanon dışında Düzada bilgisi eklenmedi.

---

## 6. Görsel ve işitsel yönelim

- **Görsel stil:** el çizimi 2D, yumuşak hatlı (Kemal, 21 Ekim). Düşük poligon değil.
- **Kamera:** 2D yandan; dik ekran.
- **Palet:** dükkânın mor ve sarısı (kanondaki logo renkleri). Tonlar Dondurmacı Kızlar ile aynı (Kemal, 22 Ekim; 0.10): koyu mor `#4e2470`, mor `#7a3fa8`, sarı `#ffc928`.
- **Harita:** Ege adası; zeytin, kayalık, koylar (bölüm 2.3). Yanardağ ve palmiye yok.
- **Yazı tipi:** Poppins (marka kiti: her yerde Poppins). Oyuna gömüldü (Kemal, 5 Kasım 2026; 0.23).
- **Arayüz dili:** `docs/arayuz-dili.md` (düğme, pencere, ikon, sayaç; 0.23). Düğmelerde mor-sarıya ek olarak yeşil (oyna/ilerle) ve kırmızı (kapat/vazgeç).
- **Örnek oyundan alınmayacaklar:** görseller, karakterler, ad, yerleşimin birebir kopyası. Yalnız "sütun → dönen bant → müşteri" kalıbı alınır.
- **Müzik:** lo-fi (Kemal). Parçalar Kemal'in seçimi; prototipte geçici sessizlik ya da geçici ezgi.
- **Seslendirme:** kısmi (Kemal); sonra. Hangi satırların seslendirileceği ve kimin seslendireceği [Kemal].

---

## 7. Açık sorular

19 Aralık 2026'da kapanan (0.98): 3 yıldızın şartları nerede yazsın (Cevaplandı, Kemal, 19 Aralık 2026: fişte, bölüm başında ve duraklatmada) ve ilk bölümlerin açılışı (Cevaplandı, Kemal, 19 Aralık 2026: ilk 10 bölümde ilk müşterilerin çeşidi tepede; eski yıldızlar kalır). 17 Aralık 2026'da kapanan (0.97): can 6'dayken sandıktan çıkan +1 can (Cevaplandı, Kemal, 17 Aralık 2026: 1 yardımcı olur). 16 Aralık 2026'da kapanan (0.93): bölümden çıkış ve can, satın alma onayı, can 6'dayken günlük ödül, Büyük yazıda üst bilgiler. 8 Aralık 2026'da kapanan: dini bayram tarihlerinin teyidi ve 2028'in özel günleri (0.63). 7 Aralık 2026'da (0.64, sürüm 1.0) Kemal'in "Hepsi önerildiği gibi" cevabıyla kapananlar: aylık tema ve etkinliklerin sayıları, renkleri ve sürek geleneğinin ayı (Aralık); Günlük Bölüm'ün zorluğu, hamle sınırı, yeni öğelerin gelmemesi, seriye / sandığa / paraya girmemesi ve 4 ürünle açılması; 15–20. lokasyonların sayıları, dilimleri, renkleri ve ürünlerinin bölümleri; 11–30. bölümlerin zorluğu; yeni öğelerin ve paranın adı (adsız kalır); oyunun yayın adı ve son adı ("DK Lite"); "500 bölüme giderken" (600 bölüm geldi); koleksiyon ne toplar (albüm, rozet, lokasyon kartı, pul, temalar). Daha önce kapananlar bölüm 0'da.

Açık:
- ~~**Portekizce mağaza adı** (1.00): (a) "DK Lite Ice Cream Puzzle", İngilizcedeki ad aynen (öneri), (b) "DK Lite: Puzzle de Sorvete", (c) "Dondurmacı Kızlar Lite".~~ **Cevaplandı** (Kemal, 15 Aralık 2026): "DK Lite"; 23 Aralık 2026'da "DK Lite: Puzzle de Sorvete" oldu (1.12).
- ~~**Brezilya'da günü başka olan özel günler** (1.00): oyunda etkinlik Türkiye'deki günde açılıyor, adı Brezilya'daki günü çağrıştırıyor (Sevgililer Günü 14 Şubat, Brezilya'da 12 Haziran; 23 Nisan "Dia das Crianças", Brezilya'da 12 Ekim; Öğretmenler Günü 24 Kasım, Brezilya'da 15 Ekim; Babalar Günü Haziran, Brezilya'da Ağustos'un ikinci pazarı). Seçenekler: (a) günler aynı kalsın, yalnız Portekizce ad karışmayacak biçimde yazılsın, ör. "Dia de São Valentim", "23 de Abril" (öneri), (b) Portekizcede bu dördü Brezilya'nın gününde açılsın, (c) böyle kalsın.~~ **Cevaplandı** (Kemal, 15 Aralık 2026: "Ajans ikinci bir kontrol yapsın, yeter"; 1.03): günler aynı, Portekizce adlar karışmayacak biçimde.
- ~~**"Müzik" anahtarı** (0.99): bugün bir şey çalmıyor. Seçenekler: (a) kalksın (öneri), (b) dursun.~~ **Cevaplandı** (Kemal, 22 Aralık 2026): (b), kalır; oyuna ufak, sakin bir arka müzik eklenecek; iki parça seçildi (1.09). (0.99'daki "arka müzik yok" kararının yerine geçer.)
- ~~**Ses seviyesi çubuğu** (0.65, 0.99): "ses dosyaları gelince geri gelir" denmişti. Seçenekler: (a) gelmesin, telefonun ses tuşu yeter (öneri), (b) gelsin.~~ **Cevaplandı** (Kemal, 8 Aralık 2026: "müzik ve efekt ayrı aç-kapa + ses seviyesi"; 1.03): geldi.
- ~~**Müşteri 17 ve 19'un sesi** (0.99): resme bakarak 17 erkek, 19 kadın. Seçenekler: (a) böyle kalsın (öneri), (b) ikisinde yalnız sipariş sesi.~~ **Cevaplandı** (Kemal, 22 Aralık 2026): (a), böyle kalır.
- ~~**İlk bölümlerin açılışında daha sıkı kural?** (0.98): bugün 1–10'da ilk iki müşterinin çeşitlerinden *biri* bir tepede (ana daldaki bölümler zaten böyleydi, dizilim değişmedi). Seçenekler: (a) böyle kalsın (öneri), (b) ilk iki müşterinin *her birinin* çeşidi bir tepede olsun (1–10'un dizilimi ve hedef hamlesi değişir, eski yıldızlar kalır), (c) açılıştaki 3. müşteri de sayılsın.~~ **Cevaplandı** (Kemal, 19 ve 21 Aralık 2026; 0.98): (a), böyle kalır.
- ~~**Giden müşteri kuralı her modda aynı mı?** (0.95): her giden müşteri 1 yıldız götürür, yıldız 0'a inerse bölüm kaybedilir; şimdilik numaralı bölümlerde, Günlük Bölüm'de, etkinlik bölümlerinde ve Sürekli Mod'da aynı. Seçenekler: (a) her yerde aynı kalsın (öneri; şimdiki hâl), (b) Günlük Bölüm ve etkinlikte yalnız yıldız düşsün, kaybettirmesin, (c) Sürekli Mod'da kural olmasın (yalnız 3 gidince kaybetme), (d) yalnız numaralı bölümlerde geçerli olsun.~~ **Cevaplandı** (Kemal, 16 Aralık 2026; 0.95): (a).
- **Müşteri sayısı ve yerine gelen zorluk** (0.74, DENEME): normal bölüm 17, zor 19, çok zor 20 (391'den sonra lokasyon başı 13–16, sonu 15–18); sabır 151'den 85, 271'den 80, 391'den 75, 511'den 75 sn (10 Aralık'ta 70'ten, 0.75); buzlu, gizli, aceleci oranları her 4 lokasyonda biraz artar; bant 121'den 1 yer dar. Kemal telefonda dener; değerler kesinleşince DENEME kalkar.
- ~~**Bant hızı:** bant hızı zorluğa girsin mi?~~ **Cevaplandı** (Kemal, 10 Aralık 2026; 0.77): girsin; kolay bölümde hızlı, zorlaştıkça yavaş. Eğrinin sayıları DENEME; Kemal telefonda dener.
- ~~**Dokunma ve kazanma titreşimi** (0.66): sütuna dokunma (15 ms) ve bölüm kazanma titreşimleri kalsın mı?~~ **Cevaplandı** (Kemal, 8 Aralık 2026; 0.66): dokunma titreşimsiz; bölüm kazanınca kutlama titreşimi 30-50-30-50-70 ms; kayıpta yok.
- ~~**Arka planlar nasıl dönsün?** (0.70)~~ **Cevaplandı** (Kemal, 9 Aralık 2026; 0.72): etkinliklere göre; normalde A.
- ~~**Etkinlik ve arka plan eşlemesi uygun mu?** (0.72)~~ **Cevaplandı** (Kemal, 9 Aralık 2026; 0.72): "Kış ayları D, gerisi A, Kabotaj/Hıdırellez C"; etkinlik düğmesindeki kar simgesi "Kalsın".
- ~~**Bölümden çıkış ve can** (16 Aralık 2026, web denemesi; 0.92): duraklatmadan "Ana Sayfa" 1 can götürüyor, bölüm ortasında sayfayı yenilemek / kapatmak götürmüyor (bilinçli: "Uygulamayı kapatmak kaybetmek değildir", 0.55; geri tuşu da bölümü bekletir, can götürmez, 0.45). Seçenekler: (a) Ana Sayfa da geri tuşu gibi: bölüm bekler, "Devam Et" ile sürer, can gitmez (öneri), (b) Ana Sayfa'da da can gitmesin, bölüm biter, (c) ikisinde de can gitsin (yarım bölüm telefonda saklanır), (d) böyle kalsın.~~ **Cevaplandı** (Kemal, 16 Aralık 2026; 0.93): (a).
- ~~**Mağaza'da satın alma onayı** (0.92): yardımcı, tema, kostüm tek dokunuşta alınıyor. (a) böyle kalsın, kısa "alındı" işareti (öneri), (b) onay penceresi, (c) kısa süre "Geri al".~~ **Cevaplandı** (Kemal, 16 Aralık 2026; 0.93): (a).
- ~~**Can 6'dayken günlük ödül +1 can** (0.92): bugün boşa gidiyor (6 Kasım kararı, 0.36). (a) o gün can yerine 1 yardımcı (öneri), (b) ödül can 6'nın altına inince verilsin, (c) can sınırı aşılsın, (d) böyle kalsın.~~ **Cevaplandı** (Kemal, 16 Aralık 2026; 0.93): (a).
- ~~**Yazı boyu "Büyük" ve oyundaki üst bilgiler** (0.92): 0.65'te "sayaçlar aynı kalır" kararı var; denemede bu hata sanıldı. (a) üst şeritteki bölüm no, Bozulma ve sayaçlar biraz büyüsün, oyun alanı aynı (öneri; önizleme `docs/ekran/web-denemesi-16-12/yazi-buyuk-ust-390.png`), (b) böyle kalsın.~~ **Cevaplandı** (Kemal, 16 Aralık 2026; 0.93): (a).
- ~~**Renk körlüğü** (çıkışa hazırlık, 0.65): toplar yalnız renkle ayrılıyor (harfler 0.15'te kalktı). Seçenekler: (a) her çeşide küçük bir şekil ya da desen (her zaman görünür), (b) Ayarlar'da "Renk körlüğü desteği" açılınca görünen şekil/desen, (c) şimdilik yok. Şekil ve desenin kendisi Kemal'in.~~ **Cevaplandı** (Kemal, 8 ve 9 Aralık 2026: "Genel bir renk körlüğü modu da olsun"; 1.03): (b), Ayarlar'da kapalı gelen anahtar.
- ~~**Tarayıcı yakınlaştırması** (0.65): çıkış listesi "yakınlaştırma kapalıysa açılsın" diyor; 0.42'de Kemal iPhone'da oyun büyüdüğü için kapattırmıştı. Oyunda kapalı kaldı; açılsın mı, yoksa yalnız "Yazı boyu: Büyük" yeter mi?~~ **Cevaplandı** (Kemal, 9 Kasım 2026, 0.42; 9 Aralık'ta Minigolf için de aynı cevap): kapalı kalır; yazı için "Yazı boyu: Büyük" var.
- ~~**Okunurluk** (güneşte, telefonda)~~ **Cevaplandı** (Kemal, telefon denemesi, 21–22 Aralık 2026: güneşte okunuyor): böyle kalır.
- ~~**iPhone yan çevrilince** ekran ne yapsın?~~ **Cevaplandı** (Kemal, 22 Aralık 2026; 1.04): "Telefonu dik tut" ekranı; oyun durur, dik tutunca sürer.
- ~~**Kişiselleştirilmiş reklam:** hangi ülkede hangi kural?~~ **Cevaplandı** (Kemal, 22 Aralık 2026; 1.04): yalnız izin formu gösterilen yerde ve izin verilince; öbür ülkelerde kişiselleştirilmemiş.
- ~~**Hindistan:** ilk açılışta olsun mu?~~ **Cevaplandı** (Kemal, 22 Aralık 2026; 1.04): açık. Mayıs 2027'den önce kural yeniden bakılacak.
- **Mağaza taslakları** (0.67, `docs/magaza/`): açıklamanın onayı; App Store alt başlık, anahtar kelimeler, kategori; hedef yaş grubu ve "çocuklar için" kategorisi; ~~20. lokasyonun adı yaş anketinde "alkole gönderme" sayılsın mı~~ (**cevaplandı**, Kemal, 22 Aralık 2026; 1.04: adı "Sade Meze" oldu, cevap Hayır); Play öne çıkan görseli (1024×500).
- ~~**Hukuki metinler** (0.65): metinlerin hukuki kontrolü (veri sorumlusu ve destek e-postası 14 Aralık 2026'da doldu, 0.79); emeği geçenler listesi.~~ **Cevaplandı** (Kemal, 9 ve 15 Aralık 2026): emeği geçenler yayına yakın doldurulur; hukukçuya gerekirse sonra sorulur (metinlerdeki "hukuki kontrol bekliyor" notu durur).
- ~~**Günlük Ödül'e giriş ekranından erişim** (0.65, sade menü): ✕ ile kapatılan ödül bugün giriş ekranına dönünce ya da oyun yeniden açılınca yine gelir; giriş ekranında onu elle açan bir yer yok. (a) böyle kalsın, (b) giriş ekranına küçük bir rozet ya da düğme (yeri ve görünüşü Kemal'in), (c) dişlinin yanında küçük işaret.~~ **Cevaplandı** (Kemal, 8 Aralık 2026: "alınana kadar her girişte"): (a), ayrı düğme yok. **Yerine geçti** (Kemal, 29 Aralık 2026; 1.27): günde bir kez açılır, kapatılırsa Günlük Bölüm takviminde bekler.
- ~~**Ses dosyaları** (0.65): dokunma, eşleşme, kazanma sesleri ve müzik nereden gelecek (altyapı hazır, listeler boş).~~ **Cevaplandı** (Kemal, 22 Aralık 2026; 0.99): dokuz sesi Kemal seçti; arka müzik adayları Kemal'de (22 Aralık).
- **Gerçek parayla can satışı** (Kemal, 9 Kasım 2026: "Canı gerçek parayla satabiliriz sonrasında"): yayın döneminde. Kemal'e sorulacaklar: fiyat ve paketler, hangi mağazalar, oyun içi parayla can alma kalsın mı.
- **Seslendirme:** hangi satırlarda? (1.0 sessiz, 0.64.)
- Hikâye bölümleri kaç bölümde bir açılır; metinleri ne zaman gelir?
- Çabuk bozulan ürün, kilitli bant yeri gibi öğelerin adı mağaza sürümünde istenirse: [Kemal].

Karar Kemal'in; karar verilince bölüm 0'a taşınır.

### 7.1 Önerilen aralıklar (geçici, Kemal onaylar)

Hiçbiri karar değil; gerekçesiyle yalnız başlangıç önerisi. Öneri oyununda
elle denenip değişir.

- **Bir bölümün süresi:** önerilen 1–3 dakika. Gerekçe: Kemal'in oturumu 5–10 dakika; bir oturuma birkaç bölüm sığarsa oyuncu her oturumda ilerleme görür.
- **Sütun sayısı:** önerilen 3–5 (ilk bölümlerde az, sonra artar). Gerekçe: dik telefon ekranında parmağın rahat dokunacağı genişlik.
- **Aynı anda bekleyen müşteri:** önerilen 2–4. Gerekçe: sakin oyuncu için ilk bölümlerde az. (0.6 ile en çok 5; yerler her an dolu değil.)
- İlk sürümdeki bölüm sayısı: 10 (Kemal, 22 Ekim; 0.10); 30'a çıkarıldı (0.22). Yıldız ölçüsü, can sayısı ve dolma süresi: Kemal'in kararı; bu belge sayı önermez.

---

## 8. Yapım durumu

Güncel durum `docs/yol-haritasi.md` → "Neredeyiz"de. 7 Aralık 2026: sürüm 1.0 (0.64): 600 bölüm ve 0. öğretici bölüm, 20 lokasyon, Sürekli Mod, Günlük Bölüm, pul koleksiyonu, aylık tema ve etkinlikler; Kemal'in telefon turu kaldı.

---

## Kemal'e sorular

1. DK Lite: Bölüm haritasında yol hangi yönde gitsin? Kapandı (Kemal, 22 Ekim: "Bunun cidden bir onemi yok"; şimdiki gibi kalır, 0.12).
2. DK Lite: Haritada Merkez ne olsun? Kapandı (Kemal, 22 Ekim: "Belki yuzlerce bolum yapacagiz bunun onemi yok"; şimdiki gibi kalır, 0.12).
3. DK Lite: Harita ekranda nasıl dursun? Kapandı (Kemal, 22 Ekim: "Cizim yapariz bunun icin harita olmak zorunda degil"; şimdilik kuzey yukarıda, 7. pakette çizimle yapılır, 0.12).
4. DK Lite: Hızlandırma düğmesi kaç kat hızlandırsın? Kapandı (Kemal, 22 Ekim: 2 kat, 0.12).
5. DK Lite: İlk sürümde kaç bölüm olsun? Kapandı (Kemal, 22 Ekim: 10 bölüm). Sonra 30'a çıkarıldı (0.22).
6. DK Lite: Yıldız neye göre verilsin? Seçenekler: (a) şimdiki deneme gibi puana göre, oynayıp eşikleri söylerim, (b) hiç top eritmeden bitirme, (c) kalan bant yeri. Ertelendi (Kemal, 22 Ekim: "Sonra bakariz simdiki kalsin").
