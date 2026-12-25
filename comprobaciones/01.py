"""Parte I (capítulos 1 a 4): lo que afirman el texto, los ejemplos y el solucionario, con navegadores de verdad.
    pip install playwright && playwright install && python3 comprobaciones/01.py"""
import functools, http.server, json, pathlib, re, threading, time
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; mal = 0
def vale(que, sale, quiero):
    global mal; ok = sale == quiero; mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
    def do_GET(s):
        if s.path.startswith("/lenta/"): time.sleep(1.2); s.path = "/paginas/torre.svg"
        super().do_GET()
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
def W(f, w): return [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/" + w + r"\.mjs\n(.*?)\n```", (R / f"capitulos/{f}.md").read_text(), re.S)]
vale("cap. 1: «Iniciación» leída con otra tabla", "Iniciación".encode().decode("cp1252"), "IniciaciÃ³n"); vale("cap. 1: ej. 4", "Miércoles".encode().decode("cp1252"), "MiÃ©rcoles")
for f in ("02-cosa", "03-enlaces"):
    for c in W(f, "elige"):
        for k in c["casos"]: vale(f"{f} · {k['texto'][:40]}", 0 <= k["bien"] < len(k["opciones"]), True)
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 800}, locale="es-ES"); g.goto(U + "README.md")
        E = lambda fn, *a: g.evaluate("async ([f,a])=>{const m=await import('/widgets/escribe.mjs');return m[f](...a)}", [fn, list(a)])
        C = lambda h, e=False: g.evaluate("async ([h,e])=>{const m=await import('/widgets/escribe.mjs');return m.cuenta(m.cajas(h,e))}", [h, e])
        a, er, en = W("01-navegador", "escribe")
        vale("cap. 1: el club", C(a["casos"][0]["html"]), [6, 0])
        vale("erratas: cajas y puestas", [C(x["html"]) for x in er["casos"]], [[2, 0], [4, 1], [4, 1]])
        vale("solo un título, la página entera", C(en["casos"][0]["html"], True), [4, 3]); vale("completa", C(en["casos"][1]["html"], True)[1], 0)
        vale("ej. 1", C("<p>Hoy, <em>partida</em> y <em>merienda</em>.</p>"), [3, 0]); vale("tbody", C("<table><tr><td>1</td></tr></table>"), [4, 1])
        vale("los espacios cuentan como uno", g.evaluate("(document.body.innerHTML='<span id=a>a b</span><br><span id=b>a          b</span>',Math.abs(a.offsetWidth-b.offsetWidth)<1)"), True)
        t1, t2 = W("02-cosa", "escribe"); I = lambda h: (lambda r: [len(r["titulos"]), r["zonas"]])(E("indice", h))
        vale("cap. 2: gemelas", [I(x["html"]) for x in t1["casos"]], [[0, []], [3, []]]); vale("cap. 2: zonas", [I(x["html"]) for x in t2["casos"]], [[2, []], [2, ["Cabecera", "Navegación", "Lo principal", "Pie"]]])
        vale("header dentro de main no es zona", I("<main><header><h1>x</h1></header></main>"), [1, ["Lo principal"]])
        for c in (t1, t2):
            fotos = []
            for x in c["casos"]:
                g.set_content("<!doctype html><style>html{font:16px/1.45 Arial}body{margin:12px;width:400px}" + c["base"] + "</style>" + x["html"]); fotos.append(g.screenshot())
            vale(f"«{c['titulo']}» se ven idénticas", fotos[0] == fotos[1], True)
        g.goto(U + "README.md"); e1, e2 = W("03-enlaces", "escribe")
        vale("cap. 3: direcciones", [x[2] for x in E("enlaces", e1["casos"][0]["html"], e1["desde"])], ["/torneos/horario.html", "/fotos/", "/socios/alta.html", 'Esta misma página, donde pone id="bases"', "https://git.antonychanes.com/", "Abre un correo para hola@peon.example"])
        vale("cap. 3: ej. 1", [x[2] for x in E("enlaces", '<a href="febrero.html">a</a><a href="../2025/enero.html">b</a><a href="/index.html">c</a>', "https://peon.example/fotos/2026/enero.html")], ["/fotos/2026/febrero.html", "/fotos/2025/enero.html", "/index.html"])
        # una descarga lenta de verdad: ¿se guarda el sitio?
        for m, q in (('', 146), ('width="260" height="146"', 0)):
            g.set_content(f'<base href="{U}"><img src="lenta/{nombre}{len(m)}.svg" {m} style="display:block"><p id="p">x</p>', wait_until="commit"); g.wait_for_timeout(400); y = g.evaluate("p.offsetTop"); g.wait_for_timeout(1700); vale(f"foto lenta {m or 'sin medidas'}: salto", g.evaluate("p.offsetTop") - y, q)
        g.goto(U + "README.md")
        def monta(f, w, i=0, ancho=760): g.evaluate("async ([w,c,a])=>{document.body.innerHTML='<div id=z style=\"width:'+a+'px\"></div>';const m=(await import('/widgets/'+w+'.mjs')).default;m.render({model:{get:k=>c[k]},el:z})}", [w, {**W(f, w)[i], "espera": 60}, ancho])
        dice = lambda c: g.inner_text(f".{c}-narr")
        monta("03-enlaces", "imagen"); BT = lambda n: (g.click(f".im-ops button:nth-child({n})"), g.wait_for_timeout(350))
        BT(1); vale("la foto tarda, sin medidas: salta más de 100", int(re.search(r"saltado (\d+)", dice("im"))[1]) > 100, True); BT(2); vale("no llega, sin alt", "nadie sabe qué falta" in dice("im"), True)
        g.click(".im-fila label:nth-child(1)"); BT(1); vale("con medidas", "nada se ha movido" in dice("im"), True); g.click(".im-fila label:nth-child(2)"); BT(2); vale("no llega, con alt", "se sabe qué había" in dice("im"), True); BT(1); vale("con todo", dice("im").endswith("guardado el sitio."), True)
        for k, q in enumerate(("ha entrado en la casilla", "no pasa nada", None)):
            monta("04-formulario", "formulario", 0); g.click(f"[data-o] button:nth-child({k+1})")
            if q: g.locator(".fo-pag form label, .fo-pag form span").click(); g.wait_for_timeout(60); vale(f"rótulo {k+1}", q in dice("fo"), True)
            else: g.locator(".fo-pag input").press_sequentially("A"); vale("rótulo 3", "ha desaparecido" in dice("fo"), True)
        g.goto(U + "README.md"); monta("04-formulario", "formulario", 1)
        for k, q in enumerate(("4 casillas", "Todo vale", "1 casilla", "1 casilla")): g.click(f"[data-l] button:nth-child({k+1})"); vale(f"ficha {k+1}", q in dice("fo"), True); print("      ", [x.inner_text().replace("\t", ": ") for x in g.locator(".fo-tab tr").all()[1:]])
        g.click("[data-l] button:nth-child(2)"); g.locator(".fo-pag #correo").fill("ana@club"); vale("ana@club vale", "Todo vale" in dice("fo"), True); g.locator(".fo-pag #correo").fill("ana.club"); g.locator(".fo-pag form button").click(); vale("sin arroba no se envía, y lleva a la casilla", [dice("fo").startswith("Hay 1"), g.evaluate("document.querySelector('.fo-pag').shadowRoot.activeElement.id")], [True, "correo"])
        monta("04-formulario", "formulario", 2)
        for k, q in ((1, "nombre=Ana+Ruiz&correo=ana%40club.example&edad=34&bases=si"), (2, "nombre=Ana+Ruiz&edad=34&bases=si")): g.click(f"[data-o] button:nth-child({k})"); g.locator(".fo-pag form button").click(); vale(f"se envía, versión {k}", g.inner_text(".fo-url mark"), q)
        # las páginas que se copian
        for f in ("01-club", "02-club", "03-club", "04-ficha", "gracias"):
            h = (R / f"paginas/{f}.html").read_text(); vale(f"{f}: ninguna caja puesta", C(re.sub(r"<!doctype html>\n", "", h), True)[1], 0)
        g.goto(U + "paginas/03-club.html"); vale("la foto del club carga", g.evaluate("document.images[0].naturalWidth"), 260); g.click("nav a:nth-child(2)"); g.fill("#nombre", "Ana Ruiz"); g.fill("#correo", "ana@club.example"); g.fill("#edad", "34"); g.check("#bases"); g.click("button"); g.wait_for_url("**/gracias.html?*"); vale("la ficha llega", g.url.split("?")[1], "nombre=Ana+Ruiz&correo=ana%40club.example&edad=34&nivel=Empiezo+ahora&bases=on")
        # a fondo: un botón dentro de un formulario envía; con type=button, no. Y :user-invalid espera.
        g.set_content('<style>input:invalid{color:red}input:user-invalid{outline:3px solid red}</style><form onsubmit="window.n=(window.n||0)+1;return false"><button id="a">a</button><button id="b" type="button">b</button></form><input id="c" required><input id="d">'); g.click("#b"); x = g.evaluate("window.n||0"); g.click("#a"); vale("type=button no envía; sin él, sí", [x, g.evaluate("window.n")], [0, 1])
        vale(":invalid riñe desde el principio, :user-invalid no", g.evaluate("[c.matches(':invalid'),c.matches(':user-invalid')]"), [True, False]); g.click("#c"); g.keyboard.type("a"); g.keyboard.press("Backspace"); g.click("#d"); vale("y después de pasar por ella, sí", g.evaluate("c.matches(':user-invalid')"), True)
        b.close()
print("\nMAL:", mal); raise SystemExit(mal > 0)
