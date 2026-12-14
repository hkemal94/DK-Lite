// Dil seçimi (Kemal, 9 Kasım 2026: "ayarlar kısmına İngilizce de eklemek istiyorum";
// seçim "Ayarlarda dil seçimi: Türkçe / English"). Telefonun dili Türkçe değilse ilk
// açılışta İngilizce gelir; seçim telefonda saklanır. Çeviriler ekibin; Kemal görür.
// Yer adları (Liman, Stadyum ...) özel ad olduğu için çevrilmez. Stadyum bir mahalledir (Stadyum Mahallesi).

export type Dil = 'tr' | 'en';
const ANAHTAR = 'dk-lite-dil';

function dilOku(): Dil {
  try {
    const d = window.localStorage.getItem(ANAHTAR);
    if (d === 'tr' || d === 'en') return d;
  } catch {
    // okunamadı
  }
  const tel = (typeof navigator !== 'undefined' && navigator.language) || 'tr';
  return tel.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

let dil: Dil = typeof window !== 'undefined' ? dilOku() : 'tr';

export function dilAl(): Dil {
  return dil;
}

// Dil değişince oyun yeniden açılır (bütün yazılar yeni dilde kurulur).
export function dilSec(d: Dil): void {
  dil = d;
  try {
    window.localStorage.setItem(ANAHTAR, d);
  } catch {
    // saklanamadı
  }
  if (typeof location !== 'undefined') location.reload();
}

// Türkçe metni seçili dile çevirir; {0}, {1} yerine verilen değerler gelir.
export function t(tr: string, ...degerler: (string | number)[]): string {
  let s = dil === 'en' ? EN[tr] ?? tr : tr;
  degerler.forEach((d, i) => {
    s = s.split(`{${i}}`).join(String(d));
  });
  return s;
}

const EN: Record<string, string> = {
  // Genel
  'Başla': 'Play',
  'Bölümler': 'Levels',
  'Albüm': 'Album',
  'Mağaza': 'Shop',
  'Ayarlar': 'Settings',
  'Ana Sayfa': 'Home',
  'Devam Et': 'Continue',
  'Tekrar Oyna': 'Play Again',
  'Baştan Başla': 'Restart',
  'Duraklatıldı': 'Paused',
  'Duraklat': 'Pause',
  'Hızlandır': 'Speed up',
  'Kapat': 'Close',
  'Geri': 'Back',
  'Tamam': 'OK',
  'Al': 'Claim',
  'Vazgeç': 'Cancel',
  'Çıkmak istiyor musun?': 'Do you want to quit?',
  'Evet': 'Yes',
  'Hayır': 'No',
  'Bitir': 'End',
  'Seç': 'Select',
  'Seçili': 'Selected',
  'Açık': 'On',
  'Kapalı': 'Off',
  'Titreşim': 'Vibration',
  'Dil': 'Language',
  'Önceki sayfa': 'Previous page',
  'Sonraki sayfa': 'Next page',
  'Bölüm {0}': 'Level {0}',
  'Bölüm {0}, kilitli': 'Level {0}, locked',
  'Bütün bölümler bitti': 'All levels complete',
  // Bozulma
  'Bozulma': 'Spoiling',
  'Yok': 'Off',
  '1 tur sonra': 'After 1 lap',
  '2 tur sonra': 'After 2 laps',
  'Bozulma yok': 'No spoiling',
  'Bozulma: 1 tur': 'Spoil: 1 lap',
  'Bozulma: 2 tur': 'Spoil: 2 laps',
  // Sayaçlar
  'Müşteri': 'Customers',
  'Puan': 'Score',
  'Hamle': 'Moves',
  'Bant': 'Belt',
  'Can': 'Lives',
  'Para': 'Coins',
  'Dolu': 'Full',
  'Son {0}': 'Last {0}',
  // Bölüm sonu
  'Bölüm tamamlandı': 'Level complete',
  'Bant doldu': 'Belt full',
  'Top kalmadı': 'Out of scoops',
  'Müşteriler gitti': 'Customers left',
  'Hamle bitti': 'Out of moves',
  'Hizmet edilen müşteri': 'Customers served',
  'Giden müşteri': 'Customers lost',
  'Boşa giden top': 'Wasted scoops',
  'Galibiyet serisi': 'Win streak',
  '−1 (kalan {0})': '−1 ({0} left)',
  'gitmedi (sınırsız)': 'not lost (unlimited)',
  'Yeni: {0}': 'New: {0}',
  'Seri ×{0} +{1}': 'Streak ×{0} +{1}',
  // Ödüller
  'Yeni ürün!': 'New product!',
  'Sonraki bölümde gelir': 'Arrives next level',
  'Sandık!': 'Chest!',
  'Sandık': 'Chest',
  '+1 can': '+1 life',
  // Ödüllü reklam (tasarım belgesi 0.81)
  'Reklam izle: {0}': 'Watch an ad: {0}',
  'Reklam şu an yok.': 'No ad available right now.',
  'Gizlilik seçenekleri': 'Privacy options',
  'Canlar doldu': 'Lives refilled',
  '{0} saat sınırsız can': '{0} hour(s) of unlimited lives',
  '{0} dakika sınırsız can': '{0} minutes of unlimited lives',
  '{0} dk ∞': '{0} min ∞',
  'Seri ödülü!': 'Streak reward!',
  'Günlük Ödül': 'Daily Reward',
  '{0}. gün': 'Day {0}',
  'Yardımcı': 'Helper',
  'Yardımcı: {0}': 'Helper: {0}',
  'Her gün gir, ödül büyüsün. Bir gün atlarsan 1. güne dönülür.': 'Come back every day for bigger rewards. Miss a day and you start again from day 1.',
  'Can yok': 'No lives',
  'Her {0} dakikada 1 can dolar': 'One life refills every {0} minutes',
  'Rozet!': 'Badge!',
  // Yeni öğeler
  'Yeni!': 'New!',
  'Buzlu topa iki kez dokun: buz çözülür, sonra gönderebilirsin.': 'Tap an icy scoop twice: the ice melts, then you can send it.',
  'Bu topun ne olduğu sütunun en üstüne gelince görünür.': 'You will see what this scoop is when it reaches the top of its column.',
  'Şimşekli müşterinin acelesi var: sabrı kısa, ama ek puan verir.': 'Customers with a lightning bolt are in a hurry: less patience, but bonus points.',
  'Kilitli sütun {0} müşteri karşılanınca açılır.': 'The locked column opens after {0} customer(s) are served.',
  'Her şeyden biraz tatmak ister: üç çeşit ister, üçü de tamamlanınca gider.': 'Wants a little taste of everything: asks for three kinds and leaves once all three are done.',
  'Meraklı müşteri': 'Curious customer',
  'Kilitli bant yerine top konmaz; {0} müşteri karşılanınca açılır.': 'Scoops can\'t go on a locked belt slot; it opens after {0} customer(s) are served.',
  'Kilitli bant yerine top konmaz; bant her tur döndüğünde bir kilit açılır.': 'Scoops can\'t go on a locked belt slot; each time the belt goes round, one lock opens.',
  'Halkalı top çabuk bozulur: bantta öbürlerinden hızlı erir, sütunun en üstünde beklerken de süresi işler.': 'A ringed scoop spoils fast: it melts quicker on the belt, and its time runs while it waits on top of a column too.',
  'Bant arada yön değiştirir; ok yanıp sönünce bant az sonra öbür yöne döner.': 'Now and then the belt changes direction; when the arrow blinks, the belt is about to turn the other way.',
  'Bandın yönü': 'Belt direction',
  'Oklu siparişi olan müşteri sırayla alır: önce ilk çeşidi, o bitince sonrakini. Sırası gelmeyen top önünden geçer.': 'A customer with an arrowed order takes things in turn: the first kind, then the next once it is done. A scoop out of turn passes by.',
  'Bağlı sütunlar birlikte gider: birine dokununca ikisinin de en üstteki topu banda gider. Bağ {0} müşteri karşılanınca kopar.': 'Linked columns go together: tap one and the top scoop of both goes to the belt. The link breaks after {0} customer(s) are served.',
  // Seri, hamle
  'Galibiyet serisi {0}': 'Win streak {0}',
  '+{0} bant yeri': '+{0} belt slots',
  'sabır {0} sn durur': 'patience paused {0} s',
  '+{0} hamle': '+{0} moves',
  '"+{0} hamle" yardımcısıyla devam edebilirsin (elinde {1}).': 'Continue with the "+{0} moves" helper (you have {1}).',
  'Hamlen kalmadı. Bölümü bitirirsen 1 can gider.': 'You are out of moves. Ending the level costs 1 life.',
  // Bırakma, mahalle kilidi
  'Bölümü bırak?': 'Leave level?',
  'Bölüm yarıda kalır: 1 can gider ve galibiyet serisi sıfırlanır.': 'The level ends here: you lose 1 life and your win streak resets.',
  'Bölüm yarıda kalır. Sınırsız canın var, can gitmez; galibiyet serisi sıfırlanır.': 'The level ends here. You have unlimited lives, so no life is lost; your win streak resets.',
  'Mahalle kilitli': 'Area locked',
  'Sonraki mahalle: ?': 'Next area: ?',
  '{0} yıldız daha topla. Yıldızı az olan bölümleri yeniden oyna:': 'Collect {0} more stars. Replay levels with few stars:',
  'Lokasyon {0}': 'Location {0}',
  // Albüm, mağaza
  'Ürünler': 'Products',
  'Rozetler': 'Badges',
  'Kartlar': 'Cards',
  // Pul koleksiyonu (Albüm → Pullar)
  'Pullar': 'Stamps',
  'Büyük pul': 'Big stamp',
  'Kazanıldı': 'Earned',
  'Henüz yok': 'Not yet',
  'Bir ayın bütün günlük bölümleri kazanılınca o ayın pulu gelir. Bir çeyreğin üç pulu tamamlanınca büyük pul gelir.':
    "Win every daily level of a month to earn that month's stamp. Collect a quarter's three stamps for the big stamp.",
  // Günlük bölüm (tasarım belgesi 0.55; düğmenin adı "Günlük Bölüm" / "Daily Level", Kemal, 1 Aralık 2026)
  'Günlük Bölüm': 'Daily Level',
  'Takvim': 'Calendar',
  'Oyna': 'Play',
  'Bugün': 'Today',
  'Önceki ay': 'Previous month',
  'Sonraki ay': 'Next month',
  '{0} ürün açılınca oynanır.': 'Playable once {0} products are unlocked.',
  'Ayın bütün günlerini kazan, ayın pulu gelsin.': "Win every day of the month to earn the month's stamp.",
  'Ayın pulu kazanıldı.': "Month's stamp earned.",
  'Ayın pulu ve büyük pul kazanıldı.': "Month's stamp and big stamp earned.",
  'Ayın pulu!': "Month's stamp!",
  'Büyük pul!': 'Big stamp!',
  'Ayın bütün günleri kazanıldı.': 'Every day of the month is won.',
  'Çeyreğin üç pulu tamam.': "The quarter's three stamps are complete.",
  '{0} {1} {2}': '{1} {0}, {2}',
  '{0} {1}': '{1} {0}',
  'Pzt': 'Mo',
  'Sal': 'Tu',
  'Çar': 'We',
  'Per': 'Th',
  'Cum': 'Fr',
  'Cmt': 'Sa',
  'Paz': 'Su',
  'Ocak': 'January',
  'Şubat': 'February',
  'Mart': 'March',
  'Nisan': 'April',
  'Mayıs': 'May',
  'Haziran': 'June',
  'Temmuz': 'July',
  'Ağustos': 'August',
  'Eylül': 'September',
  'Ekim': 'October',
  'Kasım': 'November',
  'Aralık': 'December',
  'Temalar': 'Themes',
  'Yardım': 'Helpers',
  'Dondurmacı': 'Ice cream seller',
  'Kostüm': 'Outfits',
  'Dükkân önlüğü': 'Shop apron',
  'Maraş dondurmacısı': 'Maraş ice cream seller',
  'Denizci': 'Sailor',
  'Aşçı': 'Chef',
  // Ürünler
  'Çikolata': 'Chocolate',
  'Çilek': 'Strawberry',
  'Limon': 'Lemon',
  'Fıstık': 'Pistachio',
  'Vanilya': 'Vanilla',
  'Dilim pasta': 'Cake slice',
  'Küçük kek': 'Cupcake',
  'Kâsede meyve': 'Fruit bowl',
  'Limonata': 'Lemonade',
  'Gazoz': 'Soda',
  'Türk kahvesi': 'Turkish coffee',
  'Çay': 'Tea',
  'Sakızlı': 'Mastic',
  'Baklava': 'Baklava',
  'Muzlu süt': 'Banana milk',
  'Sütlaç': 'Rice pudding',
  'Lokma': 'Lokma',
  'Profiterol': 'Profiterole',
  'Karadut': 'Black mulberry',
  'Kavun': 'Melon',
  'Vişne suyu': 'Sour cherry juice',
  'Buzlu kahve': 'Iced coffee',
  'Kazandibi': 'Kazandibi',
  'Künefe': 'Künefe',
  'Ayva tatlısı': 'Quince dessert',
  'Waffle': 'Waffle',
  'Kaymak': 'Clotted cream',
  'İncir': 'Fig',
  'Şeftali suyu': 'Peach juice',
  'Kakaolu süt': 'Cocoa milk',
  'Üzüm': 'Grape',
  'Çam balı': 'Pine honey',
  'Kola': 'Cola',
  'Keçi sütlü': "Goat's milk",
  'Sıcak tahin helvası': 'Warm tahini halva',
  // Yardımcılar
  'Bandı boşalt': 'Clear belt',
  'Sütunları karıştır': 'Shuffle columns',
  'Sabrı durdur': 'Pause patience',
  'Fazla bant yeri': 'Extra belt slots',
  '+1 sütun': '+1 column',
  '+5 hamle': '+5 moves',
  // Temalar
  'Dükkân': 'Classic',
  'Gece': 'Night',
  'Sonbahar': 'Autumn',
  'Deniz': 'Sea',
  'Pamuk şeker': 'Cotton candy',
  'Kış': 'Winter',
  'Kışlık': 'Winter outfit',
  'Yazlık': 'Summer outfit',
  'Yeni kart!': 'New card!',
  'Alındı': 'Earned',
  'Kilitli': 'Locked',
  // Rozetler
  '0. bölümü bitir': 'Finish level 0',
  '100 müşteriye hizmet': 'Serve 100 customers',
  '1000 müşteriye hizmet': 'Serve 1000 customers',
  '10 bölüm 3 yıldız': '3 stars on 10 levels',
  '50 bölüm 3 yıldız': '3 stars on 50 levels',
  '5 bölüm üst üste': '5 wins in a row',
  '10 bölüm üst üste': '10 wins in a row',
  'Bir lokasyonda bütün yıldızlar': 'All stars in one area',
  '10 ürün aç': 'Unlock 10 products',
  'Bütün ürünleri aç': 'Unlock all products',
  '7 gün art arda': '7 days in a row',
  'Boşa top göndermeden bitir': 'Finish without wasting a scoop',
  // Sonsuz bölümler (tasarım belgesi 0.50; modun adı "Sürekli Mod", çalışma adı; Kemal, 17 Kasım)
  'Sürekli Mod': 'Endless Mode',
  'Aşama {0}': 'Stage {0}',
  'Sonraki lokasyon: Aşama {0}': 'Next location: Stage {0}',
  'Seri puanı': 'Run score',
  '{0} · seri bitti': '{0} · run over',
  'En iyi seri': 'Best run',
  'En iyi puan': 'Best score',
  '{0} aşama': '{0} stages',
  '{0} aşama · {1} puan': '{0} stages · {1} pts',
  "Kaybedince seri biter, Aşama 1'den yeniden başlar.": 'If you lose, the run ends and starts again from Stage 1.',
  "Seri biter, yeni seri Aşama 1'den başlar. 1 can gider.": 'The run ends and a new run starts from Stage 1. You lose 1 life.',
  "Seri biter, yeni seri Aşama 1'den başlar. Sınırsız canın var, can gitmez.": 'The run ends and a new run starts from Stage 1. You have unlimited lives, so no life is lost.',
  // Gizli deneme anahtarı (Kemal, 5 Aralık 2026; src/deneme.ts)
  'Sürüm': 'Version',
  '1.0': '1.0',
  'Deneme kodu': 'Test code',
  'Kodu girince bu telefonda bütün bölümler açılır.': 'Enter the code to unlock every level on this phone.',
  'Aç': 'Unlock',
  'Deneme modu açık': 'Test mode on',
  // Aylık tema ve etkinlik (Kemal, 5 Aralık 2026; tasarım belgesi 0.63). Özel günlerin adları gerçek takvimden ve künyeden.
  'Etkinlik': 'Event',
  'Etkinlik {0}/{1}': 'Event {0}/{1}',
  "Yılbaşı": "New Year's",
  "Sevgililer Günü": "Valentine's Day",
  "Dünya Kadınlar Günü": "Women's Day",
  "Ramazan Bayramı": "Eid al-Fitr",
  "23 Nisan": "Children's Day",
  "1 Mayıs": "May Day",
  "Hıdırellez": "Hıdırellez",
  "Anneler Günü": "Mother's Day",
  "Dirlik kulüp günü": "Dirlik club day",
  "19 Mayıs": "Youth and Sports Day",
  "Kurban Bayramı": "Eid al-Adha",
  "Babalar Günü": "Father's Day",
  "Kabotaj Bayramı": "Cabotage Day",
  "Zafer Bayramı": "Victory Day",
  "Bağ bozumu": "Grape harvest",
  "Cumhuriyet Bayramı": "Republic Day",
  "Zeytin hasadı": "Olive harvest",
  "Öğretmenler Günü": "Teachers' Day",
  "Sürek geleneği": "Sürek tradition",
  '{0} – {1} açık. Her bölümde bu ürün gelir.': 'Open {0} – {1}. This product comes in every level.',
  'Son bölümün ödülü': 'Reward for the last level',
  'Ödül alındı': 'Reward claimed',
  'Etkinlik tamam. Bölümleri yeniden oynayabilirsin.': 'Event complete. You can replay the levels.',
  'Yeni tema!': 'New theme!',
  "Mağaza → Temalar'dan seçebilirsin.": 'Pick it in Shop → Themes.',
  'Deneme tarihi': 'Test date',
  // Ayarlar ve Hakkında (çıkışa hazırlık, 8 Aralık 2026)
  'Müzik': 'Music',
  'Efekt sesi': 'Sound effects',
  "Web'de iPhone (Safari) titreşimi desteklemez.": "iPhone (Safari) does not support vibration on the web.",
  'Görünüm': 'Display',
  'Yazı boyu': 'Text size',
  'Normal': 'Normal',
  'Büyük': 'Large',
  'Animasyonları azalt': 'Reduce animations',
  'Sistem': 'System',
  'Hakkında': 'About',
  'Destek': 'Support',
  // Nasıl oynanır (mağaza hazırlığı, 8 Aralık 2026)
  'Nasıl oynanır': 'How to play',
  'Üstte müşteriler bekler. Her birinin balonunda istediği ürünler ve kaçar tane istediği görünür.': 'Customers wait at the top. Each speech bubble shows what they want and how many.',
  'Bir sütuna dokun: en üstteki top dönen banda gider. Sütuna sıradaki top gelir.': 'Tap a column: its top scoop goes onto the moving belt. The next scoop moves into the column.',
  'Bant döner; istediği top önünden geçen müşteri onu alır. Kimsenin istemediği top puan götürür.': 'The belt turns; a customer takes the scoop they want as it passes. A scoop nobody wants costs points.',
  "Bantta uzun kalan top bozulur ve kaybolur; geç alınan top yarım puan getirir. Bozulmayı Ayarlar'dan değiştirebilirsin.": 'A scoop left on the belt too long spoils and disappears; a late pick-up earns half points. You can change Spoiling in Settings.',
  'Bütün müşteriler karşılanınca bölüm biter. Yıldızlar puana, hamleye ve boşa giden topa göre gelir. Bant dolarsa ya da müşteriler beklemekten giderse bölüm kaybedilir ve 1 can gider.': 'Serve every customer to finish the level. Stars depend on score, moves and wasted scoops. If the belt fills up or customers leave after waiting too long, the level is lost and costs 1 life.',
};

// Etkinlik temalarının adları (Kemal, 5 Aralık 2026: önerilen adların hepsi; ayar dosyası takvim.etkinlikTemalari).
// Ayrı sözlükte: "19 Mayıs" hem özel günün hem temanın adı, İngilizceleri farklı (Youth and Sports Day / May 19).
const EN_ETKINLIK_TEMASI: Record<string, string> = {
  "Yıl Dönerken": "As the Year Turns",
  "İki Kaşık": "Two Spoons",
  "8 Mart": "March 8",
  "Bayram Tepsisi": "The Holiday Tray",
  "Bugün Çocukların": "The Day Is Theirs",
  "Emeğe Bir Çay": "A Tea for Labor",
  "Dilek Gecesi": "Night of Wishes",
  "Anneme Bir Dilim": "A Slice for Mom",
  "Birlik ve Dirlik": "Unity and Harmony",
  "19 Mayıs": "May 19",
  "Bayram Ziyareti": "The Holiday Visit",
  "Babama Bir Kahve": "A Coffee for Dad",
  "Liman Akşamı": "Harbor Evening",
  "30 Ağustos": "August 30",
  "Bağ Zamanı": "Vineyard Season",
  "29 Ekim": "October 29",
  "Zeytin Vakti": "Olive Season",
  "Öğretmenime": "For My Teacher",
  "Sürek Akşamı": "Sürek Evening",
};

// Etkinlik temasının adını seçili dile çevirir.
export function tTema(tr: string): string {
  return dil === 'en' ? EN_ETKINLIK_TEMASI[tr] ?? tr : tr;
}
