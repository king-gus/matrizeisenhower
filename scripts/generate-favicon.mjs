/**
 * Builds src/app/favicon.ico (16 + 32 PNG-in-ICO) from the brand matrix SVG.
 * Run: node scripts/generate-favicon.mjs
 */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = join(__dirname, "../src/app/favicon.ico");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" fill="#eef3f1"/>
  <rect x="3.5" y="3.5" width="11" height="11" rx="2.2" fill="#c23030"/>
  <rect x="17.5" y="3.5" width="11" height="11" rx="2.2" fill="#0d6e66"/>
  <rect x="3.5" y="17.5" width="11" height="11" rx="2.2" fill="#9a6b12"/>
  <rect x="17.5" y="17.5" width="11" height="11" rx="2.2" fill="#5a6570"/>
</svg>`;

function pngInIco(images) {
  const count = images.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const entries = [];

  for (const img of images) {
    entries.push({
      width: img.width >= 256 ? 0 : img.width,
      height: img.height >= 256 ? 0 : img.height,
      size: img.data.length,
      offset,
    });
    offset += img.data.length;
  }

  const buf = Buffer.alloc(offset);
  buf.writeUInt16LE(0, 0);
  buf.writeUInt16LE(1, 2);
  buf.writeUInt16LE(count, 4);

  for (let i = 0; i < count; i++) {
    const e = entries[i];
    const o = 6 + i * 16;
    buf.writeUInt8(e.width, o);
    buf.writeUInt8(e.height, o + 1);
    buf.writeUInt8(0, o + 2);
    buf.writeUInt8(0, o + 3);
    buf.writeUInt16LE(1, o + 4);
    buf.writeUInt16LE(32, o + 6);
    buf.writeUInt32LE(e.size, o + 8);
    buf.writeUInt32LE(e.offset, o + 12);
  }

  for (let i = 0; i < count; i++) {
    images[i].data.copy(buf, entries[i].offset);
  }

  return buf;
}

const sizes = [16, 32];
const images = [];

for (const size of sizes) {
  const data = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  images.push({ width: size, height: size, data });
}

writeFileSync(outPath, pngInIco(images));
console.log(`Wrote ${outPath}`);
