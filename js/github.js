// Carga automática de tus repositorios públicos de GitHub.
// No necesitas editar este archivo.
window.cargarDesdeGithub = async function (usuario) {
  const API = "https://api.github.com";
  const CLAVE = `doxbit-cache-v4-${usuario.toLowerCase()}`;
  const DURACION = 30 * 60 * 1000; // guarda los datos 30 minutos para no gastar el límite de GitHub

  // 1º: la lista que GitHub Actions guarda en la propia web cada 30 minutos
  // (datos/programas.json). Así los visitantes no gastan consultas de GitHub.
  if (!window.__generando) {
    try {
      const r = await fetch(`datos/programas.json?v=${Math.floor(Date.now() / 300000)}`);
      if (r.ok) {
        const d = await r.json();
        if (Array.isArray(d.programas) && d.programas.length) return d.programas;
      }
    } catch {}
  }

  let guardado = null;
  try {
    guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado && Date.now() - guardado.t < DURACION) return guardado.datos;
  } catch {}

  // Si GitHub corta por el límite de consultas (403/429), los datos quedarían incompletos:
  // en ese caso se usa la última copia buena guardada y no se guarda la incompleta.
  let incompleto = false;
  const pedir = async (url) => {
    const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (r.status === 403 || r.status === 429) incompleto = true;
    if (!r.ok) throw new Error(`GitHub respondió ${r.status}`);
    return r.json();
  };

  let lista;
  try {
    lista = await pedir(`${API}/users/${encodeURIComponent(usuario)}/repos?per_page=100&sort=pushed`);
  } catch (e) {
    if (guardado?.datos) return guardado.datos;
    throw e;
  }
  const repos = lista.filter(
    (r) =>
      !r.fork &&
      !r.archived &&
      r.name.toLowerCase() !== `${usuario.toLowerCase()}.github.io` &&
      !(r.topics || []).includes("ocultar")
  );

  const emojis = { Python: "🐍", JavaScript: "⚡", TypeScript: "🔷", "C#": "🎯", "C++": "⚙️", C: "🔧", Java: "☕", Go: "🐹", Rust: "🦀", PowerShell: "💠", Shell: "🖥️", Batchfile: "🖥️", HTML: "🌐", Lua: "🌙", AutoHotkey: "⌨️" };

  const sistemaDe = (archivos, lenguaje) => {
    const s = new Set();
    for (const a of archivos) {
      const n = a.name.toLowerCase();
      if (/\.(exe|msi)$/.test(n) || n.includes("win")) s.add("Windows");
      if (/\.(dmg|pkg)$/.test(n) || n.includes("mac") || n.includes("darwin")) s.add("macOS");
      if (/\.(appimage|deb|rpm)$/.test(n) || n.includes("linux")) s.add("Linux");
      if (n.endsWith(".apk")) s.add("Android");
    }
    return s.size ? [...s].join(", ") : lenguaje || "Multiplataforma";
  };

  // Elige el archivo para el botón: prefiere .exe/.msi, luego .zip; Windows x64 antes que ARM o 32 bits
  const puntos = (n) => {
    n = n.toLowerCase();
    let p = 0;
    if (/\.(exe|msi)$/.test(n)) p += 30;
    else if (n.endsWith(".zip")) p += 20;
    if (n.includes("win")) p += 10;
    if (/x86_64|x64|amd64|win64/.test(n)) p += 5;
    if (/aarch64|arm64|armv|i686|x86(?!_64)|win32/.test(n)) p -= 15;
    if (/\.(sha256|sig|asc|txt)$|checksum/.test(n)) p -= 100;
    return p;
  };
  const elegirArchivo = (archivos) => [...archivos].sort((a, b) => puntos(b.name) - puntos(a.name))[0];

  // "Texto ES | Text EN | Texto PT" → un texto por idioma
  const porIdioma = (texto) => {
    const partes = (texto || "").split(/\s+\|\s+/);
    if (partes.length < 2) return texto || "";
    const [es, en, pt] = partes;
    return { es, en, pt: pt || es };
  };

  // Las líneas de la Release que empiezan por "-" o "*" se muestran como "Novedades"
  const novedadesDe = (texto) =>
    (texto || "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^[-*•]\s+/.test(l))
      .map((l) => l.replace(/^[-*•]\s+/, "").replace(/\*\*|`/g, ""))
      .slice(0, 6);

  // Imagen de la aplicación: la primera del README (sin contar insignias);
  // si no hay, la primera imagen que haya en el repositorio.
  const esImagen = (p) => /\.(png|jpe?g|gif|webp)(\?|#|$)/i.test(p);
  const esInsignia = (u) => /shields\.io|badge|badgen|travis-ci|codecov|\.svg(\?|#|$)/i.test(u);
  const rutaRaw = (r, ruta) =>
    `https://raw.githubusercontent.com/${r.full_name}/${r.default_branch}/${ruta.split("/").map(encodeURIComponent).join("/")}`;

  async function imagenDe(r, arbol) {
    try {
      const readme = await pedir(`${API}/repos/${r.full_name}/readme`);
      const bytes = Uint8Array.from(atob(readme.content.replace(/\s/g, "")), (c) => c.charCodeAt(0));
      const texto = new TextDecoder().decode(bytes);
      const carpeta = readme.path.includes("/") ? readme.path.replace(/[^/]*$/, "") : "";
      const enlaces = [...texto.matchAll(/!\[[^\]]*\]\(\s*<?([^)>]+?)>?(?:\s+["'][^"']*["'])?\s*\)|<img[^>]*?\ssrc\s*=\s*["']([^"']+)["']/gi)]
        .map((m) => (m[1] || m[2]).trim())
        .filter((u) => u && !esInsignia(u));
      if (enlaces.length) {
        const u = enlaces[0];
        if (/^https?:\/\//i.test(u)) return u.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\//, "https://raw.githubusercontent.com/$1/");
        const limpia = decodeURIComponent(u.replace(/^\.?\//, ""));
        return rutaRaw(r, u.startsWith("/") ? limpia : carpeta + limpia);
      }
    } catch {}
    const img = arbol.find((f) => f.type === "blob" && esImagen(f.path) && !/(^|\/)icon\.png$/i.test(f.path));
    return img ? rutaRaw(r, img.path) : "";
  }

  // PDF del repositorio (manuales primero, y los de la carpeta principal antes)
  const pdfDe = (r, arbol) => {
    const pdfs = arbol.filter((f) => f.type === "blob" && /\.pdf$/i.test(f.path));
    if (!pdfs.length) return null;
    const nota = (f) => (/manual|guia|guide|instruc/i.test(f.path) ? 0 : 2) + (f.path.includes("/") ? 1 : 0);
    const f = pdfs.sort((a, b) => nota(a) - nota(b))[0];
    return { url: rutaRaw(r, f.path), nombre: f.path.split("/").pop() };
  };

  const nombreBonito =(n) => n.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const programas = await Promise.all(
    repos.map(async (r) => {
      let rel = null;
      const [releases, arbol] = await Promise.all([
        pedir(`${API}/repos/${r.full_name}/releases?per_page=1`).catch(() => []),
        pedir(`${API}/repos/${r.full_name}/git/trees/${r.default_branch}?recursive=1`).then((a) => a.tree || []).catch(() => []),
      ]);
      const imagen = await imagenDe(r, arbol);
      rel = releases[0] || null;
      const archivos = rel?.assets || [];
      const archivo = elegirArchivo(archivos);
      const temas = (r.topics || []).filter((t) => t !== "ocultar");
      return {
        nombre: nombreBonito(r.name),
        icono: `https://raw.githubusercontent.com/${r.full_name}/${r.default_branch}/icon.png`,
        iconoAlt: emojis[r.language] || "📦",
        imagen,
        pdf: pdfDe(r, arbol),
        version: rel ? rel.tag_name.replace(/^v/i, "") : "",
        fecha: (rel?.published_at || r.pushed_at || "").slice(0, 10),
        categoria: temas[0] ? nombreBonito(temas[0]) : r.language || "Software",
        sistema: sistemaDe(archivos, r.language),
        tamano: archivo?.size || 0,
        resumen: porIdioma(r.description),
        descripcion: "",
        novedades: novedadesDe(rel?.body),
        descarga: archivo ? archivo.browser_download_url : rel ? rel.html_url : "",
        codigo: r.html_url,
        estrellas: r.stargazers_count,
        lenguaje: r.language || "",
      };
    })
  );

  // Primero los que tienen descarga, luego por fecha más reciente
  programas.sort((a, b) => (!!b.descarga - !!a.descarga) || b.fecha.localeCompare(a.fecha));

  window.__cargaIncompleta = incompleto;
  if (incompleto) return guardado?.datos || programas;
  try { localStorage.setItem(CLAVE, JSON.stringify({ t: Date.now(), datos: programas })); } catch {}
  return programas;
};
