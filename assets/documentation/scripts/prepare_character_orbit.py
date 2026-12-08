"""Encode the Blender frames as animated WebP, a static poster and report GIF."""
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
REPORT = ROOT / 'assets/documentation/animations'
WEB = ROOT / 'website/static/img/produced'
record = json.loads((REPORT / 'character-idle-orbit.json').read_text(encoding='utf8'))
if record['previewOnly']:
    raise RuntimeError('Render the complete orbit before encoding')
frames = [Image.open(ROOT / 'tmp/content-production/character-orbit/frames' / f'{i:04d}.png').convert('RGBA') for i in range(record['frames'])]
duration = record['frameDurationMs']
frames[0].save(REPORT / 'character-idle-orbit-poster.png')
frames[0].save(WEB / 'character-idle-orbit-poster.webp', quality=90, method=6)
frames[0].save(WEB / 'character-idle-orbit.webp', save_all=True, append_images=frames[1:],
    duration=duration, loop=0, quality=82, method=6, minimize_size=True, allow_mixed=True)

# GIF has no partial alpha; use an explicit neutral background for this report
# copy. The web version above preserves transparency in both site themes.
opaque = []
for frame in frames:
    image = Image.new('RGB', frame.size, '#f4f6fa')
    image.paste(frame, mask=frame.getchannel('A'))
    opaque.append(image)
palette_source = Image.new('RGB', (frames[0].width * 5, frames[0].height))
for column, frame in enumerate(opaque[::15]):
    palette_source.paste(frame, (column * frame.width, 0))
palette = palette_source.quantize(colors=256)
gif_frames = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in opaque]
gif_frames[0].save(REPORT / 'character-idle-orbit.gif', save_all=True, append_images=gif_frames[1:],
    duration=duration, loop=0, optimize=True, disposal=2)
record['outputs'] = {}
for path in [WEB / 'character-idle-orbit.webp', WEB / 'character-idle-orbit-poster.webp', REPORT / 'character-idle-orbit.gif']:
    record['outputs'][path.relative_to(ROOT).as_posix()] = {'bytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()}
    print(path.name, path.stat().st_size, 'bytes')
(REPORT / 'character-idle-orbit.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
