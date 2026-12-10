export interface GalleryItem {
  id: string;
  title?: string;
  image: string;
  alt: string;
}

const KNOWN_TITLES: Record<string, string> = {
  "ieee-sb-st-francis-hall": "IEEE SB SJCET — St. Francis Hall",
  "tesseract-9": "TESSERACT 9.0 • IEEE SB SJCET",
  "ieee-sb-fountain-team": "IEEE SB SJCET Team",
};

const GENERIC_FILENAME_PATTERN =
  /^(?:(?:img|dsc|pxl|vid|mvimg|media|fb_img)[_-]\d+|(?:photo|image|screenshot|whatsapp[\s_-]*image|signal)(?:[\s_-].*)?|\d+)$/i;

export function formatGalleryTitle(filename: string): string | undefined {
  const baseName = filename.replace(/\.[^/.]+$/, "").trim();
  if (!baseName) return undefined;

  const lower = baseName.toLowerCase();
  if (KNOWN_TITLES[lower]) {
    return KNOWN_TITLES[lower];
  }

  if (GENERIC_FILENAME_PATTERN.test(baseName)) {
    return undefined;
  }

  const cleaned = baseName.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return undefined;

  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
}
