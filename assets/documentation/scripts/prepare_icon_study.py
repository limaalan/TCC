"""Prepare PNG sizes and a light/dark proof sheet for the Blender icon study."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parents[1] / 'icon-study'
WEB = Path(__file__).resolve().parents[3] / 'website/static/img'
head = Image.open(OUT / 'head-three-quarter.png').convert('RGBA')
for size in [16, 24, 32, 48, 64, 128, 256, 512]:
    head.resize((size, size), Image.Resampling.LANCZOS).save(OUT / f'head-{size}.png')

sheet = Image.new('RGB', (1120, 850), '#e9edf4')
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 24)
small = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 18)
draw.text((40, 24), 'Jump’n’Shoot · estudo do ícone · cabeça em três quartos', font=font, fill='#253249')
for left, fill, label in [(40, '#fafbff', 'Fundo claro'), (580, '#1c2639', 'Fundo escuro')]:
    draw.rounded_rectangle((left, 90, left + 500, 590), radius=72, fill=fill)
    picture = head.resize((500, 500), Image.Resampling.LANCZOS)
    sheet.paste(picture, (left, 90), picture)
    draw.text((left, 605), label, font=small, fill='#253249')
left = 40
for size in [16, 24, 32, 48, 64, 128]:
    picture = Image.open(OUT / f'head-{size}.png')
    sheet.paste(picture, (left, 675 + (128 - size) // 2), picture)
    draw.text((left, 808), f'{size}px', font=small, fill='#253249')
    left += max(size, 64) + 30
sheet.save(OUT / 'preview.png')

# The approved render has generous presentation margins. Trim only transparent
# space and retain padding so the face reads at navbar and favicon sizes.
visible = head.crop(head.getbbox())
side = max(visible.size)
padding = round(side * 0.05)
icon = Image.new('RGBA', (side + 2 * padding, side + 2 * padding))
icon.paste(visible, ((icon.width - visible.width) // 2, (icon.height - visible.height) // 2))
WEB.mkdir(parents=True, exist_ok=True)
icon.resize((256, 256), Image.Resampling.LANCZOS).save(WEB / 'jumpnshoot-icon.png')
icon.resize((256, 256), Image.Resampling.LANCZOS).save(
    WEB / 'jumpnshoot-favicon.ico', sizes=[(n, n) for n in [16, 24, 32, 48, 64, 128, 256]])
print('Prepared 8 PNG sizes, proof sheet, navbar icon and multi-size favicon')
