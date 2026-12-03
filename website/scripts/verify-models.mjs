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
  if (report.issues.numErrors || unwanted) failures++;
  await readFile(resolve('static/img/produced', `${model.id}.webp`));
  console.log(`${file}: ${data.length} bytes; ${report.issues.numErrors} errors, ${report.issues.numWarnings} warnings; ${unwanted} unwanted resources`);
  if (report.issues.numErrors) console.log(report.issues.messages);
}
if (failures) throw new Error(`${failures} invalid models`);
console.log(`${manifest.length} self-contained static GLBs validated with Khronos glTF Validator.`);
