// Word bank and helper utility for FennecType

export const WORD_BANK_EN = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on", "with",
  "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her",
  "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up",
  "out", "if", "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time",
  "no", "just", "him", "know", "take", "people", "into", "year", "your", "good", "some", "could",
  "them", "see", "other", "than", "then", "now", "look", "only", "come", "its", "over", "think",
  "also", "back", "after", "use", "two", "how", "our", "work", "first", "well", "way", "even",
  "new", "want", "because", "any", "these", "give", "day", "most", "us", "problem", "well", "present",
  "feel", "during", "home", "see", "after", "again", "world", "change", "child", "group", "off",
  "seem", "state", "follow", "hold", "write", "govern", "general", "sentence", "thought", "increase"
];

export const WORD_BANK_ID = [
  "yang", "di", "dan", "itu", "untuk", "dengan", "ada", "saya", "ini", "dari", "tidak", "akan",
  "bahwa", "bisa", "juga", "telah", "pada", "sebagai", "mereka", "karena", "sangat", "jika", "lebih",
  "dia", "kami", "ke", "tetapi", "oleh", "atau", "para", "saat", "harus", "sudah", "adalah", "kita",
  "baru", "satu", "orang", "dapat", "tersebut", "ia", "sedang", "dengan", "maka", "membuat", "biasa",
  "kembali", "banyak", "lain", "luar", "saja", "hari", "tentang", "setelah", "kata", "begitu", "baik",
  "dalam", "semua", "kepala", "tahu", "seperti", "belum", "menurut", "beberapa", "masalah", "sekarang",
  "waktu", "dunia", "anak", "kerja", "pikir", "tulis", "negara", "perubahan", "tangan", "keluarga"
];

export const QUOTES_EN = [
  "The search for truth is more precious than its possession.",
  "A calm mind brings inner strength and self-confidence, so that is very important.",
  "Simple things are indeed the most precious things in life and we must cherish them.",
  "The only limit to our realization of tomorrow will be our doubts of today.",
  "What you do today can improve all your tomorrows, so keep moving forward.",
  "Failure is simply the opportunity to begin again, this time more intelligently.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "In the middle of every difficulty lies a beautiful opportunity to build something grand.",
  "Act as if what you do makes a difference. It does solve many problems in life.",
  "Quiet minds cannot be perplexed or frightened, but go on in fortune or misfortune."
];

export const QUOTES_ID = [
  "Masa depan adalah milik mereka yang percaya pada keindahan impian mereka.",
  "Pikiran yang tenang membawa kekuatan batin dan rasa percaya diri yang tinggi.",
  "Hal-hal sederhana adalah hal yang paling berharga dalam hidup ini dan harus dijaga.",
  "Satu-satunya batasan untuk realisasi esok hari adalah keraguan kita hari ini.",
  "Perjalanan seribu mil harus selalu dimulai dengan satu langkah terkontrol.",
  "Kegagalan hanyalah kesempatan untuk memulai lagi dengan cara yang lebih cerdas.",
  "Kesuksesan bukanlah akhir, kegagalan tidak fatal: keberanian untuk berlanjutlah yang utama.",
  "Di tengah setiap kesulitan atau kegelapan selalu terdapat peluang indah yang menanti.",
  "Bertindaklah seolah apa yang Anda lakukan membuat perubahan besar bagi seluruh dunia.",
  "Pikiran yang sunyi tidak dapat dibingungkan oleh keraguan dan badai yang datang silih berganti."
];

// Helper to generate a typing prompt based on active modifiers and length
export function generateTypingPrompt(options: {
  language: "english" | "indonesian";
  mode: "words" | "time" | "quote" | "zen";
  length: number; // e.g., 10, 25, 50, 100
  punctuation: boolean;
  numbers: boolean;
}): string {
  const isEn = options.language === "english";
  
  if (options.mode === "quote") {
    const list = isEn ? QUOTES_EN : QUOTES_ID;
    const idx = Math.floor(Math.random() * list.length);
    return list[idx];
  }

  const wordBank = isEn ? WORD_BANK_EN : WORD_BANK_ID;
  // Generate sufficient words for time mode to prevent wrapping issues (simulate unlimited text)
  // 5 words per second = max 300 WPM achievable without running out
  const count = options.mode === "time" ? Math.max(100, options.length * 5) : options.length; 

  let selectedWords: string[] = [];
  for (let i = 0; i < count; i++) {
    let word = wordBank[Math.floor(Math.random() * wordBank.length)];
    
    // Handle number injection modifier
    if (options.numbers && Math.random() < 0.15) {
      if (Math.random() < 0.5) {
        word = Math.floor(Math.random() * 100).toString();
      } else {
        word = (1970 + Math.floor(Math.random() * 60)).toString();
      }
    }

    // Handle punctuation injection modifier
    if (options.punctuation) {
      const rand = Math.random();
      if (rand < 0.08) {
        word = word + ",";
      } else if (rand < 0.12) {
        word = word + ".";
      } else if (rand < 0.14) {
        word = `"${word}"`;
      } else if (rand < 0.16) {
        word = word + "?";
      } else if (i === 0 || rand < 0.05) {
        // Capitalize some words
        word = word.charAt(0).toUpperCase() + word.slice(1);
      }
    }

    selectedWords.push(word);
  }

  return selectedWords.join(" ");
}
