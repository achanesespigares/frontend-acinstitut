"""Parte V (capítulos 19 a 21): lo que afirman el texto, los programas y el solucionario, con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/19.py"""
import functools, http.server, json, pathlib, re, threading
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; mal = 0
def vale(que, sale, quiero):
    global mal; ok = sale == quiero; mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); srv.handle_error = lambda *a: None; threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
W = lambda f, n: [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/" + n + r"\.mjs\n(.*?)\n```", (R / f"capitulos/{f}.md").read_text(), re.S)]
NOMBRES = "async i=>{const m=await import('/widgets/oye.mjs');const R=document.querySelectorAll('.oy iframe')[i].contentDocument;return m.recorre(R.body).filter(o=>o.x&&o.que!=='zona').map(o=>[o.nombre,o.rol])}"
PAPEL = {"link": "enlace", "button": "botón", "image": "imagen", "textbox": "cuadro de texto", "heading": "título"}
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 900}); er = []; g.on("pageerror", lambda e: er.append(str(e)[:160]))
        def monta(f, n, ancho):
            g.goto(U + "README.md"); g.evaluate("""async([w,W,n])=>{document.body.innerHTML='';const m=(await import('/widgets/'+n+'.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,800))}""", [ancho, W(f, n), n])
        def grupo(c):
            C = lambda i: g.locator("." + c).nth(i)
            return C, lambda i: C(i).locator(f".{c}-narr").inner_text(), lambda i: C(i).frame_locator("iframe"), lambda i, k: (C(i).locator("[data-k]").nth(k).click(), g.wait_for_timeout(450))
        for ancho in (760, 330):
            # 19 · con las teclas de debajo
            monta("19-teclado", "teclado", ancho); C, dice, F, elige = grupo("tc")
            def t(que, i, s): g.wait_for_timeout(90); d = dice(i); vale(f"{ancho} · {que}: «{d[:130]}»", s in d, True)
            def T(i, *ts): [(C(i).locator(f'[data-t="{x}"]').click(), g.wait_for_timeout(40)) for x in ts]
            activo = lambda i: F(i).locator("body").evaluate("b=>{const a=b.ownerDocument.activeElement;return a===b?'':a.textContent}")
            vale("todo cabe en su marco", g.evaluate("[...document.querySelectorAll('.tc iframe')].every(f=>f.contentDocument.documentElement.scrollHeight<=f.clientHeight+1&&f.contentDocument.documentElement.scrollWidth<=f.clientWidth)"), True)
            t("div, al empezar", 0, "Hay 2 paradas"); T(0, "Tab", "Tab"); vale("el div se salta", activo(0), "Las bases"); t("y se cuenta", 0, "no es una parada"); F(0).locator("#b").click(); t("con el dedo sí", 0, "Apuntado, con el ratón o con el dedo")
            elige(0, 1); T(0, "Tab", "Tab"); vale("con tabindex se llega", activo(0), "Apuntarme"); T(0, "Intro"); t("y no hace nada", 0, "no pasa nada"); vale("siguen siendo dos", F(0).locator("#cuantos").inner_text(), "2")
            for k in ("Intro", "Espacio"): elige(0, 2); T(0, "Tab", "Tab", k); t("button con " + k, 0, "sin tocar el ratón"); vale("ya son tres", F(0).locator("#cuantos").inner_text(), "3")
            T(1, "Tab", "Tab", "Tab"); t("sin contorno", 1, "no dice en cuál"); elige(1, 1); T(1, "Tab", "Tab", "Tab"); t("el del navegador", 1, "se ve: está en «Borrarme»"); elige(1, 2); T(1, "Tab", "Tab"); t("el del club", 1, "se ve: está en «Las bases»")
            t("movido con CSS", 2, "El teclado va: Pagar, Elegir torneo, Tus datos. No coinciden"); T(2, "Tab"); vale("primer Tab", activo(2), "Pagar"); elige(2, 1); t("numerado a mano", 2, "El teclado va: Pagar"); elige(2, 2); t("en el HTML", 2, "Es el mismo camino")
            T(3, *["Tab"] * 8); t("sin atajo", 3, "en 8 teclas"); elige(3, 1); T(3, "Tab"); vale("el atajo baja al llegarle el foco", F(3).locator(".salta").evaluate("x=>new Promise(r=>setTimeout(()=>r(x.getBoundingClientRect().top>=0),50))"), True); T(3, "Intro", "Tab"); t("con atajo", 3, "en 3 teclas")
            t("siete paradas", 4, "7 paradas"); T(4, *["Tab"] * 8); t("ocho teclas", 4, "8 teclas"); elige(4, 1); t("una parada", 4, "1 parada"); T(4, "Tab", "←"); t("a la izquierda del lunes, el domingo", 4, "Domingo"); T(4, "→"); t("y vuelta", 4, "Lunes"); T(4, "→", "→", "Tab"); t("sale del grupo", 4, "Miércoles"); vale("en Apuntarme", activo(4), "Apuntarme")
            # 20
            monta("20-oido", "oye", ancho); C, dice, F, elige = grupo("oy"); lista = lambda i: C(i).locator("ol li").all_inner_texts()
            t("ficha sin nombres", 0, "Hay 4 cosas"); vale("lo que se oye", lista(0), ["imagen, sin nombre", "Torneo de invierno", "Es en enero. Las bases,", "aquí, enlace", "Tu nombre", "cuadro de texto, sin nombre", "botón, sin nombre"])
            elige(0, 1); t("con nombres", 0, "Cada cosa dice"); vale("lo que se oye", lista(0), ["Torneo de invierno, título de nivel 2", "Es en enero. Lee", "las bases del torneo, enlace", "Tu nombre, cuadro de texto", "Apuntarme, botón"])
            C(1).locator('[data-v="titulo"]').click(); t("títulos con cajas", 1, "Ninguno"); C(1).locator('[data-v="zona"]').click(); t("zonas con cajas", 1, "Ninguno"); elige(1, 1); t("zonas con etiquetas", 1, "3 saltos"); C(1).locator('[data-v="titulo"]').click(); t("títulos con etiquetas", 1, "3 saltos"); C(1).locator('[data-v="todo"]').click()
            F(2).locator("#apuntar").click(); g.wait_for_timeout(250); t("solo se ve", 2, "no se ha enterado"); vale("silencio", lista(2), ["(silencio)"]); elige(2, 1); F(2).locator("#apuntar").click(); g.wait_for_timeout(250); t("también se oye", 2, "se dice solo"); vale("el aviso", lista(2), ["Apuntado. Quedan 7 plazas."])
            # 21
            monta("21-rapida", "carga", ancho); D = lambda: g.locator(".cg-narr").first.inner_text(); m = lambda k, v: g.locator(f'[data-m="{k}"][data-v="{v}"]').click(); K = json.loads((R / "herramientas/carga.json").read_text())["casos"]; co = lambda x: f"{x / 1000:.2f}".replace(".", ",")
            for red in ("mala", "buena"):
                for pr in ("cabecera", "defer"):
                    for im in ("html", "lazy", "programa"): m("red", red); m("prog", pr); m("img", im); c = K[f"{red}·{pr}·{im}"]; vale(f"{red} {pr} {im}", co(c["pinta"]) + " s" in D() and co(c["foto"]) + " s" in D() and ("ni se ha pedido" in D()) == (im != "html"), True)
            vale("esta página, medida", all(x in g.locator(".cg").nth(1).inner_text() for x in ("Se ve lo más grande", "Cosas pedidas", "TU" if False else "tu aparato")), True)
            monta("21-rapida", "viva", ancho); V = g.locator(".vv").first; f = V.frame_locator("iframe"); dv = lambda: V.locator(".vv-narr").inner_text()
            f.locator("#abre").click(); y = f.locator("#apuntar").evaluate("x=>{const c=x.getBoundingClientRect();return [c.left+c.width/2,c.top+c.height/2]}"); g.wait_for_timeout(1500); vale("donde estaba «Apuntarme» ahora está el anuncio", f.locator("body").evaluate("(b,[x,y])=>b.ownerDocument.elementFromPoint(x,y).textContent", y), "Hazte socio por 20 € al mes")
            f.locator("body").evaluate("(b,[x,y])=>b.ownerDocument.elementFromPoint(x,y).click()", y); g.wait_for_timeout(200); vale("y se toca", "has tocado «Hazte socio»" in dv() and "ha bajado 54 píxeles" in dv(), True); print("    ", dv())
            V.locator(".vv-ops button").nth(1).click(); g.wait_for_timeout(500); f.locator("#abre").click(); g.wait_for_timeout(1500); f.locator("#apuntar").click(); g.wait_for_timeout(200); vale("con el sitio guardado", "ha bajado 0 píxeles" in dv() and "a la que querías" in dv(), True); vale("y cabe", f.locator("body").evaluate("b=>b.ownerDocument.documentElement.scrollHeight<=b.ownerDocument.defaultView.innerHeight"), True)
        # Las teclas de debajo hacen lo mismo que el tabulador de verdad
        # (en el WebKit de pruebas, como en Safari, los enlaces no son paradas si no se pide: ahí se comparan solo los demás)
        monta("19-teclado", "teclado", 760); C, dice, F, elige = grupo("tc")
        for i, w in enumerate(W("19-teclado", "teclado")):
            for k in range(len(w["casos"])):
                elige(i, k); f = g.locator(".tc iframe").nth(i).element_handle().content_frame()
                mias = f.evaluate("async()=>(await import('" + U + "widgets/teclado.mjs')).paradas(document).map(x=>x.textContent)"); de_verdad = []
                C(i).locator("[data-k]").last.focus()
                for _ in range(len(mias) + (nombre == "firefox")): g.keyboard.press("Tab"); g.wait_for_timeout(25); de_verdad.append(f.evaluate("document.activeElement===document.body?'':document.activeElement.textContent"))
                enl = f.evaluate("[...document.querySelectorAll('a')].map(x=>x.textContent)"); de_verdad = [x for x in de_verdad if x]
                if nombre == "webkit" and not any(x in enl for x in de_verdad): mias = [x for x in mias if x not in enl]; de_verdad = de_verdad[:len(mias)]
                vale(f"tabulador de verdad, {i + 1}.{k + 1}", de_verdad, mias)
        # Con el teclado de verdad, el botón y las flechas
        elige(0, 2); h = g.locator(".tc iframe").nth(0).element_handle().content_frame(); h.locator("p").first.click(position={"x": 5, "y": 5}); g.keyboard.press("Tab"); g.keyboard.press("Enter"); g.keyboard.press("Space"); vale("button: Intro y barra", h.locator("#cuantos").inner_text(), "4")
        elige(0, 1); h = g.locator(".tc iframe").nth(0).element_handle().content_frame(); h.locator("p").first.click(position={"x": 5, "y": 5}); g.keyboard.press("Tab"); g.keyboard.press("Enter"); g.keyboard.press("Space"); vale("div con tabindex: nada", h.locator("#cuantos").inner_text(), "2")
        g.set_content("<button style='outline-offset:1px'>x</button>"); g.locator("button").click(); raton = g.evaluate("document.querySelector('button').matches(':focus-visible')"); vale(":focus-visible al pulsar con el ratón", raton, False)
        # Los nombres y los papeles, contra los que calcula Chrome
        if nombre == "chromium":
            monta("20-oido", "oye", 760); C, dice, F, elige = grupo("oy"); q = g.context.new_cdp_session(g)
            def ax(html):
                h = b.new_page(); h.set_content(html); r = h.context.new_cdp_session(h).send("Accessibility.getFullAXTree")["nodes"]; h.close()
                bot = {n["nodeId"] for n in r if not n.get("ignored") and n["role"]["value"] == "button"}; return [[n.get("name", {}).get("value", "").strip(), PAPEL[n["role"]["value"]]] for n in r if not n.get("ignored") and n["role"]["value"] in PAPEL and n.get("parentId") not in bot]
            for i, w in enumerate(W("20-oido", "oye")):
                for k in range(2): elige(i, k); mios = [[n, "título" if r.startswith("título") else r] for n, r in g.evaluate(NOMBRES, i)]; vale(f"nombres de Chrome, {i + 1}.{k + 1}", sorted(mios), sorted(ax(w["casos"][k]["html"])))
            for c in W("20-oido", "elige")[0]["casos"]:
                x = ax(re.findall(r"`(.*?)`", c["texto"])[0])[0][0]; o = c["opciones"][c["bien"]]; vale("adivina: " + c["texto"], o == (f"«{x}»" if x else "No tiene"), True)
            vale("aria-label en el solucionario", ax('<button aria-label="Borrar la clase del lunes">🗑</button>'), [["Borrar la clase del lunes", "botón"]])
            h = b.new_page(viewport={"width": 400, "height": 800}); h.set_content("<body style='margin:0'><div id=a></div><div id=b style='height:400px;background:#7A1F36;color:#fff'>Hola</div>"); h.wait_for_timeout(700)
            h.evaluate("()=>{window.s=0;new PerformanceObserver(l=>l.getEntries().forEach(e=>s+=e.value)).observe({type:'layout-shift',buffered:true})}"); h.wait_for_timeout(100); h.evaluate("a.style.height='80px'"); h.wait_for_timeout(300); vale("el salto de 400 que baja 80", round(h.evaluate("s"), 2), 0.06); h.close()
        # Páginas del club
        for f in ("19-club", "20-club"):
            h = b.new_page(); h.goto(U + f"paginas/{f}.html"); enl = nombre != "webkit"
            if enl: h.keyboard.press("Tab"); vale(f + ": lo primero, el atajo", h.evaluate("document.activeElement.textContent"), "Saltar al contenido"); vale(f + ": y se ve", h.evaluate("document.activeElement.getBoundingClientRect().top>=0"), True); h.keyboard.press("Enter"); h.wait_for_timeout(100); h.keyboard.press("Tab"); vale(f + ": después, dentro de lo principal", h.evaluate("!!document.activeElement.closest('main')"), True)
            h.close()
        h = b.new_page(); h.goto(U + "paginas/19-club.html"); h.locator("[value=sabado]").focus(); h.keyboard.press("ArrowDown"); vale("las flechas eligen el día", h.locator("[value=domingo]").is_checked(), True); h.keyboard.press("Tab"); vale("los dos días, una parada", h.evaluate("document.activeElement.textContent"), "Apuntarme"); h.close()
        h = b.new_page(); h.goto(U + "paginas/20-club.html"); h.get_by_label("Tu nombre").fill("Ana"); h.get_by_role("button", name="Apuntarme").click(); vale("se apunta y se anuncia", h.get_by_role("status").inner_text(), "Apuntado: Ana. Te esperamos en enero."); h.close()
        h = b.new_page(); h.goto(U + "paginas/21-club.html"); h.wait_for_timeout(500); vale("dice si hoy hay clase", "clase" in h.locator("#hoy").inner_text(), True); vale("las fotos, con su forma", h.evaluate("[...document.images].filter(x=>x.naturalWidth).every(x=>Math.abs(x.naturalWidth/x.naturalHeight-x.getAttribute('width')/x.getAttribute('height'))<.02)"), True); h.close()
        vale("sin errores sueltos", er, []); b.close()
v = [1, 1, 1, 2, 2, 2, 6, 9]; vale("ocho visitas", (sum(x <= 2.5 for x in v) / 8, sum(v) / 8), (0.75, 3.0)); vale("300 que baja 100", 400 / 800 * 100 / 800, 0.0625); vale("400 que baja 200", round(600 / 800 * 200 / 800, 2), 0.19); vale("77 kB a 1600 kb/s", round(77 * 8 / 1600, 2), 0.39)
print("MAL:", mal)
