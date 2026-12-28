import type {
  FirstBouquetData,
  HeroNoteData,
  HeroPhoto,
  JournalPhoto,
  LoveLetterData,
  MemoryItem,
  SoundtrackConfig,
  TicketPhoto,
} from "@/types/memory";

export const ANNIVERSARY_DATE = "2026-07-28";

export const HERO_NOTE: HeroNoteData = {
  quote:
    "Hal-hal kecil yang pelan-pelan jadi bagian terbaik dari hari kita.",
  location: "Mie Gacoan",
};

export const TICKET_PHOTOS: TicketPhoto[] = [
  {
    id: "ticket-1",
    imageUrl: "/images/ticket-1.webp",
    alt: "Foto pertama kali bertemu dan hari jadian di Mie Gacoan",
    caption: "28.07.26",
  },
  {
    id: "ticket-2",
    imageUrl: "/images/ticket-2.webp",
    alt: "Foto mie, dimsum, dan minuman berdua di Mie Gacoan",
    caption: "makan berdua",
  },
];

export const JOURNAL_EXTRA_PHOTOS: JournalPhoto[] = Array.from(
  { length: 15 },
  (_, index) => {
    const num = String(index + 1).padStart(2, "0");
    return {
      id: `extra-${num}`,
      imageUrl: `/images/journal/extra-${num}.webp`,
      alt: `Foto tambahan di halaman buku kenangan ${num}`,
      caption: num,
    };
  }
);

export const HERO_PHOTOS: HeroPhoto[] = [
  {
    id: "hero-1",
    imageUrl: "/images/hero-1.webp",
    alt: "Foto dua pergelangan tangan dengan gelang bintang biru dan pink pastel",
    caption: "Momen utama",
    rotation: "rotate-1",
    decoration: "washi-plain",
  },
];

export const LITTLE_THINGS: string[] = [
  "Ayang",
  "Call",
  "Peluk",
  "Bobo",
  "Tium",
  "I love you",
];

export const MEMORIES: MemoryItem[] = [
  { id: "k01", title: "Momen 01", date: "2026-06-07", imageUrl: "/images/kisah/kisah-01.webp", alt: "Foto kenangan 7 Juni 2026", width: 540, height: 960 },
  { id: "k02", title: "Momen 02", date: "2026-06-07", imageUrl: "/images/kisah/kisah-02.webp", alt: "Foto kenangan 7 Juni 2026", width: 960, height: 540 },
  { id: "k03", title: "Momen 03", date: "2026-06-08", imageUrl: "/images/kisah/kisah-03.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960, featuredSlot: 0 },
  { id: "k04", title: "Momen 04", date: "2026-06-08", imageUrl: "/images/kisah/kisah-04.webp", alt: "Foto kenangan 8 Juni 2026", width: 960, height: 540 },
  { id: "k05", title: "Momen 05", date: "2026-06-08", imageUrl: "/images/kisah/kisah-05.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k06", title: "Momen 06", date: "2026-06-08", imageUrl: "/images/kisah/kisah-06.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k07", title: "Momen 07", date: "2026-06-08", imageUrl: "/images/kisah/kisah-07.webp", alt: "Foto kenangan 8 Juni 2026", width: 960, height: 540 },
  { id: "k08", title: "Momen 08", date: "2026-06-08", imageUrl: "/images/kisah/kisah-08.webp", alt: "Foto kenangan 8 Juni 2026", width: 960, height: 540 },
  { id: "k09", title: "Momen 09", date: "2026-06-08", imageUrl: "/images/kisah/kisah-09.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k10", title: "Momen 10", date: "2026-06-08", imageUrl: "/images/kisah/kisah-10.webp", alt: "Foto kenangan 8 Juni 2026", width: 718, height: 960 },
  { id: "k11", title: "Momen 11", date: "2026-06-08", imageUrl: "/images/kisah/kisah-11.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k12", title: "Momen 12", date: "2026-06-08", imageUrl: "/images/kisah/kisah-12.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960, featuredSlot: 1 },
  { id: "k13", title: "Momen 13", date: "2026-06-08", imageUrl: "/images/kisah/kisah-13.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k14", title: "Momen 14", date: "2026-06-08", imageUrl: "/images/kisah/kisah-14.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k15", title: "Momen 15", date: "2026-06-08", imageUrl: "/images/kisah/kisah-15.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k16", title: "Momen 16", date: "2026-06-08", imageUrl: "/images/kisah/kisah-16.webp", alt: "Foto kenangan 8 Juni 2026", width: 540, height: 960 },
  { id: "k17", title: "Momen 17", date: "2026-06-20", imageUrl: "/images/kisah/kisah-17.webp", alt: "Foto kenangan 20 Juni 2026", width: 960, height: 540 },
  { id: "k18", title: "Momen 18", date: "2026-06-22", imageUrl: "/images/kisah/kisah-18.webp", alt: "Foto kenangan 22 Juni 2026", width: 540, height: 960 },
  { id: "k19", title: "Momen 19", date: "2026-07-07", imageUrl: "/images/kisah/kisah-19.webp", alt: "Foto kenangan 7 Juli 2026", width: 540, height: 960 },
  { id: "k20", title: "Momen 20", date: "2026-07-14", imageUrl: "/images/kisah/kisah-20.webp", alt: "Foto kenangan 14 Juli 2026", width: 960, height: 540, featuredSlot: 2 },
  { id: "k21", title: "Momen 21", date: "2026-07-14", imageUrl: "/images/kisah/kisah-21.webp", alt: "Foto kenangan 14 Juli 2026", width: 540, height: 960 },
  { id: "k22", title: "Momen 22", date: "2026-08-26", imageUrl: "/images/kisah/kisah-22.webp", alt: "Foto kenangan 26 Agustus 2026", width: 540, height: 960 },
  { id: "k23", title: "Momen 23", date: "2026-08-26", imageUrl: "/images/kisah/kisah-23.webp", alt: "Foto kenangan 26 Agustus 2026", width: 540, height: 960, featuredSlot: 3 },
  { id: "k24", title: "Momen 24", date: "2026-08-26", imageUrl: "/images/kisah/kisah-24.webp", alt: "Foto kenangan 26 Agustus 2026", width: 540, height: 960 },
  { id: "k25", title: "Momen 25", date: "2026-08-26", imageUrl: "/images/kisah/kisah-25.webp", alt: "Foto kenangan 26 Agustus 2026", width: 540, height: 960 },
  { id: "k26", title: "Momen 26", date: "2026-09-15", imageUrl: "/images/kisah/kisah-26.webp", alt: "Foto kenangan 15 September 2026", width: 960, height: 540 },
  { id: "k27", title: "Momen 27", date: "2026-09-15", imageUrl: "/images/kisah/kisah-27.webp", alt: "Foto kenangan 15 September 2026", width: 960, height: 540 },
  { id: "k28", title: "Momen 28", date: "2026-09-15", imageUrl: "/images/kisah/kisah-28.webp", alt: "Foto kenangan 15 September 2026", width: 960, height: 540 },
  { id: "k29", title: "Momen 29", date: "2026-09-15", imageUrl: "/images/kisah/kisah-29.webp", alt: "Foto kenangan 15 September 2026", width: 960, height: 540 },
  { id: "k30", title: "Momen 30", date: "2026-09-26", imageUrl: "/images/kisah/kisah-30.webp", alt: "Foto kenangan 26 September 2026", width: 720, height: 960 },
  { id: "k31", title: "Momen 31", date: "2026-09-26", imageUrl: "/images/kisah/kisah-31.webp", alt: "Foto kenangan 26 September 2026", width: 540, height: 960 },
  { id: "k32", title: "Momen 32", date: "2026-10-13", imageUrl: "/images/kisah/kisah-32.webp", alt: "Foto kenangan 13 Oktober 2026", width: 720, height: 960, featuredSlot: 4 },
  { id: "k33", title: "Momen 33", date: "2026-10-13", imageUrl: "/images/kisah/kisah-33.webp", alt: "Foto kenangan 13 Oktober 2026", width: 720, height: 960 },
  { id: "k34", title: "Momen 34", date: "2026-11-07", imageUrl: "/images/kisah/kisah-34.webp", alt: "Foto kenangan 7 November 2026", width: 540, height: 960 },
  { id: "k35", title: "Momen 35", date: "2026-11-07", imageUrl: "/images/kisah/kisah-35.webp", alt: "Foto kenangan 7 November 2026", width: 540, height: 960 },
  { id: "k36", title: "Momen 36", date: "2026-11-26", imageUrl: "/images/kisah/kisah-36.webp", alt: "Foto kenangan 26 November 2026", width: 540, height: 960 },
  { id: "k37", title: "Momen 37", date: "2026-11-26", imageUrl: "/images/kisah/kisah-37.webp", alt: "Foto kenangan 26 November 2026", width: 540, height: 960 },
  { id: "k38", title: "Momen 38", date: "2026-12-01", imageUrl: "/images/kisah/kisah-38.webp", alt: "Foto kenangan 1 Desember 2026", width: 541, height: 960 },
  { id: "k39", title: "Momen 39", date: "2026-12-20", imageUrl: "/images/kisah/kisah-39.webp", alt: "Foto kenangan 20 Desember 2026", width: 540, height: 960 },
  { id: "k40", title: "Momen 40", date: "2026-12-26", imageUrl: "/images/kisah/kisah-40.webp", alt: "Foto kenangan 26 Desember 2026", width: 540, height: 960, featuredSlot: 5 },
  { id: "k41", title: "Momen 41", date: "2026-12-26", imageUrl: "/images/kisah/kisah-41.webp", alt: "Foto kenangan 26 Desember 2026", width: 960, height: 540 },
];

export const FIRST_BOUQUET: FirstBouquetData = {
  title: "Bunga Pemberian Pertama",
  imageUrl: "/images/first-bouquet.webp",
  alt: "Buket mawar biru pemberian pertama di bawah cahaya matahari sore",
  replyLabel: "Untukmu, sayang,",
  replyParagraphs: [
    "Maaf ya sayang, aku telat ngasih bunganya. Harusnya aku yang serahin langsung ke kamu kemarin, bukan cuma dikirim dari jauh seperti ini.",
    "Semoga kamu suka dengan bunganya ya.",
  ],
  replyClosing: "I love you",
};

export const LOVE_LETTER: LoveLetterData = {
  title: "Catatan Kecil Untukmu",
  updatedAt: "2026-12-28",
  salutation: "Untuk sayangku,",
  salutationPrefix: "Untuk",
  petNames: [
    "sayangku",
    "cintaku",
    "cantikku",
    "manisku",
    "bidadariku",
    "masa depanku",
    "istriku",
    "kekasihku",
    "duniaku",
    "tuan putri",
    "my princess",
    "kanjeng ratu",
    "yang lucu, gemes, dan imut",
  ],
  paragraphs: [
    "Ga kerasa perjalanan kita sudah sampai sejauh ini. Terima kasih sudah hadir di hidup aku, selalu ada di samping aku, dan menerima aku apa adanya dengan segala kekuranganku. Aku bersyukur banget bisa kenal dan jalan bareng kamu.",
    "Meski belum lama, aku senang kita bisa melewati setiap fase bersama. Karena tidak ada manusia yang sempurna, apa yang masih kurang dari kita berdua, ayo kita lengkapi pelan-pelan bareng ya.",
    "Semoga ke depannya kita makin kuat melewati setiap rintangan, tetap saling jaga, dan selalu bareng sampai tua nanti. Terima kasih untuk semuanya, sayang. I love you, selalu.",
  ],
  closing: "Selalu untukmu,",
  signature: "Dari aku, yang selalu sayang kamu",
};

export const SOUNDTRACK: SoundtrackConfig | null = {
  type: "local",
  title: "Beautiful feat. Camila",
  artist: "Bazzi",
  src: "/audio/our-song.mp3",
};
