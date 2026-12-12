// Lógica de la web: no necesitas editar este archivo.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Para probar con otra cuenta sin editar nada: index.html?usuario=NOMBRE
  const usuario = new URLSearchParams(location.search).get("usuario") || SITIO.usuarioGithub;
  const automatico = SITIO.automatico !== false && usuario && usuario !== "TU_USUARIO";

  // ---------- Idioma ----------
  let idioma = detectarIdioma();
  const t = (k) => TEXTOS[idioma]?.[k] ?? TEXTOS.es[k] ?? k;
  // Un texto puede ser "normal" o { es, en, pt }
  const tr = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[idioma] ?? v.es ?? Object.values(v)[0] : v);

  // ---------- Textos fijos ----------
  $("nombre-sitio").textContent = SITIO.nombre;
  $("nombre-pie").textContent = SITIO.nombre;
  $("titulo-hero").textContent = SITIO.titulo;
  $("titulo-hero").dataset.text = SITIO.titulo;
  $("enlace-github").href = `https://github.com/${usuario}`;
  $("anio").textContent = new Date().getFullYear();

  let temporizador = null, primeraVez = true, errorGithub = false;

  function aplicarTextos() {
    document.documentElement.lang = TEXTOS[idioma].codigo;
    document.title = `${SITIO.nombre} · ${t("descargas")}`;
    document.querySelector('meta[name="description"]').content = t("meta");
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $("texto-sobre-mi").textContent = tr(SITIO.sobreMi);

    // Cinta de avisos (se duplica para que el bucle sea continuo)
    const frases = (tr(SITIO.cinta) || []).map((x) => `<span>${esc(x)}</span>`).join("");
    $("cinta").innerHTML = frases + frases;

    // Subtítulo que se escribe solo
    const texto = tr(SITIO.subtitulo) || "", sub = $("subtitulo-hero");
    clearTimeout(temporizador);
    if (sinMovimiento) sub.textContent = texto;
    else {
      let n = 0;
      const escribir = () => { sub.textContent = texto.slice(0, ++n); if (n < texto.length) temporizador = setTimeout(escribir, 30); };
      temporizador = setTimeout(escribir, primeraVez ? 500 : 0);
    }
    primeraVez = false;
    pintarSelector();
  }

  // ---------- Selector de idioma (banderita) ----------
  const botonIdioma = $("boton-idioma"), menuIdiomas = $("menu-idiomas");
  function pintarSelector() {
    $("bandera-actual").innerHTML = bandera(idioma);
    $("codigo-actual").textContent = idioma.toUpperCase();
    botonIdioma.setAttribute("aria-label", `${t("idioma")}: ${TEXTOS[idioma].nombre}`);
    menuIdiomas.innerHTML = Object.keys(TEXTOS)
      .map((c) => `<li><button role="menuitem" lang="${TEXTOS[c].codigo}" data-idioma="${c}" class="${c === idioma ? "activo" : ""}">${bandera(c)}<span>${esc(TEXTOS[c].nombre)}</span></button></li>`)
      .join("");
  }
  const abrirMenu = (si) => { menuIdiomas.hidden = !si; botonIdioma.setAttribute("aria-expanded", si); };
  botonIdioma.addEventListener("click", (e) => { e.stopPropagation(); abrirMenu(menuIdiomas.hidden); });
  menuIdiomas.addEventListener("click", (e) => {
    const b = e.target.closest("[data-idioma]");
    if (!b) return;
    cambiarIdioma(b.dataset.idioma);
    abrirMenu(false);
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".idiomas")) abrirMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") abrirMenu(false); });

  function cambiarIdioma(c) {
    if (!TEXTOS[c] || c === idioma) return;
    idioma = c;
    try { localStorage.setItem("doxbit-idioma", c); } catch {}
    if ($("detalle").open) $("detalle").close();
    categoria = null;
    aplicarTextos();
    actualizarSonido();
    pintarFiltros();
    pintar();
  }

  // ---------- Programas ----------
  let programas = [];
  let categoria = null; // null = "Todos"

  const icono = (p) =>
    /\.(png|jpe?g|svg|webp|gif)$/i.test(p.icono)
      ? `<img src="${esc(p.icono)}" alt="" onerror="this.replaceWith(document.createTextNode(this.dataset.alt))" data-alt="${esc(p.iconoAlt || "📦")}">`
      : esc(p.icono || "📦");
  const fecha = (f) => (f ? new Date(f + "T00:00:00").toLocaleDateString(TEXTOS[idioma].locale, { day: "numeric", month: "short", year: "numeric" }) : "—");
  const tamano = (v) => (typeof v === "number" ? (v ? `${(v / 1048576).toLocaleString(TEXTOS[idioma].locale, { maximumFractionDigits: 1 })} MB` : "—") : v || "—");
  const resumen = (p) => tr(p.resumen) || t("sin_desc");
  const meta = (p) =>
    [p.version && `v${p.version}`, p.sistema, p.estrellas != null && `★ ${p.estrellas}`].filter(Boolean).map(esc).join(" · ");
  const botonDescarga = (p, texto) =>
    p.descarga
      ? `<a class="boton boton-principal" href="${esc(p.descarga)}">⬇ ${esc(texto)}</a>`
      : `<a class="boton boton-principal" href="${esc(p.codigo)}" target="_blank" rel="noopener">⌘ ${esc(t("ver_codigo"))}</a>`;

  function iniciar(lista) {
    programas = lista;
    let c = 0;
    $("contador").textContent = 0;
    if (programas.length) {
      const contar = setInterval(() => { $("contador").textContent = ++c; if (c >= programas.length) clearInterval(contar); }, 150);
    }
    pintarFiltros();
    pintar();
  }

  // Filtros: las 8 categorías con más programas
  function pintarFiltros() {
    const cuenta = {};
    programas.forEach((p) => { const k = tr(p.categoria); if (k) cuenta[k] = (cuenta[k] || 0) + 1; });
    const cats = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a]).slice(0, 8);
    $("filtros").innerHTML =
      `<button class="chip${categoria === null ? " activo" : ""}" data-cat="">${esc(t("todos"))}</button>` +
      cats.map((c) => `<button class="chip${c === categoria ? " activo" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  }

  $("filtros").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    categoria = b.dataset.cat || null;
    document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("activo", x === b));
    pintar();
  });
  $("buscador").addEventListener("input", pintar);

  function pintar() {
    const q = $("buscador").value.trim().toLowerCase();
    const lista = programas.map((p, i) => ({ p, i })).filter(
      ({ p }) =>
        (categoria === null || tr(p.categoria) === categoria) &&
        (!q || `${p.nombre} ${resumen(p)} ${tr(p.categoria)} ${p.lenguaje || ""}`.toLowerCase().includes(q))
    );
    $("vacio").textContent = errorGithub && !programas.length ? t("error_github") : t("vacio");
    $("vacio").hidden = lista.length > 0;
    $("rejilla").innerHTML = lista
      .map(
        ({ p, i }) => `
      <article class="tarjeta revelar" data-id="#${String(i + 1).padStart(3, "0")}">
        <div class="brillo"></div>
        ${p.imagen ? `<button class="captura" data-i="${i}" aria-label="${esc(t("detalles"))}: ${esc(p.nombre)}"><img src="${esc(p.imagen)}" alt="" loading="lazy" onerror="this.parentElement.remove()"></button>` : ""}
        <div class="tarjeta-cabeza">
          <div class="icono">${icono(p)}</div>
          <div>
            <h3>${esc(p.nombre)}</h3>
            <span class="meta">${meta(p)}</span>
          </div>
        </div>
        <p>${esc(resumen(p))}</p>
        <div class="tarjeta-pie">
          ${botonDescarga(p, t("descargar"))}
          <button class="boton boton-secundario" data-i="${i}">${esc(t("detalles"))}</button>
        </div>
      </article>`
      )
      .join("");
    observar();
  }

  // Inclinación 3D de las tarjetas al pasar el ratón
  if (!sinMovimiento) {
    $("rejilla").addEventListener("mousemove", (e) => {
      const tj = e.target.closest(".tarjeta");
      if (!tj) return;
      const r = tj.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tj.style.transform = `rotateY(${(x - 0.5) * 12}deg) rotateX(${(0.5 - y) * 12}deg) translateY(-4px)`;
      tj.style.setProperty("--mx", `${x * 100}%`);
      tj.style.setProperty("--my", `${y * 100}%`);
    });
    $("rejilla").addEventListener("mouseout", (e) => {
      const tj = e.target.closest(".tarjeta");
      if (tj && !tj.contains(e.relatedTarget)) tj.style.transform = "";
    });
  }

  // Aparición al hacer scroll
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } }), { threshold: 0.15 })
    : null;
  function observar() {
    document.querySelectorAll(".revelar:not(.visible)").forEach((el, k) => {
      el.style.transitionDelay = `${(k % 3) * 0.1}s`;
      io ? io.observe(el) : el.classList.add("visible");
    });
  }

  // ---------- Ventana de detalles ----------
  $("rejilla").addEventListener("click", (e) => {
    const b = e.target.closest("[data-i]");
    if (!b) return;
    const p = programas[b.dataset.i];
    const novedades = tr(p.novedades) || [];
    $("detalle-contenido").innerHTML = `
      <div class="tarjeta-cabeza">
        <div class="icono grande">${icono(p)}</div>
        <div><h3>${esc(p.nombre)}</h3><span class="meta">${esc(tr(p.categoria))}</span></div>
      </div>
      ${p.imagen ? `<a class="captura-grande" href="${esc(p.imagen)}" target="_blank" rel="noopener"><img src="${esc(p.imagen)}" alt="${esc(p.nombre)}" onerror="this.parentElement.remove()"></a>` : ""}
      <p>${esc(tr(p.descripcion) || resumen(p))}</p>
      <dl class="datos">
        <div><dt>${esc(t("version"))}</dt><dd>${esc(p.version || "—")}</dd></div>
        <div><dt>${esc(t("fecha"))}</dt><dd>${esc(fecha(p.fecha))}</dd></div>
        <div><dt>${esc(t("sistema"))}</dt><dd>${esc(p.sistema)}</dd></div>
        <div><dt>${esc(t("tamano"))}</dt><dd>${esc(tamano(p.tamano))}</dd></div>
      </dl>
      ${novedades.length ? `<h4>${esc(t("novedades"))}</h4><ul>${novedades.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      <div class="tarjeta-pie">
        ${botonDescarga(p, p.version ? `${t("descargar")} v${p.version}` : t("descargar"))}
        ${p.codigo && p.descarga ? `<a class="boton boton-secundario" href="${esc(p.codigo)}" target="_blank" rel="noopener">${esc(t("codigo_fuente"))}</a>` : ""}
      </div>`;
    $("detalle").showModal();
  });
  $("cerrar").addEventListener("click", () => $("detalle").close());
  $("detalle").addEventListener("click", (e) => { if (e.target === $("detalle")) $("detalle").close(); });

  // ---------- Partículas conectadas (rojo/cian) ----------
  const cv = $("particulas"), ctx = cv.getContext("2d");
  let W, H, puntos = [], raton = { x: -999, y: -999 };
  function medir() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    const total = Math.min(90, Math.floor((W * H) / 16000));
    puntos = Array.from({ length: total }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4,
      cian: Math.random() < 0.15,
    }));
  }
  addEventListener("resize", medir);
  addEventListener("mousemove", (e) => { raton.x = e.clientX; raton.y = e.clientY; });
  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    for (const p of puntos) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.fillStyle = p.cian ? "rgba(56,240,216,.8)" : "rgba(255,43,43,.8)";
      ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
    }
    for (let i = 0; i < puntos.length; i++) {
      for (let j = i + 1; j < puntos.length; j++) {
        const a = puntos[i], b = puntos[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) { ctx.strokeStyle = `rgba(255,43,43,${0.18 * (1 - d / 120)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const a = puntos[i], d = Math.hypot(a.x - raton.x, a.y - raton.y);
      if (d < 180) { ctx.strokeStyle = `rgba(56,240,216,${0.45 * (1 - d / 180)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(raton.x, raton.y); ctx.stroke(); }
    }
    requestAnimationFrame(dibujar);
  }
  medir();
  if (!sinMovimiento) dibujar();

  // ---------- Música ----------
  // Los navegadores no dejan sonar música hasta que el visitante toca la página,
  // así que se intenta al abrir y, si se bloquea, empieza con el primer clic o tecla.
  const audio = $("musica"), sonido = $("sonido"), botonSonido = $("boton-sonido"), barra = $("volumen");
  const leer = (k, def) => { try { const v = localStorage.getItem(k); return v === null ? def : v; } catch { return def; } };
  const guardar = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  let silenciado = leer("doxbit-silencio", "0") === "1";
  let volumen = Math.min(100, Math.max(0, parseInt(leer("doxbit-volumen", "35"), 10) || 0));

  function actualizarSonido() {
    const mudo = silenciado || volumen === 0;
    sonido.classList.toggle("silenciado", mudo);
    sonido.classList.toggle("sonando", !mudo && !audio.paused);
    sonido.classList.toggle("esperando", !mudo && audio.paused);
    botonSonido.setAttribute("aria-label", t(mudo ? "activar" : "silenciar"));
    botonSonido.title = t(mudo ? "activar" : "silenciar");
    barra.setAttribute("aria-label", t("volumen"));
    barra.value = volumen;
    barra.style.setProperty("--nivel", `${volumen}%`);
    $("volumen-valor").textContent = volumen;
  }
  function sonar() {
    if (silenciado || volumen === 0) return;
    audio.volume = volumen / 100;
    audio.play().then(actualizarSonido).catch(() => {}); // bloqueado: esperamos al primer clic
  }
  const primerToque = (e) => {
    if (e.target.closest && e.target.closest("#sonido")) return; // el altavoz tiene su propia lógica
    sonar();
    ["pointerdown", "keydown", "touchstart"].forEach((ev) => removeEventListener(ev, primerToque, true));
  };
  ["pointerdown", "keydown", "touchstart"].forEach((ev) => addEventListener(ev, primerToque, true));

  botonSonido.addEventListener("click", () => {
    if (volumen === 0) { volumen = 35; silenciado = false; }
    else if (!silenciado && audio.paused) silenciado = false; // estaba bloqueada: la arrancamos
    else silenciado = !silenciado;
    guardar("doxbit-silencio", silenciado ? "1" : "0");
    guardar("doxbit-volumen", volumen);
    if (silenciado) audio.pause(); else sonar();
    actualizarSonido();
  });
  barra.addEventListener("input", () => {
    volumen = +barra.value;
    audio.volume = volumen / 100;
    if (volumen > 0 && silenciado) silenciado = false;
    guardar("doxbit-volumen", volumen);
    guardar("doxbit-silencio", silenciado ? "1" : "0");
    if (volumen === 0) audio.pause(); else if (audio.paused) sonar();
    actualizarSonido();
  });
  audio.addEventListener("play", actualizarSonido);
  audio.addEventListener("pause", actualizarSonido);

  // ---------- Pantalla de entrada ----------
  // El clic en "Entrar" es el permiso que el navegador necesita para que suene la música.
  const entrada = $("entrada");
  function escribirConsola() {
    const lineas = t("consola") || [], caja = $("entrada-consola");
    if (sinMovimiento) { caja.innerHTML = lineas.map((l) => `<div>${esc(l)}</div>`).join(""); return; }
    let i = 0;
    const siguiente = () => {
      if (i >= lineas.length || !entrada.isConnected) return;
      const div = document.createElement("div");
      if (i === lineas.length - 1) div.className = "ok";
      caja.appendChild(div);
      const texto = lineas[i++];
      let n = 0;
      const letra = () => { div.textContent = texto.slice(0, ++n); if (n < texto.length) setTimeout(letra, 14); else setTimeout(siguiente, 200); };
      letra();
    };
    setTimeout(siguiente, 300);
  }
  const sonidoIntro = $("sonido-intro");
  function entrar() {
    if (!entrada || entrada.classList.contains("saliendo")) return;
    if (sonidoIntro && !sonidoIntro.paused) sonidoIntro.pause(); // si se salta la intro, se corta su sonido
    sonar(); // al abrirse la web empieza la canción
    entrada.classList.add("saliendo");
    document.body.classList.remove("con-entrada");
    setTimeout(() => entrada.remove(), 800);
  }
  // Intro automática: se va sola; un clic o una tecla la salta (y ese clic activa la música)
  const DURACION_INTRO = sinMovimiento ? 1500 : 3600;
  if (entrada) {
    entrada.style.setProperty("--duracion-intro", `${DURACION_INTRO}ms`);
    entrada.addEventListener("click", entrar);
    addEventListener("keydown", () => { if (entrada.isConnected) entrar(); });
  }

  // Intro: suena su efecto; la web se abre cuando han terminado la barra de carga y el sonido
  function iniciarIntro() {
    escribirConsola();
    let tiempoCumplido = false, sonidoSonando = false;
    setTimeout(() => { tiempoCumplido = true; if (!sonidoSonando) entrar(); }, DURACION_INTRO + 200);
    if (!sonidoIntro || silenciado || volumen === 0) return;
    sonidoIntro.volume = volumen / 100;
    sonidoIntro.play()
      .then(() => {
        sonidoSonando = true;
        sonidoIntro.addEventListener("ended", () => { sonidoSonando = false; if (tiempoCumplido) entrar(); }, { once: true });
        setTimeout(entrar, 10000); // por seguridad, nunca más de 10 s
      })
      .catch(() => {}); // el navegador lo bloqueó: la intro sigue en silencio
  }

  // ---------- Arranque ----------
  aplicarTextos();
  actualizarSonido();
  if (entrada) iniciarIntro();
  else sonar();
  const extra = typeof PROGRAMAS !== "undefined" ? PROGRAMAS : [];
  if (automatico) {
    $("rejilla").innerHTML = `<p class="cargando">${esc(t("cargando"))}<span class="cursor">█</span></p>`;
    cargarDesdeGithub(usuario)
      .then((desdeGithub) => iniciar([...desdeGithub, ...(SITIO.mostrarTambienManuales ? extra : [])]))
      .catch((err) => {
        console.warn("GitHub:", err);
        errorGithub = true;
        iniciar(extra);
      });
  } else {
    iniciar(extra);
  }
})();
