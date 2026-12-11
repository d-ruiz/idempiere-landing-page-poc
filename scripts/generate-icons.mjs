// Generates the favicon set and the default social preview image from
// public/logo.svg. Run after the logo changes:
//
//   node scripts/generate-icons.mjs
//
// Writes to public/: favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png,
// icon-192.png, icon-512.png, icon-maskable-512.png and og-image.png.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const PUBLIC = path.resolve(import.meta.dirname, '../public');
const logo = fs.readFileSync(path.join(PUBLIC, 'logo.svg'), 'utf8');

// The mark (grey swoosh, blue swirl, blue dot) is Layer1001 of the logo.
const layer = logo.match(/<g\s+id="Layer1001">([\s\S]*?)<\/g>/)?.[1];
if (!layer) throw new Error('Mark layer (Layer1001) not found in logo.svg');

const gradients = [...layer.matchAll(/<radialGradient[\s\S]*?<\/radialGradient>/g)]
  .map((m) => m[0].replace(/\s+/g, ' ').replace(/ id="stop\d+"/g, ''));
const paths = [...layer.matchAll(/<path\s+d="([^"]+)"\s+style="([^"]+)"/g)]
  .map(([, d, style]) => `<path d="${d.replace(/\s+/g, ' ')}" style="${style}"/>`);
if (paths.length !== 3) throw new Error(`Expected 3 mark paths, found ${paths.length}`);

const markBody = `<defs>${gradients.join('')}</defs>${paths.join('')}`;

// Mark bounds in logo units: x 2.7 to 113.5, y 3.1 to 160.7. Square box
// centered on the mark, with a hair of padding.
const BOX = { cx: 58.1, cy: 81.9, size: 164 };
const viewBox = (pad = 0) => {
  const s = BOX.size + pad * 2;
  return `${(BOX.cx - s / 2).toFixed(1)} ${(BOX.cy - s / 2).toFixed(1)} ${s.toFixed(1)} ${s.toFixed(1)}`;
};

const markSvg = ({ pad = 0, bg } = {}) => {
  const vb = viewBox(pad);
  const [x, y, w, h] = vb.split(' ');
  const rect = bg ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${rect}${markBody}</svg>`;
};

const png = (svg, size) =>
  sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer();

// favicon.svg: transparent, tight.
fs.writeFileSync(path.join(PUBLIC, 'favicon.svg'), markSvg() + '\n');

// favicon.ico: PNG-compressed entries (supported by every browser since IE Vista).
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map((s) => png(markSvg(), s)));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(icoImages[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += icoImages[i].length;
});
fs.writeFileSync(path.join(PUBLIC, 'favicon.ico'), Buffer.concat([header, ...icoImages]));

// Opaque icons: iOS fills transparency with black, so give them a white tile.
const opaque = markSvg({ pad: 22, bg: '#ffffff' });
fs.writeFileSync(path.join(PUBLIC, 'apple-touch-icon.png'), await png(opaque, 180));
fs.writeFileSync(path.join(PUBLIC, 'icon-192.png'), await png(opaque, 192));
fs.writeFileSync(path.join(PUBLIC, 'icon-512.png'), await png(opaque, 512));
// Maskable: launchers crop to a circle, so keep the mark inside the inner 80%.
fs.writeFileSync(
  path.join(PUBLIC, 'icon-maskable-512.png'),
  await png(markSvg({ pad: 46, bg: '#ffffff' }), 512),
);

// og-image.png: 1200x630 social preview. Full logo on white, brand-blue rule.
const W = 1200, H = 630;
const logoW = 820;
const logoPng = await sharp(Buffer.from(logo), { density: 600 }).resize({ width: logoW }).png().toBuffer();
const { height: logoH } = await sharp(logoPng).metadata();
await sharp({ create: { width: W, height: H, channels: 4, background: '#ffffff' } })
  .composite([
    { input: logoPng, left: Math.round((W - logoW) / 2), top: Math.round((H - 24 - logoH) / 2) },
    { input: { create: { width: W, height: 24, channels: 4, background: '#1074b4' } }, left: 0, top: H - 24 },
  ])
  .png()
  .toFile(path.join(PUBLIC, 'og-image.png'));

console.log('Icons and og-image.png written to public/');
