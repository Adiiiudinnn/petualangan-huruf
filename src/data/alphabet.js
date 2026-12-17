export const VOWELS = ["A", "I", "U", "E", "O"];

export const ALPHABET = [
  { letter: "A", word: "Apel", syllables: ["A", "pel"], emoji: "🍎", accent: "#ff6b6b" },
  { letter: "B", word: "Bola", syllables: ["Bo", "la"], emoji: "⚽", accent: "#4dabf7" },
  { letter: "C", word: "Cicak", syllables: ["Ci", "cak"], emoji: "🦎", accent: "#51cf66" },
  { letter: "D", word: "Domba", syllables: ["Dom", "ba"], emoji: "🐑", accent: "#ff922b" },
  { letter: "E", word: "Es krim", syllables: ["Es", "krim"], emoji: "🍦", accent: "#f06595" },
  { letter: "F", word: "Foto", syllables: ["Fo", "to"], emoji: "📷", accent: "#845ef7" },
  { letter: "G", word: "Gajah", syllables: ["Ga", "jah"], emoji: "🐘", accent: "#5c7cfa" },
  { letter: "H", word: "Harimau", syllables: ["Ha", "ri", "mau"], emoji: "🐯", accent: "#ff922b" },
  { letter: "I", word: "Ikan", syllables: ["I", "kan"], emoji: "🐟", accent: "#22b8cf" },
  { letter: "J", word: "Jeruk", syllables: ["Je", "ruk"], emoji: "🍊", accent: "#ff922b" },
  { letter: "K", word: "Kucing", syllables: ["Ku", "cing"], emoji: "🐱", accent: "#fcc419" },
  { letter: "L", word: "Lebah", syllables: ["Le", "bah"], emoji: "🐝", accent: "#fab005" },
  { letter: "M", word: "Mobil", syllables: ["Mo", "bil"], emoji: "🚗", accent: "#ff6b6b" },
  { letter: "N", word: "Nanas", syllables: ["Na", "nas"], emoji: "🍍", accent: "#fcc419" },
  { letter: "O", word: "Obor", syllables: ["O", "bor"], emoji: "🔦", accent: "#ff922b" },
  { letter: "P", word: "Pisang", syllables: ["Pi", "sang"], emoji: "🍌", accent: "#fcc419" },
  { letter: "Q", word: "Quran", syllables: ["Qu", "ran"], emoji: "📖", accent: "#20c997" },
  { letter: "R", word: "Rumah", syllables: ["Ru", "mah"], emoji: "🏠", accent: "#845ef7" },
  { letter: "S", word: "Sapi", syllables: ["Sa", "pi"], emoji: "🐮", accent: "#5c7cfa" },
  { letter: "T", word: "Topi", syllables: ["To", "pi"], emoji: "🧢", accent: "#339af0" },
  { letter: "U", word: "Ular", syllables: ["U", "lar"], emoji: "🐍", accent: "#51cf66" },
  { letter: "V", word: "Vas", syllables: ["Vas"], emoji: "🏺", accent: "#ff8787" },
  { letter: "W", word: "Wortel", syllables: ["Wor", "tel"], emoji: "🥕", accent: "#ff922b" },
  { letter: "X", word: "Xilofon", syllables: ["Xi", "lo", "fon"], emoji: "🎼", accent: "#cc5de8" },
  { letter: "Y", word: "Yoyo", syllables: ["Yo", "yo"], emoji: "🪀", accent: "#f06595" },
  { letter: "Z", word: "Zebra", syllables: ["Zeb", "ra"], emoji: "🦓", accent: "#66789c" }
].map((item) => ({
  ...item,
  isVowel: VOWELS.includes(item.letter)
}));

export const SPELL_WORDS = [
  { word: "APEL", label: "Apel", emoji: "🍎", hint: "Buah berwarna merah manis" },
  { word: "BOLA", label: "Bola", emoji: "⚽", hint: "Bulat dan seru untuk ditendang" },
  { word: "IKAN", label: "Ikan", emoji: "🐟", hint: "Berenang bebas di dalam air" },
  { word: "SAPI", label: "Sapi", emoji: "🐮", hint: "Hewan penghasil susu segar" },
  { word: "TOPI", label: "Topi", emoji: "🧢", hint: "Dipakai di kepala saat panas" },
  { word: "ULAR", label: "Ular", emoji: "🐍", hint: "Hewan panjang yang melata" },
  { word: "OBOR", label: "Obor", emoji: "🔦", hint: "Alat penerang saat gelap" },
  { word: "FOTO", label: "Foto", emoji: "📷", hint: "Gambar kenangan dari kamera" },
  { word: "YOYO", label: "Yoyo", emoji: "🪀", hint: "Mainan tali yang naik turun" },
  { word: "ROTI", label: "Roti", emoji: "🍞", hint: "Makanan lembut untuk sarapan" },
  { word: "BUKU", label: "Buku", emoji: "📚", hint: "Tempat membaca cerita seru" },
  { word: "MATA", label: "Mata", emoji: "👀", hint: "Bagian tubuh untuk melihat" },
  { word: "BAJU", label: "Baju", emoji: "👕", hint: "Pakaian yang kita kenakan" },
  { word: "KUDA", label: "Kuda", emoji: "🐴", hint: "Hewan yang berlari kencang" },
  { word: "RUSA", label: "Rusa", emoji: "🦌", hint: "Hewan bertanduk cabang indah" }
];

export const GAMES = [
  {
    id: "alphabet",
    icon: "🔤",
    title: "Kenalan Huruf",
    description: "Belajar huruf A–Z, suku kata, & suara",
    color: "purple",
    badge: "Belajar"
  },
  {
    id: "vowel",
    icon: "🎯",
    title: "Vokal & Konsonan",
    description: "Bedakan huruf vokal dan konsonan",
    color: "pink",
    badge: "Kuis 10 Soal"
  },
  {
    id: "match",
    icon: "🧩",
    title: "Pasangkan Huruf",
    description: "Cocokkan huruf besar dengan kecil",
    color: "yellow",
    badge: "Kuis 10 Soal"
  },
  {
    id: "object",
    icon: "🎁",
    title: "Tebak Benda",
    description: "Tebak nama benda dari gambar lucu",
    color: "green",
    badge: "Kuis 10 Soal"
  },
  {
    id: "listen",
    icon: "🎧",
    title: "Tebak Suara",
    description: "Dengar suaranya dan pilih hurufnya",
    color: "blue",
    badge: "Audio"
  },
  {
    id: "spell",
    icon: "🪄",
    title: "Susun Kata",
    description: "Rangkai huruf menjadi kata benda",
    color: "orange",
    badge: "Rangkai 8 Kata"
  }
];

export const BADGES = [
  {
    id: "explorer",
    icon: "🗺️",
    title: "Penjelajah Huruf",
    description: "Mengenal minimal 10 huruf di Kenalan Huruf"
  },
  {
    id: "master_az",
    icon: "👑",
    title: "Sahabat Alfabet",
    description: "Mengenal seluruh 26 huruf A sampai Z"
  },
  {
    id: "vowel_star",
    icon: "🎯",
    title: "Juara Vokal",
    description: "Raih minimal 8 bintang di Vokal & Konsonan"
  },
  {
    id: "match_pro",
    icon: "🧩",
    title: "Jagoan Pasangan",
    description: "Raih minimal 8 bintang di Pasangkan Huruf"
  },
  {
    id: "object_detective",
    icon: "🔍",
    title: "Detektif Benda",
    description: "Raih minimal 8 bintang di Tebak Benda"
  },
  {
    id: "sound_hero",
    icon: "🎧",
    title: "Pendengar Hebat",
    description: "Raih minimal 8 bintang di Tebak Suara"
  },
  {
    id: "word_wizard",
    icon: "🪄",
    title: "Perangkai Kata",
    description: "Raih minimal 6 bintang di Susun Kata"
  },
  {
    id: "star_collector",
    icon: "🌟",
    title: "Kolektor Bintang",
    description: "Kumpulkan total 50 bintang dari semua permainan"
  }
];

export function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
