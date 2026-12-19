// Renders the PNG icons from the SVG sources.
// Usage: npm install sharp && node tools/build-icons.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const dir = new URL('../assets/icons/', import.meta.url);
const any = await readFile(new URL('icon.svg', dir));
const maskable = await readFile(new URL('icon-maskable.svg', dir));

const jobs = [
  [any, 'icon-192.png', 192],
  [any, 'icon-512.png', 512],
  [maskable, 'icon-maskable-512.png', 512],
  [maskable, 'apple-touch-icon.png', 180], // iOS applies its own rounding
  [any, 'favicon-32.png', 32],
];

for (const [src, name, size] of jobs) {
  await sharp(src, { density: 384 }).resize(size, size).png().toFile(new URL(name, dir).pathname);
  console.log('wrote', name);
}
