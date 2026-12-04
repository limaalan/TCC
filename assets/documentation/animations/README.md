# Personagem em idle e câmera orbital

Renderização do personagem azul com as ações reais `Idle` (corpo) e `idle` (anéis). Ambas possuem 48 quadros de intervalo; a apresentação de seis segundos contém três ciclos a 24 quadros de origem por segundo e uma volta de câmera ortográfica de 360°. O resultado é amostrado em 75 quadros, com duração de 80 ms por quadro.

- `character-idle-orbit.gif`: versão com fundo neutro para reutilização em materiais. GIF não preserva transparência parcial; esta cópia possui fundo explícito.
- `character-idle-orbit-poster.png`: primeiro quadro transparente para composição e uso estático.
- `character-idle-orbit.json`: parâmetros, amostras das poses, hashes das fontes e dos arquivos derivados.
- `website/static/img/produced/character-idle-orbit.webp`: versão animada transparente e otimizada para o portal.
- `website/static/img/produced/character-idle-orbit-poster.webp`: alternativa estática no portal.

A geometria, o rig e as animações vêm dos GLBs existentes do corpo e dos anéis. Os materiais usam as cores do time azul e a expressão normal. O anel acompanha o osso `hover`, com correção dos eixos importados e do deslocamento da cena wrapper. Câmera, enquadramento e iluminação são próprios da documentação. Nenhum arquivo fonte do jogo foi salvo ou alterado.

Reproduzir na raiz, com Blender 5.0.1 e o ambiente Pillow descrito no README dos materiais:

```powershell
& 'C:/Program Files/Blender Foundation/Blender 5.0/blender.exe' --background --factory-startup --disable-autoexec --python-exit-code 1 --python assets/documentation/scripts/render_character_orbit.py
python assets/documentation/scripts/prepare_character_orbit.py
```

Os PNGs intermediários ficam em `tmp/content-production/character-orbit/frames/`, ignorados pelo Git. Use `-- --preview` no comando Blender para conferir três ângulos antes do render completo; a preparação recusa uma sequência marcada como prévia.

O componente `CharacterPreview` mostra um único personagem em largura máxima de 12rem, sem prancha dos times. A animação é exibida em loop, sem botão de pausa; a preferência `prefers-reduced-motion` seleciona a imagem estática. A prancha original é preservada entre os materiais de relatório.
