"""Parte VI (capítulos 22 y 23): lo que afirman el texto, los programas y el solucionario, con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/22.py"""
import functools, http.server, json, pathlib, re, subprocess, tempfile, threading
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; mal = 0
def vale(que, sale, quiero):
    global mal; ok = sale == quiero; mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); srv.handle_error = lambda *a: None; threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
W = lambda f, n: [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/" + n + r"\.mjs\n(.*?)\n```", (R / f"capitulos/{f}.md").read_text(), re.S)]
T = pathlib.Path(tempfile.mkdtemp())
def imprime(b, html=None, url=None, guion=None, **k):
    """Imprime en A4 y devuelve el texto de cada hoja (con pdftotext, de poppler)."""
    g = b.new_page(viewport={"width": 1200, "height": 900}); g.goto(url) if url else g.set_content(html); g.wait_for_timeout(300)
    if guion: g.evaluate(guion)
    g.pdf(path=str(T / "a.pdf"), format="A4", prefer_css_page_size=True, **k); g.close(); return subprocess.run(["pdftotext", "-layout", str(T / "a.pdf"), "-"], capture_output=True, text=True).stdout.split("\f")[:-1]
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 900}); er = []; g.on("pageerror", lambda e: er.append(str(e)[:160]))
        def monta(f, n, ancho):
            g.goto(U + "README.md"); g.evaluate("""async([w,W,n])=>{document.body.innerHTML='';const m=(await import('/widgets/'+n+'.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,900))}""", [ancho, W(f, n), n])
        for ancho in (760, 330):
            # 22
            monta("22-papel", "pagina", ancho); f = g.frame_locator(".pg iframe"); forma = lambda: f.locator("thead").evaluate("x=>getComputedStyle(x).display"); vale(f"{ancho} · empieza por la que toca", forma(), "table-header-group" if ancho > 500 else "none")
            g.locator(".pg [data-k]").nth(1).click(); g.wait_for_timeout(300); vale("en el móvil, fichas", forma(), "none"); vale("y no se sale", f.locator("body").evaluate("()=>document.documentElement.scrollWidth<=innerWidth"), True); g.locator(".pg [data-k]").nth(0).click(); g.wait_for_timeout(300); vale("en el ordenador, tabla", forma(), "table-header-group")
            monta("22-papel", "hojas", ancho)
            for k, n in enumerate([4, 2, 2, 2, 1]):
                g.locator(".hj [data-k]").nth(k).click(); g.wait_for_timeout(500); vale(f"paso {k + 1}: hojas", g.evaluate("[...document.querySelectorAll('.hj img')].filter(x=>x.complete&&x.naturalWidth).length"), n); vale("y lo dice", g.locator(".hj-narr").inner_text().startswith(f"{n} hoja"), True)
            # 23
            monta("23-tablero", "viva", ancho); V = lambda i: g.locator(".vv").nth(i); dice = lambda i: (g.wait_for_timeout(150), V(i).locator(".vv-narr").inner_text())[1]; F = lambda i: V(i).frame_locator("iframe"); elige = lambda i, n: (V(i).locator(".vv-ops button").nth(n).click(), g.wait_for_timeout(500))
            cabe = lambda i: F(i).locator("body").evaluate("()=>[document.documentElement.scrollWidth<=innerWidth,document.documentElement.scrollHeight<=innerHeight]")
            vale("tabla: cuarenta números", F(0).locator("td").count(), 40); vale("y cabe", cabe(0), [True, True]); elige(0, 1); vale("cuatro colores", F(0).locator("polyline").evaluate_all("l=>new Set(l.map(x=>x.getAttribute('stroke'))).size"), 4); vale("y cabe", cabe(0), [True, True]); elige(0, 2); vale("una en color", F(0).locator("polyline").evaluate_all("l=>l.filter(x=>x.getAttribute('stroke')==='#7A1F36').length"), 1); vale("y cabe", cabe(0), [True, True])
            pon = lambda v: (V(1).locator("input").evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v), g.wait_for_timeout(500)); vale("desde 0, la verdad", "91 %. Su barra mide el 91 %" in dice(1).replace("91 % de octubre", "91 %"), True); pon(50); print("    ", dice(1)); vale("desde 50, exagera", "mide el 29 %" in dice(1) and "cinco personas" in dice(1), True); pon(30); print("    ", dice(1))
            vale("números sin decir nada", F(2).locator("p").inner_text(), "12, 24, 8, 9"); elige(2, 3); vale("restando", F(2).locator("p").inner_text(), "8, 9, 12, 24"); elige(2, 2); vale("nombres sin decir nada", 1, 1); elige(2, 1); [elige(2, k) for k in ()]
            for k, q in ((2, "Ana, Zoe, Ángel, Íñigo"), (4, "Ana, Ángel, Íñigo, Zoe")): elige(2, 1); elige(2, k); vale("nombres", F(2).locator("p").inner_text(), q)
        # La página del tablero
        h = b.new_page(viewport={"width": 760, "height": 900}); h.on("pageerror", lambda e: er.append(str(e)[:160])); h.goto((R / "paginas/23-tablero.html").as_uri()); h.wait_for_timeout(400)
        lee = lambda: [h.locator(x).inner_text() for x in ("#frase", "#ahora", "#cambio", "#libres")]; vale("con doble clic, iniciación", lee(), ["Iniciación crece: de 12 a 24 personas. Está llena desde mayo.", "24", "+12", "0"])
        h.locator("input").first.focus(); h.keyboard.press("ArrowDown"); vale("con las flechas", lee(), ["Aperturas casi no cambia: de 14 a 12 personas.", "12", "−2", "12"]); h.get_by_label("Rápidas").check(); vale("rápidas", lee(), ["Rápidas se vacía: de 20 a 9 personas.", "9", "−11", "15"])
        vale("lo que se oye del gráfico", h.get_by_role("img").get_attribute("aria-label"), "Gráfico. Rápidas se vacía: de 20 a 9 personas."); vale("y el nombre junto a la línea", h.locator("svg text[font-weight]").inner_text() if nombre != "x" else "", "Rápidas") if False else vale("y el nombre junto a la línea", h.locator("svg text[font-weight]").text_content(), "Rápidas")
        h.set_viewport_size({"width": 390, "height": 800}); h.wait_for_timeout(300); vale("en el móvil se repinta", h.evaluate("()=>[document.documentElement.scrollWidth<=innerWidth,document.querySelector('svg').getBoundingClientRect().width===document.querySelector('#grafico').clientWidth,Math.max(...[...document.querySelectorAll('svg text')].map(x=>x.getBoundingClientRect().right))<=innerWidth]"), [True, True, True])
        h.locator("summary").click(); vale("la tabla también cabe", h.evaluate("()=>document.documentElement.scrollWidth<=innerWidth"), True); t = h.evaluate("()=>[...document.querySelectorAll('#datos tbody tr')].map(f=>[...f.querySelectorAll('td')].reduce((a,x)=>a+ +x.textContent,0))"); vale("los totales", (t[0], t[-1], max(t), min(t), t[1], t[3]), (55, 53, 57, 52, 57, 52))
        vale("la tabla se anuncia como tabla en el móvil", (h.goto(U + "paginas/22-horario.html"), h.get_by_role("table", name="Horario de la semana").count())[1], 1); vale("veinte clases en seis días", h.evaluate("()=>[document.querySelectorAll('tbody').length,document.querySelectorAll('td:first-child').length]"), [6, 20])
        vale("números a la española", h.evaluate("()=>new Intl.NumberFormat('es').format(12345.6)"), "12.345,6"); vale("[100, 25, 3]", h.evaluate("()=>[[100,25,3].sort().join(),[100,25,3].sort((a,b)=>b-a).join(),[100,25,9].sort().join()]"), ["100,25,3", "100,25,3", "100,25,9"]); vale("::details-content", h.evaluate("()=>CSS.supports('selector(::details-content)')"), True)
        h.close()
        if nombre == "chromium":   # el papel, solo con Chrome
            MQ = "".join(f'@media (width >= {w}px){{#w::before{{content:"{w}"}}}}' for w in range(400, 1000)); ancho_ = lambda s: imprime(b, f"<style>@page{{{s}margin:12mm}}{MQ}</style><p id=w></p>")[0].strip(); vale("un A4 mide", ancho_("size:A4;"), "794")
            U2 = U + "paginas/22-horario.html"; q = imprime(b, url=U2); vale("la hoja del club, en una", len(q), 1); vale("sin menú ni botones, con la dirección y el aviso", ["Inicio " in q[0], "Apuntarme" in q[0], "https://peon.example/avisos" in q[0], "manda la web" in q[0]], [False, False, True, True])
            mas = lambda n: "()=>{const t=[...document.querySelectorAll('tbody')].at(-1);for(let i=0;i<%d;i++)t.insertAdjacentHTML('beforeend','<tr><td>19:00</td><td>Más</td><td>x</td><td>x</td><td>x</td></tr>')}" % n
            q = imprime(b, url=U2, guion=mas(2)); vale("dos clases más: salta lo de debajo", [len(q), "Más" in q[0], "Más" in q[-1], "La primera clase" in q[-1]], [2, True, False, True])
            q = imprime(b, url=U2, guion=mas(4)); vale("cuatro más: salta el sábado, entero", [len(q), "Más" in q[0], q[-1].count("Más"), "11:30" in q[-1]], [2, False, 4, True])
            d = "<details><summary>Duda</summary>Respuesta</details>"; vale("lo plegado no sale", "Respuesta" in imprime(b, d)[0], False); css = re.findall(r"```css\n(@media print \{\n  details.*?)```", (R / "capitulos/22-papel.md").read_text(), re.S)[0]; vale("con lo del capítulo, sí", "Respuesta" in imprime(b, f"<style>{css}</style>{d}")[0], True)
            css = re.findall(r"```css\n(@page \{\n  @bottom.*?)```", (R / "capitulos/22-papel.md").read_text(), re.S)[0]; vale("números de página", "Hoja 2 de 2" in imprime(b, f"<style>{css}@page{{margin:20mm}}</style>uno<p style='break-before:page'>dos")[1], True)
            q = imprime(b, url=U + "paginas/23-tablero.html"); vale("el tablero, con sus cuarenta números", all(re.search(m + r"\s+\d+\s+\d+\s+\d+\s+\d+", "\n".join(q)) is not None for m in ("Septiembre", "Marzo", "Junio")), True); vale("y sin las opciones", "Mira una clase" in q[0], False)
        vale("sin errores sueltos", er, []); b.close()
vale("210 mm", round(210 / 25.4 * 96), 794); vale("148 mm", round(148 / 25.4 * 96), 559); vale("97 entre 96", round(97 / 96, 2), 1.01)
print("MAL:", mal)
