"""Capítulo 6: lo que afirman el texto, los ejemplos y el solucionario, medido con un navegador de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/06.py"""
import functools, http.server, json, pathlib, re, threading
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; T = (R / "capitulos/06-caja.md").read_text(); mal = 0
def vale(que, sale, quiero):
    global mal; ok = abs(sale - quiero) < .06 if isinstance(quiero, (int, float)) and not isinstance(quiero, bool) else sale == quiero
    mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
W = [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/viva\.mjs\n(.*?)\n```", T, re.S)]
MEDIR = """(h)=>{document.body.innerHTML='<div id="z" style="all:initial;display:block;width:900px;font:16px/20px Arial">'+h+'</div>';const q=s=>document.querySelector(s);return {q:1}}"""
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 800}); g.goto(U + "README.md")
        def mide(html, js): g.evaluate(MEDIR, html); return g.evaluate(js)
        an = lambda s: f"document.querySelector('{s}').getBoundingClientRect().width"; hueco = "b.getBoundingClientRect().top-a.getBoundingClientRect().bottom"
        # texto: las cuentas de los apartados 1 a 4
        vale("200 + 20 + 5", mide('<div id=a style="width:200px;padding:20px;border:5px solid">x</div>', an("#a")), 250)
        vale("el margen no agranda la caja", mide('<div id=a style="width:200px;padding:20px;border:5px solid;margin:20px">x</div>', an("#a")), 250)
        fila = lambda m, r: mide(f'<div style="display:flex;flex-wrap:wrap"><div id=a style="box-sizing:{m};width:50%;padding:{r}px">a</div><div id=b style="box-sizing:{m};width:50%;padding:{r}px">b</div></div>', "a.offsetTop===b.offsetTop")
        vale("al 50 % sin relleno caben", fila("content-box", 0), True); vale("con 1 píxel, la segunda baja", fila("content-box", 1), False); vale("border-box con 30, caben", fila("border-box", 30), True)
        dos = lambda f, x, y: mide(f'<div style="{f}"><p id=a style="margin:0 0 {x}px">a</p><p id=b style="margin:{y}px 0 0">b</p></div>', hueco)
        vale("30 y 20, uno debajo de otro", dos("", 30, 20), 30); vale("en cuadrícula", dos("display:grid", 30, 20), 50); vale("en columna flexible", dos("display:flex;flex-direction:column", 30, 20), 50)
        vale("en horizontal se suman", mide('<div style="display:flex"><i id=a style="margin-right:30px">a</i><i id=b style="margin-left:20px">b</i></div>', "b.getBoundingClientRect().left-a.getBoundingClientRect().right"), 50)
        # a fondo
        sale = lambda e, h: mide(f'<div id=c style="display:flow-root"><div id=a style="{e}"><h3 id=b style="margin:{h}px 0 0">b</h3></div></div>', "[a.getBoundingClientRect().top-c.getBoundingClientRect().top,b.getBoundingClientRect().top-a.getBoundingClientRect().top]")
        vale("el margen se sale", sale("", 30), [30, 0]); vale("con 1 de relleno, no", sale("padding:1px", 30), [0, 31]); vale("con un borde, tampoco", sale("border:1px solid", 30), [0, 31]); vale("con flow-root, tampoco", sale("display:flow-root", 30), [0, 30])
        vale("relleno de arriba en %, sobre el ancho", mide('<div style="width:400px;height:100px"><div id=a style="padding-top:10%"></div></div>', "a.offsetHeight"), 40)
        vale("outline no ocupa", mide('<div id=a style="width:100px;outline:9px solid">a</div><div id=b>b</div>', "[a.offsetWidth,b.getBoundingClientRect().top-a.getBoundingClientRect().bottom]"), [100, 0])
        vale("margen negativo, sí", mide('<p id=a style="margin:0">a</p><p id=b style="margin:-8px 0 0">b</p>', hueco), -8); vale("relleno negativo, no", mide('<div id=a style="width:50px;padding:-9px">a</div>', "a.offsetWidth"), 50)
        # solucionario
        vale("ej. 1", mide('<div id=a style="width:320px;padding:16px;border:2px solid">a</div>', an("#a")), 356)
        vale("ej. 1, border-box", mide('<div id=a style="box-sizing:border-box;width:320px;padding:16px;border:2px solid"><div id=b>b</div></div>', "[a.offsetWidth,b.offsetWidth]"), [320, 284])
        tres = lambda m: mide('<div style="display:flex;flex-wrap:wrap">' + "".join(f'<div class=t style="box-sizing:{m};width:300px;padding:12px">{i}</div>' for i in "abc") + "</div>", "[...document.querySelectorAll('.t')].map(x=>x.offsetWidth).concat(new Set([...document.querySelectorAll('.t')].map(x=>x.offsetTop)).size)")
        vale("ej. 2", tres("content-box"), [324, 324, 324, 2]); vale("ej. 2, border-box", tres("border-box"), [300, 300, 300, 1])
        vale("ej. 3", dos("", 24, 16), 24); vale("ej. 3, cuadrícula", dos("display:grid", 24, 16), 40)
        tx = "Las clases de iniciación pasan al aula grande hasta final de mes."; av = lambda k, w: mide(f'<div id=a style="{k}:60px;padding:12px;width:{w}px"><div id=b>{tx}</div></div>', "b.getBoundingClientRect().bottom>a.getBoundingClientRect().bottom")
        vale("ej. 4, ancho", av("height", 600), False); vale("ej. 4, estrecho", av("height", 100), True); vale("ej. 4, min-height", av("min-height", 100), False)
        vale("ej. 6, margen a cero", sale("", 0), [0, 0])
        # la página que se copia
        g.goto(U + "paginas/06-caja.html"); vale("la página del capítulo", g.evaluate("document.querySelector('.clase').offsetWidth"), 300); vale("sin su línea de box-sizing", g.evaluate("(document.querySelector('style').textContent=document.querySelector('style').textContent.replace(/.*box-sizing.*/,''),document.querySelector('.clase').offsetWidth)"), 350)
        # las páginas vivas: lo que cuentan, contra lo que se mide por otro lado
        for ancho in (760, 330):
            g.goto(U + "README.md")
            g.evaluate("""async([w,W])=>{document.body.innerHTML='';const m=(await import('/widgets/viva.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,300))}""", [ancho, W])
            vv = g.locator(".vv"); dice = lambda i: vv.nth(i).locator(".vv-narr").inner_text(); pon = lambda i, n, v: vv.nth(i).locator("input").nth(n).evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v); elige = lambda i, n: vv.nth(i).locator(".vv-ops button").nth(n).click()
            t = lambda que, i, s: vale(f"{ancho} · {que}: «{dice(i)[:90]}…»", s in dice(i), True)
            t("capas", 0, "= 250 píxeles"); pon(0, 2, 10); t("capas con margen", 0, "ocupa 270"); pon(0, 0, 0); pon(0, 1, 0); t("capas a cero", 0, "los 200 que has pedido")
            t("fila", 1, "Caben."); pon(1, 0, 1); t("fila con 1", 1, "No caben, por 4 píxeles"); elige(1, 1); pon(1, 0, 30); t("fila border-box", 1, "Caben.")
            t("hueco", 2, "hay 30 píxeles"); elige(2, 1); t("hueco en cuadrícula", 2, "hay 50 píxeles"); elige(2, 0); pon(2, 1, 40); t("hueco 30 y 40", 2, "hay 40 píxeles")
            t("alto con 2", 3, "cabe"); pon(3, 0, 3); t("alto con 3", 3, "se sale 10 píxeles"); pon(3, 0, 6); t("alto con 6", 3, "se sale"); elige(3, 1); t("min-height con 6", 3, "cabe")
            t("escapa", 4, "han salido fuera"); pon(4, 0, 1); t("escapa con 1", 4, "a 31 píxeles")
        b.close()
print("\nMAL:", mal); raise SystemExit(mal > 0)
