import { mkdir, writeFile, copyFile } from 'node:fs/promises';
import { render } from './src/render.mjs';

const html = render();
await mkdir('dist', { recursive: true });
await writeFile('index.html', html);
await writeFile('dist/index.html', html);
for (const asset of ['portfolio.css', 'portfolio.js']) {
  await copyFile(asset, 'dist/' + asset);
}
