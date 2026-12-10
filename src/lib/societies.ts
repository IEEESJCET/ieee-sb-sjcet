import path from "path";
import type { SocietyConfig } from "@/config/societies";
import { loadCandidateImages, matchMemberImage } from "@/lib/member-images";

export async function resolveSocietyExecomImages(
  society: SocietyConfig
): Promise<SocietyConfig> {
  if (!society.execom || society.execom.length === 0) {
    return society;
  }

  const cwd = process.cwd();
  const candidateFiles = await loadCandidateImages([
    {
      dir: path.join(cwd, "public", "images", "societies", society.slug),
      prefix: `/images/societies/${society.slug}`,
    },
  ]);

  return {
    ...society,
    execom: society.execom.map((member) =>
      matchMemberImage(member, candidateFiles)
    ),
  };
}
