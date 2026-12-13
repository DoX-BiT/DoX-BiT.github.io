/* ============================================================
   TEXTOS DE LA WEB EN CADA IDIOMA
   El primero (es) es el idioma principal.
   Para cambiar una frase, cámbiala en los tres idiomas.
   ============================================================ */
const TEXTOS = {
  es: {
    nombre: "Español", codigo: "es", locale: "es-ES",
    descargas: "Descargas",
    meta: "Software gratuito creado por DOX-BIT.",
    nav_programas: "// Programas",
    nav_sobre: "// Sobre mí",
    online: "SISTEMA EN LÍNEA",
    programas: "PROGRAMAS",
    acceder: "▶ Acceder al arsenal",
    buscar: "BUSCAR PROGRAMA_",
    buscar_aria: "Buscar programa",
    estado: "ESTADO:",
    activo: "ACTIVO",
    arsenal: "Arsenal de software",
    sobre: "Sobre mí",
    vacio: "> ERROR 404: programa no encontrado_",
    cmd_cat: "cat sobre_mi.txt",
    cmd_github: "abrir github --perfil",
    pie: "TODOS LOS SISTEMAS OPERATIVOS",
    todos: "Todos",
    descargar: "Descargar",
    detalles: "Detalles",
    ver_codigo: "Ver código",
    codigo_fuente: "Código fuente",
    version: "Versión",
    fecha: "Fecha",
    sistema: "Sistema",
    tamano: "Tamaño",
    novedades: "Novedades",
    cargando: "> CONECTANDO CON GITHUB",
    error_github: "> ERROR: no se pudo conectar con GitHub. Prueba más tarde_",
    sin_desc: "Sin descripción todavía.",
    cerrar: "Cerrar",
    pdf_cargando: "CARGANDO DOCUMENTO",
    pdf_error: "No se pudo mostrar el PDF aquí. Puedes descargarlo:",
    pdf_descargar: "Descargar PDF",
    pdf_pagina: "PÁG",
    pdf_acercar: "Acercar",
    pdf_alejar: "Alejar",
    idioma: "Idioma",
    silenciar: "Silenciar música",
    activar: "Activar música",
    entrar: "▶ ENTRAR AL SISTEMA",
    entrada_nota: "🔊 EXPERIENCIA CON SONIDO",
    consola: ["> INICIANDO NÚCLEO DOX-BIT...", "> CARGANDO ARSENAL DE SOFTWARE...", "> ENLACE CON GITHUB ESTABLECIDO", "> SISTEMA LISTO_"],
    volumen: "Volumen",
  },
  en: {
    nombre: "English", codigo: "en", locale: "en-US",
    descargas: "Downloads",
    meta: "Free software made by DOX-BIT.",
    nav_programas: "// Programs",
    nav_sobre: "// About me",
    online: "SYSTEM ONLINE",
    programas: "PROGRAMS",
    acceder: "▶ Enter the arsenal",
    buscar: "SEARCH PROGRAM_",
    buscar_aria: "Search program",
    estado: "STATUS:",
    activo: "ACTIVE",
    arsenal: "Software arsenal",
    sobre: "About me",
    vacio: "> ERROR 404: program not found_",
    cmd_cat: "cat about_me.txt",
    cmd_github: "open github --profile",
    pie: "ALL SYSTEMS OPERATIONAL",
    todos: "All",
    descargar: "Download",
    detalles: "Details",
    ver_codigo: "View code",
    codigo_fuente: "Source code",
    version: "Version",
    fecha: "Date",
    sistema: "System",
    tamano: "Size",
    novedades: "What's new",
    cargando: "> CONNECTING TO GITHUB",
    error_github: "> ERROR: couldn't connect to GitHub. Try again later_",
    sin_desc: "No description yet.",
    cerrar: "Close",
    pdf_cargando: "LOADING DOCUMENT",
    pdf_error: "The PDF couldn't be shown here. You can download it:",
    pdf_descargar: "Download PDF",
    pdf_pagina: "PAGE",
    pdf_acercar: "Zoom in",
    pdf_alejar: "Zoom out",
    idioma: "Language",
    silenciar: "Mute music",
    activar: "Unmute music",
    entrar: "▶ ENTER THE SYSTEM",
    entrada_nota: "🔊 BEST WITH SOUND",
    consola: ["> BOOTING DOX-BIT CORE...", "> LOADING SOFTWARE ARSENAL...", "> GITHUB LINK ESTABLISHED", "> SYSTEM READY_"],
    volumen: "Volume",
  },
  pt: {
    nombre: "Português (BR)", codigo: "pt-BR", locale: "pt-BR",
    descargas: "Downloads",
    meta: "Software gratuito criado por DOX-BIT.",
    nav_programas: "// Programas",
    nav_sobre: "// Sobre mim",
    online: "SISTEMA ONLINE",
    programas: "PROGRAMAS",
    acceder: "▶ Acessar o arsenal",
    buscar: "BUSCAR PROGRAMA_",
    buscar_aria: "Buscar programa",
    estado: "STATUS:",
    activo: "ATIVO",
    arsenal: "Arsenal de software",
    sobre: "Sobre mim",
    vacio: "> ERRO 404: programa não encontrado_",
    cmd_cat: "cat sobre_mim.txt",
    cmd_github: "abrir github --perfil",
    pie: "TODOS OS SISTEMAS OPERACIONAIS",
    todos: "Todos",
    descargar: "Baixar",
    detalles: "Detalhes",
    ver_codigo: "Ver código",
    codigo_fuente: "Código-fonte",
    version: "Versão",
    fecha: "Data",
    sistema: "Sistema",
    tamano: "Tamanho",
    novedades: "Novidades",
    cargando: "> CONECTANDO AO GITHUB",
    error_github: "> ERRO: não foi possível conectar ao GitHub. Tente mais tarde_",
    sin_desc: "Sem descrição ainda.",
    cerrar: "Fechar",
    pdf_cargando: "CARREGANDO DOCUMENTO",
    pdf_error: "Não foi possível mostrar o PDF aqui. Você pode baixá-lo:",
    pdf_descargar: "Baixar PDF",
    pdf_pagina: "PÁG",
    pdf_acercar: "Aproximar",
    pdf_alejar: "Afastar",
    idioma: "Idioma",
    silenciar: "Silenciar música",
    activar: "Ativar música",
    entrar: "▶ ENTRAR NO SISTEMA",
    entrada_nota: "🔊 EXPERIÊNCIA COM SOM",
    consola: ["> INICIANDO NÚCLEO DOX-BIT...", "> CARREGANDO ARSENAL DE SOFTWARE...", "> CONEXÃO COM GITHUB ESTABELECIDA", "> SISTEMA PRONTO_"],
    volumen: "Volume",
  },
};

/* Elige el idioma, en este orden:
   1. ?lang=en en la dirección (útil para compartir un enlace en un idioma)
   2. El que el visitante eligió antes con la banderita
   3. El idioma del navegador (si tiene varios, el primero que tengamos)
   4. La región por la zona horaria (Brasil → portugués)
   5. Español                                                        */
function detectarIdioma() {
  const valido = (c) => c && Object.prototype.hasOwnProperty.call(TEXTOS, c);
  const url = (new URLSearchParams(location.search).get("lang") || "").slice(0, 2).toLowerCase();
  if (valido(url)) return url;
  try {
    const guardado = localStorage.getItem("doxbit-idioma");
    if (valido(guardado)) return guardado;
  } catch {}
  for (const l of navigator.languages || [navigator.language || ""]) {
    const c = l.slice(0, 2).toLowerCase();
    if (valido(c)) return c;
  }
  try {
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (/^America\/(Sao_Paulo|Fortaleza|Recife|Bahia|Belem|Maceio|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Santarem|Noronha|Eirunepe)$/.test(zona)) return "pt";
  } catch {}
  return "es";
}

/* Banderas dibujadas en SVG (los emojis de banderas no se ven en Windows) */
let _idBandera = 0;
function bandera(c) {
  const a = `class="bandera" viewBox`, s = `preserveAspectRatio="xMidYMid slice" aria-hidden="true"`;
  if (c === "es")
    return `<svg ${a}="0 0 3 2" ${s}><rect width="3" height="2" fill="#c60b1e"/><rect y=".5" width="3" height="1" fill="#ffc400"/></svg>`;
  if (c === "pt")
    return `<svg ${a}="0 0 20 14" ${s}><rect width="20" height="14" fill="#009c3b"/><path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#ffdf00"/><circle cx="10" cy="7" r="3.4" fill="#002776"/><path d="M6.7 6.2q3.5-.8 6.7 1.3" stroke="#fff" stroke-width=".55" fill="none"/></svg>`;
  const id = `uk${++_idBandera}`;
  return `<svg ${a}="0 0 60 30" ${s}><clipPath id="${id}"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#${id})" stroke="#c8102e" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/></svg>`;
}
