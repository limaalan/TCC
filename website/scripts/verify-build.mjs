import {readdir, readFile, stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../build/', import.meta.url));
const files = [];
async function walk(dir) {
  for (const item of await readdir(dir, {withFileTypes: true})) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) await walk(file);
    else if (item.name.endsWith('.html')) files.push(file);
  }
}
await walk(root);
const exists = async file => stat(file).then(s => s.isFile()).catch(() => false);
let checked = 0;
const failures = new Set();
for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = raw.replaceAll('&amp;', '&');
    if (!target.startsWith('/')) continue;
    if (target.startsWith('//')) continue;
    if (!target.startsWith('/TCC/')) {failures.add(`Fora do baseUrl: ${target}`); continue;}
    const pathname = decodeURIComponent(new URL(target, 'https://limaalan.github.io').pathname.slice(5));
    const local = path.join(root, pathname);
    checked++;
    if (!await exists(local) && !await exists(local + '.html') && !await exists(path.join(local, 'index.html'))) failures.add(`${path.relative(root, file)}: ${target}`);
  }
}
if (failures.size) {
  console.error([...failures].join('\n'));
  process.exitCode = 1;
} else console.log(`${files.length} páginas HTML; ${checked} referências internas verificadas sob /TCC/.`);
