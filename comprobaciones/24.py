"""Parte VII (capítulos 24 a 27): lo que afirman el texto, los programas y el solucionario, con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/24.py"""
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
CAP = {n: (R / f"capitulos/{f}.md").read_text() for n, f in ((24, "24-componentes"), (25, "25-react"), (26, "26-cual"), (27, "27-pedirsela"))}
MED = json.loads((R / "proyectos/medidas.json").read_text()); PQ = json.loads((R / "proyectos/package.json").read_text())["dependencies"]; K = {k: x["js"] for k, x in MED["paginas"].items()}; co = lambda x: str(x).replace(".", ",")
# Lo que caduca: la fecha, las versiones y los pesos del texto son los de medidas.json
vale("la misma fecha en los cuatro", len({re.search(r"Comprobado el \*\*(.+?)\*\*", t)[1] for t in CAP.values()}), 1); vale("se midió con lo que pone package.json", MED["versiones"], PQ)
vale("versiones en el 25", [f"React {PQ['react']}" in CAP[25], f"Vite {PQ['vite']}" in CAP[25]], [True, True]); vale("versiones en el 26", [f"{n} {PQ[p]}" in CAP[26] for n, p in (("React", "react"), ("Vue", "vue"), ("Svelte", "svelte"), ("Astro", "astro"))], [True] * 4)
vale("pesos en el 25", [f"baja {co(K['react'])} KB" in CAP[25], f"a mano eran {co(K['mano'])}." in CAP[25]], [True, True]); vale("pesos en el 26", [f'"js": {K[k]}' in CAP[26] for k in ("mano", "react", "vue", "svelte", "leer", "isla-svelte", "isla-react")], [True] * 7)
vale("segundos con 1,6 megabits", co(round(K["react"] * 1024 * 8 / 1.6e6, 2)).replace(",", "{,}") in CAP[26], True)
AXE = R / "proyectos/node_modules/axe-core/axe.min.js"
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 1000}); er = []; g.on("pageerror", lambda e: er.append(str(e)[:160]))
        def monta(f, n, ancho):
            g.goto(U + "README.md"); g.evaluate("""async([w,W,n])=>{document.body.innerHTML='';const m=(await import('/widgets/'+n+'.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,900))}""", [ancho, W(f, n), n])
        def haz(i, k, dos=False):
            w = g.locator(".pt").nth(i)
            if w.locator("[data-k]").count(): w.locator("[data-k]").nth(k).click()
            w.locator(f'iframe[data-listo="{k}"]').wait_for(); vale("la página cabe en su marco", w.locator("iframe").evaluate("f=>f.contentDocument.documentElement.scrollWidth<=f.contentWindow.innerWidth"), True)
            if w.locator("[data-haz]").count(): w.locator("[data-haz]").click(); g.wait_for_timeout(750)
            return w.locator(".pt-narr").inner_text()
        SIGUE = "«Marta» sigue ahí. Arriba pone 5, y cuadra."
        for ancho in (760, 330):
            # 24
            monta("24-componentes", "viva", ancho); V = lambda i: g.locator(".vv").nth(i); F = lambda i: V(i).frame_locator("iframe"); narr = lambda i: V(i).locator(".vv-narr").inner_text(); pon = lambda i, v: (V(i).locator("input").evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v), g.wait_for_timeout(500))
            tres = lambda i: F(i).locator(".sillas").all_inner_texts(); vale(f"{ancho} · tres copias", tres(0), ["Libres: 3"] * 3); pon(0, 2); vale("dos de tres", (tres(0), "2 de 3" in narr(0)), (["Quedan 3 sillas"] * 2 + ["Libres: 3"], True)); pon(0, 3); vale("las tres", "te has acordado" in narr(0), True)
            for k, t in ((1, "Quedan 3 sillas"), (2, "Finales: 3"), (0, "Libres: 3")): V(1).locator(".vv-ops button").nth(k).click(); g.wait_for_timeout(500); vale("una función", (tres(1), "una línea" in narr(1)), ([t] * 3, True))
            for v, t in ((3, "Finales · quedan 3"), (0, "Finales · completa")): pon(2, v); vale("la etiqueta", (F(2).locator("sillas-libres").inner_text(), "Dentro hay 2" in narr(2)), (t, True))
            for i in range(3): vale("y cabe", F(i).locator("body").evaluate("()=>[document.documentElement.scrollWidth<=innerWidth,document.documentElement.scrollHeight<=innerHeight]"), [True, True])
            monta("24-componentes", "pintor", ancho); vale("todo otra vez", haz(0, 0), "Se han tocado 22 piezas. «Marta» ha desaparecido. Arriba pone 5, y cuadra."); vale("solo ese número", haz(0, 1), "Se ha tocado 1 pieza. «Marta» sigue ahí. Arriba pone 6, y las tarjetas suman 5: no cuadra."); vale("poner al día", haz(0, 2), "Se han tocado 4 piezas. " + SIGUE)
            # 25
            monta("25-react", "pintor", ancho); vale("React", haz(0, 2), "Se han tocado 2 piezas. " + SIGUE); vale("con let", haz(1, 0), "No se ha tocado ninguna pieza. La variable ya vale 2, y la página sigue diciendo 3."); vale("con useState", haz(1, 1), "Se ha tocado 1 pieza. La página dice 2.")
            vale("la key es su puesto", haz(2, 0), "Lo habías escrito al lado de Finales. Ahora está al lado de Iniciación."); vale("la key es su nombre", haz(2, 1), "Lo habías escrito al lado de Finales. Y ahí sigue.")
            # 26
            monta("26-cual", "pintor", ancho); vale("a mano", haz(0, 0), "Se han tocado 4 piezas. " + SIGUE)
            for k in (1, 2, 3): vale("las tres herramientas", haz(0, k), "Se han tocado 2 piezas. " + SIGUE)
            haz(1, 0); f = g.locator(".pt").nth(1).frame_locator("iframe"); vale("Astro, solo leer: ni un script", g.locator(".pt iframe").nth(1).evaluate("f=>f.contentDocument.scripts.length"), 0)
            for k in (1, 2): haz(1, k); g.wait_for_timeout(500); f.locator("button").nth(1).click(); g.wait_for_timeout(200); vale("la isla responde", f.locator(".total b").inner_text(), "5")
            monta("26-cual", "elige", ancho); vale("cinco encargos", "1 de 5" in g.locator(".el").inner_text(), True)
            # 27
            monta("27-pedirsela", "revisa", ancho); Q = lambda i: (g.locator("[data-p]").nth(i).click(), g.wait_for_timeout(80), g.locator(".rv-narr").inner_text())[2]
            for k, dice in ((0, "Fallan 7 de 7"), (1, "Pasa las siete")):
                g.locator(".rv [data-k]").nth(k).click(); g.locator(f'.rv iframe[data-listo="{k}"]').wait_for(); vale("cada una por su cuenta", [Q(i).startswith("Falla." if k == 0 else "Bien.") for i in range(7)], [True] * 7); g.locator("[data-todas]").click(); vale("las siete", dice in g.locator(".rv-narr").inner_text(), True)
                if k == 0: vale("504 píxeles, y contraste 2,1", ("504" in Q(4), "2,1" in Q(1)), (True, True))
        # La revisada, usada de verdad
        h = b.new_page(); h.goto((R / "paginas/27-revisada.html").as_uri()); h.get_by_label("Tu nombre").fill("Marta"); h.get_by_label("Tu correo").fill("marta@peon.example"); h.keyboard.press("Enter"); vale("contesta, y no miente", h.get_by_role("status").inner_text(), "Recibido, Marta. Es un ejemplo: no se ha enviado nada.")
        # Lo que afirman el texto y los solucionarios
        vale("nombres con guion", h.evaluate("['reloj','peon-reloj','reloj-','boton-peon'].map(n=>{try{customElements.define(n,class extends HTMLElement{});return 1}catch(e){return 0}})"), [0, 1, 1, 1])
        vale("los estilos no cruzan", h.evaluate("""()=>{document.body.innerHTML='<style>p{color:rgb(1,2,3)}</style><p>fuera</p><x-a>texto</x-a>';customElements.define('x-a',class extends HTMLElement{connectedCallback(){this.attachShadow({mode:'open'}).innerHTML='<style>p{color:#7A1F36}</style><p><slot></slot></p>'}});const c=x=>getComputedStyle(x).color;return[c(document.querySelector('p')),c(document.querySelector('x-a').shadowRoot.querySelector('p')),document.querySelector('x-a').innerText]}"""), ["rgb(1, 2, 3)", "rgb(122, 31, 54)", "texto"])
        vale("el aviso sube, si se le dice", h.evaluate("""()=>{let n=0;document.addEventListener('apuntar',()=>n++);const x=document.querySelector('x-a');x.dispatchEvent(new CustomEvent('apuntar',{bubbles:true}));x.dispatchEvent(new CustomEvent('apuntar'));return n}"""), 1); vale("dos veces el mismo nombre", h.evaluate("()=>{try{customElements.define('x-a',class extends HTMLElement{});return 'vale'}catch(e){return e.name}}"), "NotSupportedError"); h.close()
        if nombre == "chromium" and AXE.exists():
            def axe(u): h = b.new_page(); h.goto(U + u); h.wait_for_timeout(400); h.evaluate(AXE.read_text()); r = h.evaluate("async()=>(await axe.run()).violations.map(v=>v.id).sort()"); h.close(); return r
            vale("axe, con la primera: idioma y contraste, y ni nombres ni teclado", axe("paginas/27-primera.html"), ["color-contrast", "html-has-lang", "landmark-one-main", "region"])
            for u in ("27-revisada", "24/index", "26/react/index", "26/vue/index", "26/svelte/index", "26/astro/leer", "26/astro/isla-react"): vale("axe, " + u, axe(f"paginas/{u}.html"), [])
        vale("sin errores sueltos", er, []); b.close()
vale("0,9 al cubo y a la décima", (round(.9 ** 3, 2), round(.9 ** 10, 2)), (.73, .35)); vale("trece y catorce copias", (round(.95 ** 13, 3), round(.95 ** 14, 3)), (.513, .488)); vale("2 de 7", round(200 / 7), 29)
print("MAL:", mal)
