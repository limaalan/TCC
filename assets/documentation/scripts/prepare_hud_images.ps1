$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path
$outputDir = Join-Path $repoRoot 'assets/documentation/interface'
New-Item -ItemType Directory -Force -Path $outputDir | Out-Null

# Coordenadas da captura dentro da exportação anotada. Não redimensiona pixels.
$images = @(
    @{ Name = 'hud-geral-anotada.png'; Size = '1378x1438'; Crop = '1280x1342+48+48' },
    @{ Name = 'hud-koth-anotada.png'; Size = '1376x1296'; Crop = '1280x1200+48+48' }
)

foreach ($entry in $images) {
    $source = Join-Path $repoRoot ('docs/report/figuras/tcc2/' + $entry.Name)
    $destination = Join-Path $outputDir $entry.Name
    $size = & magick identify -format '%wx%h' $source
    if ($LASTEXITCODE -ne 0 -or $size -ne $entry.Size) {
        throw "Dimensões de origem diferentes das verificadas: $($entry.Name)"
    }
    $bounds = & magick $source -format '%@' 'info:'
    if ($LASTEXITCODE -ne 0 -or $bounds -ne $entry.Crop) {
        throw "A margem branca mudou; confira o recorte: $($entry.Name)"
    }
    & magick $source -crop $entry.Crop +repage $destination
    if ($LASTEXITCODE -ne 0) { throw "Falha ao preparar $($entry.Name)" }
    Copy-Item -LiteralPath $destination -Destination (Join-Path $repoRoot ('website/static/img/' + $entry.Name))
    Write-Output "Preparada: $($entry.Name), $($entry.Crop)"
}
