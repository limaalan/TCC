# Materiais recuperados para a documentação

`pickup-damage-inner.tres` preserva o material laranja `inner` da melhoria de dano, presente no [commit fa4038f997ef50a1e5b94565e9ba78805735b7b7](https://github.com/limaalan/TCC/blob/fa4038f997ef50a1e5b94565e9ba78805735b7b7/initial_project/Client/assets/meus_assets/damage_pickup/import/inner.tres). Foi removido junto aos materiais extraídos em `aca49e3d49b63a612adef613d72c5cd8ba5bbabe`.

O GLB e o `.blend` atuais mantêm `inner` neutro (`0.8, 0.8, 0.8`); a cena wrapper sobrescreve apenas o material da face. Portanto, o branco do render anterior vinha do recurso atual, não de uma falha ao incorporar a textura da face. Conforme a referência do autor, o material laranja histórico é reaplicado somente ao exportar a cópia documental.

O catálogo registra o override e sua origem entre os hashes. `export_blender.py` aplica a cor ao material `inner` em memória, mantendo a geometria, os UVs, o material vermelho externo e a face amarela atuais. Render, poster, prancha e GLB são atualizados juntos. Nenhum material, cena ou arquivo Blender do jogo é salvo ou alterado. `npm run verify:models` verifica que o material laranja continua atribuído às primitivas do GLB documental.
