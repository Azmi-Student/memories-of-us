import type {
  HeroNoteData,
  HeroPhoto,
  LoveLetterData,
  MemoryItem,
  SoundtrackConfig,
} from "@/types/memory";

export const ANNIVERSARY_DATE = "2026-07-28";

export const HERO_NOTE: HeroNoteData = {
  quote: "collecting little moments that make life beautiful.",
  location: "Lokasi favorit kita [placeholder]",
  marginNote: "this makes me happy",
};

export const HERO_PHOTOS: HeroPhoto[] = [
  {
    id: "hero-1",
    imageUrl: "/images/hero-1.svg",
    alt: "Placeholder foto utama 1 di kolase hero",
    caption: "favorite moment",
    rotation: "-rotate-1",
    decoration: "washi-plain",
  },
  {
    id: "hero-2",
    imageUrl: "/images/hero-2.svg",
    alt: "Placeholder foto utama 2 di kolase hero",
    caption: "good days",
    rotation: "-rotate-3",
    decoration: "washi-plaid",
  },
  {
    id: "hero-3",
    imageUrl: "/images/hero-3.svg",
    alt: "Placeholder foto utama 3 di kolase hero",
    caption: "beautiful skies",
    rotation: "rotate-2",
    decoration: "push-pin",
  },
];

export const LITTLE_THINGS: string[] = [
  "good vibes",
  "late night talks",
  "random photos",
  "endless laughs",
  "you & me",
];

export const MEMORIES: MemoryItem[] = [
  {
    id: "m1",
    month: 1,
    title: "Bulan Pertama",
    caption: "good days",
    date: "2026-08-28",
    location: "Lokasi bulan 1 [placeholder]",
    imageUrl: "/images/month-1.svg",
    alt: "Placeholder foto kenangan bulan 1",
    story:
      "Placeholder cerita bulan pertama. Ganti teks ini dengan kenangan asli tentang tempat, obrolan, atau hal kecil yang paling berkesan di bulan pertama.",
    rotation: "-rotate-2",
    decoration: "washi-plaid",
  },
  {
    id: "m2",
    month: 2,
    title: "Bulan Kedua",
    caption: "favorite moment",
    date: "2026-09-28",
    location: "Lokasi bulan 2 [placeholder]",
    imageUrl: "/images/month-2.svg",
    alt: "Placeholder foto kenangan bulan 2",
    story:
      "Placeholder cerita bulan kedua. Kamu bisa menulis singkat bagaimana momen di foto ini terjadi dan kenapa terasa spesial.",
    rotation: "rotate-2",
    decoration: "push-pin",
  },
  {
    id: "m3",
    month: 3,
    title: "Bulan Ketiga",
    caption: "tiny adventures",
    date: "2026-10-28",
    location: "Lokasi bulan 3 [placeholder]",
    imageUrl: "/images/month-3.svg",
    alt: "Placeholder foto kenangan bulan 3",
    story:
      "Placeholder cerita bulan ketiga. Tambahkan detail kecil seperti makanan yang dipesan, lagu yang diputar, atau tawa hari itu.",
    rotation: "-rotate-1",
    decoration: "washi-plain",
  },
  {
    id: "m4",
    month: 4,
    title: "Bulan Keempat",
    caption: "quiet evenings",
    date: "2026-11-28",
    location: "Lokasi bulan 4 [placeholder]",
    imageUrl: "/images/month-4.svg",
    alt: "Placeholder foto kenangan bulan 4",
    story:
      "Placeholder cerita bulan keempat. Simpan potongan cerita yang nanti seru dibaca ulang saat membuka album ini.",
    rotation: "rotate-1",
    decoration: "washi-plaid",
  },
  {
    id: "m5",
    month: 5,
    title: "Bulan Kelima",
    caption: "still my favorite",
    date: "2026-12-28",
    location: "Lokasi bulan 5 [placeholder]",
    imageUrl: "/images/month-5.svg",
    alt: "Placeholder foto kenangan bulan 5",
    story:
      "Placeholder cerita bulan kelima. Bulan berjalan siap diisi foto dan cerita baru langsung di data/memories.ts.",
    rotation: "-rotate-2",
    decoration: "push-pin",
  },
];

export const LOVE_LETTER: LoveLetterData = {
  title: "A Little Note For You",
  updatedAt: "2026-12-25",
  salutation: "Untuk kamu,",
  paragraphs: [
    "Ini adalah teks contoh (placeholder) untuk surat kecil yang bisa diperbarui kapan saja di data/memories.ts.",
    "Tulis pesan yang sederhana, jujur, dan hangat tentang hal-hal kecil yang ingin kamu simpan di halaman ini.",
    "Setiap bulan berikutnya, kamu tinggal menambahkan foto baru ke public/images/ dan satu entri baru di daftar MEMORIES.",
  ],
  closing: "Dengan hangat,",
  signature: "[Nama kamu]",
};

export const SOUNDTRACK: SoundtrackConfig | null = {
  type: "local",
  title: "Love Me Harder x We Don't Talk Anymore",
  artist: "TikTok Remix",
  src: "/audio/our-song.mp3",
};
