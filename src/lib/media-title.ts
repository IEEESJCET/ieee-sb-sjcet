export interface MediaDirectoryItem {
  id: string;
  title?: string;
  image: string;
  alt: string;
}

const GENERIC_FILENAME_PATTERN =
  /^(?:(?:img|dsc|pxl|vid|mvimg|media|fb_img)[_-]\d+|(?:photo|image|screenshot|whatsapp[\s_-]*image|signal)(?:[\s_-].*)?|\d+)$/i;

export function formatMediaTitle(
  filename: string,
  knownTitles?: Record<string, string>
): string | undefined {
  const baseName = filename.replace(/\.[^/.]+$/, "").trim();
  if (!baseName) return undefined;

  const lower = baseName.toLowerCase();
  if (knownTitles && knownTitles[lower]) {
    return knownTitles[lower];
  }

  if (GENERIC_FILENAME_PATTERN.test(baseName)) {
    return undefined;
  }

  const cleaned = baseName.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return undefined;

  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase());
}
