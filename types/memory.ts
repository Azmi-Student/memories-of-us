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

export interface HeroNoteData {
  quote: string;
  location: string;
}

export interface TicketPhoto {
  id: string;
  imageUrl: string;
  alt: string;
  caption: string;
}

export type JournalPhoto = TicketPhoto;

export interface MemoryItem {
  id: string;
  month?: number;
  title: string;
  caption?: string;
  date: string;
  location?: string;
  imageUrl: string;
  alt: string;
  story?: string;
  rotation?: PolaroidRotation;
  decoration?: PolaroidDecoration;
  width?: number;
  height?: number;
  featuredSlot?: 0 | 1 | 2 | 3 | 4 | 5;
}

export interface LoveLetterData {
  title: string;
  updatedAt: string;
  salutation: string;
  salutationPrefix?: string;
  petNames?: string[];
  paragraphs: string[];
  closing: string;
  signature: string;
}

export interface FirstBouquetData {
  title: string;
  imageUrl: string;
  alt: string;
  replyLabel: string;
  replyParagraphs: string[];
  replyClosing: string;
}

export type SoundtrackConfig =
  | {
      type: "local";
      title: string;
      artist: string;
      src: string;
    }
  | {
      type: "spotify";
      title: string;
      artist: string;
      embedUrl: string;
    };
