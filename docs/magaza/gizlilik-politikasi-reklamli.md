# Gizlilik politikası · ödüllü reklamlı sürüm (taslak)

**TASLAK · hukuki kontrol bekliyor · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026
(`ajans/admob-hazirlik`). 15 Aralık 2026: Türkiye onayı ve yurt dışı aktarım boşlukları dolduruldu (`ajans/turkiye-reklam-onayi`).

**15 Aralık 2026 (`ajans/hukuki-reklamli`, tasarım belgesi 0.87): bu metin oyuna girdi.** Mağaza paketinin Hakkında'sı ve
herkese açık `public/gizlilik-play.html` artık `src/veri/hukuki.json` → `gizlilik` → `magaza`'dan (Türkçe, İngilizce, Portekizce) okur;
bundan sonra değişiklik önce oraya yazılır, bu dosya ilk taslak olarak durur.
**24 Aralık 2026 (1.19):** kişiselleştirilmiş reklam hiçbir ülkede istenmez; oyundaki metin buna göre değişti.
**22 Aralık 2026 (1.04):** oradaki metin ilerledi (kişiselleştirme kuralı, Brezilya ve Hindistan bölümleri, Android yedeklemesi 1.05); aşağıdaki eski hâl. Web deneme sürümü reklamsız metni gösterir.

Tek adres hem web hem Google Play sürümünü anlatır: web'de reklam yok, Play sürümünde isteğe bağlı ödüllü reklam var.
Köşeli parantezli yerler dolmadan yayına girmez. Metin yalnız oyunun yapacağını anlatır; AdMob'un aldığı bilgiler
Google'ın kendi beyanına göre yazıldı ve kütüphanenin sürümüyle yeniden karşılaştırılır.

---

## Türkçe

### Gizlilik politikası

TASLAK · hukuki kontrol bekliyor

**Kısaca**

Dondurmacı Kızlar Lite (DK Lite) oyununda hesap, analitik ve gerçek parayla satın alma yoktur. Oyun ilerlemeni bize göndermez. Google Play
sürümünde, yalnız sen istersen izleyebileceğin ödüllü reklamlar vardır; bu reklamları Google AdMob gösterir ve
reklam göstermek için cihazından bazı bilgileri alır. Web sürümünde reklam yoktur.

**Ödüllü reklamlar (yalnız Google Play sürümü)**

Reklam kendiliğinden açılmaz. Bir ödül düğmesine (1 yardımcı, oyun içi para, 1 can ya da hamlen bitince
+5 hamle) dokunursan bir reklam izlersin; izlemezsen oyun aynı şekilde sürer. Reklamlar Google'ın reklam hizmeti AdMob
tarafından gösterilir; reklamın içeriği bizden değil, reklam verenden gelir.

**AdMob'un aldığı bilgiler**

Reklam göstermek, reklamların kaç kez görüldüğünü ölçmek ve sahtekârlığı önlemek için AdMob cihazından şunları
alabilir: reklam kimliği (Android'in reklamlar için verdiği, sıfırlayabileceğin ya da silebileceğin kimlik) ve
benzeri cihaz kimlikleri, IP adresi ve ondan çıkarılan yaklaşık konum, cihaz ve uygulama bilgileri (model, işletim
sistemi, dil gibi), reklamla etkileşimin (reklamı izlemen, dokunman) ve hata bilgileri. Bu bilgileri Google işler;
bize kişi olarak seni tanıtan bir bilgi gelmez. Google'ın bu bilgileri nasıl kullandığı:
https://policies.google.com/technologies/partner-sites · Google Gizlilik Politikası: https://policies.google.com/privacy

`[Kemal / hukuki kontrol: AdMob kütüphanesinin sürümüne göre liste Google'ın "Play veri açıklaması" sayfasıyla
karşılaştırılacak.]`

**Kişiselleştirilmiş reklam ve seçimin**

Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre'de oyun ilk açılışta kişiselleştirilmiş reklam için onayını sorar.
Türkiye'de de kişiselleştirilmiş reklam yalnız açık rızanla gösterilir: oyun ilk açılışta sorar, onay vermezsen yalnız
kişiselleştirilmemiş reklam görürsün. Kişiselleştirilmemiş reklamda da AdMob, reklamı göstermek, kaç kez görüldüğünü
ölçmek ve sahtekârlığı önlemek için yukarıdaki bilgilerin bir kısmını işler. `[hukuki kontrol: kişiselleştirilmemiş
reklamdaki işlemenin KVKK m.5/2'deki bir şarta (ör. meşru menfaat) dayanıp dayanamayacağı.]` Seçimini oyunda Ayarlar → Hakkında → `[Gizlilik seçenekleri]` yolundan istediğin zaman
değiştirebilirsin. Ayrıca Android ayarlarından reklam kimliğini sıfırlayabilir ya da silebilirsin (yeri telefona
göre değişir, genelde Ayarlar → Gizlilik ya da Google → Reklamlar).

**Cihazında saklananlar**

İlerlemen yalnız kendi cihazında, oyunun yerel kayıt alanında saklanır: açılan bölümler ve yıldızlar, ayarlar
(bozulma biçimi, titreşim, ses, yazı boyu, animasyon), dil seçimi, canlar, Sürekli Mod serisi, albüm ve mağaza (oyun
içi para, temalar, kostümler), Günlük Bölüm ve etkinlik ilerlemesi, yardımcılar ve günlük ödül tarihi, öğretici bölüm,
pullar ve reklam onayı seçimin. Bu bilgiler bize gelmez. Oyunu silersen, oyunun verisini temizlersen ya da cihaz
değiştirirsen kaybolur.

**Cihazdan okunanlar**

Telefonun dili (ilk açılışta oyunun dilini seçmek için), titreşim (ayarda açıksa) ve telefonun tarihi (Günlük Bölüm,
aylık tema ve etkinlikler için). Bunlar oyun tarafından hiçbir yere gönderilmez.

**Ağ ve üçüncü taraflar**

Google Play sürümü reklam yüklemek için AdMob'a bağlanır. Bunun dışında oyun dış bir adrese istek yapmaz; yazı tipi ve
görseller oyunla birlikte gelir. Oyunda analitik aracı yoktur. Oyundaki para ve mağaza oyun içidir; gerçek ödeme yoktur.
Bir reklama dokunursan reklam verenin sayfası açılabilir; o sayfa reklam verenin kendi gizlilik kurallarına bağlıdır.

**Yurt dışına aktarım**

AdMob Google'ın hizmetidir; Google bilgileri Türkiye dışındaki sunucularda işleyebilir. Reklam için AdMob'un aldığı
bilgiler Google'ın yurt dışındaki sunucularına gider; bu, 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 9.
maddesi kapsamında yurt dışına aktarımdır. Aktarım, bu maddede sayılan yollardan birine dayanılarak yapılır: `[hukukçu
seçecek: Kurul'un yeterlilik kararı / Kurul'un ilan ettiği standart sözleşme / arızi aktarım için açık rıza]`. Reklam
izlemek isteğe bağlıdır. Oyun, reklam düğmesi hazır olsun diye reklamı açılışta önceden yükler; bu yüzden reklam
izlemesen de reklam ağına (AdMob) bir miktar cihaz ve kullanım bilgisi gidebilir. Türkiye'de ve Avrupa'da bu bilgiler
kişiselleştirilmiş reklam için yalnız onay verirsen kullanılır. Sorun ve başvurun için:
contact@kems.company
`[hukuki kontrol: önceden yükleme cümlesi. Ayrıca: reklam her izlemede tekrar ettiği için "arızi" sayılmayabilir; Google'ın
Türkiye için standart sözleşme sunup sunmadığı, bildirimin kimde olduğu ve Google'ın AdMob'daki rolü (veri sorumlusu mu,
veri işleyen mi) netleşmeli.]`

**Yaş**

Dondurmacı Kızlar Lite 13 yaş ve üstü için hazırlandı; 13 yaşından küçükleri hedeflemez. Reklamlar 13 yaş ve üstüne uygun içerikle
sınırlanır.

**Barındırma (web sürümü)**

Oyunun web sürümü GitHub Pages'te durur. GitHub, sayfayı sunarken ziyaretçinin IP adresini ve tarayıcı bilgisini kendi
sunucu günlüklerine yazabilir. Bu bilgiyi oyun toplamaz ve bize gelmez; GitHub'ın gizlilik bildirimine bağlıdır:
https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

**Kişisel veri**

Oyun ad, e-posta, telefon numarası, kesin konum, kamera, mikrofon ya da rehber istemez ve bunlara erişmez.

**Değişiklikler**

Bu metin değişirse oyunun içinde ve bu adreste güncellenir.

**İletişim**

Veri sorumlusu: H. Kemal Gündoğdu (Kems Company) · contact@kems.company
E-posta: contact@kems.company

---

## English

### Privacy policy

DRAFT · awaiting legal review

**In short**

DK Lite: Ice Cream Puzzle (DK Lite) has no account, analytics or real-money purchases. The game does not send your progress to us. The Google Play
version has rewarded ads that you can watch only if you choose to; these ads are shown by Google AdMob, which receives
some information from your device in order to show them. The web version has no ads.

**Rewarded ads (Google Play version only)**

Ads never open on their own. If you tap a reward button (1 booster, in-game money, 1 life, or +5 moves when you run out
of moves) you watch an ad; if you don't, the game continues the same way. Ads are served by Google's
AdMob; their content comes from the advertiser, not from us.

**Information AdMob receives**

To show ads, measure how often they are seen and prevent fraud, AdMob may receive: the advertising ID (an ID Android
provides for ads, which you can reset or delete) and similar device identifiers, your IP address and the approximate
location derived from it, device and app information (such as model, operating system and language), your interaction
with ads (watching, tapping) and error information. This information is processed by Google; nothing that identifies
you as a person reaches us. How Google uses this information: https://policies.google.com/technologies/partner-sites ·
Google Privacy Policy: https://policies.google.com/privacy

**Personalised ads and your choice**

In the European Economic Area, the United Kingdom and Switzerland the game asks for your consent to personalised ads on
first launch. In Türkiye, too, personalised ads are shown only with your explicit consent: the game asks on first launch,
and if you do not consent you see only non-personalised ads. Even for non-personalised ads, AdMob processes some of the
information above to show ads, measure how often they are seen and prevent fraud. `[legal review: whether processing for
non-personalised ads can rely on a ground in Article 5(2) KVKK, such as legitimate interest.]` You can change your choice at any time in the game under Settings → About → `[Privacy options]`. You can also reset or
delete your advertising ID in Android settings (location varies by phone, usually Settings → Privacy or Google → Ads).

**Stored on your device**

Your progress is stored only on your own device, in the game's local storage: unlocked levels and stars, settings
(spoiling mode, vibration, sound, text size, animation), language, lives, Endless Mode streak, album and shop (in-game
money, themes, outfits), Daily Level and event progress, boosters and daily reward date, the tutorial level, stamps and
your ad consent choice. This information never reaches us. It is lost if you delete the game, clear its data or change
devices.

**Read from your device**

The phone's language (to pick the game's language on first launch), vibration (if turned on in settings) and the phone's
date (for the Daily Level, monthly theme and events). The game does not send these anywhere.

**Network and third parties**

The Google Play version connects to AdMob to load ads. Apart from that, the game makes no requests to outside addresses;
the font and images ship with the game. There are no analytics tools. The in-game money and shop are part of the game
only; there are no real payments. If you tap an ad, the advertiser's page may open; that page is covered by the
advertiser's own privacy rules.

**International transfers**

AdMob is a Google service; Google may process information on servers outside Türkiye. The information AdMob receives for
ads goes to Google's servers outside Türkiye; this is a transfer abroad under Article 9 of Turkish Law No. 6698 on the
Protection of Personal Data (KVKK). The transfer relies on one of the routes listed in that article: `[to be chosen by a
lawyer: an adequacy decision of the Board / the standard contract announced by the Board / explicit consent for an
incidental transfer]`. Watching ads is optional. The game preloads an ad at launch so the ad button is ready; so even if
you do not watch an ad, some device and usage information may reach the ad network (AdMob). In Türkiye and Europe this
information is used for personalised ads only if you consent.
Questions and requests: contact@kems.company
`[legal review: the preloading sentence.]`

**Age**

DK Lite is made for players aged 13 and over and is not directed at children under 13. Ads are limited to content
suitable for ages 13 and over.

**Hosting (web version)**

The web version is hosted on GitHub Pages. While serving the page, GitHub may record the visitor's IP address and
browser information in its own server logs. The game does not collect this and it does not reach us; it is covered by
GitHub's privacy statement: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

**Personal data**

The game does not ask for or access your name, email, phone number, precise location, camera, microphone or contacts.

**Changes**

If this text changes, it is updated in the game and at this address.

**Contact**

Data controller: H. Kemal Gündoğdu (Kems Company) · contact@kems.company
Email: contact@kems.company

---

## Reklamsız metinden farkı (Kemal için)

- "Reklam yoktur" cümleleri çıktı; "Ödüllü reklamlar", "AdMob'un aldığı bilgiler", "Kişiselleştirilmiş reklam ve
  seçimin", "Yurt dışına aktarım" ve "Yaş" bölümleri eklendi.
- "Tarayıcının yerel kayıt alanı" → "oyunun yerel kayıt alanı" (telefon uygulamasında tarayıcı yok); saklananlara
  "reklam onayı seçimin" eklendi.
- "Konum" → "kesin konum" (AdMob IP adresinden yaklaşık konum çıkarabilir).
- Ödül listesi Kemal'in 14 Aralık kararıdır (dört ödül: 1 yardımcı, para, 1 can, +5 hamle;
  `admob-adimlari.md` → "Ödüller"). Günlük sınırlar metne yazılmadı (DENEME; değişirse metin değişmesin diye).
- `[Gizlilik seçenekleri]` satırı oyunda 0.81'de geldi (Ayarlar → Hakkında, yalnız Play paketinde ve gerektiğinde); adı
  Kemal'e sorulmadı, köşeli parantez o yüzden duruyor.
- 15 Aralık (`ajans/turkiye-reklam-onayi`): "Kişiselleştirilmiş reklam ve seçimin" ve "Yurt dışına aktarım"daki iki boşluk
  Kems Ajans'ın taslağından dolduruldu (Kemal'in kararı: Türkiye'de de sorulsun, seçenek A). Hukukçuya sorulacaklar köşeli
  notlarda kaldı.
- 15 Aralık (Kemal'in kararı, `ajans/hukuki-reklamli`): "Yurt dışına aktarım"daki "izlemezsen oyun bu bilgileri reklam
  için göndermez" cümlesi doğru değildi (oyun reklamı açılışta önceden yükler); Kemal'in verdiği anlamla değişti, önceden
  yükleme notu "önceden yükleme cümlesi" diye kısaldı. Oyundaki metin (`hukuki.json` → `gizlilik` → `magaza`) aynı.
