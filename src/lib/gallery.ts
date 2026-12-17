import { GALLERY_KNOWN_TITLES, type GalleryItem } from "@/config/gallery";
import {
  getDirectoryMediaItems,
  IMAGE_EXTENSIONS,
  readDirectoryFallbackImage,
} from "@/lib/media-directory";

export { IMAGE_EXTENSIONS };

export async function getGalleryItems(): Promise<GalleryItem[]> {
  return getDirectoryMediaItems({
    folder: "gallery",
    apiFallbackPath: "/api/gallery/image",
    defaultAlt: "IEEE SB SJCET Gallery Photo",
    knownTitles: GALLERY_KNOWN_TITLES,
  });
}

export async function readFallbackGalleryImage(
  filename: string
): Promise<{ data: Buffer; contentType: string } | null> {
  return readDirectoryFallbackImage("gallery", filename);
}
