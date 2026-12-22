# Hukuki kontrol · hukukçuya sorulacaklar

Oyundaki gizlilik, koşullar ve KVKK metinleri **TASLAK**; hukukçu bakmadı. Bu sorular 22 Aralık 2026'ya kadar metnin içinde köşeli
not olarak duruyordu ve oyuncuya görünüyordu; buraya taşındı. Aynı gün eklenen bölümlerin soruları da burada. Cevap gelince ilgili cümle bütün dillerde birlikte düzeltilir
(kaynak: `src/veri/hukuki.json`), soru buradan silinir. Metnin içine köşeli not yazılmaz; yazılırsa derleme durur.

| Nerede | Hangi cümle | Ne sorulacak |
|---|---|---|
| Gizlilik → AdMob'un aldığı bilgiler | "AdMob cihazından şunları alabilir: …" | Liste, paketteki AdMob kütüphanesinin sürümüne göre Google'ın "Play veri açıklaması" sayfasıyla karşılaştırılacak (ajans yapar, hukukçu görür). |
| Gizlilik → Kişiselleştirilmiş reklam ve seçimin | "Kişiselleştirilmemiş reklamda da AdMob … bilgilerin bir kısmını işler." | Bu işleme KVKK m.5/2'deki bir şarta (ör. meşru menfaat) dayanabilir mi? |
| Gizlilik → Brezilya'daki oyuncular | Bölümün tamamı | Hukuki dayanak ne? Brezilya'da yasal temsilci gerekiyor mu (gerekirse adı ve adresi)? |
| Gizlilik → Hindistan'daki oyuncular | "18 yaşından küçüksen oyunu ebeveyninin ya da velinin izniyle oyna." | Doğrulanabilir ebeveyn izni gerekiyor mu, hangi yöntemle? Kişiselleştirilmemiş reklamda reklam kimliği kullanılabilir mi? Yasanın çocuklarla ilgili kuralları başlamadan (Mayıs 2027) bölüm yeniden yazılacak. |
| Gizlilik → Yurt dışına aktarım; KVKK → Aktarım | "Aktarımın … hukuki dayanağı henüz belirlenmedi" | KVKK m.9'daki hangi yol: Kurul'un yeterlilik kararı, Kurul'un ilan ettiği standart sözleşme, arızi aktarım için açık rıza? Reklam her izlemede tekrar ettiği için "arızi" sayılmayabilir. Google Türkiye için standart sözleşme sunuyor mu, bildirim kimde? Google AdMob'da veri sorumlusu mu, veri işleyen mi? |
| Gizlilik → Yurt dışına aktarım; KVKK → Toplama yöntemi | "Oyun … reklamı açılışta önceden yükler" | Önceden yükleme cümlesi yeterli mi? Oyuncu düğmeye dokunmadan da AdMob'a bağlanılıyor. |
| Gizlilik → Avrupa ve Birleşik Krallık'taki oyuncular | Bölümün tamamı | Avrupa Birliği'nde ve Birleşik Krallık'ta temsilci gerekiyor mu (gerekirse adı ve adresi bu bölüme eklenir)? Haklar listesi yeterli mi? |
| Gizlilik → Saklama ve silme | "Biz oyun kaydının bir kopyasını tutmayız. AdMob'un aldığı bilgileri ne kadar saklayacağını Google kendi kurallarına göre belirler" | Saklama süresi için Google'ın sayfasına göndermek yeterli mi? |
| Gizlilik → Kişisel veri | "Bize e-posta yazarsan adresini ve yazdıklarını yalnız sana cevap vermek için kullanırız; reklam için kullanmayız ve satmayız." | Söz Kemal'in (22 Aralık 2026). Yazışmanın saklama süresi ve hukuki sebebi de yazılmalı mı? |
| Koşullar → Yaş | "Yaşadığın ülkede reşit değilsen oyunu ebeveyninin ya da velinin izniyle oyna." | Cümle yeterli mi? |
| Koşullar → Ödüllü reklamlar | "Yasaların bize yüklediği sorumluluklar saklı kalmak üzere, reklamı yapılan ürün ya da hizmeti Kems Company sunmaz ve bunlar için güvence vermez." | Reklam içeriği için sorumluluk cümlesinin son hâli. |
| Koşullar → Sorumluluk | "Bu koşullar, yaşadığın ülkenin yasalarının sana tanıdığı ve sözleşmeyle kaldırılamayan tüketici haklarını sınırlamaz." | Cümlenin son hâli. |
| Koşullar → Uygulanacak hukuk | "Bu koşullara Türkiye Cumhuriyeti hukuku uygulanır. Yaşadığın ülkenin tüketiciyi koruyan zorunlu kuralları saklıdır." | Cümlenin son hâli; yetkili mahkeme de yazılmalı mı? |
| KVKK → Hukuki sebep | "Kişiselleştirilmemiş reklamda işlenen verilerin hukuki sebebi henüz belirlenmedi" | m.5/2'deki şartlardan hangisi (ör. meşru menfaat, sözleşmenin ifası)? |
