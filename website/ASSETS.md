# Recursos reutilizados

Cópias selecionadas do próprio repositório, sem modificar os originais. Total aproximado: 6,2 MB. Nenhum modelo 3D, executável ou arquivo Blender foi adicionado. As imagens são distribuídas com a procedência preservada; não se declara uma licença global que não exista no projeto.

| Destino em static/ | Origem na raiz do repositório |
| --- | --- |
| img/hud-geral-anotada.png | docs/report/figuras/tcc2/hud-geral-anotada.png; margem externa removida na cópia documental, ver assets/documentation/interface/ |
| img/hud-koth-anotada.png | docs/report/figuras/tcc2/hud-koth-anotada.png; margem externa removida na cópia documental, ver assets/documentation/interface/ |
| img/buffs-ativos-anotados.png | docs/report/figuras/tcc2/buffs-ativos-anotados.png |
| img/mapa_vertical.png | docs/report/figuras/tcc2/mapa_vertical.png |
| img/menu-principal.png | docs/report/figuras/tcc2/menu-principal.png |
| img/resultado-partida.png | docs/report/figuras/tcc2/resultado-partida.png |
| img/arquitetura-geral.png | docs/report/figuras/tcc2/arquitetura-geral.png |
| img/concept-map.png | docs/report/imgs/bg_isometric.png (estudo histórico, não Highrise) |
| img/face-{normal,angry,pain,healed,cry}.png | initial_project/Client/assets/meus_assets/char/expressions/{normal,angry,pain,healed,cry}.png |
| audio/pistol_sound.ogg | initial_project/Client/assets/audio/sfx/pistol_sound.ogg |
| audio/smg_sound.wav | initial_project/Client/assets/audio/sfx/smg_sound.wav |
| audio/shotgun_sound.wav | initial_project/Client/assets/audio/sfx/shotgun_sound.wav |
| audio/jump_land.ogg | initial_project/Client/assets/audio/sfx/jump_land.ogg |

Capturas e arte são materiais do projeto de Alan Lima Marques. Áudio: geração local pelo autor com Stable Audio Open 1.0, conforme [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md), que aponta à licença do modelo. Não classificar como CC0. Consulte os termos de origem para redistribuição externa.

Capturas mostram interface e ícones do jogo. Os desenhos Game-icons.net estão sob CC BY 3.0, com autores e ligações individuais no aviso canônico: Lorc, Delapouite, Skoll, sbed e John Colburn. Os PNGs de ícones não foram copiados separadamente pelo portal. A página de créditos mantém atribuições e link da licença.

`static/img/jumpnshoot-icon.png` é o ícone aprovado para a navegação: renderização da cabeça real do personagem no Blender, com o material azul e a expressão normal do jogo. `jumpnshoot-favicon.ico` contém tamanhos de 16, 24, 32, 48, 64, 128 e 256 px. O preparo remove somente margens transparentes e preserva uma borda de segurança para leitura em tamanhos pequenos. Render de origem, comparações, hashes das fontes e scripts estão em `../assets/documentation/icon-study/` e `../assets/documentation/scripts/`. São recursos derivados dos modelos do próprio projeto, sem nova licença global atribuída.

`static/img/mark.svg` é o símbolo vetorial provisório anterior (mira e anel), preservado como histórico e substituído na navegação e no favicon. Nenhuma marca institucional foi copiada.

Vídeo: `https://www.youtube.com/watch?v=zsKubjGAzS4&list=PLZ1RAzIp2PqY`, indicado no README da main. A reprodução incorporada usa youtube-nocookie.com e depende de disponibilidade externa; o link direto permanece visível antes do carregamento.

## Produção visual adicional

`../assets/documentation/catalog.json` e `metadata/*.json` registram os caminhos e hashes dos recursos originais usados nas 11 exportações. `../assets/documentation/README.md` descreve as transformações, os limites e a reprodução. Os modelos importados reais foram abertos e exportados no Blender 5.0.1; nenhuma fonte `.blend` ou cena do jogo foi alterada.

| Destino no portal | Origem e tratamento |
| --- | --- |
| `static/models/character-{blue,red}.glb` | Corpo e anéis de `Client/assets/meus_assets/char/import/`, montagem conforme wrapper e cores dos materiais dos times |
| `static/models/{pistol,smg,shotgun,grenade}.glb` | Modelos importados das armas em `Client/assets/meus_assets/weapons/` |
| `static/models/pickup-*.glb` | Modelos de `Client/assets/meus_assets/{health,ammo,damage,fire_rate}_pickup/`, com overrides faciais das cenas correspondentes; `pickup-damage` recupera o material laranja `inner` do histórico `fa4038f`, preservado em `assets/documentation/materials/` |
| `static/models/highrise-structure.glb` | Três pisos e pilares posicionados conforme `highRisePlayableArea.tscn`; materiais amarelo, azul, vermelho e neutro recuperados de `highRise.blend` para a representação documental; recorte, não mapa completo |
| `static/img/produced/*.webp` | Renders e pranchas preparados no Blender/Pillow, otimizados para web; originais PNG fora do portal |
| `static/img/produced/{match,shot}-flow.svg` | Diagramas produzidos para esta documentação, baseados nos fluxos reais de cliente/servidor; SVG e PNG para relatório na pasta separada |

As exportações 3D somam aproximadamente 1,11 MiB. Não contêm animações, rig, luzes, câmeras ou texturas externas. Preservam materiais/texturas dos recursos com os ajustes descritos; não equivalem à renderização da Godot. As cópias de consulta têm escala normalizada. Os recursos originais pertencem ao projeto do autor; a produção derivada não estabelece uma nova licença global.

O componente usa `@google/model-viewer` 4.4.0 (Apache-2.0), instalado pelo npm e empacotado localmente. A dependência de desenvolvimento `gltf-validator` é o validador Khronos e não é enviada para execução no navegador. Não há serviço externo de modelos ou decodificador CDN.

## Apresentação animada do personagem

`static/img/produced/character-idle-orbit.webp` substitui a prancha de dois times na visão geral do manual. Foi renderizado no Blender a partir de `char.glb` e `char_rings.glb`, com as ações de idle originais, materiais azuis e câmera orbital. São 75 quadros, seis segundos e transparência, exibidos em loop sem botão de pausa. `character-idle-orbit-poster.webp` oferece a apresentação estática ao preferir movimento reduzido. GIF, poster PNG, parâmetros e procedência ficam em `assets/documentation/animations/`; scripts de render e preparo ficam junto aos demais materiais.

## Diagrama do controle

`static/img/produced/controller.svg` é uma adaptação do desenho de Alan Lima Marques na apresentação “diagramas”, em TCC/TCC1 no Google Drive. As chamadas foram reorganizadas e atualizadas conforme os bindings do cliente, incluindo granada em LB/B e disparo em RT/RB. O desenho original não foi alterado no Drive. SVG editável, PNG para o relatório e referência do slide estão em `assets/documentation/controls/README.md`. A tabela do manual fornece a alternativa textual completa.
