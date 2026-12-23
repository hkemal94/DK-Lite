# Google Play · "Uygulama içeriği" beyanları · iki hâl

**TASLAK · Kemal onaylayacak.** Play Console'a hiçbir şey girilmedi; beyanları Kemal kendi hesabından yapar.
Hazırlayan: Kems Ajans, Oyun Geliştiricisi, 11 Aralık 2026 (`ajans/magaza-play-hazir`). Gece taslağı: Oyun Tasarımcısı.

Kemal seçti (14 Aralık 2026): kapalı teste **B** girer,
 reklam ağı **AdMob**. Reklam kodu oyunda (14 Aralık, 0.81); reklamlı Android paketi üretildi ve denetlendi (23 Aralık), gerçek telefonda denenmedi.
Forma **B sütunu** girilir; A sütunu geçmiş olarak durur (22 Aralık 2026'da güncellendi):

- **A = reklamsız sürüm.** Web sürümü böyledir: reklam, hesap, analitik, dış istek yok.
- **B = ödüllü reklamlı sürüm.** Kemal'in 8 Aralık 2026 kararı: ücretsiz, yalnız isteğe bağlı ödüllü reklam,
  zorunlu reklam yok. Mağaza paketi (`npm run build:magaza`) böyledir.
- Reklam ağı: **AdMob** (Google). B'deki cevaplar AdMob'a göredir.

Kural: **"Kemal Play Console'da doğrulamalı"** yazan satır Google'ın kuralından ya da Play Console'un
sorusundan söz eder; bilgiden yazıldı, Play Console'a girilip denenmedi. Google listeyi ve soruları değiştirebilir.

Play Console'daki yeri: **Oyun → Politika → Uygulama içeriği** (eski adıyla "Uygulamanızı ayarlayın" listesi).
Menü adları Türkçe arayüzde biraz farklı olabilir. Kemal Play Console'da doğrulamalı.

## Sıra

Google, hedef kitle beyanından önce **reklam beyanı, uygulama erişimi ve gizlilik politikası** girilmiş olsun ister
(ajansın Play hesabı araştırması). Aşağıdaki sıra buna göre. Kemal Play Console'da doğrulamalı.

## 1. Gizlilik politikası

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Adres | `https://kems.company/dk-lite/gizlilik/` (İngilizcesi `https://kems.company/en/dk-lite/privacy/`) | Aynı adres; sayfadaki metin reklamlı taslak (hukuki kontrol bekliyor). 22 Aralık'ta açıldı. |
| Göndermeden önce | Hukuki kontrol (veri sorumlusu doldu: H. Kemal Gündoğdu (Kems Company) · contact@kems.company) | Aynısı, artı reklamlı metnin hukuki kontrolü (AdMob metinde yazıyor; 15 Aralık, 0.87) |

## 2. Uygulama erişimi

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevap | **"Bütün işlevler özel erişim gerekmeden kullanılabilir"** | Aynı |
| Gerekçe | Hesap, giriş, şifre yok. Gizli deneme anahtarı mağaza paketinde (kapalı test dahil) kapalı (Kemal, 10 Aralık 2026; `kapali-test.md`). | Aynı |
| Not | Anahtar pakette kalırsa Google bunu kısıtlı erişim sayıp kodu isteyebilir. Kemal Play Console'da doğrulamalı. | Aynı |

## 3. Reklamlar

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| "Uygulamanız reklam içeriyor mu?" | **Hayır, uygulamam reklam içermiyor** | **Evet, uygulamam reklam içeriyor** |
| Gerekçe | Kodda reklam kütüphanesi yok. | Oyuncunun kendi isteğiyle izlediği ödüllü reklam da reklam sayılır. Kemal Play Console'da doğrulamalı. |
| Mağazada görünen | Etiket yok | Oyun sayfasında "Reklam içerir" etiketi çıkar. Kemal Play Console'da doğrulamalı. |

## 4. Reklam kimliği

Android 13 ve sonrasını hedefleyen uygulamada sorulur. Kemal Play Console'da doğrulamalı.

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| "Uygulamanız reklam kimliğini kullanıyor mu?" | **Hayır** | **Evet** (AdMob kullanır; Google'ın sayfası, 22 Aralık 2026'da okundu) |
| Amaç (Evet denince) | Sorulmaz | **Reklam veya pazarlama**, **Analiz**, **Dolandırıcılığı önleme, güvenlik** (Google'ın sayfası üçünü de yazar). Kemal Play Console'da doğrulamalı. |
| Pakette | Reklam kimliği izni olmamalı (paketlemede bakılır) | Paket reklam kimliği iznini taşır (AdMob kütüphanesi ekler; 23 Aralık'ta pakette görüldü: `AD_ID`) |

## 5. İçerik derecelendirmesi (yaş anketi)

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevaplar | `yas-derecelendirmesi.md` → "A" | `yas-derecelendirmesi.md` → "B" (A ile aynı, reklam sorusu farklı) |
| E-posta (anket ister) | contact@kems.company | Aynı |

## 6. Hedef kitle ve içerik

Kaynak: Kemal 9 Aralık 2026'da ödüllü reklam raporunu önerildiği gibi onayladı; önerilen yaş "13 yaş ve üstü" idi
(ajansın iş kaydı). İki hâlde de aynı yaş önerildi; çocuk yaş grubu seçilirse Aileler politikası devreye girer.

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Hedef yaş grupları | **13–15, 16–17, 18 ve üstü** | **13–15, 16–17, 18 ve üstü** |
| 12 ve altı | İşaretlenmez | İşaretlenmez. İşaretlenirse reklam yalnız Google'ın Aileler için onayladığı ağlardan gelebilir ve ek kurallar gelir. Kemal Play Console'da doğrulamalı. |
| "Mağaza girişi çocukların ilgisini istemeden çekebilir mi?" | Önerilen: **Hayır**. Not: çizgi film tarzı dondurma dükkânı. Google aksini düşünürse Aileler kurallarını isteyebilir. Kemal Play Console'da doğrulamalı. | Aynı öneri ve aynı not; reklamlı hâlde Google'ın kararı daha önemli, çünkü reklam ağının ayarı ona göre değişir |
| Reklam ağının yaş ayarı | Yok | En yüksek reklam içerik sınıfı **PG** (Kemal, 14 Aralık); oyunun kodunda da PG istenir. AdMob panelindeki hâli orada doğrulanmalı. |

## 7. Veri güvenliği

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevaplar | `veri-guvenligi.md` → "A": **veri toplanmaz** | `veri-guvenligi-reklamli.md`: **veri toplanır ve paylaşılır** (AdMob üzerinden) |

## Ülkeler (Kemal, 22 Aralık 2026)

Hindistan ilk açılışta **açık**. Mayıs 2027'den önce 18 yaş altı kuralı yeniden bakılır (tasarım belgesi 1.04).

## 8. Haber uygulaması mı

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevap | **Hayır** | **Hayır** |
| Gerekçe | Haber ya da dergi içeriği yok; bir bulmaca oyunu. | Aynı |

## 9. Sağlık uygulaması mı

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevap | **"Uygulamamın sağlıkla ilgili özelliği yok"** | Aynı |
| Gerekçe | Sağlık, spor, ilaç, tıp işlevi yok. | Aynı |

Kemal Play Console'da doğrulamalı (seçeneğin tam adı).

## 10. Devlet uygulaması mı

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevap | **Hayır** | **Hayır** |
| Gerekçe | Bir devlet kurumu adına yapılmadı. | Aynı |

## 11. Finansal özellikler

| | A · reklamsız | B · ödüllü reklamlı |
|---|---|---|
| Cevap | **"Uygulamamın finansal özelliği yok"** | Aynı |
| Gerekçe | Ödeme, kredi, banka, kripto yok. Oyun içi para yalnız oynayarak kazanılır, gerçek parayla alınmaz. Reklam izlemek finansal özellik değildir. | Aynı |

Kemal Play Console'da doğrulamalı (seçeneğin tam adı).

## 12. Uygulama içi satın alma (beyan değil, bilgi)

İki hâlde de **yok**. Gerçek parayla can satışı yayın döneminde konuşulacak (yol haritası "Yayından önce"); gelirse
veri güvenliği, yaş anketi ve açıklama yeniden yazılır.

## Kemal için ek not (yalnız B)

Ajansın Play hesabı araştırmasına göre reklam ya da uygulama içi satış açılan kişisel hesapta **Kemal'in yasal adı
ve adresi mağazada herkese açık görünür**; posta kutusu adresi kabul edilmez. Kemal Play Console'da doğrulamalı.

## Ne denenmedi

Play Console'a girilmedi. Seçeneklerin Türkçe adları ve sırası bilgiden yazıldı. Reklamlı Android paketi üretildi (23 Aralık), telefonda denenmedi.
