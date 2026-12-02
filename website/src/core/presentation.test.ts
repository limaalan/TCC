import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sourceUrl} from './presentation.ts';

test('referências de arquivos usam blob e diretórios usam tree no GitHub', () => {
  assert.equal(sourceUrl('initial_project/Client/ui/hud'), 'https://github.com/limaalan/TCC/tree/doc-site/initial_project/Client/ui/hud');
  assert.equal(sourceUrl('.github/workflows/ci.yml'), 'https://github.com/limaalan/TCC/blob/doc-site/.github/workflows/ci.yml');
});
