// Genera datos/programas.json con tus repositorios públicos.
// Lo ejecuta GitHub Actions cada 30 minutos (.github/workflows/actualizar-programas.yml).
import fs from "node:fs";

const usuario = process.argv[2] || "DoX-BiT";
const token = process.env.GITHUB_TOKEN;

globalThis.window = globalThis;
window.__generando = true;
globalThis.localStorage = { getItem: () => null, setItem() {} };
const fetchNormal = globalThis.fetch;
globalThis.fetch = (url, op = {}) =>
  fetchNormal(url, {
    ...op,
    headers: { ...(op.headers || {}), "User-Agent": "dox-bit-web", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });

(0, eval)(fs.readFileSync(new URL("../js/github.js", import.meta.url), "utf8"));

const programas = await window.cargarDesdeGithub(usuario);
if (window.__cargaIncompleta || !programas.length) {
  console.error("GitHub no devolvió todos los datos: no se cambia la lista.");
  process.exit(1);
}
const salida = new URL("../datos/programas.json", import.meta.url);
fs.mkdirSync(new URL("../datos/", import.meta.url), { recursive: true });
fs.writeFileSync(salida, JSON.stringify({ programas }) + "\n");
console.log(`${programas.length} programas guardados.`);
