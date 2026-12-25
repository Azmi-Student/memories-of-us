# Project Plan: Memories of Us (Digital Scrapbook)

Dokumentasi perencanaan untuk membangun website kenangan hubungan (*evergreen*) dengan gaya visual **Warm Polaroid Collage** menggunakan **Full Next.js** (tanpa database eksternal agar ringan, cepat di-deploy, dan mudah dikustomisasi).

## 0. Identitas Project

* **Nama Repository GitHub:** `memories-of-us`
* **Nama Project & URL Vercel:** `memories-of-us` (`memories-of-us.vercel.app` atau `memories-of-us-2807.vercel.app`)
* **Judul di Halaman Web:** **Memories**
* **Sub-judul Dinamis:** *"[Month] months of little moments"* (otomatis berubah setiap bulan berdasarkan tanggal jadian)
* **Privasi & SEO:** Repository GitHub disarankan **private** agar foto dan cerita pribadi tidak terbuka secara publik di kode sumber. Di `app/layout.tsx`, pasang `robots: { index: false, follow: false }` pada `metadata` supaya halaman tidak terindeks mesin pencari (catatan: aset di `public/images/` tetap bisa diakses lewat URL Vercel bagi siapa pun yang memiliki tautannya).

## 1. Konsep & Gaya Visual (Referensi: Warm Polaroid Collage)

* **Tema:** Intim, hangat, nostalgia, seperti album foto fisik yang ditempel di kertas krem.
* **Palet Warna:**
  * Background Utama: `#FAF6F0` (Warm Cream)
  * Background Kartu / Kertas Polaroid: `#FFFFFF` (Pure White)
  * Aksen Kertas / Sticky Note: `#F2E5DC` (Soft Dusty Pink / Beige)
  * Teks Utama: `#3E352F` (Deep Espresso Brown)
  * Teks Sekunder / Tanggal: `#7A6B60` (Muted Taupe)
  * **Catatan Kontras (WCAG AA):** `#7A6B60` aman digunakan di atas `#FAF6F0` dan `#FFFFFF`. Untuk teks kecil di atas sticky note `#F2E5DC`, gunakan `#3E352F` atau versi yang sedikit lebih gelap seperti `#65574D` agar keterbacaan tetap memenuhi rasio kontras WCAG AA.
* **Konfigurasi Tailwind CSS v4:**
  * Repo memakai Tailwind CSS v4 (`@tailwindcss/turbopack`), sehingga seluruh token warna dan font didefinisikan lewat blok `@theme inline` di `app/globals.css` (bukan `tailwind.config.ts`).
  * **Hapus** blok `@media (prefers-color-scheme: dark)` bawaan starter di `app/globals.css` agar tema Warm Cream `#FAF6F0` tidak tertimpa background gelap saat perangkat pengguna memakai *dark mode*.
* **Tipografi (`next/font/google`):**
  * **Judul Utama (Display):** `Playfair Display` (Serif klasik)
  * **Tulisan Tangan / Caption Polaroid:** `Caveat` atau `Patrick Hand`
  * **Body Text & Tanggal:** `Plus Jakarta Sans`
* **Aset Visual:**
  * **Foto:** Disimpan lokal di `public/images/` (dikompres agar cepat dimuat) dan dirender memakai `next/image` dengan rasio aspek tetap serta atribut `sizes` agar bebas *Cumulative Layout Shift* (CLS).
  * **Dekorasi (Non-Foto):** Menggunakan **inline SVG** *reusable* (tanpa file `.png` transparan) agar tajam di semua layar, ringan, dan warnanya mudah diatur lewat Tailwind CSS. Mengacu pada `referensi.png`, daftar dekorasi mencakup:
    * `WashiTape` (varian polos & motif *plaid/gingham*)
    * `PaperClip`
    * `PushPin`
    * `DoodleHeart`
    * `DottedArrow` (panah putus-putus untuk catatan seperti *"this makes me happy"*)
    * `StampBadge`
    * `TornPaperEdge` (tepi kertas sobek sebagai aksen/transisi antar section)

## 2. Struktur Halaman (Single-Page / Scrollable Story)

1. **Hero Section ("Memories")**
   * Judul besar **Memories** dengan subjudul dinamis yang menangani pluralisasi & transisi tahunan otomatis dari tanggal jadian (`2026-07-28`), misalnya: *“One month of little moments”*, *“Five months of little moments”*, *“One year of little moments”*, atau *“One year & two months of little moments”*.
   * 3 foto utama yang disusun menumpuk miring (Polaroid Collage) lengkap dengan selotip SVG (`WashiTape` polos/plaid), `PushPin`, dan `DottedArrow`. Bungkus area collage dengan `overflow-x-clip` agar rotasi/tumpukan foto tidak memicu *horizontal scroll* di layar mobile.
   * Counter waktu hubungan berjalan otomatis di Client Component (misalnya: *150 Days of Us*) agar sinkron dengan zona waktu pengunjung.
2. **Section "The Little Things"**
   * Berupa kartu *sticky note* kertas warna pastel (`#F2E5DC`) dengan dekorasi `<PaperClip />` / `<WashiTape />` SVG berisi daftar hal-hal kecil yang disukai dari pasangan.
   * Gunakan teks `#3E352F` (atau `#65574D` untuk teks kecil) di atas sticky note agar kontras tetap aman.
3. **Timeline / Monthly Highlights (Bulan 1 – Sekarang)**
   * Grid foto Polaroid yang bisa difilter per bulan (Bulan 1, 2, 3, 4, 5, dan terus bertambah) serta diurutkan berdasarkan tanggal ISO (`YYYY-MM-DD`).
   * Setiap kartu menampilkan: Foto (`next/image`), *caption* tulisan tangan, tanggal terformat (`DD.MM.YY`), dan lokasi.
   * Fitur klik foto untuk membuka *Modal / Lightbox* (`PhotoModal`) berisi cerita singkat di balik momen tersebut, dengan dukungan: tombol `Escape` untuk menutup, klik *backdrop*, *body scroll lock* saat terbuka, atribut `aria-modal="true"`, serta navigasi **prev/next** antar momen.
4. **Section "Love Letter" (Surat Kecil)**
   * Area khusus dengan nuansa kertas catatan untuk membaca pesan panjang yang bisa diperbarui tiap bulan spesial (memuat judul, tanggal pembaruan, sapaan, daftar paragraf isi, penutup, dan tanda tangan).
5. **Footer**
   * Pesan penutup singkat, tanggal perayaan bulan berjalan, dan lagu pengiring opsional (pemutar file audio lokal `/audio/our-song.mp3` atau *embed* Spotify kecil).

## 3. Arsitektur, Prinsip Clean Code & Catatan Teknis Stack

Untuk proyek skala kecil seperti ini, struktur *layered* yang **pragmatis** jauh lebih efektif dibanding *Clean Architecture* penuh yang penuh *boilerplate*, namun tetap siap dikembangkan jika nanti ingin ditambah **Supabase** atau **Server Actions**.

* **`types/` (Contract Layer):** Definisi TypeScript (`HeroPhoto`, `MemoryItem`, `LoveLetterData`, `SoundtrackConfig`, dll.) agar kontrak data konsisten di seluruh aplikasi.
* **`data/` (Data Layer):** Sumber data statis terpusat. Komponen UI tidak mengambil data mentah langsung, sehingga jika nanti pindah ke database/API, cukup ubah di layer ini.
* **`lib/` (Domain / Pure Logic Layer):** Fungsi murni (*pure functions*) untuk perhitungan tanggal dan format teks tanpa ketergantungan pada React.
* **`components/` (Presentation Layer):** Komponen UI bersih yang hanya menerima *props* dan fokus pada tampilan, dipisah antara komponen halaman/fitur dan ikon/dekorasi SVG.

### Catatan Teknis Next.js 16 & Tailwind v4

* **Struktur root tanpa folder `src/`:** Mengikuti kondisi aktual repository (`app/`, `types/`, `data/`, `lib/`, `components/` di root) sesuai pemetaan `tsconfig.json` (`"@/*": ["./*"]`).
* **`cacheComponents: true` & `partialPrefetching: true`:** `next.config.ts` mengaktifkan kedua fitur ini di Next.js `16.5.3`. Oleh karena itu, kalkulasi waktu berjalan (`new Date()`) untuk counter hari dan subjudul dinamis **wajib** dijalankan di Client Component (setelah mount dengan parsing tanggal lokal, bukan UTC) agar tidak memicu error prerender maupun *hydration mismatch* antara server UTC dan browser pengguna (mis. WIB `+07:00`).
* **Optimasi gambar:** Gunakan `next/image` dengan rasio aspek tetap (mis. `aspect-[4/5]` atau `aspect-square`) dan atribut `sizes` yang akurat agar gambar tajam, ringan, dan bebas CLS.

## 4. Struktur Folder Next.js (App Router)

```text
├── public/
│   ├── images/
│   │   ├── hero-1.jpg
│   │   ├── hero-2.jpg
│   │   ├── hero-3.jpg
│   │   ├── month-1.jpg
│   │   └── ... (foto lainnya)
│   └── audio/
│       └── our-song.mp3        # Opsional
├── app/
│   ├── layout.tsx              # Load Google Fonts & metadata (termasuk robots noindex)
│   ├── page.tsx                # Komposisi halaman utama (Server Component, minim logika)
│   └── globals.css             # Tailwind v4 (@theme inline), token warna & font kustom
├── types/
│   └── memory.ts               # Kontrak tipe data lengkap
├── data/
│   └── memories.ts             # Data terpusat (hero, little things, memories, love letter, soundtrack)
├── lib/
│   └── dateUtils.ts            # Pure helper parsing tanggal lokal, format, & statistik hubungan
└── components/
    ├── icons/
    │   └── ScrapbookDecorations.tsx  # SVG: WashiTape, PaperClip, PushPin, DoodleHeart, DottedArrow, StampBadge, TornPaperEdge
    ├── HeroCollage.tsx         # Susunan 3 polaroid miring + dekorasi SVG (overflow-x-clip)
    ├── DaysCounter.tsx         # Subjudul dinamis & penghitung hari otomatis (Client Component)
    ├── StickyNote.tsx          # Komponen kertas catatan "the little things"
    ├── MemoryTimeline.tsx      # Grid timeline + filter/sort per bulan + state modal (Client Component)
    ├── PolaroidCard.tsx        # Komponen bingkai foto + dekorasi SVG & rotasi
    ├── PhotoModal.tsx          # Lightbox cerita (Escape, backdrop click, prev/next, scroll lock) (Client Component)
    ├── LoveLetter.tsx          # Kartu surat panjang bernuansa kertas catatan
    └── FooterAudio.tsx         # Pemutar audio lokal / embed Spotify opsional (Client Component)
```

## 5. Kontrak Data, Contoh Isi & Spesifikasi `dateUtils.ts`

### `types/memory.ts`
```typescript
export type PolaroidRotation =
  | "-rotate-3"
  | "-rotate-2"
  | "-rotate-1"
  | "rotate-0"
  | "rotate-1"
  | "rotate-2"
  | "rotate-3";

export type PolaroidDecoration = "washi-plain" | "washi-plaid" | "push-pin";

export interface HeroPhoto {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
  rotation: PolaroidRotation;
  decoration: PolaroidDecoration;
}

export interface MemoryItem {
  id: string;
  month: number;
  title: string;
  caption: string;
  date: string; // format ISO "YYYY-MM-DD" agar mudah diurutkan
  location: string;
  imageUrl: string;
  alt: string;
  story: string;
  rotation: PolaroidRotation;
  decoration?: PolaroidDecoration;
}

export interface LoveLetterData {
  title: string;
  updatedAt: string; // format ISO "YYYY-MM-DD"
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export type SoundtrackConfig =
  | {
      type: "local";
      title: string;
      artist: string;
      src: string; // mis. "/audio/our-song.mp3"
    }
  | {
      type: "spotify";
      title: string;
      artist: string;
      embedUrl: string;
    };
```

> Menggunakan union literal `PolaroidRotation` (bukan `string` bebas) memastikan setiap class rotasi aman dipindai Tailwind CSS v4 saat build (dipetakan langsung atau lewat lookup map statis).

### `data/memories.ts`
```typescript
import type {
  HeroPhoto,
  LoveLetterData,
  MemoryItem,
  SoundtrackConfig,
} from "@/types/memory";

export const ANNIVERSARY_DATE = "2026-07-28"; // Tanggal jadian (ISO YYYY-MM-DD)

export const HERO_PHOTOS: HeroPhoto[] = [
  {
    id: "hero-1",
    imageUrl: "/images/hero-1.jpg",
    alt: "Buket bunga di dekat jendela",
    caption: "favorite moment",
    rotation: "-rotate-1",
    decoration: "washi-plain",
  },
  {
    id: "hero-2",
    imageUrl: "/images/hero-2.jpg",
    alt: "Dua gelas kopi di meja kafe",
    caption: "good days",
    rotation: "-rotate-3",
    decoration: "washi-plaid",
  },
  {
    id: "hero-3",
    imageUrl: "/images/hero-3.jpg",
    alt: "Langit senja di tepi pantai",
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
    title: "First Month",
    caption: "good days",
    date: "2026-08-28",
    location: "Favorite Cafe",
    imageUrl: "/images/month-1.jpg",
    alt: "Momen bulan pertama di kafe favorit",
    story: "Cerita singkat tentang momen di bulan pertama kita...",
    rotation: "-rotate-2",
    decoration: "washi-plaid",
  },
  {
    id: "m2",
    month: 2,
    title: "Beautiful Skies",
    caption: "favorite moment",
    date: "2026-09-28",
    location: "Somewhere Special",
    imageUrl: "/images/month-2.jpg",
    alt: "Langit senja di bulan kedua",
    story: "Cerita singkat tentang momen di bulan kedua...",
    rotation: "rotate-2",
    decoration: "push-pin",
  },
];

export const LOVE_LETTER: LoveLetterData = {
  title: "A Little Note For You",
  updatedAt: "2026-12-28",
  salutation: "Dear you,",
  paragraphs: [
    "Terima kasih sudah hadir dan membuat hari-hari biasa terasa lebih hangat.",
    "Halaman kecil ini akan terus bertambah setiap bulan selama kita berjalan bersama.",
  ],
  closing: "Always yours,",
  signature: "Me",
};

export const SOUNDTRACK: SoundtrackConfig | null = {
  type: "local",
  title: "Our Song",
  artist: "Artist Name",
  src: "/audio/our-song.mp3",
};
```

### `lib/dateUtils.ts` (Spesifikasi Fungsi Murni)
```typescript
export interface RelationshipStats {
  totalDays: number;
  years: number;
  months: number; // sisa bulan setelah tahun penuh (0–11)
  subtitle: string; // contoh: "Five months of little moments"
}

// 1. Parse manual "YYYY-MM-DD" sebagai tanggal lokal (jangan pakai new Date(isoDate)
//    karena dianggap UTC midnight dan bisa menggeser tanggal 1 hari di zona waktu lokal).
export function parseLocalDate(isoDate: string): Date {
  // implementasi: split("-") -> new Date(year, month - 1, day)
}

// 2. Ubah format ISO "2026-08-28" menjadi format polaroid "28.08.26".
export function formatPolaroidDate(isoDate: string): string {
  // implementasi: DD.MM.YY
}

// 3. Hitung selisih hari, tahun, sisa bulan, dan subjudul dinamis dari tanggal jadian.
//    - Konversi angka 1–12 ke kata ("One"–"Twelve"); fallback ke angka biasa jika > 12.
//    - Tangani pluralisasi & anniversary tahunan:
//      * 0 tahun, 1 bulan  -> "One month of little moments"
//      * 0 tahun, 5 bulan  -> "Five months of little moments"
//      * 1 tahun, 0 bulan  -> "One year of little moments"
//      * 1 tahun, 2 bulan  -> "One year & two months of little moments"
//      * < 1 bulan         -> "<N> days of little moments"
export function getRelationshipStats(
  anniversaryIso: string,
  now: Date = new Date()
): RelationshipStats {
  // implementasi murni tanpa ketergantungan React
}
```

## 6. Checklist Pengerjaan

* [x] Inisialisasi project Next.js (`memories-of-us`)
* [x] Analisis & sinkronisasi dokumen plan dengan Next.js 16.5.3 + Tailwind v4 (struktur root tanpa `src/`)
* [x] Setup font (`Playfair Display`, `Caveat`, `Plus Jakarta Sans`) & `robots: { index: false, follow: false }` di `app/layout.tsx`
* [x] Setup palet warna & font di `@theme inline` pada `app/globals.css`, serta hapus blok `@media (prefers-color-scheme: dark)` bawaan
* [x] Buat kontrak tipe lengkap di `types/memory.ts` (`PolaroidRotation`, `PolaroidDecoration`, `HeroPhoto`, `MemoryItem`, `LoveLetterData`, `SoundtrackConfig`)
* [x] Buat helper murni `lib/dateUtils.ts` (`parseLocalDate`, `formatPolaroidDate`, `getRelationshipStats`)
* [x] Buat komponen dekorasi SVG di `components/icons/ScrapbookDecorations.tsx` (`WashiTape` polos/plaid, `PaperClip`, `PushPin`, `DoodleHeart`, `DottedArrow`, `StampBadge`, `TornPaperEdge`)
* [x] Buat komponen UI utama: `HeroCollage`, `DaysCounter`, `StickyNote`, `PolaroidCard`, `MemoryTimeline`, `PhotoModal`, `LoveLetter`, dan `FooterAudio` (opsional)
* [x] Rangkai seluruh section di `app/page.tsx` dengan `overflow-x-clip` untuk menjaga layout mobile
* [ ] Kumpulkan 10–15 foto terbaik (kompres ukurannya) dan simpan di `public/images/` (sementara memakai placeholder SVG lokal)
* [ ] Isi data asli hero, *little things*, cerita bulanan (tanggal ISO), *love letter*, dan *soundtrack* di `data/memories.ts`
* [ ] Uji tampilan Mobile & Desktop: bebas *hydration mismatch*, bebas *horizontal overflow*, kontras sticky note nyaman dibaca, dan aksesibilitas `PhotoModal` (`Escape`, backdrop click, prev/next, scroll lock) berfungsi baik
* [ ] Push ke GitHub (`memories-of-us`, disarankan **private**) dan deploy ke **Vercel**
