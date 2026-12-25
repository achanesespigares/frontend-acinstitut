#!/usr/bin/env python3
"""Graba cómo se abre la página del club del capítulo 21 en un Chrome de verdad, con conexión limitada por el propio navegador.

    pip install playwright pillow && playwright install chromium && python3 herramientas/graba-carga.py > herramientas/carga.json

Doce casos: el programa en la cabecera o con defer × la foto en el HTML, con lazy o puesta por el programa × buena o mala cobertura.
De cada uno se abre la página cinco veces, sin nada guardado, y se queda la del tiempo del medio.
"""
import http.server, io, json, random, sys, threading, time
from PIL import Image, ImageDraw, ImageFilter
from playwright.sync_api import sync_playwright
REDES = {"buena": (10e6, 40), "mala": (1.6e6, 300)}          # bits por segundo, milisegundos de ida y vuelta
def foto():
    """Una torre sobre un tablero, con grano, para que pese lo que pesa una foto."""
    random.seed(8); im = Image.new("RGB", (1200, 675), "#ECC9D2"); d = ImageDraw.Draw(im)
    for i in range(12):
        for j in range(7):
            if (i + j) % 2: d.rectangle([i * 100, j * 100, i * 100 + 99, j * 100 + 99], fill="#7A1F36")
    d.rectangle([520, 180, 680, 560], fill="#f6f0ee"); d.rectangle([480, 540, 720, 610], fill="#f6f0ee"); [d.rectangle([490 + 80 * k, 120, 540 + 80 * k, 190], fill="#f6f0ee") for k in range(3)]
    g = Image.effect_noise((1200, 675), 38).convert("RGB"); im = Image.blend(im.filter(ImageFilter.GaussianBlur(1)), g, .16); b = io.BytesIO(); im.save(b, "JPEG", quality=62); return b.getvalue()
FOTO = foto(); CSS = ("body{font:16px/1.5 Georgia,serif;max-width:60rem;margin:auto;padding:1rem}img{width:100%;height:auto;aspect-ratio:16/9;display:block}" + "/*" + "·" * 6000 + "*/").encode()
JS = ("const f=document.querySelector('#hueco');if(f){const i=new Image(1200,675);i.src='foto.jpg';i.alt='Una torre';f.append(i)}" + "/*" + "x" * 180_000 + "*/").encode()
def pagina(prog, img):
    f = {"html": '<img src="foto.jpg" width="1200" height="675" alt="Una torre">', "lazy": '<img src="foto.jpg" width="1200" height="675" alt="Una torre" loading="lazy">', "programa": '<div id="hueco" style="aspect-ratio:16/9"></div>'}[img]
    # Con la foto a cargo del programa y el programa en la cabecera, este espera a que exista la página
    s = '<script src="programa.js"></script>' if prog == "cabecera" else '<script src="programa.js" defer></script>'
    return ("<!doctype html><html lang=es><head><meta charset=utf-8><meta name=viewport content='width=device-width'><title>Club</title><link rel=stylesheet href=estilo.css>" + s + "</head><body><h1>El Peón de Papel</h1>" + f + "<p>Martes y jueves, de 18:00 a 20:00.</p></body></html>").encode()
JSC = JS.replace(b"const f=", b"addEventListener('DOMContentLoaded',()=>{const f=", 1).replace(b"f.append(i)}", b"f.append(i)}})", 1)
class S(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"
    def log_message(s, *a): pass
    def do_GET(s):
        _, prog, img, que = s.path.split("/")
        if que == "": time.sleep(.2); c, t = pagina(prog, img), "text/html"          # lo que tarda el servidor en preparar la página
        else: c, t = {"estilo.css": (CSS, "text/css"), "programa.js": (JSC if prog == "cabecera" else JS, "text/javascript"), "foto.jpg": (FOTO, "image/jpeg")}.get(que, (b"", "text/plain"))
        s.send_response(200); s.send_header("Content-Type", t); s.send_header("Content-Length", str(len(c))); s.send_header("Cache-Control", "no-store"); s.end_headers(); s.wfile.write(c)
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), S); srv.handle_error = lambda *a: None; threading.Thread(target=srv.serve_forever, daemon=True).start()
MIDE = """async()=>{const t=new Promise(r=>new PerformanceObserver(l=>r(l.getEntries().at(-1).startTime)).observe({type:'largest-contentful-paint',buffered:true}));const L=await t,n=performance.getEntriesByType('navigation')[0],R=Math.round;
 return {pinta:R(performance.getEntriesByName('first-contentful-paint')[0].startTime),foto:R(L),lista:[['La página',0,R(n.responseStart),R(n.responseEnd)],...performance.getEntriesByType('resource').filter(x=>!x.name.includes('favicon')).map(x=>[{'estilo.css':'Los estilos','programa.js':'El programa','foto.jpg':'La foto'}[x.name.split('/').pop()],R(x.startTime),R(x.responseStart),R(x.responseEnd)])]}}"""
sal = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for red, (bps, ms) in REDES.items():
        for prog in ("cabecera", "defer"):
            for img in ("html", "lazy", "programa"):
                v = []
                for _ in range(5):
                    c = b.new_context(viewport={"width": 1000, "height": 800}); g = c.new_page(); q = c.new_cdp_session(g); q.send("Network.enable"); q.send("Network.emulateNetworkConditions", {"offline": False, "latency": ms, "downloadThroughput": bps / 8, "uploadThroughput": bps / 8})
                    g.goto(f"http://127.0.0.1:{srv.server_port}/{prog}/{img}/", wait_until="load"); g.wait_for_function("document.images.length&&document.images[0].complete"); g.wait_for_timeout(500); v.append(g.evaluate(MIDE)); c.close()
                v.sort(key=lambda x: x["foto"]); sal[f"{red}·{prog}·{img}"] = v[2]; print(red, prog, img, v[2]["pinta"], v[2]["foto"], [x["foto"] for x in v], file=sys.stderr)
    print(json.dumps({"navegador": "Chrome " + b.version.split(".")[0], "pesos": {"El programa": len(JS), "La foto": len(FOTO), "Los estilos": len(CSS)}, "casos": sal}, ensure_ascii=False)); b.close()
