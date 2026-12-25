#!/usr/bin/env python3
"""Escribe paginas/22-horario.html y la imprime con Chrome, un paso cada vez (paginas/hojas).

    pip install playwright pillow && playwright install chromium && python3 herramientas/graba-hojas.py     (hace falta poppler: pdftoppm, pdfinfo)
"""
import pathlib,subprocess,re,json,sys
import tempfile
D=pathlib.Path(__file__).resolve().parent.parent; T=tempfile.mkdtemp(); P=D/'paginas'
CL=[('Lunes',[('17:00','Iniciación','De 6 a 9 años','Sala pequeña','Nora'),('18:00','Iniciación','De 10 a 14 años','Sala pequeña','Nora'),('19:00','Táctica','Con un año de club','Sala grande','Iván'),('20:30','Partidas libres','Todo el mundo','Sala grande','Samir')]),
('Martes',[('17:00','Finales de peones','De 10 a 14 años','Sala pequeña','Berta'),('18:30','Aperturas','Con un año de club','Sala grande','Iván'),('20:00','Iniciación','Personas adultas','Sala pequeña','Berta')]),
('Miércoles',[('17:00','Iniciación','De 6 a 9 años','Sala pequeña','Nora'),('18:00','Iniciación','De 10 a 14 años','Sala pequeña','Nora'),('19:00','Finales de torre','Con un año de club','Sala grande','Berta'),('20:30','Partidas libres','Todo el mundo','Sala grande','Samir')]),
('Jueves',[('17:00','Táctica','De 10 a 14 años','Sala pequeña','Iván'),('18:30','Aperturas','Con un año de club','Sala grande','Iván'),('20:00','Iniciación','Personas adultas','Sala pequeña','Berta'),('21:00','Análisis de partidas','Quien juega torneos','Sala grande','Samir')]),
('Viernes',[('17:00','Ajedrez en familia','Con una persona adulta','Sala grande','Nora'),('18:30','Partidas rápidas','Todo el mundo','Sala grande','Samir'),('20:00','Partidas rápidas','Quien juega torneos','Sala grande','Samir')]),
('Sábado',[('10:00','Ajedrez en familia','Con una persona adulta','Sala grande','Nora'),('11:30','Torneo del mes','Todo el mundo','Las dos salas','Berta')])]
COL=['Hora','Clase','Para quién','Sala','Quién la da']
filas=''.join('''
      <tbody>
        <tr><th colspan="5" scope="rowgroup">%s</th></tr>%s
      </tbody>'''%(d,''.join('\n        <tr>'+''.join(f'<td>{x}</td>' for x in c)+'</tr>' for c in cs)) for d,cs in CL)
HTML='''<body>
  <a class="salta" href="#contenido">Saltar al contenido</a>
  <nav>
    <a href="01-club.html">Inicio</a>
    <a href="22-horario.html" aria-current="page">Clases</a>
    <a href="15-club.html">Torneo</a>
  </nav>

  <main id="contenido" tabindex="-1">
    <h1>Clases de El Peón de Papel</h1>
    <p>De enero a junio de 2027. Calle del Alfil, 8.</p>
    <p class="acciones">
      <a class="boton" href="04-ficha.html">Apuntarme</a>
      <button onclick="print()">Imprimir</button>
    </p>

    <table>
      <caption>Horario de la semana</caption>
      <thead>
        <tr>'''+''.join(f'<th scope="col">{c}</th>' for c in COL)+'''</tr>
      </thead>'''+filas+'''
    </table>

    <p>La primera clase es gratis. Los cambios se avisan en
      <a href="https://peon.example/avisos">la página de avisos</a>.</p>
    <p class="solo-papel">Si algo no cuadra, manda la web: peon.example.</p>
  </main>
</body>
</html>
'''
BASE='''    *, *::before, *::after { box-sizing: border-box; }

    body {
      max-width: 60rem;
      margin-inline: auto;
      padding: 1rem;
      color: #222;
      background: #fff;
      font: 1rem/1.4 Georgia, "Times New Roman", serif;
    }
    h1, a, caption { color: #7A1F36; }
    h1 { line-height: 1.2; }
    nav, .acciones { display: flex; flex-wrap: wrap; gap: 1rem; }
    :focus-visible { outline: 3px solid #7A1F36; outline-offset: 3px; }

    button, .boton {
      min-height: 44px;
      padding: 0.6rem 1rem;
      border: 1px solid #7A1F36;
      border-radius: 0.5rem;
      color: #7A1F36;
      background: #fff;
      font: inherit;
      text-decoration: none;
    }
    .boton { color: #fff; background: #7A1F36; }

    .salta { position: absolute; top: -5rem; padding: 0.75rem 1rem; color: #fff; background: #7A1F36; }
    .salta:focus { top: 0; }

    table { width: 100%; border-collapse: collapse; }
    caption { padding-block: 0.5rem; font-weight: bold; text-align: left; }
    th, td { padding: 0.5rem 0.75rem; border-bottom: 1px solid #ccc; text-align: left; }
    thead th { color: #fff; background: #7A1F36; }
    tbody th { padding-top: 1rem; color: #7A1F36; font-size: 1.125rem; }

    .solo-papel { display: none; }
'''
def movil(m): return f'''
    @media {m} {{
      thead {{ display: none; }}
      table, caption, tbody, tr, th, td {{ display: block; }}
      tr {{ padding-block: 0.5rem; border-bottom: 1px solid #ccc; }}
      td {{ padding: 0; border: 0; }}
      td:nth-child(1), td:nth-child(2) {{ font-weight: bold; }}
      tbody th {{ padding: 1rem 0 0; border: 0; }}
      tbody tr:first-child {{ border: 0; padding: 0; }}
    }}
'''
DIAS='tbody { break-inside: avoid; }'
SOBRA='nav, .salta, .acciones { display: none; }\n.solo-papel { display: block; }'
COLOR='thead th { color: #000; background: none; border-bottom: 2pt solid #000; }'
ENL='a[href^="http"]::after { content: " (" attr(href) ")"; }'
HOJA='body { max-width: none; padding: 0; font-size: 10.5pt; }\nth, td { padding: 2.5pt 6pt; }\ntbody th { padding-top: 7pt; }'
PAG='@page { size: A4; margin: 12mm; }'
ind=lambda t,n: ''.join(' '*n+l+'\n' for l in t.split('\n'))
def css(k):
    s=BASE+movil('(width < 50rem)' if k<2 else 'screen and (width < 50rem)')
    if k>=5: s+='\n'+ind(PAG,4)
    r=[DIAS] if k==3 else [DIAS,SOBRA,COLOR,ENL] if k==4 else [DIAS,SOBRA,COLOR,ENL,HOJA] if k==5 else []
    if r: s+='\n    @media print {\n'+ind('\n'.join(r),6)+'    }\n'
    return s
def pag(k): return '<!doctype html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Clases · El Peón de Papel</title>\n  <style>\n'+css(k)+'  </style>\n</head>\n'+HTML
if __name__=='__main__':
    from playwright.sync_api import sync_playwright
    H=P/'hojas'; H.mkdir(exist_ok=True); (P/'22-horario.html').write_text(pag(5)); sal={}
    with sync_playwright() as p:
        b=p.chromium.launch()
        for k in range(1,6):
            for bg in ((False,) if k!=9 else (0,)):
                g=b.new_page(viewport={'width':1200,'height':900}); g.set_content(pag(k)); f=f'{T}/h{k}.pdf'; m={} if k>=5 else dict(margin=dict(left='10mm',right='10mm',top='10mm',bottom='10mm')); g.pdf(path=f,format='A4',prefer_css_page_size=True,print_background=False,**m); g.close()
                n=int(re.search(r'Pages:\s+(\d+)',subprocess.run(['pdfinfo',f],capture_output=True,text=True).stdout)[1]); sal[k]=n
                for q in H.glob(f'{k}-*'): q.unlink()
                subprocess.run(['pdftoppm','-r','110','-png',f,f'{T}/h{k}'])
                import glob; from PIL import Image
                for i,q in enumerate(sorted(glob.glob(f'{T}/h{k}-*.png'))): Image.open(q).convert('RGB').quantize(24).save(H/f'{k}-{i+1}.png',optimize=True)
                print(k,'hojas',n,[ (lambda t:t.split('\n')[0].strip()[:60]+' … '+[l for l in t.strip().split('\n') if l.strip()][-1].strip()[:80])(subprocess.run(['pdftotext','-layout','-f',str(i),'-l',str(i),f,'-'],capture_output=True,text=True).stdout.strip()) for i in range(1,n+1)])
        b.close()
