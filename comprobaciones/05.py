"""Parte II (capítulos 5 y 7 a 10; el 6 va en 06.py): lo que afirman el texto, los ejemplos y el solucionario, medido con navegadores de verdad.
    pip install playwright && playwright install chromium && python3 comprobaciones/05.py"""
import functools, http.server, itertools, json, pathlib, re, threading
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; mal = 0
def vale(que, sale, quiero):
    global mal
    def igual(a, b): return abs(a - b) < .6 if isinstance(b, (int, float)) and not isinstance(b, bool) and isinstance(a, (int, float)) else len(a) == len(b) and all(map(igual, a, b)) if isinstance(b, list) else a == b
    ok = igual(sale, quiero); mal += not ok; print("bien" if ok else "MAL ", que, "→", sale, "" if ok else f"(se esperaba {quiero})")
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
S.extensions_map = {**S.extensions_map, ".mjs": "text/javascript"}
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(S, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start(); U = f"http://127.0.0.1:{srv.server_port}/"
W = lambda f, n: [json.loads(x) for x in re.findall(r"```\{anywidget\} \.\./widgets/" + n + r"\.mjs\n(.*?)\n```", (R / f"capitulos/{f}.md").read_text(), re.S)]
ROJO, VERDE, AZUL, GRIS, NEGRO = "rgb(255, 0, 0)", "rgb(0, 128, 0)", "rgb(0, 0, 255)", "rgb(128, 128, 128)", "rgb(0, 0, 0)"
with sync_playwright() as p:
    for nombre in ("chromium", "firefox", "webkit"):
        try: b = getattr(p, nombre).launch()
        except Exception: print("—", nombre, "no está instalado"); continue
        print("==", nombre, b.version); g = b.new_page(viewport={"width": 1000, "height": 800}); g.goto(U + "README.md")
        def E(h, j): g.set_content("<!doctype html><style>*{margin:0;box-sizing:border-box}body{font:16px/20px Arial}</style>" + h); return g.evaluate(j)
        col = lambda css, h: E(f"<style>{css}</style>{h}", "getComputedStyle(x).color"); an = "[...document.querySelectorAll('.t')].map(e=>e.getBoundingClientRect().width)"
        # 5 · quién gana
        vale("el orden de las clases en el HTML da igual", [col(".n{color:red}.a{color:green}", f'<p id=x class="{k}">') for k in ("n a", "a n")], [VERDE, VERDE])
        vale("dos etiquetas no pueden con una clase", col(".n{color:red}main p{color:blue}", "<main><p id=x class=n></main>"), ROJO)
        vale("once clases no llegan a un id", col("#x{color:red}" + ".a" * 11 + "{color:blue}", "<p id=x class=a>"), ROJO)
        vale("un id en la caja no puede con una etiqueta en el párrafo", col("#k{color:blue}p{color:red}", "<main id=k><p id=x></main>"), ROJO)
        her = E('<style>main{color:red;font-size:30px;line-height:2;text-align:center;border:5px solid;padding:9px;background:blue;width:500px;height:300px}</style><main><p id=x>a</p></main>', "(c=>[c.color,c.fontSize,c.textAlign,c.borderTopWidth,c.paddingTop,c.backgroundColor])(getComputedStyle(x))")
        vale("qué se hereda y qué no", her, [ROJO, "30px", "center", "0px", "0px", "rgba(0, 0, 0, 0)"])
        vale("!important contra style, e important contra important", [col("p{color:red!important}", '<p id=x style="color:blue">'), col(".n{color:green!important}p{color:red!important}", '<p id=x class=n style="color:blue">')], [ROJO, VERDE])
        vale(":where no pesa", col(":where(#k) p{color:red}p{color:blue}", "<main id=k><p id=x></main>"), AZUL); vale("una regla dentro de otra", col(".n{strong{color:green}}", "<p class=n><strong id=x>"), VERDE)
        vale("los botones no heredan la letra; con font: inherit, sí", E('<style>main{font:30px/2 Georgia}.i{font:inherit}</style><main><button id=x>a</button><button id=y class=i>a</button></main>', "[getComputedStyle(x).fontSize==='30px',getComputedStyle(y).fontSize]"), [False, "30px"])
        vale("capa ajena con id, y lo suelto le gana", col('@import url("data:text/css,%23x{color:red}") layer(ajena);p{color:blue}', "<p id=x>"), AZUL)
        vale("ej. 2", col("p{color:blue}.nota{color:green}main p{color:red}", "<main><p id=x class=nota></main>"), VERDE)
        vale("ej. 4: el enlace no hereda, y con inherit sí", [col("footer{color:red}", "<footer><a id=x href=z>a</a></footer>") == ROJO, col("footer{color:red}footer a{color:inherit}", "<footer><a id=x href=z>a</a></footer>")], [False, ROJO])
        g.goto(U + "paginas/05-club.html"); vale("ej. 5", g.evaluate("(()=>{const n=document.querySelectorAll('.nota')[1],a=getComputedStyle(n).color;document.querySelector('style').textContent+='.recuerda{color:green}';n.classList.add('recuerda');return [a,getComputedStyle(n).color,getComputedStyle(document.querySelector('p')).color]})()"), ["rgb(179, 38, 30)", VERDE, GRIS])
        # el visualizador de quién gana: todas las combinaciones y todos los órdenes; lo que explica, contra lo que hace el navegador
        g.goto(U + "README.md"); n = g.evaluate("""async W=>{const m=(await import('/widgets/quien.mjs')).default;let n=0,mal=[];const per=a=>a.length<2?[a]:a.flatMap((x,i)=>per([...a.slice(0,i),...a.slice(i+1)]).map(r=>[x,...r]));
          for(const c of W)for(const o of per(c.reglas.filter(r=>!r.estilo)))for(let k=0;k<2**c.reglas.length;k++){const reglas=[...o,...c.reglas.filter(r=>r.estilo)].map((r,i)=>({...r,on:!!(k>>i&1)})),d=document.createElement('div');document.body.append(d);const cf={...c,reglas,titulo:'t'+n};m.render({model:{get:x=>cf[x]},el:d});n++;const t=d.querySelector('.qg-narr').textContent;if(/otra cosa|undefined/.test(t))mal.push(t);d.remove()}return [n,mal]}""", W("05-gana", "quien")); vale(f"quién gana: {n[0]} combinaciones, sin desacuerdos", n[1], [])
        # 7 · letra y color
        ct = lambda a, c, s=.05: g.evaluate("async([a,c,s])=>(await import('/widgets/contraste.mjs')).contraste(a,c,s)", [a, c, s])
        for a, c, q in (("#999999", "#ffffff", 2.849), ("#000000", "#ffffff", 21), ("#777777", "#ffffff", 4.478), ("#767676", "#ffffff", 4.542)):
            v = ct(a, c); vale(f"contraste {a} {c}", abs(v - q) < .001, True)
        vale("blanco sobre amarillo no llega a 3", ct("#ffffff", "#f2b705") < 3, True); vale("al sol pierden todos", all(ct(a, "#ffffff", .45) < ct(a, "#ffffff") for a in ("#999999", "#767676", "#111111", "#7a1f36")), True)
        vale("la página 7: letra y enlaces pasan de 4,5", [ct("#222222", "#ffffff") > 4.5, ct("#7a1f36", "#ffffff") > 4.5], [True, True])
        vale("ej. 3: rem a 20", E("<style>html{font-size:20px}</style><p id=x style='font-size:2.5rem'><p id=y style='font-size:.875rem'>", "[x,y].map(e=>parseFloat(getComputedStyle(e).fontSize))"), [50, 17.5])
        vale("en 55ch caben unas 70 letras", 66 <= E("<p id=x style='width:55ch;font:16px Arial'>a", "x.offsetWidth") / E(f"<span id=x style='white-space:nowrap;font:16px Arial'>{'El club abre de lunes a viernes por la tarde y hay torneo. ' * 5}</span>", "x.offsetWidth/x.textContent.length") <= 74, True)
        vale("text-wrap: balance", g.evaluate("CSS.supports('text-wrap','balance')"), True)
        # 8 · en fila
        fl = lambda W_, ps, extra="": E(f'<div style="display:flex;width:{W_}px;{extra}">' + "".join(f'<i class=t style="{x}">a</i>' for x in ps) + "</div>", an)
        vale("crecer 2, 1, 1", fl(480, ["width:100px;flex-grow:2"] + ["width:100px;flex-grow:1"] * 2), [190, 145, 145]); vale("encoger 300 y 150 en 360", fl(360, ["width:300px", "width:150px"]), [240, 120])
        vale("ej. 1", fl(600, ["width:120px;flex-grow:1", "width:120px;flex-grow:1", "width:120px;flex-grow:2"]), [180, 180, 240]); vale("ej. 6", fl(450, ["width:400px", "width:200px;flex-shrink:2"]), [325, 125])
        vale("flex 1 parte de cero; auto, de lo suyo", [E(f'<div style="display:flex;width:600px"><i class=t style="flex:{f}">a</i><i class=t style="flex:{f}">una frase más larga</i></div>', f"(w=>Math.abs(w[0]-w[1])<1)({an})") for f in ("1", "auto")], [True, False])
        vale("ej. 3: la foto se aplasta; con flex-shrink 0, no", [fl(200, [f"width:80px;{k}", "width:400px"])[0] < 80 for k in ("", "flex-shrink:0")], [True, False])
        vale("ej. 5: margen auto", E('<div style="display:flex;width:600px"><i>a</i><i>b</i><i id=x style="margin-left:auto;width:50px">c</i></div>', "x.getBoundingClientRect().right"), 600)
        g.goto(U + "paginas/08-club.html"); vale("página 8: nombre y menú, uno a cada lado", g.evaluate("(()=>{const h=document.querySelector('header').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect(),t=document.querySelector('h1').getBoundingClientRect();return [h.right-n.right,t.left-h.left,n.top<t.bottom]})()"), [24, 24, True])
        # 9 · en cuadrícula
        gr = lambda W_, cols, gap, n=2, j="getComputedStyle(x).gridTemplateColumns.split(' ').map(parseFloat)": E(f'<div id=x style="display:grid;width:{W_}px;gap:{gap}px;grid-template-columns:{cols}">' + "<i class=t>a</i>" * n + "</div>", j)
        vale("120 1fr 2fr", gr(480, "120px 1fr 2fr", 20), [120, 106.7, 213.3]); vale("ej. 1", gr(900, "200px 1fr 1fr", 25), [200, 325, 325]); vale("ej. 2", gr(1000, "repeat(auto-fit,minmax(220px,1fr))", 20, 9), [235] * 4)
        vale("caben: 480 y 300", [len(gr(w, "repeat(auto-fit,minmax(130px,1fr))", 12, 5)) for w in (480, 300)], [3, 2])
        vale("la cuenta de las que caben", all(len(gr(w, f"repeat(auto-fit,minmax({m}px,1fr))", k, 30)) == max(1, (w + k) // (m + k)) for w in range(200, 1000, 90) for m in (80, 130, 220) for k in (0, 12, 20)), True)
        vale("1fr no baja de su palabra; con minmax(0,1fr), sí", [E(f'<div style="display:grid;width:200px;grid-template-columns:{c}"><i class=t>electroencefalografista</i><i class=t>b</i></div>', f"(w=>Math.abs(w[0]-w[1])<1)({an})") for c in ("1fr 1fr", "minmax(0,1fr) minmax(0,1fr)")], [False, True])
        vale("ej. 5: la fila entera", E('<div style="display:grid;width:480px;gap:10px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"><i>a</i><i>a</i><i>a</i><i>a</i><i id=x style="grid-column:1/-1">b</i></div>', "x.getBoundingClientRect().width"), 480)
        vale("ej. 6: sobresale 20; con min(), no", [gr(280, c, 0)[0] for c in ("repeat(auto-fit,minmax(300px,1fr))", "repeat(auto-fit,minmax(min(300px,100%),1fr))")], [300, 280]); vale("subgrid", g.evaluate("CSS.supports('grid-template-rows','subgrid')"), True)
        for w, q in ((1000, 3), (600, 2), (320, 1)):
            g.set_viewport_size({"width": w, "height": 800}); g.goto(U + "paginas/09-club.html"); vale(f"página 9 a {w}: columnas, y sin salirse", g.evaluate("[getComputedStyle(document.querySelector('.clases')).gridTemplateColumns.split(' ').length,document.documentElement.scrollWidth<=innerWidth]"), [q, True])
        g.set_viewport_size({"width": 1000, "height": 800})
        # 10 · encima y debajo
        arr = lambda h, x=10, y=10: E(h, f"document.elementFromPoint({x},{y}).id"); cua = "width:50px;height:50px;"
        vale("ej. 1: tapa la última", arr(f'<div id=a style="{cua}"></div><div id=b style="{cua}margin-top:-50px"></div>'), "b"); vale("z-index sin position no hace nada; en una fila, sí", [arr(f'<div id=a style="{cua}z-index:9"></div><div id=b style="{cua}margin-top:-50px"></div>'), arr(f'<div style="display:flex"><div id=a style="{cua}z-index:9"></div><div id=b style="{cua}margin-left:-50px"></div></div>')], ["b", "a"])
        hace = lambda k, z=1: arr(f'<div style="{k}"><div id=a style="position:absolute;z-index:9999;{cua}"></div></div><div id=b style="position:absolute;top:0;z-index:{z};{cua}"></div>')
        for k in ("opacity:.99", "transform:scale(1)", "filter:blur(0)", "clip-path:inset(-99px)", "isolation:isolate", "position:sticky", "position:fixed;top:0"): vale("hace carpeta: " + k, hace(k), "b")
        vale("no la hace", [hace(""), hace("position:relative"), hace("opacity:1")], ["a"] * 3); vale("ej. 5", hace("transform:scale(1.05);transform-origin:0 0", 3), "b")
        lar = '<div style="height:3000px"></div>'; baja = "(scrollTo(0,500),x.getBoundingClientRect().top)"
        vale("ej. 3: sticky sin top no se pega; con top, sí", [E(f'<div style="height:50px"></div><div id=x style="position:sticky;{t}">a</div>{lar}', baja) for t in ("", "top:0")], [-450, 0])
        vale("sticky no se pega con overflow hidden fuera, ni pasa de su caja", [E(f'<div style="overflow:hidden"><div id=x style="position:sticky;top:0">a</div>{lar}</div>', baja), E(f'<div style="height:100px"><div id=x style="position:sticky;top:0;height:20px">a</div></div>{lar}', baja)], [-500, -420])
        vale("fixed dentro de transform", E(f'<div style="transform:scale(1)"><div id=x style="position:fixed;top:0">a</div>{lar}</div>', baja), -500); vale("ej. 4: la pegatina", E('<div style="height:40px"></div><div style="position:relative;width:200px;height:90px"><i id=x style="position:absolute;top:0;right:0;width:30px">a</i></div>', "[x.getBoundingClientRect().top,x.getBoundingClientRect().right]"), [40, 200])
        g.goto(U + "paginas/10-menu.html"); vis = lambda: g.locator("#menu").is_visible(); v = [vis()]; g.click("button"); v.append(vis()); g.keyboard.press("Escape"); v.append(vis()); g.click("button"); v.append(vis()); g.mouse.click(700, 600); v.append(vis()); vale("el menú: cerrado, se abre, Escape, se abre, fuera", v, [False, True, False, True, False])
        g.evaluate("menu.removeAttribute('popover')"); v = [vis()]; g.click("button"); v.append(vis()); vale("ej. 6: sin popover", v, [True, True])
        # las páginas vivas: lo que cuentan
        for ancho in (760, 330):
            for f in ("07-letra", "08-fila", "09-cuadricula", "10-encima"):
                g.goto(U + "README.md"); g.evaluate("""async([w,W])=>{document.body.innerHTML='';const m=(await import('/widgets/viva.mjs')).default;for(const c of W){const d=document.createElement('div');d.style.width=w+'px';document.body.append(d);m.render({model:{get:k=>c[k]},el:d})}await new Promise(r=>setTimeout(r,500))}""", [ancho, W(f, "viva")])
                vv = g.locator(".vv"); dice = lambda i: vv.nth(i).locator(".vv-narr").inner_text(); pon = lambda i, n, v: vv.nth(i).locator("input").nth(n).evaluate("(x,v)=>{x.value=v;x.dispatchEvent(new Event('input'))}", v); elige = lambda i, n: vv.nth(i).locator(".vv-ops button").nth(n).click()
                t = lambda que, i, s: vale(f"{ancho} · {que}: «{dice(i)[:100]}…»", s in dice(i), True)
                enc = lambda i, a, z: vv.nth(i).evaluate("""(e,[a,z])=>{e.scrollIntoView({block:'center'});const r=e.querySelector('.vv-caj').shadowRoot,m=r.querySelector(a).getBoundingClientRect(),f=r.querySelector(z).getBoundingClientRect(),x=(Math.max(m.left,f.left)+Math.min(m.right,f.right))/2,y=(Math.max(m.top,f.top)+Math.min(m.bottom,f.bottom))/2;return r.elementFromPoint(x,y).className}""", [a, z])
                if f == "07-letra":
                    pon(0, 1, 1.5); pon(0, 0, 100); largas = dice(0); pon(0, 0, 20); t("cortas", 0, "Son cortas"); pon(0, 0, 55 if ancho > 500 else 100); t("55ch", 0, "a gusto" if ancho > 500 else "Son cortas")
                    if ancho > 500: vale("760 · a tope: " + largas[:90], "Son largas" in largas, True)
                    t("rem 16", 1, "iguales"); pon(1, 0, 32); t("rem 32", 1, "con 1rem, de 32")
                if f == "08-fila":
                    t("menú", 0, "0 delante, 10 entre"); elige(0, 3); t("extremos", 0, "0 delante"); t("extremos", 0, "0 detrás"); pon(1, 0, 2); t("crecer", 1, "190, 145 y 145"); [pon(1, k, 0) for k in range(3)]; t("nadie", 1, "nadie los quiere")
                    t("encoger", 2, "240 y 120"); pon(2, 1, 0); t("tablero no", 2, "300 y 60"); pon(2, 2, 0); t("ninguno", 2, "se salen 90"); pon(2, 0, 480); t("sobra", 2, "nadie se encoge")
                    t("correo", 3, "La primera no baja"); elige(3, 1); t("min-width 0", 3, "se sale"); elige(3, 2); t("anywhere", 3, "se parte"); t("tres", 4, "Una fila"); pon(4, 0, 5); t("cinco", 4, "2 filas. Arriba, cada tarjeta mide 152. En la última hay 2, y miden 234"); pon(4, 0, 6); t("seis", 4, "cuadran")
                if f == "09-cuadricula":
                    t("fr", 0, "120, 107 y 213"); t("480", 1, "caben 3"); pon(1, 0, 300); t("300", 1, "caben 2"); pon(1, 0, 200); t("200", 1, "1 columna"); t("horario", 2, "el miércoles"); pon(2, 1, 5); t("fila 5", 2, "ha añadido una"); pon(2, 0, 1); pon(2, 1, 2); t("lunes", 2, "se montan"); vale(f"{ancho} · se ve la última", enc(2, ".finales", ".inicio"), "finales")
                    t("plano", 3, "Una columna"); elige(3, 1); t("izquierda", 3, "Dos columnas"); t("auto-fit", 4, "234"); elige(4, 1); t("auto-fill", 4, "4 columnas")
                if f == "10-encima":
                    fr = g.frames[1]; caja = lambda: fr.evaluate("[document.querySelector('.cinta').getBoundingClientRect().top,document.querySelector('p').offsetTop]")
                    for k, (nom, arriba, hueco) in enumerate((("static", -60, True), ("relative", -60, True), ("absolute", -120, False), ("fixed", 0, False), ("sticky", 0, True))):
                        elige(0, k); fr.evaluate("scrollTo(0,120)"); g.wait_for_timeout(120); c = caja(); vale(f"{ancho} · {nom}: arriba y hueco", [c[0], c[1] > 90], [arriba, hueco]); t(nom, 0, f"Has bajado 120, y la cinta está a {arriba} del borde"); vale("sin «otra cosa»", "otra cosa" in dice(0), False)
                    for me, ca in itertools.product(range(3), range(3)): elige(1, me); elige(1, 3 + ca); q = enc(1, ".menu", ".foto"); vale(f"{ancho} · pila {me}{ca}: {dice(1)[-45:]}", "la foto." in dice(1)[-12:], q == "foto")
                    for k in range(4): elige(2, k); vale(f"{ancho} · carpeta {k}", ["lo tapa" in dice(2), enc(2, ".menu", ".foto")], [k > 0, "foto" if k else "menu"])
                    en = lambda: g.frames[2].evaluate("(()=>{const r=document.querySelector('.menu').getBoundingClientRect();return document.elementFromPoint(r.left+20,r.bottom-8).className})()"); a = en(); elige(3, 1); vale(f"{ancho} · capa de arriba", [a, en()], ["foto", "menu"]); elige(3, 0); vale(f"{ancho} · y vuelve", en(), "foto")
        b.close()
print("\nMAL:", mal); raise SystemExit(mal > 0)
