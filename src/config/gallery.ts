import { formatMediaTitle, type MediaDirectoryItem } from "@/lib/media-title";

export type GalleryItem = MediaDirectoryItem;

export const GALLERY_KNOWN_TITLES: Record<string, string> = {
  agm: "AGM26",
  ak: "AkComSocSc-2023",
  grp: "ExcomTeam",
  "ieee-sb-st-francis-hall": "IEEE SB SJCET Team",
  "tesseract-9": "Tesseract 9.0",
  "tesseract-9.webp": "Tesseract 9.0",
  "ieee-sb-fountain-team": "IEEE SB SJCET Team",
  "prayana-innobot": "Prayana Innobot",
  "prayana-skillforge": "Prayana Skillforge",
};

export function formatGalleryTitle(filename: string): string | undefined {
  return formatMediaTitle(filename, GALLERY_KNOWN_TITLES);
}
