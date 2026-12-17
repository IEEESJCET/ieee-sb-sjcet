import { GALLERY_KNOWN_TITLES, type GalleryItem } from "@/config/gallery";
import {
  getDirectoryMediaItems,
  IMAGE_EXTENSIONS,
  readDirectoryFallbackImage,
} from "@/lib/media-directory";

export { IMAGE_EXTENSIONS };

const EXCLUDED_GALLERY_BASES = new Set(["hero-akcomsocsc"]);

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const items = await getDirectoryMediaItems({
    folder: "gallery",
    apiFallbackPath: "/api/gallery/image",
    defaultAlt: "IEEE SB SJCET Gallery Photo",
    knownTitles: GALLERY_KNOWN_TITLES,
  });

  return items.filter(
    (item) =>
      !EXCLUDED_GALLERY_BASES.has(item.id.replace(/\.[^/.]+$/, "").toLowerCase())
  );
}

export async function readFallbackGalleryImage(
  filename: string
): Promise<{ data: Buffer; contentType: string } | null> {
  return readDirectoryFallbackImage("gallery", filename);
}
