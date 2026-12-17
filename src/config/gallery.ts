import { formatMediaTitle, type MediaDirectoryItem } from "@/lib/media-title";

export type GalleryItem = MediaDirectoryItem;

export const GALLERY_KNOWN_TITLES: Record<string, string> = {
  "ieee-sb-st-francis-hall": "IEEE SB SJCET — St. Francis Hall",
  "tesseract-9": "TESSERACT 9.0 • IEEE SB SJCET",
  "ieee-sb-fountain-team": "IEEE SB SJCET Team",
};

export function formatGalleryTitle(filename: string): string | undefined {
  return formatMediaTitle(filename, GALLERY_KNOWN_TITLES);
}
