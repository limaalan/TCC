# Registro de implementação

Registro histórico da primeira entrega. A revisão posterior com modelos 3D, materiais para o relatório e percurso técnico está em `PRODUCTION.md`; ela amplia o escopo originalmente descrito abaixo. A publicação passou a existir em um workflow adicionado posteriormente pelo autor. As restrições e pendências abaixo referem-se àquela primeira entrega.

## Especificação

O briefing fornecido pelo autor é a especificação desta entrega: um portal estático Docusaurus 3 em português, com entradas distintas para jogadores e desenvolvedores, documentação fundamentada na main e duas demonstrações de rede. Escopo de escrita: somente website/. Sem publicação, PR, merge, workflows, alterações no jogo ou no relatório, ou modelos 3D.

Base inspecionada: `90d5f091c2eceaf93c8903d95c0919d064bf0dc2` (main em 02/12/2026). Branch criada de origin/main em worktree isolado. Alterações locais anteriores preservadas no checkout original.

## Plano e acompanhamento

- [x] Investigar guias, código, recursos, regras e releases.
- [x] Configurar Docusaurus, duas sidebars, tema e página inicial.
- [x] Implementar lógica didática com testes antes da implementação.
- [x] Integrar componentes, manual, documentação técnica e recursos com procedência.
- [x] Validar tipos, testes, produção, navegação, mobile e temas; revisar escopo.
- [x] Criar commits e enviar exclusivamente doc-site.

Implementação e revisão nesta conversa, sem agentes. Configuração e apresentação seguem Infima e CSS mobile first, sem testes unitários de apresentação. A lógica das demonstrações vive em src/core e possui testes com o runner nativo do Node. Revisão considera conteúdo, acessibilidade, limites da simulação e diff contra a main.

## Fontes e decisões

Os seis caminhos docs/architecture.md, build.md, configuration.md, publishing.md, maintenance.md e metrics.md existem na main. São incorporados automaticamente por scripts/sync-sources.mjs antes de desenvolvimento/build, sem cópias versionadas. Links relativos dessas cópias levam aos originais no GitHub. As armas também são extraídas dos recursos .tres pelo mesmo script.

Capturas e áudios selecionados são cópias pequenas e explícitas para distribuição estática; a procedência fica em ASSETS.md. Imagens históricas são identificadas como estudos e não como o Highrise atual. Nenhum recurso 3D é copiado. Não há fonte externa nem dependência de backend. Vídeo só carrega após ação do visitante.

Os materiais blue_team_material.tres e red_team_material.tres usam aproximadamente #86AFFF e #F06763; o tema usa essas referências e tons mais escuros para contraste. Cores históricas do briefing não substituem a implementação atual.

Releases verificadas pela API do GitHub: v0.1.1 e v0.1.0; v0.1.1 oferece quatro pacotes de cliente/servidor Windows/Linux, BUILD.json, SHA256SUMS e image.json. Links de download apontam para Releases sem fixar a versão corrente.

Versão Docusaurus 3.10.2 verificada nas fontes oficiais (https://docusaurus.io/versions). Node de referência: 24; mínimo 22.18 para executar também os testes TypeScript sem transpilador adicional.

## Validação e revisão

- `npm install` e instalação limpa `npm ci`: concluídas; lockfile real, sem node_modules ou build versionados.
- `npm test`: sete testes aprovados. A lógica foi primeiro exercitada com falhas de implementação ausente, depois implementada. Casos: par de interpolação, falta de par, snapshots em trânsito, aquecimento, referência temporal do disparo, comparação de acerto e links para arquivos/diretórios no GitHub.
- `npm run typecheck`: aprovado.
- `npm run build`: aprovado com Docusaurus 3.10.2 e Node 24.12.0. O erro inicial de require.resolveWeak foi isolado ao type=module na raiz do website; o escopo ESM ficou apenas em src/core/package.json, sem afetar os módulos gerados do Docusaurus. O aviso do verificador de atualizações sobre ~/.config é do ambiente e não impediu o build.
- `npm run verify:build`: 34 HTMLs (32 documentos, início e 404), 1.077 referências internas sob /TCC/ sem caminhos ausentes.
- `npm start -- --host 127.0.0.1 --port 3101`: compilou e iniciou. `npm run serve -- --host 127.0.0.1 --port 3100`: iniciou e serviu produção. HTTP 200 para início, entradas das duas seções, ambas as demonstrações, PNG e OGG.
- Navegador integrado real: início desktop e mobile (390 px), navegação das duas sidebars, menu móvel, temas claro/escuro, fichas MDX, galeria, incorporação do vídeo real e áudio verificados. Reprodução de pistola observada com readyState 4, tempo avançando e sem erro. O player YouTube carregou o título do vídeo real. Não foi feita avaliação auditiva subjetiva nem reprodução integral do vídeo.
- Interpolação no navegador: Iniciar/Pausar, par válido com timestamps e fator, buffer zero sem par e Reiniciar voltando ao aquecimento. Compensação: latência de ida alterada para 300 ms; recepção mudou a 10,300 s e consulta permaneceu 9,900 s.
- Inspeção visual encontrou baixo contraste no botão Reiniciar em tema escuro; corrigido e conferido por estilo computado. Um segundo diagrama Mermaid na mesma página ficou vazio no navegador, inclusive ao trocar seu tipo; as transições das salas foram apresentadas em tabela. Os fluxogramas únicos de arquitetura e infraestrutura renderizaram corretamente.
- Preview inicialmente isolado pelo sandbox. A inspeção só se tornou possível após executar o servidor local fora dele; nenhuma alteração de firewall ou configuração de segurança foi feita.
- Revisão de escopo: todas as inclusões estão em website/. Jogo, relatório, guias originais e workflows preservados. Sem merge, PR, deploy, Pages ou modelos 3D. Revisão funcional sem achados críticos pendentes; ensaios e autoridade documentados com suas limitações.

## Pendências e próxima etapa

Aprovação visual do autor, eventual revisão editorial e configuração de publicação ficam para outra tarefa. Modelo 3D web depende de exportação manual para GLB. Não há validação em dispositivos físicos, em todas as combinações de browser, ou medição de acessibilidade com leitor de tela. Os componentes didáticos não executam Godot e explicitam suas simplificações.

## Entrega

Implementação registrada em `216dc0e` e enviada para `origin/doc-site`, criada de `90d5f09`. Link: https://github.com/limaalan/TCC/tree/doc-site. Este registro de encerramento acompanha um segundo commit documental. O diff contra a base contém somente website/. Nenhum merge ou PR foi realizado; o link sugerido automaticamente pelo servidor GitHub no push não foi utilizado.

O checkout original foi mantido na branch anterior com suas alterações locais. O worktree de implementação está em `tmp/doc-site`; após a entrega, fica em HEAD destacado para liberar `git switch doc-site` no checkout principal. Arquivos gerados e dependências permanecem ignorados. Os processos de prévia usados na validação foram encerrados.
