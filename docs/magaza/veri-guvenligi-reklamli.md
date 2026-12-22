# Veri güvenliği formu · ödüllü reklamlı sürüm (AdMob) · cevap taslağı

**TASLAK · Kemal onaylayacak.** Formu Kemal Play Console'da kendi hesabından doldurur; ajans girmez.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 14 Aralık 2026 (`ajans/admob-hazirlik`).

`veri-guvenligi.md` → "B" bölümündeki iskeletin **AdMob seçildikten sonraki** hâlidir (Kemal, 14 Aralık 2026: ağ
AdMob, kapalı teste ödüllü reklamlı sürüm). Reklamsız "A" cevapları ve B iskeleti `veri-guvenligi.md`'de duruyor,
değişmedi.

**Doğrulama kaynağı:** Google'ın AdMob kütüphanesi için yazdığı sayfa ("Google Mobile Ads SDK" Play veri açıklaması):
https://developers.google.com/admob/android/privacy/play-data-disclosure. Aşağıdaki satırlar bu sayfanın genel
içeriğine göre bilgiden yazıldı; **sayfa satır satır açılıp karşılaştırılmadı**. Formu doldururken sayfa açık tutulur;
sayfa ile bu belge farklıysa **sayfa geçerlidir**. Kütüphanenin sürümü değişince sayfa da değişebilir.

Ödüllü reklam dört yerde (Kemal, 14 Aralık 2026): 1 yardımcı, para, 1 can, hamle bitince +5 hamle; dört ayrı
reklam birimi, hepsi aynı AdMob kütüphanesiyle. Formun cevabı ödül sayısıyla değişmez.

Oyunun kendisi yine hiçbir veriyi dışarı göndermez (ilerleme ve ayarlar telefonda). Formda beyan edilen veri
yalnız AdMob'un aldığıdır; Google bunu bildirmekten uygulama sahibini sorumlu tutar.

## Genel sorular

| Soru | Önerilen cevap | Not |
|---|---|---|
| Uygulamanız gerekli kullanıcı verisi türlerinden herhangi birini topluyor ya da paylaşıyor mu? | **Evet** | AdMob reklam için cihazdan bilgi alır. |
| Toplanan bütün veriler aktarım sırasında şifreleniyor mu? | **Evet** | Google'ın sayfasından doğrulanır. |
| Kullanıcılar verilerinin silinmesini isteyebilir mi? | Google'ın sayfasına göre | Oyun kendisi veri toplamaz; AdMob'un verisi için Google'ın yolu. Destek: contact@kems.company. |
| Hesap oluşturma | **Hayır** | |

## Veri türleri

Her türde Play iki şeyi ayrı sorar: **toplanıyor mu** ve **paylaşılıyor mu**. Play'in tanımında, uygulama adına
çalışan hizmet sağlayıcıya aktarım "paylaşım" sayılmayabilir; Google'ın sayfası hangi kutunun işaretleneceğini yazar.

| Veri türü | Toplanıyor | Paylaşılıyor | Amaç | İsteğe bağlı mı |
|---|---|---|---|---|
| **Konum → Yaklaşık konum** (IP adresinden) | Evet | Google'ın sayfasına göre | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme, güvenlik ve uyumluluk | Google'ın sayfasına göre |
| **Uygulama etkinliği → Uygulama etkileşimleri** (reklamı izleme, dokunma, uygulamanın açılması) | Evet | Google'ın sayfasına göre | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme | Google'ın sayfasına göre |
| **Uygulama bilgisi ve performansı → Kilitlenme günlükleri, Tanılama** | Evet | Google'ın sayfasına göre | Analiz; Dolandırıcılığı önleme | Google'ın sayfasına göre |
| **Cihaz veya diğer kimlikler** (reklam kimliği, uygulama grubu kimliği) | Evet | Google'ın sayfasına göre | Reklam veya pazarlama; Analiz; Dolandırıcılığı önleme | Google'ın sayfasına göre (kullanıcı reklam kimliğini sıfırlayabilir ya da silebilir) |
| Kişisel bilgi (ad, e-posta, telefon), kesin konum, kişiler, fotoğraf ve video, ses, dosyalar, takvim, sağlık, mesajlar, finans, web'de gezinme | **Hayır** | Hayır | — | — |

"Uygulama işlevi" amacı işaretlenmez: reklam olmasa da oyun çalışır.

## Bu cevapları değiştirecek şeyler

- AdMob'a **aracılık** (başka reklam ağlarını AdMob üzerinden bağlamak) eklenirse her ağın verisi ayrıca beyan edilir.
  Öneri: aracılık yok, yalnız AdMob.
- AdMob'da "kullanıcı metrikleri" açılırsa ya da oyuna Firebase / analitik eklenirse form değişir
  (`admob-adimlari.md` → 2).
- Paketleme yöntemi (Capacitor ya da başka) pakete kendi kütüphanelerini ekleyebilir; paket hazır olunca pakette hangi
  izinlerin ve kütüphanelerin olduğuna bakılır, form son kez karşılaştırılır.
- Gerçek parayla satış gelirse (bugün yok) "Finansal bilgi → Satın alma geçmişi" sorusu yeniden cevaplanır.

## Play Console'daki öbür reklam satırları

| Ekran | Cevap |
|---|---|
| Reklamlar | **Evet, uygulamam reklam içeriyor** |
| Reklam kimliği | **Evet**; amaç Reklam veya pazarlama, Analiz, Dolandırıcılığı önleme ve güvenlik |
| Gizlilik politikası | `https://kems.company/dk-lite/gizlilik/` (İngilizcesi `https://kems.company/en/dk-lite/privacy/`); reklamlı taslak metin orada, hukuki kontrol bekliyor |

Ayrıntı ve sıra: `play-console-beyanlari.md` (B sütunu), `admob-adimlari.md` → 7.

## Ne denenmedi

Play Console'a ve AdMob'a girilmedi; Google'ın sayfası bu iş sırasında açılıp satır satır okunmadı. Oyunda reklam kodu
yok; paket yok.
