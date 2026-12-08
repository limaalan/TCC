# Estudo de ícone — cabeça do personagem

Ícone aprovado pelo autor a partir do desenho enviado: somente a cabeça do personagem, vista em três quartos, com câmera ortográfica e expressão do jogo. A proposta principal é usada no site, na navegação e no favicon. A aplicação aos executáveis fica para uma etapa própria.

- `head-three-quarter.png`: proposta principal, PNG RGBA transparente, 1024 × 1024; câmera com 20° de desvio da vista frontal e 20° de elevação, priorizando a leitura dos dois olhos.
- `head-isometric.png`: comparação com projeção isométrica geométrica, 45° na horizontal e aproximadamente 35,264° de elevação. Essa vista deixa parte da expressão menos aparente.
- `head-{16,24,32,48,64,128,256,512}.png`: cópias da proposta principal para avaliação em tamanhos menores.
- `preview.png`: prova sobre fundos claro e escuro e amostras de tamanhos pequenos.
- `metadata.json`: versão do Blender, câmeras e hashes das fontes.

Foi utilizada a malha real da cabeça em `initial_project/Client/assets/meus_assets/char/import/char.glb`, incluindo a pequena esfera acima da ponta. O azul vem de `blue_team_material.tres`; a expressão vem de `char/expressions/normal.png`. Não foi criado um personagem substituto. A iluminação pertence ao estudo e não reproduz o pós-processamento da Godot.

Reproduzir na raiz do repositório com Blender 5.0.1 e o ambiente Python/Pillow descrito no README de `assets/documentation/`:

```powershell
& 'C:/Program Files/Blender Foundation/Blender 5.0/blender.exe' --background --factory-startup --disable-autoexec --python-exit-code 1 --python assets/documentation/scripts/render_icon_study.py
python assets/documentation/scripts/prepare_icon_study.py
```

`prepare_icon_study.py` também produz `website/static/img/jumpnshoot-icon.png` (256 px) e `jumpnshoot-favicon.ico` (16–256 px). Essas saídas recortam apenas as margens transparentes do render e acrescentam 5% de margem de segurança, mantendo a expressão e a geometria aprovadas.

Nenhum modelo, textura ou arquivo de configuração do jogo foi modificado.
