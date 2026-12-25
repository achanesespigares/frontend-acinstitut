"""Parte IV (capítulos 14 a 18): lo que afirman el texto, los programas y el solucionario, con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/14.py"""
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
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 900}); er = []; g.on("pageerror", lambda e: er.append(str(e)[:160]))
        def monta(f, n, ancho):
            g.goto(U + "README.md"); g.evaluate("""async([w,W,n])=>{document.body.innerHTML='';const m=(await import('/widgets/'+n+'.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,700))}""", [ancho, W(f, n), n])
        V = lambda i: g.locator(".vv").nth(i); dice = lambda i: V(i).locator(".vv-narr").inner_text(); F = lambda i: V(i).frame_locator("iframe")
        def elige(i, n): V(i).locator(".vv-ops button").nth(n).click(); g.wait_for_timeout(350)
        def pon(i, n, v): V(i).locator("input[type=range]").nth(n).evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v); g.wait_for_timeout(350)
        def t(que, i, s): g.wait_for_timeout(80); d = dice(i); vale(f"{ancho} · {que}: «{d[:120]}»", s in d, True)
        for ancho in (760, 330):
            # 14
            monta("14-estado", "viva", ancho); t("filtro, al empezar", 0, "Se ven 5"); F(0).locator("button").nth(2).click(); t("miércoles", 0, "«miercoles». Se ven 1 clase."); F(0).locator("button").nth(1).click(); t("lunes", 0, "Se ven 2")
            F(1).locator("#apuntar").click(); t("lo que se ve: apuntar", 1, "3 y abajo, 3"); F(1).locator("#borrar").click(); t("lo que se ve: borrar", 1, "se contradice"); elige(1, 1); [F(1).locator(x).click() for x in ("#apuntar", "#borrar", "#borrar")]; t("lo que se sabe", 1, "El estado dice 1")
            F(2).locator("#mas").click(); F(2).locator("li button").nth(2).click(); t("nadie escucha", 2, "nadie escucha"); F(2).locator("li button").nth(0).click(); t("los de antes sí", 2, "Hay 2 clases"); elige(2, 1); F(2).locator("#mas").click(); F(2).locator("li button").nth(2).click(); t("un oído en la lista", 2, "la clase se ha ido")
            F(3).locator("input").click(); g.keyboard.type("Ana", delay=60); t("tirándolo", 3, "se ha perdido"); t("solo ha entrado una letra", 3, "«A»"); elige(3, 1); F(3).locator("input").click(); g.keyboard.type("Ana", delay=60); t("tocando lo justo", 3, "«Ana»"); t("y sigue", 3, "puedes seguir")
            # 15
            monta("15-solo", "viva", ancho); [F(0).locator("summary").nth(k).click() for k in (0, 1)]; t("sin nombre", 0, "Hay 2"); elige(0, 1); [F(0).locator("summary").nth(k).click() for k in (0, 1)]; t("con nombre", 0, "Hay una")
            F(1).get_by_text("Apúntate").click(); t("a mano", 1, "fuera, en la página. Lo de detrás se puede pulsar"); g.keyboard.press("Escape"); t("a mano, Escape", 1, "no se entera"); elige(1, 1); F(1).get_by_text("Apúntate").click(); t("dialog", 1, "dentro. Lo de detrás no se puede"); g.keyboard.press("Escape"); t("dialog, Escape", 1, "Escape la ha cerrado")
            vale("y el teclado vuelve al botón", F(1).locator("button").first.evaluate("x=>x.ownerDocument.activeElement===x"), True)
            # 16
            monta("16-datos", "viva", ancho); pon(0, 0, 500); F(0).locator("#ver").click(); t("solo bien: esperando", 0, "no dice nada"); g.wait_for_timeout(700); t("solo bien: llegan", 0, "Han llegado")
            for k, s in ((3, "Parece rota"), (4, "se lo calla"), (5, "se lo calla")): elige(0, k); F(0).locator("#ver").click(); g.wait_for_timeout(900); t(f"solo bien, caso {k}", 0, s)
            elige(0, 1)
            for k, s in ((2, "Lunes: iniciación"), (3, "no hay clases"), (4, "No hemos podido"), (5, "No hemos podido")): elige(0, k); F(0).locator("#ver").click(); t(f"los cuatro, caso {k}: esperando", 0, "Buscando"); g.wait_for_timeout(700); t(f"los cuatro, caso {k}", 0, s)
            elige(0, 2); pon(0, 0, 4000); F(0).locator("#ver").click(); g.wait_for_timeout(3300); t("con 4000 se cansa a los 3000", 0, "No hemos podido")
            [F(1).locator("button").nth(k).click() for k in (0, 1)]; g.wait_for_timeout(600); t("carrera, al medio segundo", 1, "Cuadra"); g.wait_for_timeout(2000); t("carrera, al final", 1, "miente"); elige(1, 1); [F(1).locator("button").nth(k).click() for k in (0, 1)]; g.wait_for_timeout(2700); t("cancelando", 1, "clases del martes")
            # 17
            monta("17-mover", "viva", ancho); pon(0, 0, 1000); elige(0, 1); vale("la ficha va de camino", V(0).evaluate("e=>e.querySelector('.vv-caj').shadowRoot.querySelector('.ficha').getAnimations().length"), 1); t("1000", 0, "estás esperando"); pon(0, 0, 0); t("0", 0, "Salta"); pon(0, 0, 50); t("50", 0, "casi no da"); pon(0, 0, 500); t("500", 0, "no hace esperar")
            for m in (0, 1):
                elige(1, m); F(1).locator("button").click(); g.wait_for_timeout(700); t("quitar, " + ("con camino" if m else "de golpe"), 1, "Quedan 6"); q = re.search(r"del (\w+)", dice(1))[1]; vale("y es la que dice", q in F(1).locator("ul").inner_text().lower(), False)
            F(2).locator("button").click(); vale("sin reglas, ninguna animación", F(2).locator("#aviso").evaluate("x=>x.getAnimations().length"), 0); elige(2, 1); F(2).locator("button").click(); vale("con ellas, entra animado", F(2).locator("#aviso").evaluate("x=>x.getAnimations().length") > 0, True); g.wait_for_timeout(500); F(2).locator("button").click(); vale("y sale animado, solo en Chrome (overlay)", F(2).locator("#aviso").evaluate("x=>[x.getAnimations().length>0,getComputedStyle(x).display]"), [True, "block"] if nombre == "chromium" else [False, "none"]); t("y lo cuenta", 2, "esperado" if nombre == "chromium" else "de golpe"); g.wait_for_timeout(500); vale("hasta que se va", F(2).locator("#aviso").evaluate("x=>getComputedStyle(x).display"), "none")
            # 18
            monta("18-pixel", "trabajo", ancho); a = g.locator(".tb").nth(0); [a.locator("button").nth(k).click() for k in (0, 1)]; g.wait_for_timeout(100); d = a.locator(".tb-narr").inner_text(); vale(f"{ancho} · mezclado y por turnos: «{d}»", "veces más" in d, True)
            c = g.locator(".tb").nth(2); c.locator("button").nth(0).click(); g.wait_for_timeout(900); d = c.locator(".tb-narr").inner_text(); vale(f"todo seguido, 600: «{d[:90]}»", "roto" in d, True); c.locator("button").nth(1).click(); g.wait_for_timeout(300); d = c.locator(".tb-narr").inner_text(); vale(f"a trozos: «{d[:90]}»", "inmediato" in d, True); g.wait_for_timeout(2500); vale("y acaba", c.locator(".tb-dice").inner_text(), "Calculado.")
        # medir y tocar: el resultado es el mismo
        vale("mismo resultado, y más caro mezclado", g.evaluate("""async()=>{const m=(await import('/widgets/trabajo.mjs')).mide,d=document.createElement('div');d.style.width='600px';document.body.append(d);d.innerHTML='<i style="display:inline-block;height:4px"></i>'.repeat(600);const a=m(d,true),x=[...d.children].map(e=>e.offsetWidth).join(),b=m(d,false),y=[...d.children].map(e=>e.offsetWidth).join();console.log(a,b);return [x===y,a>5*b]}"""), [True, True])
        # las páginas que se copian
        g.goto(U + "paginas/14-club.html"); n = lambda: g.locator("li:visible").count(); v = [n()]; g.click("text=Miércoles >> nth=0"); v.append(n()); g.click("text=Todas"); v.append(n()); vale("página 14", v, [5, 1, 5]); vale("ej. 5: contar sin otra variable", g.evaluate("[...document.querySelectorAll('li')].filter(c=>!c.hidden).length"), 5)
        c = b.new_context(java_script_enabled=False); x = c.new_page(); x.goto(U + "paginas/14-club.html"); vale("página 14 sin programa: se ven todas", x.locator("li:visible").count(), 5); c.close()
        g.goto(U + "paginas/15-club.html"); g.click("text=Apúntate al torneo"); g.click("button[value=si]"); vale("página 15: sin nombre no deja", g.evaluate("document.querySelector('#ficha').open"), True); g.fill("input", "Ana"); g.keyboard.press("Enter"); g.wait_for_timeout(100); vale("con nombre e Intro", g.inner_text("#aviso"), "Apuntado. ¡Nos vemos en enero!"); g.click("text=Apúntate al torneo"); g.click("button[value=no]"); g.wait_for_timeout(100); vale("ahora no", g.inner_text("#aviso"), "")
        g.click("text=Apúntate al torneo"); g.keyboard.press("Escape"); g.wait_for_timeout(100); vale("Escape: cerrada", g.evaluate("document.querySelector('#ficha').open"), False)
        g.goto(U + "paginas/16-club.html"); g.wait_for_timeout(400); vale("página 16", g.locator("#zona p").count(), 4); g.route("**/clases.json", lambda r: r.fulfill(status=500, body="x")); g.reload(); g.wait_for_timeout(300); vale("con un 500", "No hemos podido" in g.inner_text("#zona"), True); g.unroute("**/clases.json"); g.click("#zona button"); g.wait_for_timeout(300); vale("probar otra vez", g.locator("#zona p").count(), 4); g.route("**/clases.json", lambda r: r.fulfill(body="[]")); g.reload(); g.wait_for_timeout(300); vale("vacío", g.inner_text("#zona"), "Esta semana no hay clases."); g.unroute("**/clases.json")
        b2 = getattr(p, nombre).launch(**({"firefox_user_prefs": {"security.fileuri.strict_origin_policy": True}} if nombre == "firefox" else {})); x = b2.new_page(); x.goto((R / "paginas/16-club.html").as_uri()); x.wait_for_timeout(500); vale("con doble clic, el cuarto estado", "No hemos podido" in x.inner_text("#zona"), True); b2.close()
        vale("ej. 2: un 404 no salta", g.evaluate("fetch('/no-existe').then(r=>[r.ok,r.status])"), [False, 404])
        for m in ("no-preference", "reduce"):
            c = b.new_context(reduced_motion=m); x = c.new_page(); x.goto(U + "paginas/17-club.html"); x.click("text=Lunes >> nth=0"); x.wait_for_timeout(900); vale(f"página 17, movimiento {m}", x.locator("li:visible").count(), 2); c.close()
        # sueltos
        vale("ej. 3 del 14", g.evaluate("Number.isNaN(Number('2 personas'))"), True); vale("fps y milésimas", [round(1000 / 60, 1), int(90 / (1000 / 60))], [16.7, 5]); f = lambda t: 1 - (1 - t) ** 2; vale("ej. 6 del 17", f(.5), .75)
        vale("ease-out lleva más de la mitad a mitad de tiempo; ease-in, menos", g.evaluate("""['ease-out','ease-in'].map(e=>{const d=document.createElement('div');document.body.append(d);const a=d.animate([{opacity:0},{opacity:1}],{duration:1000,easing:e,fill:'both'});a.pause();a.currentTime=500;return +getComputedStyle(d).opacity>.5})"""), [True, False])
        vale("lo que se da por presente", g.evaluate("""[!!document.startViewTransition,'commandForElement' in HTMLButtonElement.prototype,CSS.supports('transition-behavior','allow-discrete'),!!AbortSignal.timeout,CSS.supports('content-visibility','auto'),'closedBy' in HTMLDialogElement.prototype]"""), [True] * 6); vale("sin errores sueltos", er, [])
        b.close()
print("\nMAL:", mal); raise SystemExit(mal > 0)
