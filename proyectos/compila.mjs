// Compila cada versión y mide lo que descarga quien visita. Uso: npm ci && node compila.mjs
// Deja las páginas en ../paginas/{24,25,26} y los datos en medidas.json.
import { build } from "vite";
import react from "@vitejs/plugin-react";
import vue from "@vitejs/plugin-vue";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { build as astro } from "astro";
import islaReact from "@astrojs/react";
import islaSvelte from "@astrojs/svelte";
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join, resolve } from "node:path";
const AQUI = import.meta.dirname, SAL = resolve(AQUI, "../paginas");
for (const n of ["24", "25", "26"]) rmSync(join(SAL, n), { recursive: true, force: true });

const vite = (carpeta, sal, plugins, entradas = ["index"]) => build({
  root: join(AQUI, carpeta), base: "./", configFile: false, logLevel: "warn", plugins,
  build: { outDir: join(SAL, sal), emptyOutDir: true, modulePreload: { polyfill: false }, rollupOptions: { input: entradas.map((e) => join(AQUI, carpeta, e + ".html")), output: { entryFileNames: "[name].js", chunkFileNames: "[name].js", assetFileNames: "[name][extname]" } } },
});
await vite("mano", "24", [], ["todo", "justo", "index"]);
await vite("react25", "25", [react()], ["react", "let", "estado", "indice", "nombre"]);
await vite("mano", "26/mano", []);
await vite("react", "26/react", [react()]);
await vite("vue", "26/vue", [vue()]);
await vite("svelte", "26/svelte", [svelte({ configFile: false })]);
await astro({ root: join(AQUI, "astro"), configFile: false, base: "/paginas/26/astro", outDir: join(SAL, "26/astro"), build: { format: "file", assets: "x" }, integrations: [islaReact(), islaSvelte()], logLevel: "warn", devToolbar: { enabled: false } });

// Lo que baja cada página: su HTML y, siguiendo los import, sus programas
const kb = (b) => Math.round(b / 102.4) / 10;
function programas(html) {
  const vistos = new Map();
  const mete = (r) => {
    if (vistos.has(r)) return; const t = readFileSync(r, "utf8"); vistos.set(r, t);
    for (const [, u] of t.matchAll(/(?:from|import)\s*\(?\s*["'`](\.{1,2}\/[^"'`]+\.js)["'`]/g)) mete(resolve(r, "..", u));
  };
  const h = readFileSync(html, "utf8");
  for (const [, u] of h.matchAll(/(?:src|href|component-url|renderer-url)="([^"]+\.js)"/g)) mete(u.startsWith("/paginas/") ? join(SAL, u.slice(9)) : resolve(html, "..", u));
  const enlinea = [...h.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("");
  return { html: kb(gzipSync(h).length), js: kb([...vistos.values()].reduce((a, t) => a + gzipSync(t).length, 0) + (enlinea ? gzipSync(enlinea).length : 0)), sinComprimir: kb([...vistos.values()].reduce((a, t) => a + Buffer.byteLength(t), 0) + enlinea.length), archivos: [...vistos.keys()].map((r) => r.replace(SAL, "")) };
}
const v = JSON.parse(readFileSync(join(AQUI, "package.json"))).dependencies;
const M = {};
for (const [k, r] of Object.entries({ mano: "26/mano/index.html", react: "26/react/index.html", vue: "26/vue/index.html", svelte: "26/svelte/index.html", leer: "26/astro/leer.html", "isla-svelte": "26/astro/isla-svelte.html", "isla-react": "26/astro/isla-react.html" })) M[k] = programas(join(SAL, r));
writeFileSync(join(AQUI, "medidas.json"), JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), versiones: v, paginas: M }, null, 1) + "\n");
console.table(Object.fromEntries(Object.entries(M).map(([k, x]) => [k, { html: x.html, js: x.js, sinComprimir: x.sinComprimir }])));
