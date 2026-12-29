import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const assetsSrc = path.join(__dirname, 'assets');
const assetsDest = path.join(distDir, 'assets');
const indexSrc = path.join(__dirname, 'index.html');
const indexDest = path.join(distDir, 'index.html');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(assetsDest, { recursive: true });

if (!fs.existsSync(indexSrc)) {
  throw new Error('Missing index.html at project root');
}
if (!fs.existsSync(assetsSrc)) {
  throw new Error('Missing assets/ directory at project root');
}

fs.copyFileSync(indexSrc, indexDest);
fs.cpSync(assetsSrc, assetsDest, { recursive: true });

console.log('Static build complete -> dist/');
