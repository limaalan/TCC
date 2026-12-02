// Reuse canonical repository guides and weapon definitions without tracked duplicates.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const website = fileURLToPath(new URL('../', import.meta.url));
const repo = path.resolve(website, '..');
const guides = ['architecture', 'build', 'configuration', 'publishing', 'maintenance', 'metrics'];
await mkdir(path.join(website, 'docs/technical/reference'), {recursive: true});
for (const name of guides) {
  const text = await readFile(path.join(repo, 'docs', name + '.md'), 'utf8');
  const adapted = text.replace(/\]\(([^)]+)\)/g, (match, target) => {
    if (/^(https?:|#|mailto:)/.test(target)) return match;
    const resolved = path.posix.normalize(path.posix.join('docs', target));
    return `](https://github.com/limaalan/TCC/blob/doc-site/${resolved})`;
  });
  const heading = text.match(/^# (.+)/m)?.[1] ?? name;
  await writeFile(path.join(website, 'docs/technical/reference', name + '.md'),
    `---\ntitle: ${JSON.stringify(heading)}\nsidebar_label: ${JSON.stringify(heading)}\ncustom_edit_url: https://github.com/limaalan/TCC/edit/doc-site/docs/${name}.md\n---\n\n> Guia canônico, incorporado automaticamente de \`docs/${name}.md\`. Edite o original no repositório.\n\n${adapted}`);
}
await mkdir(path.join(website, 'src/data'), {recursive: true});
const weapons = [];
for (const [slug, name] of [['pistol', 'Pistola'], ['smg', 'Submetralhadora'], ['shotgun', 'Espingarda']]) {
  const source = `initial_project/shared/weapons/data/${slug}_definition.tres`;
  const text = await readFile(path.join(repo, source), 'utf8');
  const number = key => {
    const value = text.match(new RegExp(`^${key} = ([\\d.]+)$`, 'm'));
    if (!value) throw new Error(`Missing ${key} in ${source}`);
    return Number(value[1]);
  };
  weapons.push({slug, name, source, damage: number('damage'), projectiles: number('projectiles'),
    cooldown: number('shot_cooldown'), startAmmo: number('start_ammo'), maxAmmo: number('max_ammo'),
    automatic: /^is_automatic = true$/m.test(text), slot: number('slot')});
}
await writeFile(path.join(website, 'src/data/weapons.json'), JSON.stringify(weapons, null, 2) + '\n');
console.log('6 guias canônicos e 3 definições de armas sincronizados.');
