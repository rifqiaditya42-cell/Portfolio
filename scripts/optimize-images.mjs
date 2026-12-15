// Converts every PNG under public/assets and public/img to WebP (max 2000px wide)
// and removes the PNG. Run once after adding new images.
import sharp from 'sharp';
import { readdir, unlink, stat } from 'node:fs/promises';
import { join } from 'node:path';

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (e.name.endsWith('.png')) {
      const out = p.replace(/\.png$/, '.webp');
      const before = (await stat(p)).size;
      await sharp(p).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
      await unlink(p);
      console.log(p, Math.round(before / 1024) + 'KB ->', Math.round((await stat(out)).size / 1024) + 'KB');
    }
  }
}
for (const d of ['public/assets', 'public/img/work', 'public/img/cases', 'public/img/people']) await walk(d);
