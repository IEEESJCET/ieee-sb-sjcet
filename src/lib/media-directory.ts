import { readdir, readFile } from "fs/promises";
import path from "path";
import { formatMediaTitle, type MediaDirectoryItem } from "@/lib/media-title";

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

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".jfif": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".bmp": "image/bmp",
};

interface MediaSource {
  dir: string;
  toUrl: (filename: string) => string;
}

function getCandidateSources(folder: string, apiFallbackPath: string): MediaSource[] {
  const cwd = process.cwd();
  return [
    {
      dir: path.join(cwd, "public", folder),
      toUrl: (file) => `/${folder}/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "public", "images", folder),
      toUrl: (file) => `/images/${folder}/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "ieeesbsjcet", "public", folder),
      toUrl: (file) => `/${folder}/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "ieeesbsjcet", "public", "images", folder),
      toUrl: (file) => `/images/${folder}/${encodeURIComponent(file)}`,
    },
    {
      dir: path.join(cwd, "..", "public", folder),
      toUrl: (file) => `${apiFallbackPath}?name=${encodeURIComponent(file)}`,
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

export async function getDirectoryMediaItems({
  folder,
  apiFallbackPath,
  defaultAlt,
  knownTitles,
}: {
  folder: string;
  apiFallbackPath: string;
  defaultAlt: string;
  knownTitles?: Record<string, string>;
}): Promise<MediaDirectoryItem[]> {
  const seen = new Set<string>();
  const items: MediaDirectoryItem[] = [];

  for (const source of getCandidateSources(folder, apiFallbackPath)) {
    const files = await readImagesFromDir(source.dir);
    for (const file of files) {
      const dedupeKey = file.toLowerCase();
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const title = formatMediaTitle(file, knownTitles);
      items.push({
        id: file,
        title,
        image: source.toUrl(file),
        alt: title || defaultAlt,
      });
    }
  }

  return items;
}

export async function readDirectoryFallbackImage(
  folder: string,
  filename: string
): Promise<{ data: Buffer; contentType: string } | null> {
  const safeName = path.basename(filename);
  if (!safeName || safeName !== filename) return null;

  const ext = path.extname(safeName).toLowerCase();
  if (!IMAGE_EXTENSIONS.has(ext)) return null;

  for (const source of getCandidateSources(folder, "")) {
    const fullPath = path.join(source.dir, safeName);
    try {
      const data = await readFile(fullPath);
      return {
        data,
        contentType: CONTENT_TYPES[ext] || "application/octet-stream",
      };
    } catch {
      continue;
    }
  }

  return null;
}
