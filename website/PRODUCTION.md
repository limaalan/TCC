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

Modelos carregam apenas por ação do visitante, com poster e alternativa em imagem. Os arquivos de maior resolução ficam fora do bundle do portal em `assets/documentation/`. Cada recurso possui origem e uso indicados no manifesto e README. A procedência do áudio e dos ícones existentes permanece preservada.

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
