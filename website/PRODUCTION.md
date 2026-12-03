# Produção visual e percurso didático — 03/12/2026

## Escopo autorizado

Enriquecer a documentação com imagens produzidas a partir dos modelos reais, exportar GLBs no Blender para visualização MDX, separar o conteúdo dirigido ao jogador e introduzir gradualmente a implementação ao desenvolvedor. O projeto é um jogo completo e um estudo de caso; não é apresentado como framework ou pacote genérico de multiplayer. A homepage discreta aprovada permanece.

Somente commits locais em `doc-site`, sem push ou publicação. Preservar jogo, workflows, guias canônicos e fontes do relatório. Além de `website/`, usar `assets/documentation/` para imagens de relatório, diagramas, scripts e procedência, conforme pedido adicional do autor. A autorização atual inclui modelos 3D e substitui sua exclusão da primeira versão.

## Plano de execução e revisão

- [x] Inspecionar recursos atuais, produzir exportações estáticas GLB e renderizações; registrar transformações e fontes.
- [x] Integrar visualizador 3D sob demanda e imagens de fallback; validar exportações e acessibilidade básica.
- [x] Enriquecer o manual com identificação visual dos objetos e instruções voltadas ao jogador.
- [x] Criar percurso técnico: conceitos mínimos, primeira partida local, rastreamento de um jogador e seus eventos, sincronização e aprofundamento.
- [x] Verificar modelos, mídia, tipos, testes, build, links e navegador; revisar escopo e registrar esta revisão somente em commit local.

Trabalho e revisão nesta conversa. Apresentação segue React/MDX/Infima, mobile first, sem testes unitários que apenas espelhem JSX. A inspeção inicial de arquivos Blender é um script exploratório descartável; os validadores permanentes verificam os arquivos exportados. A produção é feita com Blender, sem imagens substitutas geradas por IA.

## Critérios de qualidade

GLBs autocontidos, sem câmera/luz/colisores auxiliares; texturas e materiais incorporados; sem depender de CDN para decodificação. Renderizações identificadas como ilustrações, com câmera e iluminação próprias. Personagens montados a partir de corpo e anéis reais, com materiais dos times. Não presumir equivalência visual exata ao pós-processamento Godot. Mapa apresentado como estrutura estática, com o que foi incluído e omitido explicitado.

Armas, granada e Highrise abrem diretamente em 3D, conforme ajuste solicitado após a primeira revisão. Os demais modelos carregam por ação do visitante, com poster e alternativa em imagem. Os arquivos de maior resolução ficam fora do bundle do portal em `assets/documentation/`. Cada recurso possui origem e uso indicados no manifesto e README. A procedência do áudio e dos ícones existentes permanece preservada.

## Entrega desta revisão

- 11 GLBs: dois personagens, três armas, uma granada, quatro coletáveis e um recorte estrutural de Highrise. Total aproximado de 1,11 MiB.
- 11 renders transparentes de 1920 × 1440, três pranchas identificadas e dois diagramas em SVG/PNG para inclusão posterior no relatório. Os WebPs do site são cópias otimizadas.
- `ModelExplorer` em MDX, carregamento local sob demanda, seleção, poster, fallback, controle por teclado e encerramento da visualização. Legendas técnicas e download aparecem somente na documentação técnica; o manual usa uma legenda de jogador. Anúncios de câmera traduzidos para pt-BR.
- Quatro novas páginas: conceitos mínimos, percurso da partida, percurso do movimento e percurso do disparo. Sidebar e introdução organizam essa sequência antes dos aprofundamentos.
- Manual sem rodapés de código, IDs de predefinições ou detalhes internos de simulação; fichas de armas ilustradas, identificação dos recursos e explicações práticas de melhorias.
- Homepage aprovada preservada. Guias canônicos continuam sincronizados a partir dos originais, sem novas cópias versionadas.

## Evidências de validação

- `npm ci --no-audit --no-fund`: instalação limpa a partir do lockfile concluída, com Node 24.12.0.
- `npm test`: sete testes de cálculo e referências aprovados. Não foi acrescentada lógica de negócio às demonstrações nem testes que apenas espelham JSX.
- `npm run typecheck` e `npm run build`: aprovados em produção.
- `npm run verify:build`: 38 páginas HTML e 1.336 referências internas sob `/TCC/`, sem destinos ausentes.
- `npm run verify:models`: 11 GLBs, zero erros e zero avisos no Khronos glTF Validator; sem rigs/animações/câmeras/arquivos externos. Hashes dos GLBs copiados para o build coincidem com os originais; hashes das fontes registrados nos metadados foram conferidos.
- Navegador integrado: os 11 modelos carregaram em WebGL; seleção, volta à imagem, rotação por setas e anúncios em português conferidos. O limite automático de distância da biblioteca foi ajustado explicitamente para permitir enquadramento completo dos modelos normalizados.
- Imagens e ambos os novos SVGs carregados; percurso por links da sidebar conferido. Temas claro/escuro e tela de 390 × 844 testados. Largura de conteúdo igual à largura disponível (375 px úteis com a barra), sem overflow horizontal nas páginas verificadas; menu móvel navegou até a introdução.
- Interpolação: Iniciar/Pausar mostrou um par válido de estados recebidos. Compensação preservou a referência de tiro 10,000 s, recepção 10,060 s e alvo 9,900 s. Os exemplos continuam didáticos, sem executar Godot.
- Preview reiniciado em modo produção na porta 3100. O processo de desenvolvimento anterior manteve um índice antigo durante a criação de páginas; a produção foi recompilada e a navegação conferida após o reinício. Sem novos erros de execução observados no console da produção.
- Comparação do `npm audit` com o lockfile anterior: os mesmos 24 avisos (5 moderados, 2 altos, 17 críticos), associados à árvore de ferramentas Docusaurus; nenhuma nova entrada com as dependências desta revisão. Atualização dessa árvore fica como manutenção separada, sem `audit fix --force` nesta entrega.

## Revisão e limites

Revisão do diff nesta conversa: sem achado crítico pendente. Somente `website/` e `assets/documentation/` fazem parte desta revisão. Implementação do jogo, relatório, guias originais e workflows preservados. Commits locais em `doc-site`; sem push, merge, PR ou publicação.

As exportações são estáticas e a renderização não replica exatamente iluminação/pós-processamento da Godot. Highrise é um recorte, com omissões descritas junto ao modelo. A face da estrela preserva os UVs de origem. Dispositivos físicos, Safari e leitor de tela não foram testados; o fallback de falha de WebGL foi implementado, mas não foi provocado nesta conferência. Áudios e vídeo existentes não foram alterados ou reavaliados integralmente nesta revisão.

A revisão editorial completa e a aprovação visual continuam com o autor. A sequência introduzida permite reorganizar os aprofundamentos a partir de um percurso concreto, sem apresentar o repositório como toolkit genérico. Materiais do relatório aguardam seleção e inserção pelo autor; nenhuma edição de LaTeX foi feita.

## Ajuste posterior: abertura direta e materiais de Highrise

Armas e Highrise iniciam em 3D, sem imagem inicial ou botão de ativação. A granada integra a mesma seleção de pistola, SMG e espingarda. Trocar o objeto abre o novo modelo automaticamente. Personagens e coletáveis mantêm a ativação sob demanda. O carregamento automático reserva a altura da visualização e oferece nova tentativa em caso de falha.

Investigação dos materiais: os GLBs de execução têm pisos inferiores em concreto neutro; a biblioteca `highRise.blend` ainda preserva `Material.002` amarelo, `Material.003` azul e `Material.004` vermelho. Esses três materiais e o material neutro dos pilares foram aplicados à cópia documental, preservando geometria e transformações. Nenhuma cena, material ou modelo fonte do jogo foi salvo/alterado. GLB, PNG de relatório, WebP e metadados foram atualizados juntos.

`verify:models` recebeu uma verificação de regressão das quatro cores de material efetivamente usadas pelas malhas. Ela falhou no GLB anterior pela ausência de amarelo e passou após a reexportação. Os 11 modelos continuam sem erros ou avisos no validador Khronos. Typecheck e build aprovados; 38 HTMLs e 1.331 referências internas verificadas. No navegador, pistola abriu sem clique, SMG/espingarda/granada abriram ao selecionar e Highrise abriu diretamente com os pavimentos coloridos; sem botões de ativação ou volta à imagem nesses visualizadores e sem erros no console.

A prévia permanece em produção na porta 3100, iniciada pelo CLI `docusaurus serve --host 127.0.0.1 --port 3100 --no-open`. O equivalente npm é `npm run serve -- --host 127.0.0.1 --port 3100`. Por estar em segundo plano, não pertence a um terminal interativo do autor; para iniciá-la depois em primeiro plano, esse comando permite parar com Ctrl+C. Para editar com recarregamento automático, use `npm start` após encerrar a prévia existente. Sem push ou publicação deste ajuste.

## Aplicação do ícone aprovado

O render ortográfico da cabeça do personagem foi aprovado e aplicado à navegação em PNG transparente de 256 px e ao favicon em ICO com sete tamanhos (16–256 px). O preparo retira apenas margens transparentes do render e acrescenta uma margem de segurança. Master, variação de câmera, prova sobre fundos claro/escuro, fontes e scripts ficam em `assets/documentation/icon-study/` e `assets/documentation/scripts/`.

PNG, transparência e tamanhos do ICO verificados. Typecheck, build e 1.526 referências internas aprovados; o HTML aponta aos dois novos arquivos sob `/TCC/`. Navegação conferida no navegador nos temas claro e escuro, com o PNG carregado a partir do recurso local. Créditos e procedência atualizados. O SVG provisório permanece como histórico. A configuração do executável do jogo não foi alterada. Publicação desta alteração autorizada pelo autor por push em `doc-site`.

## Coletáveis individuais e material da melhoria de dano

A página `manual/resources` usa `PickupGallery` com cinco imagens WebP transparentes, nomes e links de ampliação. Os cartões usam tokens do tema; em telas pequenas aparecem em duas colunas e no desktop em três. A prancha anterior continua entre os materiais para o relatório, mas não é mais exibida nessa página.

Investigação do centro branco: o material `inner` existe no GLB e no `.blend` atuais com cor neutra. O material laranja extraído anteriormente foi removido em `aca49e3`; sua versão do commit `fa4038f` foi preservada em `assets/documentation/materials/`. O exportador reaplica essa cor apenas na cópia documental, mantendo geometria, UVs, face amarela e material externo atuais. Render, WebP, prancha, GLB e hashes foram atualizados juntos. A deformação da textura da face na geometria original permanece.

O teste de regressão de material em `verify:models` falhou no GLB anterior e passou após a nova exportação; os 11 modelos tiveram zero erros e avisos Khronos. Transparência e dimensões dos cinco WebPs e hashes das fontes foram conferidos. A nova galeria foi aberta em temas claro/escuro e em 390 × 844, sem overflow horizontal. Não houve mudança nas fontes do jogo, relatório ou workflows.

## Apresentação compacta do personagem

A visão geral do manual substitui a prancha dos dois times por um único personagem azul em largura máxima de 12rem (204 px no tema atual). O Blender reproduz as ações originais `Idle` e `idle` do corpo e dos anéis enquanto a câmera ortográfica completa uma volta de 360°. São três ciclos de idle em seis segundos, amostrados em 75 quadros. O WebP transparente do portal tem 336.120 bytes; o GIF com fundo neutro e o poster PNG ficam separados em `assets/documentation/animations/` para reutilização.

`CharacterPreview` oferece pausa com substituição pelo poster e reprodução novamente. Uma fonte de imagem com `prefers-reduced-motion: reduce` seleciona o poster, e o controle de animação fica oculto nessa preferência. O caminho de preferência reduzida foi conferido na marcação/CSS; não foi emulada uma alteração dessa preferência no sistema operacional nesta rodada.

Foram verificados os 75 quadros e seis segundos de ambas as versões, o loop, a variação das poses de idle e os hashes das fontes. Typecheck e build aprovados; 42 páginas e 1.525 referências internas válidas. No navegador, imagem carregada, largura de 204 px, reprodução, pausa, poster, temas claro/escuro e viewport de 390 × 844 conferidos; conteúdo de 375 px úteis sem overflow e console sem erros/avisos. Intermediários PNG ficam em `tmp/`, ignorados. Modelos e cenas do jogo, relatório, workflows e a prancha original foram preservados. Alteração registrada localmente para revisão.
