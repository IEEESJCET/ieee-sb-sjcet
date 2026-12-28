import { readdir } from "fs/promises";
import path from "path";

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".jfif",
  ".png",
  ".webp",
  ".avif",
  ".gif",
]);

function normalizeTokens(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/\.[^/.]+$/, "")
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 0 && token !== "prof" && token !== "dr");
}

async function listImageFiles(dir: string): Promise<string[]> {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        return IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase());
      })
      .map((entry) => entry.name);
  } catch {
    return [];
  }
}

interface CandidateFile {
  url: string;
  baseLower: string;
  tokens: string[];
}

export async function loadCandidateImages(
  extraSources: Array<{ dir: string; prefix: string }> = []
): Promise<CandidateFile[]> {
  const cwd = process.cwd();
  const sources = [
    ...extraSources,
    { dir: path.join(cwd, "public", "images"), prefix: "/images" },
  ];

  const candidateFiles: CandidateFile[] = [];
  for (const source of sources) {
    const files = await listImageFiles(source.dir);
    for (const file of files) {
      candidateFiles.push({
        url: `${source.prefix}/${encodeURIComponent(file)}`,
        baseLower: file.replace(/\.[^/.]+$/, "").toLowerCase(),
        tokens: normalizeTokens(file),
      });
    }
  }

  return candidateFiles;
}

export function matchMemberImage<T extends { name: string; image?: string }>(
  member: T,
  candidateFiles: CandidateFile[]
): T {
  if (member.image) {
    const expectedBase = path
      .basename(member.image)
      .replace(/\.[^/.]+$/, "")
      .toLowerCase();
    const exactMatch = candidateFiles.find((f) => f.baseLower === expectedBase);
    if (exactMatch) {
      return { ...member, image: exactMatch.url };
    }

    const imageTokens = normalizeTokens(expectedBase);
    const tokenMatch =
      imageTokens.length > 0
        ? candidateFiles.find((f) =>
            imageTokens.every((t) => f.tokens.includes(t))
          )
        : undefined;

    return { ...member, image: tokenMatch?.url };
  }

  const nameTokens = normalizeTokens(member.name);
  const tokenMatch =
    nameTokens.length > 0
      ? candidateFiles.find((f) =>
          nameTokens.every((t) => f.tokens.includes(t))
        ) ||
        candidateFiles.find(
          (f) =>
            f.tokens.length >= 2 &&
            f.tokens.every((t) => nameTokens.includes(t))
        )
      : undefined;

  return tokenMatch ? { ...member, image: tokenMatch.url } : member;
}

