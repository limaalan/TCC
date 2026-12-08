# Capturas do HUD sem margem de exportação

As versões desta pasta retiram exclusivamente a margem branca externa dos PNGs anotados em `docs/report/figuras/tcc2/`. A captura e suas marcações foram preservadas pixel a pixel, sem redimensionamento ou geração por IA. Os arquivos originais do relatório não foram modificados.

| Arquivo | Dimensões originais | Retângulo preservado (largura × altura + x + y) |
| --- | --- | --- |
| `hud-geral-anotada.png` | 1378 × 1438 | 1280 × 1342 + 48 + 48 |
| `hud-koth-anotada.png` | 1376 × 1296 | 1280 × 1200 + 48 + 48 |

Os PNGs podem ser reaproveitados no relatório. Suas cópias em `website/static/img/` mantêm os nomes anteriores, atualizando as imagens tanto do manual quanto da documentação técnica, inclusive a página de Highrise.

Para reproduzir, com ImageMagick instalado, execute na raiz do repositório:

```powershell
./assets/documentation/scripts/prepare_hud_images.ps1
```

O script confere as dimensões e os limites da margem antes de recortar. Se os originais mudarem, ele interrompe a execução para que o novo enquadramento seja revisado.
