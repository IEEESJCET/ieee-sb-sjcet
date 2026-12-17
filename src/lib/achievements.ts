import { readdir } from "fs/promises";
import path from "path";
import type { AchievementItem } from "@/config/achievements";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".jfif",
  ".png",
  ".webp",
  ".avif",
  ".gif",
]);

async function listImages(dir: string, prefix: string) {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        return IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase());
      })
      .map((entry) => ({
        url: `${prefix}/${encodeURIComponent(entry.name)}`,
        baseLower: entry.name.replace(/\.[^/.]+$/, "").toLowerCase(),
      }));
  } catch {
    return [];
  }
}

export async function resolveAchievementImages(
  items: AchievementItem[]
): Promise<AchievementItem[]> {
  const cwd = process.cwd();
  const candidates = [
    ...(await listImages(
      path.join(cwd, "public", "images", "achievements"),
      "/images/achievements"
    )),
    ...(await listImages(
      path.join(cwd, "public", "achievements"),
      "/achievements"
    )),
    ...(await listImages(path.join(cwd, "public", "images"), "/images")),
  ];

  return items.map((item) => {
    if (!item.image) return item;
    const expectedBase = path
      .basename(item.image)
      .replace(/\.[^/.]+$/, "")
      .toLowerCase();
    const match = candidates.find((c) => c.baseLower === expectedBase);
    return {
      ...item,
      image: match?.url,
    };
  });
}
