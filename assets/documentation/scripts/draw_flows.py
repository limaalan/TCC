"""Same diagram layout exported as editable SVG and print PNG, using Pillow."""
from html import escape
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'assets/documentation/diagrams'
WEB = ROOT / 'website/static/img/produced'
OUT.mkdir(parents=True, exist_ok=True)
WEB.mkdir(parents=True, exist_ok=True)
FONTS = Path('C:/Windows/Fonts')

def diagram(identity, title, subtitle, steps, footnote):
    width, height = 1500, 330 + len(steps) * 185
    image = Image.new('RGB', (width, height), '#f7f8fb')
    draw = ImageDraw.Draw(image)
    svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img"><title>{escape(title)}</title><rect width="100%" height="100%" fill="#f7f8fb"/>']
    def text(x, y, value, size=30, color='#253249', bold=False):
        font = ImageFont.truetype(str(FONTS / ('segoeuib.ttf' if bold else 'segoeui.ttf')), size)
        draw.text((x,y), value, font=font, fill=color)
        weight = 700 if bold else 400
        svg.append(f'<text x="{x}" y="{y+size}" font-family="Segoe UI, sans-serif" font-size="{size}" font-weight="{weight}" fill="{color}">{escape(value)}</text>')
    text(70, 45, title, 48, bold=True)
    text(70, 115, subtitle, 27)
    for index, (role, heading, line1, line2) in enumerate(steps):
        y = 210 + index * 185
        fill = '#e5efff' if role.startswith('Cliente') else '#fce9e5'
        draw.rounded_rectangle((70,y,width-70,y+155), radius=16, fill=fill)
        svg.append(f'<rect x="70" y="{y}" width="{width-140}" height="155" rx="16" fill="{fill}"/>')
        text(100,y+17,f'{index+1:02d} · {role}',24,bold=True)
        text(420,y+15,heading,32,bold=True)
        text(420,y+64,line1,26)
        text(420,y+102,line2,26)
        if index < len(steps)-1:
            draw.line((200,y+158,200,y+180),fill='#65748c',width=3)
            draw.polygon([(193,y+173),(207,y+173),(200,y+181)],fill='#65748c')
            svg.append(f'<path d="M200 {y+158}v22m-7 -7l7 7 7 -7" fill="none" stroke="#65748c" stroke-width="3"/>')
    text(70,height-80,footnote,24)
    svg.append('</svg>')
    source = '\n'.join(svg)
    (OUT / (identity+'.svg')).write_text(source,encoding='utf8')
    (WEB / (identity+'.svg')).write_text(source,encoding='utf8')
    image.save(OUT / (identity+'.png'),dpi=(300,300))

diagram('match-flow','Do menu à arena','Uma partida normal começa com dois participantes no mesmo modo.',[
    ('Cliente','Escolher e conectar','Nome, modo e endpoint configurado.','Quickplay solicita a entrada ao servidor.'),
    ('Servidor','Encontrar uma sala','A sala aceita entrada somente em IDLE.','Ao atingir a lotação, muda para LOCKED.'),
    ('Cliente + servidor','Carregar Highrise','Cada projeto usa a sua cena do mapa.','O cliente confirma quando terminou o carregamento.'),
    ('Cliente + servidor','Escolher a arma e preparar jogadores','O cliente envia a escolha; o servidor prepara o nascimento.','A sala coordena os participantes antes de liberar a partida.'),
    ('Cliente + servidor','Jogar e acompanhar o resultado','Movimento local; combate e pontuação no servidor.','Meta ou tempo encerram a partida e levam ao resultado.')
], 'Fluxo didático do jogo implementado; detalhes e arquivos estão na documentação técnica.')
diagram('shot-flow','Do clique ao acerto','A apresentação local responde antes da confirmação do resultado.',[
    ('Cliente','Dar resposta imediata','Verifica o intervalo local e antecipa o gasto de munição.','Reproduz o disparo e envia dados com timestamp ajustado.'),
    ('Servidor','Validar o pedido e consumir munição','Identifica o remetente e verifica dados e saldo.','O intervalo entre tiros não é validado aqui de forma equivalente.'),
    ('Servidor','Consultar o histórico','Referência buscada: timestamp do tiro menos 100 ms.','Reposiciona hitboxes auxiliares; não retrocede toda a física.'),
    ('Servidor','Testar colisões e calcular dano','Raycasts usam arma, dispersão e região atingida.','Aplica dano e, quando necessário, morte e pontuação.'),
    ('Cliente + servidor','Apresentar as consequências','Servidor comunica munição, impactos e vida.','Cada cliente atualiza a interface e os efeitos correspondentes.')
], 'Compensação temporal não significa autoridade completa: a movimentação recebida vem do cliente.')
print('Prepared 2 diagrams, SVG + PNG')
