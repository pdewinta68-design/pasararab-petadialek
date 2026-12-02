export type Dialect = {
  id: string;
  name: string;
  region: string;
  countries: string;
  color: string;
  greeting: string;
  transliteration: string;
  meaning: string;
  fusha: string;
  fushaMeaning: string;
  words: { arabic: string; latin: string; meaning: string }[];
  note: string;
};

export const dialects: Dialect[] = [
  {
    id: "egypt",
    name: "Dialek Mesir",
    region: "Afrika Utara",
    countries: "Mesir",
    color: "#e98b69",
    greeting: "إِزَّيَّك؟",
    transliteration: "Izzayyak?",
    meaning: "Apa kabar?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "إِزَّيَّك؟", latin: "izzayyak?", meaning: "Apa kabar?" },
      { arabic: "عَايِز", latin: "ʿāyiz", meaning: "Ingin / mau (laki-laki)" },
      { arabic: "كِدَه", latin: "kidah", meaning: "Begini / seperti ini" },
      { arabic: "مَيَّة", latin: "mayya", meaning: "Air" }
    ],
    note: "Dialek Mesir banyak dikenal melalui film, musik, dan serial televisi. Bentuk sapaan dapat berubah sesuai lawan bicara."
  },
  {
    id: "levant",
    name: "Dialek Syam",
    region: "Levant",
    countries: "Suriah, Lebanon, Palestina, Yordania",
    color: "#79a8bd",
    greeting: "كِيفَك؟",
    transliteration: "Kīfak?",
    meaning: "Apa kabar?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "كِيفَك؟", latin: "kīfak?", meaning: "Apa kabar?" },
      { arabic: "شُو", latin: "shū", meaning: "Apa" },
      { arabic: "هَلَّق", latin: "hallaʾ", meaning: "Sekarang" },
      { arabic: "مْنِيح", latin: "mnīḥ", meaning: "Baik" }
    ],
    note: "Dialek Syam digunakan di kawasan Levant. Pengucapan dan beberapa kosakata dapat berbeda antara kota dan negara."
  },
  {
    id: "gulf",
    name: "Dialek Teluk",
    region: "Semenanjung Arab",
    countries: "Arab Saudi bagian timur, Kuwait, Bahrain, Qatar, UEA",
    color: "#8e9bce",
    greeting: "شْلُونَك؟",
    transliteration: "Shlōnak?",
    meaning: "Apa kabar?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "شْلُونَك؟", latin: "shlōnak?", meaning: "Apa kabar?" },
      { arabic: "وَيْن", latin: "wēn", meaning: "Di mana" },
      { arabic: "أَبْشِر", latin: "abshir", meaning: "Siap / tentu" },
      { arabic: "زَيْن", latin: "zēn", meaning: "Bagus / baik" }
    ],
    note: "Dialek Teluk mencakup sejumlah ragam di negara-negara sekitar Teluk. Pilihan kata tidak selalu seragam di setiap negara."
  },
  {
    id: "yemen",
    name: "Dialek Yaman",
    region: "Semenanjung Arab Selatan",
    countries: "Yaman",
    color: "#cf9077",
    greeting: "أَيْش حَالَك؟",
    transliteration: "Aish ḥālak?",
    meaning: "Bagaimana kabarmu?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "أَيْش", latin: "aish", meaning: "Apa" },
      { arabic: "دَحِين", latin: "daḥīn", meaning: "Sekarang (varian regional)" },
      { arabic: "مَرَّة", latin: "marrah", meaning: "Sangat / sekali" },
      { arabic: "خَيْر", latin: "khayr", meaning: "Baik / kebaikan" }
    ],
    note: "Dialek Yaman memiliki banyak variasi lokal. Contoh ini bersifat pengantar dan tidak mewakili seluruh ragam tutur di Yaman."
  },
  {
    id: "maghreb",
    name: "Dialek Maghribi",
    region: "Maghrib",
    countries: "Maroko, Aljazair, Tunisia",
    color: "#d6ad52",
    greeting: "لَابَاس؟",
    transliteration: "Labās?",
    meaning: "Apa kabar? / Baik-baik saja?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "لَابَاس؟", latin: "labās?", meaning: "Apa kabar?" },
      { arabic: "بْزَّاف", latin: "bzzāf", meaning: "Banyak / sangat" },
      { arabic: "دَرْوَك", latin: "dərwak", meaning: "Sekarang (varian regional)" },
      { arabic: "وَاش", latin: "wāsh", meaning: "Apa / apakah (varian regional)" }
    ],
    note: "Ragam Maghribi memiliki pengaruh bahasa Amazigh dan bahasa lain. Kosakata serta pelafalan dapat berbeda cukup jauh antarwilayah."
  },
  {
    id: "iraq",
    name: "Dialek Irak",
    region: "Mesopotamia",
    countries: "Irak",
    color: "#79a889",
    greeting: "شْلَوْنَك؟",
    transliteration: "Shlōnak?",
    meaning: "Apa kabar?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "شْلَوْنَك؟", latin: "shlōnak?", meaning: "Apa kabar?" },
      { arabic: "شِنُو", latin: "shinū", meaning: "Apa" },
      { arabic: "هَسَّه", latin: "hassa", meaning: "Sekarang" },
      { arabic: "هَوَايَة", latin: "hawāya", meaning: "Banyak" }
    ],
    note: "Dialek Irak memiliki beberapa variasi, termasuk ragam Baghdad dan ragam wilayah utara maupun selatan."
  },
  {
    id: "sudan",
    name: "Dialek Sudan",
    region: "Lembah Nil",
    countries: "Sudan",
    color: "#72b5a5",
    greeting: "كِيفِنَك؟",
    transliteration: "Kēfennak?",
    meaning: "Apa kabar?",
    fusha: "كَيْفَ حَالُكَ؟",
    fushaMeaning: "Bagaimana kabarmu?",
    words: [
      { arabic: "كِيفِنَك؟", latin: "kēfennak?", meaning: "Apa kabar?" },
      { arabic: "زُول", latin: "zōl", meaning: "Orang" },
      { arabic: "كَدَا", latin: "kadā", meaning: "Begini / seperti ini" },
      { arabic: "شَدِيد", latin: "shadīd", meaning: "Sangat / sekali" }
    ],
    note: "Dialek Sudan memiliki ciri khas tersendiri dan beragam menurut wilayah serta komunitas penuturnya."
  }
];

export const products = [
  { id: "apple", name: "Apel", arabic: "تُفَّاح", latin: "tuffāḥ", price: 5, emoji: "🍎", category: "Buah" },
  { id: "banana", name: "Pisang", arabic: "مَوْز", latin: "mawz", price: 4, emoji: "🍌", category: "Buah" },
  { id: "orange", name: "Jeruk", arabic: "بُرْتُقَال", latin: "burtuqāl", price: 6, emoji: "🍊", category: "Buah" },
  { id: "dates", name: "Kurma", arabic: "تَمْر", latin: "tamr", price: 8, emoji: "🫒", category: "Buah" },
  { id: "tomato", name: "Tomat", arabic: "طَمَاطِم", latin: "ṭamāṭim", price: 3, emoji: "🍅", category: "Sayur" },
  { id: "cucumber", name: "Mentimun", arabic: "خِيَار", latin: "khiyār", price: 3, emoji: "🥒", category: "Sayur" },
  { id: "bread", name: "Roti", arabic: "خُبْز", latin: "khubz", price: 2, emoji: "🥖", category: "Makanan" },
  { id: "cheese", name: "Keju", arabic: "جُبْن", latin: "jubn", price: 7, emoji: "🧀", category: "Makanan" },
  { id: "juice", name: "Jus", arabic: "عَصِير", latin: "ʿaṣīr", price: 5, emoji: "🧃", category: "Minuman" }
];

export const dialectQuiz = [
  { phrase: "إِزَّيَّك؟", answer: "egypt", options: ["Mesir", "Syam", "Teluk", "Maghribi"] },
  { phrase: "لَابَاس؟", answer: "maghreb", options: ["Irak", "Maghribi", "Sudan", "Mesir"] },
  { phrase: "كِيفَك؟", answer: "levant", options: ["Syam", "Teluk", "Mesir", "Irak"] },
  { phrase: "شْلُونَك؟", answer: "gulf", options: ["Sudan", "Maghribi", "Teluk", "Syam"] },
  { phrase: "شِنُو؟", answer: "iraq", options: ["Mesir", "Irak", "Syam", "Maghribi"] },
  { phrase: "زُول", answer: "sudan", options: ["Teluk", "Sudan", "Mesir", "Irak"] },
  { phrase: "أَيْش حَالَك؟", answer: "yemen", options: ["Yaman", "Mesir", "Syam", "Irak"] }
];

export const dialectNameById: Record<string, string> = {
  egypt: "Mesir",
  levant: "Syam",
  gulf: "Teluk",
  maghreb: "Maghribi",
  iraq: "Irak",
  sudan: "Sudan",
  yemen: "Yaman"
};