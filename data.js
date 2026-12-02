export const products = [
  { name: 'Kurma', ar: 'تَمْر', category: 'Makanan', price: 20 },
  { name: 'Roti', ar: 'خُبْز', category: 'Makanan', price: 5 },
  { name: 'Apel', ar: 'تُفَّاح', category: 'Makanan', price: 8 },
  { name: 'Teh', ar: 'شَاي', category: 'Minuman', price: 6 },
  { name: 'Air', ar: 'مَاء', category: 'Minuman', price: 3 },
  { name: 'Tas', ar: 'حَقِيبَة', category: 'Perlengkapan', price: 35 },
];

export const conversation = [
  ['buyer', 'السَّلَامُ عَلَيْكُمْ', 'Semoga keselamatan menyertai Anda.'],
  ['seller', 'وَعَلَيْكُمُ السَّلَامُ، تَفَضَّلْ', 'Semoga keselamatan juga menyertai Anda. Silakan.'],
  ['buyer', 'كَمْ سِعْرُ هَذَا؟', 'Berapa harga barang ini?'],
  ['seller', 'عِشْرُونَ رِيَالًا', 'Dua puluh riyal.'],
  ['buyer', 'هَلْ يُمْكِنُ تَخْفِيضُ السِّعْرِ؟', 'Bolehkah harganya dikurangi?'],
  ['seller', 'نَعَمْ، ثَمَانِيَةَ عَشَرَ رِيَالًا', 'Ya, delapan belas riyal.'],
  ['buyer', 'حَسَنًا، شُكْرًا', 'Baik, terima kasih.'],
];

export const dialects = [
  { name: 'Maghribi (Maroko)', phrase: 'بْشْحَال هَادَا؟', transliteration: 'Bshḥāl hāda?', meaning: 'Berapa harga ini?', fusha: 'كَمْ سِعْرُ هَذَا؟', word: 'دَابَا', translation: 'sekarang', lang: 'ar-MA', quiz: true },
  { name: 'Mesir', phrase: 'عَايِز أَشْرَب مَيَّه', transliteration: 'ʿĀyiz ashrab mayya', meaning: 'Saya ingin minum air.', fusha: 'أُرِيدُ أَنْ أَشْرَبَ مَاءً', word: 'دِلْوَقْتِي', translation: 'sekarang', lang: 'ar-EG', quiz: true },
  { name: 'Sudan', phrase: 'كَيْفِنَّك؟', transliteration: 'Kayfinnak?', meaning: 'Apa kabar?', fusha: 'كَيْفَ حَالُكَ؟', word: 'زُول', translation: 'orang', lang: 'ar-SD', quiz: true },
  { name: 'Syam', phrase: 'بِدِّي إِشْرَب مَيّ', transliteration: 'Biddī ishrab mayy', meaning: 'Saya ingin minum air.', fusha: 'أُرِيدُ أَنْ أَشْرَبَ مَاءً', word: 'هَلَّق', translation: 'sekarang', lang: 'ar-LB', quiz: true },
  { name: 'Irak', phrase: 'شْلُونَك؟', transliteration: 'Shlōnak?', meaning: 'Apa kabar?', fusha: 'كَيْفَ حَالُكَ؟', word: 'هَسَّه', translation: 'sekarang', lang: 'ar-IQ', quiz: true },
  { name: 'Teluk', phrase: 'أَبِي مَاي', transliteration: 'Abī māy', meaning: 'Saya mau air.', fusha: 'أُرِيدُ مَاءً', word: 'وَايِد', translation: 'banyak', lang: 'ar-KW', quiz: true },
  { name: 'Yaman', phrase: 'كَيْف حَالَك؟', transliteration: 'Kayf ḥālak?', meaning: 'Apa kabar?', fusha: 'كَيْفَ حَالُكَ؟', word: 'دَحِين', translation: 'sekarang (sebagian ragam)', lang: 'ar-YE' },
];
