"""Parte III (capítulos 11 a 13): lo que afirman el texto, los ejemplos y el solucionario, medido con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/11.py"""
import functools, http.server, json, pathlib, re, threading
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; mal = 0
def vale(que, sale, quiero):
    global mal
    def igual(a, b): return abs(a - b) < .6 if isinstance(b, (int, float)) and not isinstance(b, bool) and isinstance(a, (int, float)) else len(a) == len(b) and all(map(igual, a, b)) if isinstance(b, list) else a == b
    ok = igual(sale, quiero); mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); srv.handle_error = lambda *a: None; threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
W = lambda f, n: [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/" + n + r"\.mjs\n(.*?)\n```", (R / f"capitulos/{f}.md").read_text(), re.S)]
META = '<meta name="viewport" content="width=device-width, initial-scale=1">'; FS = "parseFloat(getComputedStyle(x).fontSize)"
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 800}); g.goto(U + "README.md")
        def E(h, j, w=1000, q=None): (q or g).set_viewport_size({"width": w, "height": 800}); (q or g).set_content("<!doctype html><style>*{margin:0;box-sizing:border-box}body{font:16px/20px Arial}</style>" + h); return (q or g).evaluate(j)
        # 11 · sin medidas fijas
        if nombre != "firefox":
            for m, q in (("", 980), (META, 390), ('<meta name="viewport" content="width=390">', 390)):
                c = b.new_context(viewport={"width": 390 if "390" not in m else 430, "height": 800}, is_mobile=True); x = c.new_page(); x.set_content(f"<!doctype html><html><head>{m}</head><body><p>a"); vale(f"un móvil, con «{m[:52]}»", x.evaluate("document.documentElement.clientWidth"), q); c.close()
        an = "[x.getBoundingClientRect().width,document.documentElement.scrollWidth>innerWidth]"
        vale("500, max-width 500 y 100 % en 360", [E(f'<div id=x style="{k}">a</div>', an, 360) for k in ("width:500px", "max-width:500px", "width:100%")], [[500, True], [360, False], [360, False]]); vale("y en 900", [E(f'<div id=x style="{k}">a</div>', an, 900)[0] for k in ("max-width:500px", "width:100%")], [500, 900])
        vale("clamp a 360, 480, 700, 960 y 1200", [E('<h1 id=x style="font-size:clamp(1.5rem,5vw,3rem)">a', FS, w) for w in (360, 480, 700, 960, 1200)], [24, 24, 35, 48, 48])
        vale("ej. 2", [E('<p id=x style="font-size:clamp(1rem,4vw,2rem)">a', FS, w) for w in (300, 600, 1000)], [16, 24, 32]); vale("a medida: 24 en 320, 48 en 1200 (con márgenes, a 340 y 1180)", [E('<p id=x style="font-size:calc(0.95rem + 2.73vw)">a', FS, w) for w in (320, 1200)], [24, 48]); vale("ej. 6", [E('<p id=x style="font-size:clamp(1rem,4vw,2.5rem)">a', FS, w) for w in (400, 700, 1000)], [16, 28, 40])
        vale("ej. 1: solo se sale la caja", [E(f"{k}", "document.documentElement.scrollWidth>innerWidth", 360) for k in ('<h1 style="font-size:2rem">El Peón de Papel, club de ajedrez</h1>', '<div style="width:400px">a</div>', '<p style="max-width:55ch">El club abre de lunes a viernes por la tarde.</p>')], [False, True, False])
        for d in (1, 2, 3):
            s = []
            for w in (200, 300, 390, 420, 700, 900):
                c = b.new_context(viewport={"width": w, "height": 500}, device_scale_factor=d); x = c.new_page(); x.goto(U + "paginas/gracias.html"); x.set_content('<img srcset="' + ", ".join(f"{U}paginas/torre-{k}.svg {k}w" for k in (400, 800, 1600)) + '" sizes="100vw">'); x.wait_for_timeout(80); s.append(int(re.search(r"torre-(\d+)", x.evaluate("document.images[0].currentSrc"))[1])); c.close()
            vale(f"srcset con {d} puntos: la más pequeña que llega", s, [next((k for k in (400, 800, 1600) if k >= w * d), 1600) for w in (200, 300, 390, 420, 700, 900)])
        vale("ancho de verdad de las tres fotos", [E(f'<img id=x src="{U}paginas/torre-{k}.svg">', "x.decode().then(()=>x.naturalWidth)") for k in (400, 800, 1600)], [400, 800, 1600])
        vale("dvh, aspect-ratio y object-fit", g.evaluate("[CSS.supports('height','100dvh'),CSS.supports('aspect-ratio','16/9'),CSS.supports('object-fit','cover')]"), [True] * 3)
        # 12 · cuándo cambiar de forma
        vale("los rangos y min-width, lo mismo", [E(f'<style>p{{color:red}}@media ({k}){{p{{color:blue}}}}</style><p id=x>', "getComputedStyle(x).color", w) for k in ("width >= 600px", "min-width: 600px") for w in (599, 600)], ["rgb(255, 0, 0)", "rgb(0, 0, 255)"] * 2)
        ct = lambda a, e, r: E(f'<style>{a}@container (width >= 300px){{{r}{{display:flex}}}}</style><div class=hueco style="{e}"><div class=tarjeta id=x>a</div></div>', "getComputedStyle(x).display")
        vale("@container: hueco de 400, de 200, sin container-type, y preguntándose a sí misma", [ct(".hueco{container-type:inline-size}", "width:400px", ".tarjeta"), ct(".hueco{container-type:inline-size}", "width:200px", ".tarjeta"), ct("", "width:400px", ".tarjeta"), ct(".tarjeta{container-type:inline-size}", "width:400px", ".tarjeta")], ["flex", "block", "block", "block"])
        vale(":has cuenta: 3 y 4", [E("<style>#x{color:red}#x:has(> :nth-child(4)){color:blue}</style><div id=x>" + "<i>a</i>" * n + "</div>", "getComputedStyle(x).color") for n in (3, 4)], ["rgb(255, 0, 0)", "rgb(0, 0, 255)"])
        if nombre == "firefox":
            f = p.firefox.launch(firefox_user_prefs={"font.size.variable.x-western": 32, "font.size.variable.x-unicode": 32}); x = f.new_page(); vale("con la letra al doble, el corte de 40rem llega a 1280", [E("<p>", "matchMedia('(width >= 40rem)').matches", w, x) for w in (700, 1270, 1280)], [False, False, True]); f.close()
        forma = lambda w: (g.set_viewport_size({"width": w, "height": 900}), g.goto(U + "paginas/12-club.html"), g.evaluate("""(q=>{const t=(a,b)=>Math.abs(a.getBoundingClientRect().top-b.getBoundingClientRect().top)<30;return [t(q('h1'),q('nav')),getComputedStyle(q('.clases')).gridTemplateColumns.split(' ').length,t(q('#clases'),q('#torneo')),getComputedStyle(q('.torneo')).display==='flex',document.documentElement.scrollWidth<=innerWidth]})(s=>document.querySelector(s))"""))[-1]
        F = {w: forma(w) for w in (320, 400, 520, 700, 860, 900, 1200)}; print("    la página 12:", F); vale("página 12 a 320, 700 y 1200", [F[320], F[700], F[1200]], [[False, 1, False, False, True], [True, 3, False, True, True], [True, 3, True, False, True]])
        # 13 · lo que prefiere quien mira
        for e, q in (("light", "rgb(255, 255, 255)"), ("dark", "rgb(28, 24, 26)")):
            c = b.new_context(color_scheme=e); x = c.new_page(); x.goto(U + "paginas/13-club.html"); fo = "getComputedStyle(document.body).backgroundColor"; s = [x.evaluate(fo)]; x.check("#claro"); s.append(x.evaluate(fo)); x.check("#oscuro"); s.append(x.evaluate(fo)); vale(f"página 13, aparato en {e}: el suyo, claro, oscuro", s, [q, "rgb(255, 255, 255)", "rgb(28, 24, 26)"]); c.close()
        for m, q in (("reduce", "none"), ("no-preference", "entra")):
            c = b.new_context(reduced_motion=m); x = c.new_page(); x.goto(U + "paginas/13-club.html"); vale(f"página 13, movimiento {m}", x.evaluate("getComputedStyle(document.querySelector('h1')).animationName"), q); c.close()
        vale("ej. 3: sin color-scheme, siempre claro", [(lambda c: (lambda x: (x.set_content(f"<style>:root{{{k}}}p{{color:light-dark(#222,#eee)}}</style><p id=x>"), x.evaluate("getComputedStyle(x).color"), c.close())[1])(c.new_page()))(b.new_context(color_scheme="dark")) for k in ("", "color-scheme:light dark")], ["rgb(34, 34, 34)", "rgb(238, 238, 238)"])
        L = lambda h: (lambda c: .2126 * c[0] + .7152 * c[1] + .0722 * c[2])([(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))]); K = lambda a, c: (max(L(a), L(c)) + .05) / (min(L(a), L(c)) + .05)
        vale("contrastes de la página 13", [K("#222222", "#ffffff") > 4.5, K("#eeeeee", "#1c181a") > 4.5, K("#7a1f36", "#ffffff") > 4.5, K("#e79aad", "#1c181a") > 4.5, K("#7a1f36", "#1c181a") < 3], [True] * 5)
        # los visualizadores
        sitio = [b.new_context()]  # cada capítulo, en un navegador sin nada guardado: si no, srcset aprovecha la foto grande
        for ancho in (760, 330):
            def monta(f, n):
                sitio[0].close(); sitio[0] = b.new_context(viewport={"width": 1000, "height": 900}); globals()["g"] = sitio[0].new_page(); g.goto(U + "README.md"); g.evaluate("""async([w,W,n])=>{document.body.innerHTML='';const m=(await import('/widgets/'+n+'.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,500))}""", [ancho, W(f, n), n])
            dice = lambda i: g.locator(".vv").nth(i).locator(".vv-narr").inner_text(); pon = lambda i, n, v: g.locator(".vv").nth(i).locator("input").nth(n).evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v); elige = lambda i, n: g.locator(".vv").nth(i).locator(".vv-ops button").nth(n).click()
            t = lambda que, i, s: vale(f"{ancho} · {que}: «{dice(i)[:110]}…»", s in dice(i), True)
            monta("11-medidas", "viva"); t("sin la línea", 0, "980"); elige(0, 1); t("con ella", 0, "sus 390"); t("la foto", 1, "Se sale 152"); elige(1, 1); t("max-width", 1, "Cabe."); pon(1, 0, 640); t("max-width ancha", 1, "no crece más"); elige(1, 2); t("100 %", 1, "616")
            t("clamp 360", 2, "de 24"); pon(2, 0, 700); t("clamp 700", 2, "de 35"); pon(2, 0, 1200); t("clamp 1200", 2, "de 48"); g.wait_for_timeout(300); t("srcset 300", 3, "la de 400"); pon(3, 0, 700); g.wait_for_timeout(400); t("srcset 700", 3, "la de 800"); pon(3, 0, 1200); g.wait_for_timeout(400); t("srcset 1200", 3, "la de 1600"); pon(3, 0, 300); g.wait_for_timeout(400); vale("de vuelta a 300, o la justa o una que ya tenía", "la de 400" in dice(3) or "ya la tenía" in dice(3), True)
            monta("12-forma", "viva"); t("menú", 0, "se parten"); pon(0, 1, 700); t("sin llegar", 0, "No llega")
            bien = []
            for co in range(360, 701, 20):
                pon(0, 1, co); roto = False
                for ve in range(co, co + 41, 10): pon(0, 0, min(ve, 800)); roto |= "se parten" in dice(0)
                if not roto: bien.append(co)
            print("    menú: cortes sin partirse desde", bien[0]); vale("y de ahí en adelante, todos", bien, list(range(bien[0], 701, 20)))
            if ancho == 760:
                bien = []
                for co in range(300, 901, 20):
                    pon(1, 1, co); malo = False
                    for ve in range(320, 901, 20): pon(1, 0, ve); malo |= "demasiado" in dice(1)
                    if not malo: bien.append(co)
                vale("foto y texto: cortes que van bien en todas las ventanas", bien, list(range(540, 741, 20)))
            t("a la ventana", 2, "la ventana no lo sabe"); elige(2, 1); t("al hueco", 2, "a lo suyo"); pon(2, 0, 360); t("los dos, en columna", 2, "La de la derecha"); t("cqi", 3, "24"); pon(3, 0, 160); t("cqi 160", 3, "mínimo"); pon(3, 0, 480); t("cqi 480", 3, "máximo")
            monta("13-prefiere", "viva"); t("oscuro, mismo vino", 0, "No llega"); elige(0, 4); t("oscuro, otro vino", 0, "Se lee"); elige(0, 0); t("claro", 0, "Se lee"); elige(0, 2); t("el del aparato", 0, "claro")
            t("dedo", 1, "3 botones"); pon(1, 1, 2); t("20 y 2", 1, "no cumplen"); pon(1, 0, 24); t("24", 1, "el mínimo"); pon(1, 0, 44); pon(1, 1, 8); t("44", 1, "un botón. Con 44"); pon(1, 0, 16); pon(1, 1, 4); t("ej. 4: 16 y 4", 1, "no cumplen"); pon(1, 0, 20); pon(1, 1, 8); t("ej. 4: 20 y 8", 1, "la norma lo admite")
        for o, q in ((dict(color_scheme="dark", reduced_motion="reduce"), ["Oscuro", "Sí, menos"]), (dict(color_scheme="light", reduced_motion="no-preference"), ["Claro", "No lo pide"])):
            c = b.new_context(**o); x = c.new_page(); x.goto(U + "README.md"); x.evaluate("async W=>{document.body.innerHTML='';const m=(await import('/widgets/pide.mjs')).default;for(const c of W){const d=document.createElement('div');document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}}", W("13-prefiere", "pide")); vale("lo que contesta el aparato", x.locator(".pd li b").all_inner_texts()[:2], q); x.click(".pd button"); x.wait_for_timeout(250); vale("la cinta: ¿se mueve?, y lo que dice", [x.evaluate("document.querySelector('.pd-cinta').getAnimations().length>0"), "quieta" in x.inner_text(".pd-narr")], [q[1] != "Sí, menos", q[1] == "Sí, menos"])
            x.emulate_media(color_scheme="light" if o["color_scheme"] == "dark" else "dark"); x.wait_for_timeout(80); vale("cambia sola, sin recargar", x.locator(".pd li b").first.inner_text(), "Claro" if q[0] == "Oscuro" else "Oscuro"); c.close()
        b.close()
print("\nMAL:", mal); raise SystemExit(mal > 0)
