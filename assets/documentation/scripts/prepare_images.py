"""Create optimized web copies and report plates; requires Pillow (requirements.txt)."""
import json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
ASSETS = ROOT / 'assets/documentation'
WEB = ROOT / 'website/static/img/produced'
WEB.mkdir(parents=True, exist_ok=True)
catalog = json.loads((ASSETS / 'catalog.json').read_text(encoding='utf8'))
manifest = []
for model in catalog['models']:
    picture = Image.open(ASSETS / 'renders' / (model['id'] + '.png')).convert('RGBA')
    picture.thumbnail((1200, 900), Image.Resampling.LANCZOS)
    picture.save(WEB / (model['id'] + '.webp'), quality=88, method=6)
    group = 'pickups'
    note = 'Materiais e texturas incorporados no arquivo.'
    if model['id'].startswith('character'):
        group = 'characters'
        note = 'Pose estática de repouso; corpo e anéis montados a partir dos recursos do personagem.'
    elif model['id'] in ['pistol', 'smg', 'shotgun']:
        group = 'weapons'
    elif model['id'] == 'grenade':
        group = 'weapons'
    elif model['id'] == 'pickup-damage':
        note = 'Material laranja interno recuperado do histórico de autoria para a cópia documental; geometria e demais materiais atuais preservados.'
    elif model.get('kind') == 'map':
        group = 'map'
        note = 'Recorte da estrutura estática, com materiais amarelo, azul e vermelho da autoria e pilares neutros. Não inclui cenário de fundo, objetivos, coletáveis ou colisões.'
    manifest.append({'id': model['id'], 'title': model['title'], 'group': group,
                     'alt': 'Renderização de ' + model['title'].lower() + ' a partir do modelo do jogo', 'note': note})
(ROOT / 'website/src/data/models.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf8')

font_path = Path('C:/Windows/Fonts/segoeui.ttf')
font = ImageFont.truetype(str(font_path), 34)
small = ImageFont.truetype(str(font_path), 24)
for name, ids, columns in [
    ('characters', ['character-blue', 'character-red'], 2),
    ('weapons', ['pistol', 'smg', 'shotgun'], 3),
    ('pickups', ['pickup-health', 'pickup-ammo', 'grenade', 'pickup-damage', 'pickup-fire-rate'], 3)]:
    rows = (len(ids) + columns - 1) // columns
    width, cell_height = 800 * columns, 690
    plate = Image.new('RGB', (width, rows * cell_height + 90), '#f7f8fb')
    draw = ImageDraw.Draw(plate)
    for index, identity in enumerate(ids):
        item = next(m for m in manifest if m['id'] == identity)
        source = Image.open(ASSETS / 'renders' / (identity + '.png')).convert('RGBA')
        source.thumbnail((760, 570), Image.Resampling.LANCZOS)
        left, top = (index % columns) * 800, (index // columns) * cell_height
        plate.paste(source, (left + (800 - source.width) // 2, top + 10), source)
        draw.text((left + 400, top + 615), item['title'], anchor='mm', font=font, fill='#202c40')
    draw.text((36, rows * cell_height + 25), 'Jump’n’Shoot · modelos do projeto · renderização de documentação', font=small, fill='#4e5b70')
    destination = ASSETS / 'plates'
    destination.mkdir(exist_ok=True)
    plate.save(destination / (name + '.png'), dpi=(300, 300))
    plate.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
    plate.save(WEB / (name + '.webp'), quality=90, method=6)
print('Prepared', len(manifest), 'posters and 3 plates')
