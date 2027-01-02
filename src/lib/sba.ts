import path from "path";
import type { SbaDepartment, SbaMember } from "@/config/sba";
import { loadCandidateImages, matchMemberImage } from "@/lib/member-images";

export interface ResolvedSbaData {
  head: SbaMember;
  coordinators: SbaMember[];
  subSbas: SbaMember[];
  departments: SbaDepartment[];
}

function resolveSbaMember(
  member: SbaMember,
  candidateFiles: Awaited<ReturnType<typeof loadCandidateImages>>
): SbaMember {
  if (member.image === "") {
    return { ...member, image: undefined };
  }
  return matchMemberImage(member, candidateFiles);
}

/**
 * Resolves SBA member portraits from `public/SBA`, `public/sba`, `public/images/sba`, or `public/images`.
 */
export async function resolveSbaData(
  head: SbaMember,
  coordinators: SbaMember[],
  subSbas: SbaMember[],
  departments: SbaDepartment[]
): Promise<ResolvedSbaData> {
  const cwd = process.cwd();
  const candidateFiles = await loadCandidateImages([
    {
      dir: path.join(cwd, "public", "SBA"),
      prefix: "/SBA",
    },
    {
      dir: path.join(cwd, "public", "sba"),
      prefix: "/sba",
    },
    {
      dir: path.join(cwd, "public", "images", "SBA"),
      prefix: "/images/SBA",
    },
    {
      dir: path.join(cwd, "public", "images", "sba"),
      prefix: "/images/sba",
    },
  ]);

  return {
    head: resolveSbaMember(head, candidateFiles),
    coordinators: coordinators.map((member) =>
      resolveSbaMember(member, candidateFiles)
    ),
    subSbas: subSbas.map((member) => resolveSbaMember(member, candidateFiles)),
    departments: departments.map((dept) => ({
      ...dept,
      ambassador: dept.ambassador
        ? resolveSbaMember(dept.ambassador, candidateFiles)
        : undefined,
      classReps: dept.classReps?.map((member) =>
        resolveSbaMember(member, candidateFiles)
      ),
      batches: dept.batches?.map((batch) => ({
        ...batch,
        ambassador: resolveSbaMember(batch.ambassador, candidateFiles),
        classReps: batch.classReps.map((member) =>
          resolveSbaMember(member, candidateFiles)
        ),
      })),
    })),
  };
}
