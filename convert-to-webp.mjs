// convert-to-webp.mjs
// Converts all .jpg / .jpeg / .png images in ./public to .webp using sharp.
// JPEGs -> quality 95 (near-lossless).  PNGs -> lossless WebP (pixel-perfect).
// Run from the project root:  node convert-to-webp.mjs

import sharp from "sharp";
import { readdir, stat, unlink } from "fs/promises";
import { join, extname, basename, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "public");

const SUPPORTED = new Set([".jpg", ".jpeg", ".png"]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (SUPPORTED.has(extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

async function main() {
  console.log(`Scanning: ${publicDir}\n`);
  const files = await walk(publicDir);

  if (files.length === 0) {
    console.log("No images found to convert.");
    return;
  }

  console.log(`Found ${files.length} image(s) to convert.\n`);

  let success = 0;
  let failed = 0;

  for (const file of files) {
    const webpPath = join(dirname(file), basename(file, extname(file)) + ".webp");
    process.stdout.write(`Converting: ${basename(file)} -> ${basename(webpPath)} ... `);
    try {
      const ext = extname(file).toLowerCase();
      const isPng = ext === ".png";
      // PNGs get lossless (perfect quality), JPEGs get quality 95 (near-lossless)
      await sharp(file)
        .webp(isPng ? { lossless: true } : { quality: 95 })
        .toFile(webpPath);
      await unlink(file); // delete original after success
      console.log("OK ✓");
      success++;
    } catch (err) {
      console.log(`FAILED ✗ (${err.message})`);
      failed++;
    }
  }

  console.log(`\nDone. Converted: ${success}  |  Failed: ${failed}`);
}

main();
