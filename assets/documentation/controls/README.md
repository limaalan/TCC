# Diagrama dos controles

Adaptação vetorial do desenho de Alan Lima Marques na apresentação [diagramas, slide do controle](https://docs.google.com/presentation/d/1HWLey8SRijKmw5QNuXGnWPY_tcfPsrvMhUsnZwalyH0/edit#slide=id.g1ec57b265ec_0_0), localizada em TCC/TCC1 no Google Drive. A apresentação original não foi modificada.

- `source-controller.png`: imagem de referência do slide, obtida em 3 de dezembro de 2026, com 1600 × 900 px.
- `controller.svg`: adaptação editável, com desenho e chamadas reorganizados para o manual, sem geração de imagem por IA.
- `controller.png`: versão para o relatório, com 1500 × 1406 px e resolução declarada de 300 dpi.
- A cópia do SVG usada pelo portal fica em `website/static/img/produced/controller.svg`.

Os comandos foram conferidos em `initial_project/Client/project.godot`: movimento no analógico esquerdo; corrida ao pressioná-lo; mira no direito; salto em A; disparo em RT/RB; granada em LB/B; troca de arma no direcional esquerdo/direito; pausa em Menu/Start. A adaptação acrescenta a granada e as alternativas de disparo ausentes no desenho antigo. Os botões sem chamada não têm uma ação de partida documentada nesta figura. O layout Xbox serve como referência; a tabela do manual contém as mesmas ações e os comandos de teclado e mouse.

Para atualizar os arquivos após editar o SVG, execute na raiz do repositório, com ImageMagick instalado:

```powershell
Copy-Item assets/documentation/controls/controller.svg website/static/img/produced/controller.svg
magick -background none -density 150 assets/documentation/controls/controller.svg -units PixelsPerInch -density 300 assets/documentation/controls/controller.png
```

Legenda sugerida: “Disposição dos comandos de Jump’n’Shoot em um controle com layout Xbox.” Fonte: adaptação do desenho do autor, com comandos conferidos na configuração do cliente.
