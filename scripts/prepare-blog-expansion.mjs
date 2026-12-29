import sharp from 'sharp';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
const directory = process.argv[2];
if (!directory) throw new Error('Provide the directory containing the generated originals.');
const manifest = JSON.parse(await readFile('docs/blog-expansion-images.json', 'utf8'));
for (const image of manifest.images) {
  const source = resolve(directory, image.generatedFile);
  for (const [suffix, width, height, quality] of [['', 1440, 960, 84], ['-thumb', 640, 427, 80]]) {
    const destination = `public/images/blog/${image.slug}-color${suffix}.webp`;
    await sharp(source).resize(width, height, { fit: 'inside' }).webp({ quality, effort: 6 }).toFile(destination);
    const info = await stat(destination);
    if (info.size > 200000) throw new Error(`Image exceeds budget: ${destination}`);
    console.log(`${destination}: ${info.size} bytes`);
  }
}
