import path from "path";
import type { ExecomYearConfig } from "@/config/execom";
import { loadCandidateImages, matchMemberImage } from "@/lib/member-images";

export async function resolveExecomYearImages(
  execom: ExecomYearConfig
): Promise<ExecomYearConfig> {
  const cwd = process.cwd();
  const shortYear = execom.year.slice(-2);
  const candidateFiles = await loadCandidateImages([
    {
      dir: path.join(cwd, "public", "images", "execom", execom.year),
      prefix: `/images/execom/${execom.year}`,
    },
    {
      dir: path.join(cwd, "public", `execom${shortYear}`),
      prefix: `/execom${shortYear}`,
    },
    {
      dir: path.join(cwd, "public", `excom${shortYear}`),
      prefix: `/excom${shortYear}`,
    },
    {
      dir: path.join(cwd, "public", "images", `execom${shortYear}`),
      prefix: `/images/execom${shortYear}`,
    },
    {
      dir: path.join(cwd, "public", "images", `excom${shortYear}`),
      prefix: `/images/excom${shortYear}`,
    },
    {
      dir: path.join(cwd, "public", "execom", execom.year),
      prefix: `/execom/${execom.year}`,
    },
    {
      dir: path.join(cwd, "public", "excom", execom.year),
      prefix: `/excom/${execom.year}`,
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

