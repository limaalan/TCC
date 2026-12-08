import {readFile, readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import validator from 'gltf-validator';

const root = resolve('static/models');
const manifest = JSON.parse(await readFile('src/data/models.json', 'utf8'));
const files = await readdir(root);
let failures = 0;
for (const model of manifest) {
  const file = `${model.id}.glb`;
  if (!files.includes(file)) throw new Error(`Missing model: ${file}`);
  const data = await readFile(resolve(root, file));
  const report = await validator.validateBytes(new Uint8Array(data), {uri: file});
  const jsonLength = data.readUInt32LE(12);
  const gltf = JSON.parse(data.subarray(20, 20 + jsonLength).toString('utf8'));
  const external = [...(gltf.buffers ?? []), ...(gltf.images ?? [])].filter(item => item.uri && !item.uri.startsWith('data:'));
  const unwanted = (gltf.cameras?.length ?? 0) + (gltf.animations?.length ?? 0) + (gltf.skins?.length ?? 0) + external.length;
  if (model.id === 'pickup-damage') {
    // Author's orange inner material, preserved before cleanup in fa4038f.
    const expected = [0.9764706, 0.5176471, 0.1764706];
    const used = new Set(gltf.meshes.flatMap(mesh => mesh.primitives.map(primitive => primitive.material)));
    const inner = [...used].map(index => gltf.materials[index]).find(material => material.name === 'inner');
    const color = inner?.pbrMetallicRoughness?.baseColorFactor ?? [];
    if (!expected.every((value, index) => Math.abs(value - (color[index] ?? -1)) < 0.0001)) {
      throw new Error('Damage pickup lost its authoring orange inner material.');
    }
  }
  if (model.id === 'highrise-structure') {
    // Authoring palette from highRise.blend: three distinct floors + neutral pillars.
    const palette = [
      [0.8000157, 0.6760520, 0.2054610],
      [0.1886543, 0.1667755, 1.0],
      [0.8619976, 0.1745500, 0.1237129],
      [0.8, 0.8, 0.8],
    ];
    const used = new Set(gltf.meshes.flatMap(mesh => mesh.primitives.map(primitive => primitive.material)));
    const colors = [...used].map(index => gltf.materials[index]?.pbrMetallicRoughness?.baseColorFactor ?? []);
    for (const expected of palette) {
      if (!colors.some(color => expected.every((value, index) => Math.abs(value - color[index]) < 0.0001))) {
        throw new Error(`Highrise lost an authoring material: ${expected.join(', ')}`);
      }
    }
  }
  if (report.issues.numErrors || unwanted) failures++;
  await readFile(resolve('static/img/produced', `${model.id}.webp`));
  console.log(`${file}: ${data.length} bytes; ${report.issues.numErrors} errors, ${report.issues.numWarnings} warnings; ${unwanted} unwanted resources`);
  if (report.issues.numErrors) console.log(report.issues.messages);
}
if (failures) throw new Error(`${failures} invalid models`);
console.log(`${manifest.length} self-contained static GLBs validated with Khronos glTF Validator.`);
