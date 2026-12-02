# Jump’n’Shoot — portal de documentação

Portal estático em português brasileiro, com Docusaurus 3.10.2, TypeScript, React, MDX, Mermaid e Infima. Blog e exemplos do template não são utilizados. Não há backend nem publicação configurada.

## Requisitos e execução

Use **Node.js 24 LTS** (versão usada na validação: 24.12.0) e npm. O mínimo declarado é Node 22.18: os testes usam remoção nativa de tipos TypeScript. `.nvmrc` registra a versão de referência.

Na raiz do clone:

```bash
git fetch origin
git switch doc-site
cd website
npm ci
npm start
```

Abra o endereço impresso no terminal, normalmente **http://localhost:3000/TCC/**. Mantenha o terminal em execução. O prefixo `/TCC/` também é usado localmente para reproduzir a futura hospedagem.

```bash
npm test
npm run typecheck
npm run build
npm run verify:build
npm run serve
```

O último comando serve a produção em **http://localhost:3000/TCC/** por padrão. Para mudar a porta: `npm run serve -- --port 3100`. O build fica em `build/`, ignorado pelo Git. Encerre o servidor com Ctrl+C.

## Organização

- `docs/manual/`: 11 páginas para jogadores; a sidebar `manual` é independente.
- `docs/technical/`: 15 páginas editoriais e 6 guias canônicos incorporados; sidebar `technical`.
- `src/pages/index.tsx`: página inicial personalizada.
- `src/components/Media/`: fichas de armas, imagens, galeria, áudio, vídeo e referências.
- `src/components/NetworkDemos/`: interface das demonstrações.
- `src/core/`: cálculo testado, formatação e relógio da demonstração.
- `src/css/custom.css`: tokens de tema, layout mobile first e estilos Infima.
- `static/img/` e `static/audio/`: recursos pequenos selecionados; veja `ASSETS.md`.
- `scripts/sync-sources.mjs`: incorpora guias e extrai definições de armas.
- `scripts/verify-build.mjs`: verifica caminhos internos e arquivos estáticos na produção.

## Uma fonte para os guias operacionais

Os originais `../docs/{architecture,build,configuration,publishing,maintenance,metrics}.md` permanecem a fonte canônica. `npm start`, `npm run build` e `npm run typecheck` executam a sincronização automaticamente. As cópias geradas em `docs/technical/reference/` são ignoradas pelo Git. Seus links relativos apontam para os originais na branch `doc-site`, e o botão de edição aponta ao arquivo original.

As fichas de armas são geradas dos três `.tres` em `../initial_project/shared/weapons/data/` para `src/data/weapons.json`, também ignorado. Execute `npm run sync` depois de alterar os originais enquanto o servidor de desenvolvimento está aberto. As demais páginas são adaptações editoriais e exigem conferência quando o código muda; seus rodapés indicam as fontes.

O site deve ser desenvolvido e compilado dentro do repositório completo. Copiar somente `website/` sem os guias e recursos compartilhados impede a sincronização. Isso evita manter duas fontes de informação versionadas.

## Adicionar uma página MDX

Crie `docs/manual/minha-pagina.mdx` ou `docs/technical/minha-pagina.mdx`:

```mdx
---
title: Minha página
---

import {GameImage} from '@site/src/components/Media';

# Título da página

Texto e [link relativo](./overview.mdx).

<GameImage src="/img/minha-imagem.png" alt="Descrição objetiva" caption="Origem e contexto." />
```

Inclua o ID sem extensão (`manual/minha-pagina`) na sidebar correspondente em `sidebars.ts`. Use `npm run build` para detectar links e referências quebradas. Diagramas usam blocos de código com linguagem `mermaid`.

## Imagens, áudio e caminhos

Copie apenas recursos necessários para `static/img` ou `static/audio` e registre origem e licença em `ASSETS.md`. Não adicione builds, executáveis, caches ou fontes Blender. Imagens no Markdown devem usar links relativos ou imports; em React use `useBaseUrl('/img/arquivo.png')`. Os componentes de mídia já fazem essa resolução. Links internos React usam `@docusaurus/Link` e caminhos como `/manual/overview`. Evite HTML com `src="/img/..."` cru, que ignora `/TCC/`.

## Componentes MDX

```mdx
import {WeaponStats, ImageGallery, AudioPreview, VideoPlayer, Source} from '@site/src/components/Media';
import {InterpolationDemo, LagCompensationDemo} from '@site/src/components/NetworkDemos';

<WeaponStats />
<ImageGallery images={[{src: '/img/mapa_vertical.png', alt: 'Pavimentos de Highrise', caption: 'Vista da arena.'}]} />
<AudioPreview src="/audio/pistol_sound.ogg" title="Pistola" description="Efeito de disparo do cliente." />
<VideoPlayer />
<InterpolationDemo />
<LagCompensationDemo />
<Source paths={['initial_project/Client/server/lobby.gd']} />
```

`VideoPlayer` incorpora o vídeo real indicado no README somente após clique; oferece link externo. Áudios não iniciam automaticamente. As demonstrações funcionam sem servidor do jogo. Interpolação tem Iniciar/Pausar/Reiniciar, amostras discretas, latência de ida, frequência e buffer; sem par válido, oculta o marcador e explica o estado. Compensação fixa o disparo em 10 s, permite variar ida e buffer e compara posição corrente e histórico discreto. Suas simplificações são explicitadas na interface.

## Hospedagem futura

`url: https://limaalan.github.io` e `baseUrl: /TCC/` estão preparados. Não existe script de deploy, workflow ou configuração do GitHub Pages. A aprovação visual e a publicação ficam para outra etapa.

## Revisão e limites

Consulte `IMPLEMENTATION.md` para base de código, decisões e evidências da validação. `ASSETS.md` registra recursos reutilizados. As informações representam a main inspecionada; limites configurados e ensaios exploratórios não comprovam capacidade de produção. Modelos 3D web estão fora desta entrega; a estrutura MDX permite adicionar componentes futuramente, após exportação manual para GLB.
