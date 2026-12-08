# Jump’n’Shoot — portal de documentação

Portal estático em português brasileiro, com Docusaurus 3.10.2, TypeScript, React, MDX, Mermaid e Infima. Blog e exemplos do template não são utilizados. Não há backend. A publicação é administrada pelo workflow `docs.yml`.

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
npm run verify:models
npm run serve
```

O último comando serve a produção em **http://localhost:3000/TCC/** por padrão. Para mudar a porta: `npm run serve -- --port 3100`. O build fica em `build/`, ignorado pelo Git. Encerre o servidor com Ctrl+C.

## Organização

- `docs/manual/`: 9 páginas para jogadores; instalação e modos consolidados.
- `docs/technical/`: explicações de arquitetura, redes e sistemas; guias operacionais organizados por objetivo.
- `src/pages/index.tsx`: página inicial personalizada.
- `src/components/Media/`: fichas de armas, imagens, galeria, áudio, vídeo e referências.
- `src/components/NetworkDemos/`: interface das demonstrações.
- `src/components/CharacterPreview/`: apresentação compacta de um personagem em idle e câmera orbital, em loop e com imagem estática para movimento reduzido.
- `src/components/PickupGallery/`: cinco imagens individuais transparentes de coletáveis, em cartões que acompanham os temas claro/escuro e permitem ampliação.
- `src/components/ShotFlow/`: fluxo do disparo em cartões HTML, usado apenas em `technical/shot-flow.mdx`. O SVG e o PNG originais continuam preservados para o relatório; os demais diagramas seguem como imagens.
- `src/components/ModelExplorer/`: visualizador 3D sob demanda, com imagem inicial e download.
- `src/core/`: cálculo testado, formatação e relógio da demonstração.
- `src/css/custom.css`: tokens de tema, layout mobile first e estilos Infima.
- `static/img/` e `static/audio/`: recursos pequenos selecionados; veja `ASSETS.md`.
- `static/models/`: 11 GLBs estáticos autocontidos, produzidos no Blender a partir dos modelos do jogo.
- `../assets/documentation/`: renders maiores, pranchas, diagramas, scripts e procedência para o relatório.
- `scripts/sync-sources.mjs`: incorpora guias e extrai definições de armas.
- `scripts/verify-build.mjs`: verifica caminhos internos e arquivos estáticos na produção.

## Uma fonte para os guias operacionais

Os originais `../docs/{build,configuration,publishing,metrics}.md` permanecem a fonte canônica. `npm start`, `npm run build` e `npm run typecheck` executam a sincronização automaticamente. Arquitetura e manutenção têm páginas explicativas próprias; seus guias originais continuam no repositório. As cópias geradas em `docs/technical/reference/` são ignoradas pelo Git. Seus links relativos apontam para os originais na branch `doc-site`, e o botão de edição aponta ao arquivo original.

As fichas de armas são geradas dos três `.tres` em `../initial_project/shared/weapons/data/` para `src/data/weapons.json`, também ignorado. Execute `npm run sync` depois de alterar os originais enquanto o servidor de desenvolvimento está aberto. As demais páginas são adaptações editoriais e exigem conferência quando o código muda; as páginas técnicas indicam as fontes. O manual usa linguagem de jogador e não inclui rodapés de caminhos internos.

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
import {ModelExplorer} from '@site/src/components/ModelExplorer';
import {CharacterPreview} from '@site/src/components/CharacterPreview';

<WeaponStats />
<ModelExplorer group="weapons" />
<CharacterPreview />
<ImageGallery images={[{src: '/img/mapa_vertical.png', alt: 'Pavimentos de Highrise', caption: 'Vista da arena.'}]} />
<AudioPreview src="/audio/pistol_sound.ogg" title="Pistola" description="Efeito de disparo do cliente." />
<VideoPlayer />
<InterpolationDemo />
<LagCompensationDemo />
<Source paths={['initial_project/Client/server/lobby.gd']} />
```

`VideoPlayer` incorpora diretamente o vídeo real indicado no README, com miniatura e controles do YouTube, sem reprodução automática; oferece também link externo. Áudios não iniciam automaticamente. As demonstrações funcionam sem servidor do jogo. Interpolação inicia automaticamente e tem Iniciar/Pausar/Reiniciar, amostras discretas, latência de ida, frequência e buffer; sem par válido, oculta o marcador e explica o estado. Compensação fixa o disparo em 10 s, permite variar ida e buffer e compara posição corrente e histórico discreto. Suas simplificações são explicitadas na interface.

## Modelos 3D e materiais de relatório

Para apresentar os coletáveis sem a prancha de fundo claro, importe `PickupGallery` de `@site/src/components/PickupGallery` e use `<PickupGallery />` no MDX. Ele reutiliza os cinco renders individuais em `static/img/produced/`; nomes, texto alternativo e ordem ficam no componente. As regras e efeitos continuam na página do manual.

`ModelExplorer` aceita os grupos `characters`, `weapons`, `pickups` e `map`, definidos em `src/data/models.json`. Armas e mapa abrem diretamente em 3D, com imagem de fallback durante o carregamento ou em caso de erro. Os cards do manual usam um visualizador compacto por arma. `weapons` inclui pistola, SMG, espingarda e granada; trocar a seleção também abre o objeto diretamente. Nos outros grupos, a imagem precede o carregamento sob demanda e `Voltar à imagem` remove o visualizador. Cada visualizador apresenta um objeto de cada vez, sem rotação automática. Os três cards podem carregar em paralelo. Use `audience="player"` no manual para uma legenda simples, sem detalhes de exportação ou download técnico. A biblioteca e os modelos são servidos localmente; não há CDN ou backend de modelos.

Para adicionar um recurso, prepare o GLB autocontido e o poster WebP; registre-os no manifesto e na procedência. Os scripts e o processo completo estão em `../assets/documentation/README.md`. Não é necessário instalar Blender/Python para executar ou compilar o site. `npm run verify:models` usa o validador Khronos e confere a ausência de arquivos externos, rigs, câmeras e animações. `WeaponStats` recebe `showSources` na documentação técnica; o padrão omite links de código no manual.

## Hospedagem

`url: https://limaalan.github.io` e `baseUrl: /TCC/` também são usados no preview. O workflow de documentação já existente pode publicar ao receber push em `doc-site`. O workflow publica alterações enviadas à branch doc-site.

## Revisão e limites

Consulte `IMPLEMENTATION.md` para o histórico, `PRODUCTION.md` para a produção visual e `EDITORIAL.md` para a revisão do conteúdo e da navegação. `ASSETS.md` registra recursos reutilizados. Limites configurados e ensaios exploratórios não comprovam capacidade de produção. Os modelos web são representações estáticas para consulta; não executam o jogo.
