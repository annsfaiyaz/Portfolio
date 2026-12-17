import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const artwork = await sharp("public/neural-knot.webp")
  .resize(563)
  .png()
  .toBuffer();
await sharp("public/og-source.svg")
  .composite([{ input: artwork, top: 52, left: 632 }])
  .png()
  .toFile("public/og-image.png");

// Next serves the file-based favicon ahead of the metadata icons.
const png = await sharp("public/icon.svg").resize(64).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(1, 2);
ico.writeUInt16LE(1, 4);
ico[6] = ico[7] = 64;
ico.writeUInt16LE(1, 10);
ico.writeUInt16LE(32, 12);
ico.writeUInt32LE(png.length, 14);
ico.writeUInt32LE(ico.length, 18);
await writeFile("src/app/favicon.ico", Buffer.concat([ico, png]));
