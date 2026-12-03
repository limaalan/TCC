# Materiais para a documentação e o relatório

Materiais produzidos a partir dos recursos reais de Jump’n’Shoot, mantidos separados do portal para inclusão posterior no relatório. **Nenhum arquivo do relatório foi editado.** As cópias para a web ficam em `website/static/`; esta pasta guarda as imagens maiores, as fontes dos diagramas e a procedência.

## O que usar

| Pasta | Conteúdo e uso |
| --- | --- |
| `renders/` | 11 PNGs transparentes, 1920 × 1440: personagens azul/vermelho, três armas, granada, quatro coletáveis e estrutura de Highrise |
| `plates/` | Pranchas PNG com fundo claro e nomes: `characters.png` (1600 × 780), `weapons.png` (2400 × 780), `pickups.png` (2400 × 1470) |
| `diagrams/` | `match-flow` e `shot-flow`, cada um em SVG editável e PNG (1500 × 1255); o PNG pode ser incluído diretamente no LaTeX |
| `metadata/` | Um JSON por modelo: fontes, SHA-256, versão do Blender, quantidade de vértices/triângulos e tamanho da exportação |
| `catalog.json` | Seleção dos recursos e transformações de apresentação |
| `scripts/` | Processo reproduzível de exportação, renderização e preparação das imagens |
| `icon-study/` | Render aprovado da cabeça, comparação de câmeras e tamanhos de avaliação; origem do ícone usado no site |
| `animations/` | GIF do personagem em idle com câmera orbital, poster e metadados; versão WebP no portal |
| `controls/` | Diagrama do controle em SVG e PNG, adaptado do desenho do autor no Google Slides; referência e procedência preservadas |
| `interface/` | Capturas anotadas do HUD geral e KOTH sem a margem branca externa da exportação; PNGs sem redimensionamento |
| `materials/` | Material laranja interno da melhoria de dano recuperado do histórico de autoria, aplicado somente à cópia documental |

Os PNGs das pranchas e dos diagramas registram 300 dpi. Para o relatório, ajuste a largura de inserção; a quantidade de pixels determina o detalhe disponível. Os renders individuais mantêm transparência para composição em fundo claro ou escuro.

## Legendas sugeridas

- **Personagens:** “Representação dos personagens das equipes azul e vermelha, com corpo flutuante e anéis orbitais. Renderização produzida a partir dos modelos do jogo.”
- **Armas:** “Modelos da pistola, da submetralhadora e da espingarda implementadas em Jump’n’Shoot.”
- **Coletáveis:** “Recursos visuais associados à reposição de vida, munição e granadas e às melhorias temporárias de dano e cadência.”
- **Highrise:** “Recorte da estrutura de Highrise: pavimentos e pilares posicionados conforme a cena do cliente. Elementos de cenário e entidades da partida foram omitidos.”
- **Fluxo da partida:** “Etapas de preparação de uma partida, do menu à arena, com responsabilidades de cliente e servidor.”
- **Fluxo do disparo:** “Caminho de um disparo, da resposta local à consulta histórica e aplicação do dano no servidor.”

Sugestão de fonte para avaliação do autor: “Elaboração própria a partir dos recursos e da implementação do projeto.” Os renders não são capturas da execução da Godot: possuem câmera e iluminação de estúdio. Não foram gerados por IA nem reutilizados de slides anteriores. O diagrama em `controls/` adapta o desenho do autor no Google Slides; sua origem e as atualizações estão documentadas nessa pasta.

## Procedência e limites

A base do catálogo é o commit indicado em `catalog.json`. A geometria deriva dos `.glb` consumidos pelo cliente; os `.blend` de autoria não foram salvos nem alterados. Highrise também lê os materiais do `.blend` para recuperar as cores da referência do autor. Usar a geometria importada evita exportar versões históricas que podem divergir da cena atual. O processo foi realizado no Blender 5.0.1; o jogo continua fixado em Godot 4.5.1.

- Personagens: corpo e anéis em pose estática de repouso, com materiais dos times. A correção dos eixos dos ossos importados é necessária para posicionar os anéis. O brilho dos anéis é aproximado pelo material de estúdio, sem reproduzir o pós-processamento Godot.
- Armas e granada: geometria e materiais do modelo importado; orientação ajustada para apresentação.
- Coletáveis: texturas de face incorporadas conforme os overrides das cenas wrapper, preservando os UVs existentes. A face sobre a estrela mantém a deformação da malha original. A melhoria de dano recupera o material laranja `inner` do histórico `fa4038f`; o GLB e o `.blend` atuais têm essa faixa neutra. A procedência da cor restaurada apenas na cópia documental está em `materials/README.md`.
- Highrise: três pisos importados e pilares BoxMesh reconstruídos com dimensões e transformações da cena real. A cópia documental recupera de `highRise.blend` os materiais `Material.002` (amarelo), `Material.003` (azul), `Material.004` (vermelho) e `Material` (pilares neutros). São três materiais de pavimento e um material neutro para a estrutura. Os GLBs usados atualmente no jogo têm os pisos inferiores neutros; a referência de autoria foi reaplicada somente à documentação, conforme solicitado. Não representa a arena completa: omite andaimes, fundo, props, plataformas, coletáveis, objetivos e colisões.
- GLBs web: estáticos, sem rigs, animações, câmeras ou luzes; dimensão máxima normalizada em 2 unidades. Não usar para inferir escala do jogo. Texturas limitadas a 1024 px e incorporadas, sem compressão que exija decodificador externo.

Modelos e texturas são recursos do projeto do autor. Esta produção não atribui uma nova licença global a eles; consulte as condições de origem e `THIRD_PARTY_NOTICES.md` antes de redistribuir. Os novos diagramas e scripts fazem parte desta contribuição documental. Não foram incorporados novos ícones de terceiros ou fontes tipográficas aos arquivos 3D. As pranchas e os PNGs usam a fonte Segoe UI instalada no Windows; o SVG referencia a fonte, sem embuti-la.

## Reproduzir

Execute a partir da raiz do repositório, ajustando o caminho do Blender:

```powershell
& 'C:/Program Files/Blender Foundation/Blender 5.0/blender.exe' --background --factory-startup --disable-autoexec --python-exit-code 1 --python assets/documentation/scripts/export_blender.py
python -m venv .venv-doc-assets
.venv-doc-assets/Scripts/python.exe -m pip install -r assets/documentation/scripts/requirements.txt
.venv-doc-assets/Scripts/python.exe assets/documentation/scripts/prepare_images.py
.venv-doc-assets/Scripts/python.exe assets/documentation/scripts/draw_flows.py
cd website
npm ci
npm run verify:models
```

Para um modelo apenas: acrescente `-- --only pistol` ao comando Blender. `--size` e `--samples` permitem testes rápidos; os padrões finais são 1920 e 32. Os scripts Pillow usam as fontes do Windows em `C:/Windows/Fonts`; adapte esse caminho em outro sistema. Não versione o ambiente virtual.

O Blender grava os GLBs em `website/static/models/` e os renders nesta pasta. `prepare_images.py` gera os WebPs e `website/src/data/models.json`. `draw_flows.py` mantém os dois formatos de cada diagrama a partir das mesmas coordenadas. O portal não precisa de Blender ou Python para executar: as saídas já estão versionadas.
