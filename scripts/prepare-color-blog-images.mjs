import sharp from 'sharp';
import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const sourceDirectory = process.argv[2];
if (!sourceDirectory) throw new Error('Pass the directory containing the generated PNG originals.');
const manifest = JSON.parse(await readFile('docs/blog-color-image-prompts.json', 'utf8'));
for (const image of manifest.images) {
  const source = resolve(sourceDirectory, image.generatedFile);
  await sharp(source).resize(1440, 960, { fit: 'inside' }).webp({ quality: 84, effort: 6 }).toFile(image.asset);
  await sharp(source).resize(640, 427, { fit: 'inside' }).webp({ quality: 80, effort: 6 }).toFile(image.thumbnail);
  const sizes = await Promise.all([stat(image.asset), stat(image.thumbnail)]);
  if (sizes[0].size >= 200_000) throw new Error(`Cover exceeds the 200 kB image budget: ${image.asset}`);
  console.log(`${image.slug}: ${sizes.map(item => item.size).join(' + ')} bytes`);
}
