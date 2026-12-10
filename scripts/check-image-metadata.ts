#!/usr/bin/env tsx
/**
 * Scans public/ for images carrying EXIF (incl. GPS), XMP or IPTC metadata
 * and reports them as GitHub Actions error annotations. Blocking: exits 1.
 */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");

const IMAGE_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".tif",
  ".tiff",
  ".avif",
]);

function walk(dir: string, files: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

async function main() {
  let errorCount = 0;

  for (const file of walk(PUBLIC_DIR)) {
    const relativePath = path.relative(process.cwd(), file);
    const { exif, xmp, iptc } = await sharp(file).metadata();
    const found = Object.entries({ EXIF: exif, XMP: xmp, IPTC: iptc })
      .filter(([, value]) => value)
      .map(([name]) => name);

    if (found.length > 0) {
      errorCount += 1;
      console.log(`::error file=${relativePath}::Found ${found.join(", ")} metadata`);
    }
  }

  if (errorCount === 0) {
    console.log("No image metadata found in public/.");
  } else {
    console.log(`\nFound metadata in ${errorCount} image(s). Strip it before committing:`);
    console.log(
      "ffmpeg -i in.jpg -map_metadata -1 -fflags +bitexact -flags:v +bitexact -q:v 2 out.jpg",
    );
    process.exitCode = 1;
  }
}

main();
