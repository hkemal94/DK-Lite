# Veri güvenliği formu · ödüllü reklamlı sürüm (AdMob) · cevap taslağı

**Play'e girildi (23 Aralık 2026, Kol).** Hazırlık hâli: formu Kemal Play Console'da kendi hesabından doldurur; ajans girmez.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/admob-hazirlik`).

`veri-guvenligi.md` → "B" bölümündeki iskeletin **AdMob seçildikten sonraki** hâlidir (Kemal, 14 Aralık 2026: ağ
AdMob, kapalı teste ödüllü reklamlı sürüm). Reklamsız "A" cevapları ve B iskeleti `veri-guvenligi.md`'de duruyor,
değişmedi.

**Doğrulama kaynağı:** Google'ın AdMob kütüphanesi için yazdığı sayfa ("Google Mobile Ads SDK" Play veri açıklaması):
https://developers.google.com/admob/android/privacy/play-data-disclosure. Aşağıdaki satırlar **22 Aralık 2026'da bu
sayfayla karşılaştırıldı** (sayfa kütüphanenin 25.6.0 sürümünü anlatıyordu). **23 Aralık 2026 düzeltmesi:** pakete giren kütüphane
bu eskisi değil, Google'ın yenisi (**GMA Next-Gen SDK**, `ads-mobile-sdk` 1.2.1); onun sayfası
https://developers.google.com/admob/android/next-gen/privacy/play-data-disclosure. Okundu: aynı dört veri türünü sayıyor, cevaplar
değişmedi. Sayfa da en son sürümü anlatıyor (25.6.0), paketteki 1.2.1'i ayrıca anlatmıyor. Formda **bu ikinci sayfa** açık tutulur. Formu doldururken sayfa açık tutulur;
sayfa ile bu belge farklıysa **sayfa geçerlidir**. Kütüphanenin sürümü değişince sayfa da değişebilir.

Ödüllü reklam dört yerde (Kemal, 14 Aralık 2026): 1 yardımcı, para, 1 can, hamle bitince +5 hamle; dört ayrı
reklam birimi, hepsi aynı AdMob kütüphanesiyle. Formun cevabı ödül sayısıyla değişmez.

Oyunun kendisi yine bize hiçbir veri göndermez (ilerleme ve ayarlar telefonda). Android'in kendi yedeklemesi açık
(`allowBackup="true"`, kısıtlayan kural yok): oyuncunun telefonunda Google yedeklemesi açıksa ilerleme kendi Google hesabındaki
yedeğe girebilir; biz göremeyiz (tasarım belgesi 1.05). Aşağıdaki cevaplar buna göre değiştirilmedi: Google'ın form yardım sayfası
(22 Aralık 2026'da okundu) Android yedeklemesini anmıyor; Kemal formu doldururken doğrulamalı. Formda beyan edilen veri
yalnız AdMob'un aldığıdır; Google bunu bildirmekten uygulama sahibini sorumlu tutar.

## Genel sorular

| Soru | Önerilen cevap | Not |
|---|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Evet** | AdMob reklam için cihazdan bilgi alır. |
| Toplanan bütün veriler aktarım sırasında şifreleniyor mu? | **Evet** | Google'ın sayfası: aktarım TLS ile şifreli. |
| Kullanıcılar verilerinin silinmesini isteyebilir mi? | Veri silme bağlantısı: gizlilik sayfası (23 Aralık) | Sayfada silme talebinin contact@kems.company adresine yazılacağı söylenir. Google'ın sayfası bunu yazmıyor. Oyun kendisi veri toplamaz; oyuncu reklam kimliğini telefonundan sıfırlar ya da siler. Destek: contact@kems.company. |
| Hesap oluşturma | **Hayır** | |

## Veri türleri

Her türde Play iki şeyi ayrı sorar: **toplanıyor mu** ve **paylaşılıyor mu**. Play'in tanımında, uygulama adına
çalışan hizmet sağlayıcıya aktarım "paylaşım" sayılmayabilir; Google'ın sayfası bu veriler için "toplar
**ve paylaşır**" diyor; ikisi de işaretlenir.

**Zorunlu mu, isteğe bağlı mı:** reklam kütüphanesi oyun açılırken başlar ve reklamı önden yükler (`src/reklam.ts`); oyuncu hiç
reklam izlemese de veri gidebilir. Bu yüzden önerilen cevap **Zorunlu**.

| Veri türü | Toplanıyor | Paylaşılıyor | Amaç | Zorunlu mu |
|---|---|---|---|---|
| **Konum → Yaklaşık konum** (IP adresinden) | Evet | Evet | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme, güvenlik ve uyumluluk | Zorunlu |
| **Uygulama etkinliği → Uygulama etkileşimleri** (reklamı izleme, dokunma, uygulamanın açılması) | Evet | Evet | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme | Zorunlu |
| **Uygulama bilgisi ve performansı → Kilitlenme günlükleri, Tanılama** | Evet | Evet | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme | Zorunlu |
| **Cihaz veya diğer kimlikler** (reklam kimliği, uygulama grubu kimliği) | Evet | Evet | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme | Zorunlu; Google'ın sayfası reklam kimliğinin toplanmasını isteğe bağlı sayar (kullanıcı reklam kimliğini sıfırlayabilir ya da silebilir) |
| Kişisel bilgi (ad, e-posta, telefon), kesin konum, kişiler, fotoğraf ve video, ses, dosyalar, takvim, sağlık, mesajlar, finans, web'de gezinme | **Hayır** | Hayır | — | — |

"Uygulama işlevi" amacı işaretlenmez: reklam olmasa da oyun çalışır.

## Kişiselleştirme kuralı ve form (22 Aralık 2026; tasarım belgesi 1.04)

**24 Aralık 2026 (1.19):** kişiselleştirilmiş reklam artık hiçbir ülkede istenmez; cevaplar yine değişmez. Eski kural:
Kişiselleştirilmiş reklam yalnız izin formu gösterilen yerde (Türkiye, Avrupa, Birleşik Krallık) ve izin verilince istenir; öbür
ülkelerde, Brezilya ve Hindistan dahil, reklam kişiselleştirilmemiş istenir. **Yukarıdaki cevaplar değişmez:** kişiselleştirilmemiş
reklamda da AdMob bu bilgileri alır ve form bütün ülkeler için tektir.

## Bu cevapları değiştirecek şeyler

- AdMob'a **aracılık** (başka reklam ağlarını AdMob üzerinden bağlamak) eklenirse her ağın verisi ayrıca beyan edilir.
  Öneri: aracılık yok, yalnız AdMob.
- AdMob'da "kullanıcı metrikleri" açılırsa ya da oyuna Firebase / analitik eklenirse form değişir
  (`admob-adimlari.md` → 2).
- Eklenti ya da reklam kütüphanesi güncellenirse paketin izinlerine yeniden bakılır (bugünkü liste aşağıda).
- Hindistan'daki 18 yaş altı kuralı Mayıs 2027'den önce yeniden bakılır; reklam kimliği kapatılırsa form değişir.
- Gerçek parayla satış gelirse (bugün yok) "Finansal bilgi → Satın alma geçmişi" sorusu yeniden cevaplanır.

## Paketin gerçek izinleri (23 Aralık 2026; üretilen paketin birleşmiş manifestinden)

| İzin | Nereden | Formla ilgisi |
|---|---|---|
| `INTERNET`, `ACCESS_NETWORK_STATE` | oyun, reklam kütüphanesi | Reklam yüklemek; ayrı beyan yok |
| `VIBRATE` | oyun | Titreşim; veri yok |
| `com.google.android.gms.permission.AD_ID`, `ACCESS_ADSERVICES_AD_ID` | reklam kütüphanesi | Reklam kimliği: "Cihaz veya diğer kimlikler" ve "Reklam kimliği: Evet" |
| `ACCESS_ADSERVICES_TOPICS`, `ACCESS_ADSERVICES_ATTRIBUTION` | reklam kütüphanesi | Android'in reklam konuları ve reklam ölçümü; AdMob'un kullanımı, yukarıdaki satırların içinde |
| `READ_BASIC_PHONE_STATE` | reklam kütüphanesi | Bağlantı türü gibi temel bilgi; oyuncuya sorulmaz, numara okumaz |
| `WAKE_LOCK`, `FOREGROUND_SERVICE` | reklam kütüphanesinin kullandığı arka plan işi (WorkManager) | Veri değil |

Konum, kamera, mikrofon, rehber, dosya, bildirim izni **yok**. Tablodaki cevaplar bu listeyle tutuyor.

## Play Console'daki öbür reklam satırları

| Ekran | Cevap |
|---|---|
| Reklamlar | **Evet, uygulamam reklam içeriyor** |
| Reklam kimliği | **Evet**; amaç Reklam veya pazarlama, Analiz, Dolandırıcılığı önleme ve güvenlik |
| Gizlilik politikası | `https://kems.company/dk-lite/gizlilik/` (İngilizcesi `https://kems.company/en/dk-lite/privacy/`); reklamlı taslak metin orada, hukuki kontrol bekliyor |

Ayrıntı ve sıra: `play-console-beyanlari.md` (B sütunu), `admob-adimlari.md` → 7.

## Ne denenmedi

Reklamlı Android paketi üretildi ve form paketin gerçek izinleriyle
karşılaştırıldı (23 Aralık); telefonda denenmedi.
