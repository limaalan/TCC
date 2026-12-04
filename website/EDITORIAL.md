# Revisão editorial do portal

## Direção aplicada

O manual explica como baixar, abrir, conectar e jogar com o cliente. Hospedagem, rede, execução do servidor, código e exportação pertencem à documentação técnica. Atributos de armas, controles, efeitos e regras permanecem no manual como informação de jogabilidade.

O percurso técnico parte de conceitos e de uma partida local, acompanha os eventos de movimento e combate e só então aprofunda sistemas. Quem deseja apenas hospedar encontra uma entrada independente para os pacotes de servidor.

Nomes de teclas e botões usam código inline com backticks: `Q`, `LB`, `B`, `Shift`, `Quickplay`. Destaque cada tecla separadamente, inclusive em tabelas; não substitua esse padrão por negrito. Em legendas JSX do MDX, use `<code>` para obter o mesmo destaque. Textos alternativos de imagens permanecem em texto simples, sem marcação.

A documentação técnica usa títulos descritivos do assunto e explicações diretas sobre o funcionamento. Exemplos: “Como as ações dos jogadores são replicadas”, “Processamento e replicação dos disparos” e “Comunicação em rede”. Evite títulos figurativos, slogans e tom de apresentação comercial, como “Da tecla à tela da outra pessoa” ou “O disparo tem uma história”. A ordem gradual dos conceitos e os exemplos práticos permanecem; as introduções devem indicar o que o sistema faz e qual parte a página documenta.

## Mudanças

- Manual: download somente do cliente, executáveis Windows/Linux explícitos, conexão com endereço/porta fornecidos pelo organizador; remoção de hospedagem, loopback, UDP, firewall, InputMap e linguagem interna.
- Títulos e instruções mais diretos. Highrise passa a orientar um primeiro percurso e reutiliza uma captura real de KOTH para relacionar a arena ao objetivo, sem inventar posições de itens ou rotas não verificadas.
- Novo `technical/server-run.mdx`: pacotes prontos, comandos Windows/Linux, endereço por contexto, porta, conferência e encerramento.
- `technical/environment.mdx`: preparação de desenvolvimento, importação separada, código compartilhado, partida local e diagnóstico inicial. Exportação com Docker fica em infraestrutura.
- Introdução com entradas por objetivo e uma sequência de leitura, sem duas listas concorrentes de navegação.
- `technical/systems.mdx` preserva a URL anterior como entrada de consulta. Três páginas aprofundam jogador/ciclo de vida, combate/inventário e coletáveis/melhorias/objetivos, com responsabilidades e verificações observáveis.
- Contribuição inclui um exercício documental de dano da pistola de 35 para 40, comparação controlada e retorno ao padrão. O recurso do jogo não foi alterado pelo exercício.
- Arte acompanha referência, modelagem, materiais, animação, expressões e integração na Godot. A descrição da fabricação do portal fica nos READMEs dos materiais. Áudio explica origem e caminho do arquivo até o evento.
- Limitações distingue comportamento atual e evolução. Corrigidas afirmações antigas sobre ausência de Pages, workflows e modelos 3D.
- Publicação distingue automações do jogo e do site. A mesma distinção foi corrigida em `docs/publishing.md`, a fonte canônica incorporada, para manter uma única origem para esse procedimento.

## Organização resultante

Manual: 11 páginas. Técnica: 23 páginas editoriais e seis guias operacionais incorporados. As duas sidebars continuam independentes. As URLs das páginas existentes foram preservadas; as novas páginas entram como aprofundamentos ou caminhos específicos.

## Validação

- `npm run build`: aprovado; 42 páginas HTML.
- `npm run typecheck`: aprovado.
- `npm test`: sete testes existentes aprovados; não houve mudança da lógica das demonstrações.
- `npm run verify:build`: 1.526 referências internas verificadas sob `/TCC/`.
- Verificação adicional do HTML: 365 links com fragmentos, sem âncoras ausentes.
- Caminhos dos componentes `Source`: todos encontrados no repositório. Nenhuma substituição de codificação inválida encontrada nas páginas editoriais.
- Navegador: manual, entrada para servidor pronto, navegação dos novos sistemas, diagrama de coletáveis, fluxo de publicação e exercício de contribuição conferidos. Sem erros ou avisos observados no console. Manual testado em 390 × 844, com conteúdo de 375 px úteis e sem overflow horizontal; ligação da introdução para o guia de servidor também conferida nessa largura.
- A revisão não executou os comandos de hospedagem em novos ambientes nem o exercício de alteração do jogo. Esses exemplos foram confrontados com as fontes; os testes desta tarefa são do portal.

## Escopo

Mudanças em `website/` e na redação de escopo dos workflows em `docs/publishing.md`. Jogo, relatório acadêmico, workflows, modelos e imagens não foram alterados. A captura KOTH já existia e foi reutilizada. O estudo local do ícone permanece separado desta revisão. Sem push ou publicação desta atualização editorial.


## Revisão de organização e conteúdo — 2026-12-04

O portal permanece com as duas entradas originais. O manual tem nove páginas e usa barras relativas de dano potencial por disparo, cadência (disparos por segundo) e precisão, normalizadas pelo maior atributo da categoria entre as armas atuais. Os valores técnicos permanecem nas fichas da seção de combate. Instalação e conexão, TDM e KOTH foram consolidados. Highrise fica em Mapas.

A parte técnica contém 23 páginas editoriais e quatro referências geradas, distribuídas por assunto. Conceitos da Godot permanecem para programadores que não conhecem a engine. Foram separadas as explicações de rede, os sistemas e os procedimentos. Os resultados exploratórios permanecem no relatório acadêmico; o piloto com bots tem um guia próprio. Os guias originais continuam no repositório. As rotas descontinuadas recebem redirecionamentos estáticos.

A animação de interpolação permanece ativa e os valores do par aparecem apenas durante a pausa. Não houve alteração da lógica do jogo. A validação desta revisão é executada pelo workflow de documentação.
