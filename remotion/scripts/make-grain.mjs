// Generates public/textures/paper-grain.png: 540x960 grey+alpha speckle, seeded, tileable enough.
// Drawn at 2x over the 1080x1920 frame at 2-3% opacity. Run once: node scripts/make-grain.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { deflateSync } from "node:zlib";

const W = 540, H = 960;
let seed = 20261115;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

const raw = Buffer.alloc((W * 2 + 1) * H);
for (let y = 0; y < H; y++) {
  const row = y * (W * 2 + 1);
  raw[row] = 0; // filter: none
  for (let x = 0; x < W; x++) {
    const v = rnd();
    // fibres: a few longer streaks plus fine speckle
    const fibre = Math.sin(x * 0.07 + y * 0.013 + rnd() * 0.4) > 0.995 ? 1 : 0;
    const dark = v < 0.5 || fibre;
    raw[row + 1 + x * 2] = dark ? 0 : 255;
    raw[row + 2 + x * 2] = Math.floor((fibre ? 0.9 : Math.abs(v - 0.5) * 2) * 255);
  }
}

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 4; // grey + alpha
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);
mkdirSync(new URL("../public/textures/", import.meta.url), { recursive: true });
writeFileSync(new URL("../public/textures/paper-grain.png", import.meta.url), png);
console.log(`paper-grain.png ${W}x${H}, ${png.length} bytes`);
