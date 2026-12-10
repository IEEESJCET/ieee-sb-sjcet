import path from "path";
import type { ExecomYearConfig } from "@/config/execom";
import { loadCandidateImages, matchMemberImage } from "@/lib/member-images";

export async function resolveExecomYearImages(
  execom: ExecomYearConfig
): Promise<ExecomYearConfig> {
  const cwd = process.cwd();
  const candidateFiles = await loadCandidateImages([
    {
      dir: path.join(cwd, "public", "images", "execom", execom.year),
      prefix: `/images/execom/${execom.year}`,
    },
  ]);

  return {
    ...execom,
    members: execom.members.map((member) =>
      matchMemberImage(member, candidateFiles)
    ),
    sections: execom.sections?.map((section) => ({
      ...section,
      members: section.members.map((member) =>
        matchMemberImage(member, candidateFiles)
      ),
    })),
  };
}

