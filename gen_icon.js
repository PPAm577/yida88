const fs = require('fs');
const zlib = require('zlib');

function crc32(buf) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let j = 0; j < 8; j++) c = (c >>> 1) ^ (c & 1 ? 0xEDB88320 : 0);
  }
  return c ^ 0xFFFFFFFF;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const t = Buffer.from(type);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])) >>> 0);
  return Buffer.concat([len, t, data, crc]);
}

const W = 256, H = 256;
const raw = Buffer.alloc(H * (W * 4 + 1));
const pixels = Buffer.alloc(W * H * 4);

// Background gradient
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const t = (x + y) / (W + H);
    pixels[i]     = 12 + 33 * t;
    pixels[i + 1] = 10 + 17 * t;
    pixels[i + 2] = 26 + 79 * t;
    pixels[i + 3] = 255;
  }
}

// Glow
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const dx = x - 128, dy = y - 100;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < 70) {
      const o = 0.15 * (1 - d / 70);
      const i = (y * W + x) * 4;
      pixels[i]     = Math.min(255, pixels[i] + 155 * o);
      pixels[i + 1] = Math.min(255, pixels[i + 1] + 93 * o);
      pixels[i + 2] = Math.min(255, pixels[i + 2] + 255 * o);
    }
  }
}

// Star fill
function fillCircle(cx, cy, r, pr, pg, pb) {
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      if (dx * dx + dy * dy <= r * r) {
        const px = cx + dx, py = cy + dy;
        if (px >= 0 && px < W && py >= 0 && py < H) {
          const i = (py * W + px) * 4;
          pixels[i] = pr; pixels[i+1] = pg; pixels[i+2] = pb;
        }
      }
    }
  }
}

function fillStar(cx, cy, outerR, innerR, pts) {
  const verts = [];
  for (let i = 0; i < pts * 2; i++) {
    const a = (i * Math.PI / pts) - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    verts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  fillCircle(cx, cy, innerR - 2, 184, 169, 255);
  for (let i = 0; i < verts.length; i++) {
    const [x0, y0] = verts[i];
    const [x1, y1] = verts[(i + 1) % verts.length];
    // fill triangle fan from center
    for (let py = Math.max(0, Math.min(y0, y1, cy)|0); py <= Math.min(H-1, Math.max(y0, y1, cy)|0); py++) {
      for (let px = Math.max(0, Math.min(x0, x1, cx)|0); px <= Math.min(W-1, Math.max(x0, x1, cx)|0); px++) {
        const sign = (x1-x0)*(py-y0)-(px-x0)*(y1-y0);
        const s2 = (cx-x1)*(py-y1)-(px-x1)*(cy-y1);
        const s3 = (x0-cx)*(py-cy)-(px-cx)*(y0-cy);
        if ((sign>=0&&s2>=0&&s3>=0)||(sign<=0&&s2<=0&&s3<=0)) {
          const ii = (py*W+px)*4;
          pixels[ii]=184; pixels[ii+1]=169; pixels[ii+2]=255;
        }
      }
    }
  }
}

fillStar(128, 95, 40, 18, 5);

// Small dots
[[70,70,3],[186,65,2],[50,130,2],[200,140,3],[80,170,2],[175,175,2],[210,115,2],[45,195,2],[100,210,2],[160,210,2]].forEach(([dx,dy,dr]) => {
  fillCircle(dx, dy, dr, 184, 169, 255);
});

// Round corners R=40
const CR = 40;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    let cut = false;
    if (x < CR && y < CR && (x-CR)*(x-CR)+(y-CR)*(y-CR) > CR*CR) cut = true;
    if (x >= W-CR && y < CR && (x-(W-1-CR))*(x-(W-1-CR))+(y-CR)*(y-CR) > CR*CR) cut = true;
    if (x < CR && y >= H-CR && (x-CR)*(x-CR)+(y-(H-1-CR))*(y-(H-1-CR)) > CR*CR) cut = true;
    if (x >= W-CR && y >= H-CR && (x-(W-1-CR))*(x-(W-1-CR))+(y-(H-1-CR))*(y-(H-1-CR)) > CR*CR) cut = true;
    if (cut) pixels[(y*W+x)*4+3] = 0;
  }
}

// Write to raw
for (let y = 0; y < H; y++) {
  raw[y * (W * 4 + 1)] = 0;
  pixels.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4);
}

const compressed = zlib.deflateSync(raw);
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W); ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; ihdr[9] = 6;
const sig = Buffer.from([0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A]);
const png = Buffer.concat([sig, makeChunk('IHDR',ihdr), makeChunk('IDAT',compressed), makeChunk('IEND',Buffer.alloc(0))]);
fs.writeFileSync(process.argv[2], png);
console.log('done: ' + png.length + ' bytes');
