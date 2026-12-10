import { readdir, readFile } from "fs/promises";
import path from "path";
import { formatGalleryTitle, type GalleryItem } from "@/config/gallery";

export const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".jfif",
  ".png",
  ".webp",
  ".avif",
  ".gif",
  ".bmp",
]);

interface GallerySource {
  dir: string;
  toUrl: (filename: string) => string;
}

function getCandidateSources(): GallerySource[] {
  const cwd = process.cwd();
  return [
    {
      dir: path.join(cwd, "public", "gallery"),
      toUrl: (file) => `/gallery/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "public", "images", "gallery"),
      toUrl: (file) => `/images/gallery/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "ieeesbsjcet", "public", "gallery"),
      toUrl: (file) => `/gallery/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "ieeesbsjcet", "public", "images", "gallery"),
      toUrl: (file) => `/images/gallery/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "..", "public", "gallery"),
      toUrl: (file) => `/api/gallery/image?name=${encodeURIComponent(file)}`,
    },
  ];
}

async function readImagesFromDir(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );
  } catch {
    return [];
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const seen = new Set<string>();
  const items: GalleryItem[] = [];

  for (const source of getCandidateSources()) {
    const files = await readImagesFromDir(source.dir);
    for (const file of files) {
      const dedupeKey = file.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const title = formatGalleryTitle(file);
      items.push({
        id: file,
        title,
        image: source.toUrl(file),
        alt: title || "IEEE SB SJCET Gallery Photo",
      });
    }
  }

  return items;
}

export async function readFallbackGalleryImage(
  filename: string
): Promise<{ data: Buffer; contentType: string } | null> {
  const safeName = path.basename(filename);
  if (!safeName || safeName !== filename) return null;

  const ext = path.extname(safeName).toLowerCase();
  if (!IMAGE_EXTENSIONS.has(ext)) return null;

  const contentTypes: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".jfif": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".gif": "image/gif",
    ".bmp": "image/bmp",
  };

  for (const source of getCandidateSources()) {
    const fullPath = path.join(source.dir, safeName);
    try {
      const data = await readFile(fullPath);
      return {
        data,
        contentType: contentTypes[ext] || "application/octet-stream",
      };
    } catch {
      continue;
    }
  }

  return null;
}
