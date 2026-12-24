# KVKK aydınlatma metni · ödüllü reklamlı sürüm (taslak)

**TASLAK · hukuki kontrol bekliyor · Kemal onaylayacak.** Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026
(`ajans/admob-hazirlik`). 15 Aralık 2026: açık rıza (Türkiye onayı) ve yurt dışı aktarım cümleleri eklendi (`ajans/turkiye-reklam-onayi`).

**15 Aralık 2026 (`ajans/hukuki-reklamli`, tasarım belgesi 0.87): bu metin oyuna girdi.** Mağaza paketinin Hakkında'sı ve
herkese açık `public/kvkk-play.html` artık `src/veri/hukuki.json` → `kvkk` → `magaza`'dan (Türkçe, İngilizce, Portekizce) okur;
bundan sonra değişiklik önce oraya yazılır, bu dosya ilk taslak olarak durur.
**24 Aralık 2026 (1.19):** kişiselleştirilmiş reklam hiçbir ülkede istenmez; oyundaki metin buna göre değişti.
**22 Aralık 2026 (1.04):** oradaki metin ilerledi (kişiselleştirme kuralı); aşağıdaki eski hâl. Web deneme sürümü reklamsız metni gösterir.

Reklamlı sürümde kişisel veri
(reklam kimliği, IP adresi) reklam ağına gittiği için bu metin reklamsız metinden en çok değişen metindir ve
**hukuki kontrol olmadan yayına girmemeli**. `[hukuki kontrol: …]` yazan yerler bir hukukçunun kararıdır; ajans
hukuki sebep seçmedi. Ajans hukukçu değildir.

---

## Türkçe

### KVKK aydınlatma metni

TASLAK · hukuki kontrol bekliyor

**Veri sorumlusu**

H. Kemal Gündoğdu (Kems Company) · contact@kems.company

**İşlenen kişisel veriler**

Dondurmacı Kızlar Lite (DK Lite) ad, e-posta, telefon numarası, kesin konum gibi kişisel veri istemez. Oyun ilerlemesi ve ayarlar yalnız
oyuncunun cihazında saklanır; veri sorumlusuna aktarılmaz ve veri sorumlusu bunlara erişmez.

Google Play sürümünde oyuncu isteğe bağlı ödüllü reklam izlemeyi seçebilir (ödül: 1 yardımcı, oyun içi para, 1 can
ya da hamle bitince +5 hamle). Reklamları Google AdMob gösterir ve bunun
için cihazdan şu verileri alabilir: reklam kimliği ve benzeri cihaz kimlikleri, IP adresi ve ondan çıkarılan yaklaşık
konum, cihaz ve uygulama bilgileri, reklamla etkileşim bilgileri, hata bilgileri. Web sürümünde reklam yoktur.

**Amaç**

Cihazdaki kayıt yalnız oyunun çalışması, yani ilerlemenin ve ayarların hatırlanması içindir. Reklam ağının aldığı
veriler reklam göstermek, reklamın görüldüğünü ölçmek, sahtekârlığı önlemek ve oyuncu onay verdiyse reklamı
kişiselleştirmek içindir.

**Hukuki sebep**

Kişiselleştirilmiş reklam için veriler yalnız açık rızanıza dayanılarak işlenir (KVKK m.5/1): oyun Türkiye'de ilk
açılışta sorar; onay vermezseniz yalnız kişiselleştirilmemiş reklam istenir. `[hukuki kontrol: kişiselleştirilmemiş
reklamda işlenen verilerde hukuki sebep (m.5/2'deki şartlardan biri, ör. meşru menfaat ya da sözleşmenin ifası).]`

**Aktarım**

Reklam verileri, reklam hizmetini veren Google'a (AdMob) aktarılır; Google bu verileri Türkiye dışındaki sunucularda
işleyebilir; bu, KVKK'nın 9. maddesi kapsamında yurt dışına aktarımdır. Aktarım, bu maddede sayılan yollardan birine
dayanılarak yapılır: `[hukukçu seçecek: Kurul'un yeterlilik kararı / Kurul'un ilan ettiği standart sözleşme / arızi aktarım
için açık rıza]`. `[hukuki kontrol: reklam her izlemede tekrar ettiği için "arızi" sayılmayabilir; Google'ın Türkiye için
standart sözleşme sunup sunmadığı, bildirimin kimde olduğu ve Google'ın AdMob'daki rolü netleşmeli.]`
Oyunun web sürümünü barındıran GitHub Pages (GitHub), sayfayı sunarken IP adresi ve tarayıcı bilgisini kendi sunucu
günlüklerine yazabilir; bu, barındırma hizmetinin kendi işlemesidir.

**Toplama yöntemi**

Reklam verileri, oyuncu bir ödül düğmesine dokunup reklam izlediğinde ve reklam yüklenirken, Google'ın reklam yazılımı
aracılığıyla otomatik yolla toplanır. `[hukuki kontrol: reklam hazırlanırken, oyuncu düğmeye dokunmadan önce de
bağlantı kurulabilir; kod PR'ında nasıl çalıştığı yazılır, cümle ona göre düzeltilir.]`

**Seçimleriniz**

Kişiselleştirilmiş reklam için verdiğiniz onayı oyunda Ayarlar → Hakkında → `[Gizlilik seçenekleri]` yolundan
değiştirebilirsiniz. Reklam kimliğinizi Android ayarlarından sıfırlayabilir ya da silebilirsiniz.

**Haklarınız**

6698 sayılı Kişisel Verilerin Korunması Kanunu'nun 11. maddesindeki haklarınızla ilgili başvurularınızı
contact@kems.company adresine iletebilirsiniz. Google'ın işlediği veriler için Google'ın gizlilik araçları:
https://policies.google.com/privacy

---

## English

### KVKK privacy notice

DRAFT · awaiting legal review

**Data controller**

H. Kemal Gündoğdu (Kems Company) · contact@kems.company

**Personal data processed**

DK Lite: Ice Cream Puzzle (DK Lite) does not ask for personal data such as name, email, phone number or precise location. Game progress and settings
are stored only on the player's device; they are not transferred to the data controller and the data controller has no
access to them.

In the Google Play version the player may choose to watch optional rewarded ads (reward: 1 booster, in-game money,
1 life or +5 moves when out of moves). Ads are shown by Google AdMob, which may
receive the following from the device: the advertising ID and similar device identifiers, the IP address and the
approximate location derived from it, device and app information, ad interaction information and error information.
The web version has no ads.

**Purpose**

The record on the device exists only so the game can work, that is, to remember progress and settings. Data received by
the ad network is used to show ads, measure that they were seen, prevent fraud and, if the player consented, personalise
ads.

**Legal basis**

For personalised ads, data is processed only on the basis of your explicit consent (Article 5(1) KVKK): in Türkiye the
game asks on first launch; if you do not consent, only non-personalised ads are requested. `[legal review: legal basis
for data processed for non-personalised ads (a ground in Article 5(2), such as legitimate interest or performance of a
contract).]`

**Transfers**

Ad data is transferred to Google (AdMob), which provides the ad service; Google may process it on servers outside
Türkiye; this is a transfer abroad under Article 9 KVKK. The transfer relies on one of the routes listed in that article:
`[to be chosen by a lawyer: an adequacy decision of the Board / the standard contract announced by the Board / explicit
consent for an incidental transfer]`. GitHub Pages (GitHub), which hosts the web version, may record the IP address and browser
information in its own server logs while serving the page; this is the hosting service's own processing.

**How it is collected**

Ad data is collected automatically through Google's ad software when an ad is loaded and when the player taps a reward
button and watches an ad. `[legal review]`

**Your choices**

You can change your consent to personalised ads in the game under Settings → About → `[Privacy options]`. You can reset
or delete your advertising ID in Android settings.

**Your rights**

You can send requests concerning your rights under Article 11 of Turkish Personal Data Protection Law No. 6698 to
contact@kems.company. For data processed by Google, see Google's privacy tools: https://policies.google.com/privacy
