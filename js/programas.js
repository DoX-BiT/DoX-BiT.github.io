/* ============================================================
   AQUÍ EDITAS TU WEB. No hace falta tocar nada más.
   Los textos con { es, en, pt } están en los tres idiomas:
   es = Español · en = English · pt = Português (Brasil)
   (Los textos de botones y menús están en js/idiomas.js)
   ============================================================ */

const SITIO = {
  nombre: "DOX-BIT",
  titulo: "DOX-BIT",
  subtitulo: {
    es: "Software gratuito forjado en código. Descarga, ejecuta, domina.",
    en: "Free software forged in code. Download, run, dominate.",
    pt: "Software gratuito forjado em código. Baixe, execute, domine.",
  },
  sobreMi: {
    es: "Soy DOX-BIT. Desarrollo herramientas en mi tiempo libre y las libero gratis para quien las necesite. Sin anuncios, sin trampas.",
    en: "I'm DOX-BIT. I build tools in my spare time and release them for free to anyone who needs them. No ads, no tricks.",
    pt: "Sou DOX-BIT. Desenvolvo ferramentas no meu tempo livre e as libero de graça para quem precisar. Sem anúncios, sem pegadinhas.",
  },
  cinta: {
    es: ["SOFTWARE 100% GRATIS", "SIN ANUNCIOS", "NUEVAS VERSIONES CADA MES", "HECHO EN ESPAÑA", "CÓDIGO ABIERTO"],
    en: ["100% FREE SOFTWARE", "NO ADS", "NEW RELEASES EVERY MONTH", "MADE IN SPAIN", "OPEN SOURCE"],
    pt: ["SOFTWARE 100% GRÁTIS", "SEM ANÚNCIOS", "NOVAS VERSÕES TODO MÊS", "FEITO NA ESPANHA", "CÓDIGO ABERTO"],
  },
  usuarioGithub: "DoX-BiT",   // ← tu usuario de GitHub

  // true  = la web muestra SOLA tus repositorios públicos de GitHub (recomendado)
  // false = solo muestra los programas escritos a mano más abajo
  automatico: true,

  // true = además de los de GitHub, muestra también los escritos a mano abajo
  mostrarTambienManuales: false,
};

/* ------------------------------------------------------------
   MODO AUTOMÁTICO (automatico: true)
   Cada repositorio público aparece solo. En cada repositorio:
   - Descripción  → el texto de la tarjeta.
                    Para tenerla en 3 idiomas, sepáralos con " | ":
                    Renombra archivos | Rename files | Renomeia arquivos
                    (orden: español | inglés | portugués)
   - Topics       → la categoría (el primero). Pon el topic "ocultar"
                    a un repositorio para que NO salga en la web.
   - Release      → versión, fecha, tamaño y botón de descarga
                    (se descarga el .exe, si no el .zip, si no el primero)
   - Líneas de la Release que empiecen por "- " → "Novedades"
   - icon.png en la raíz del repositorio → icono de la tarjeta
   No salen: los forks, los archivados ni el repositorio de la web.

   Los programas de abajo se usan si GitHub no responde,
   o mientras usuarioGithub sea "TU_USUARIO".
   ------------------------------------------------------------ */

/* Cada programa es un bloque { ... }. Copia uno para añadir otro.
   - icono: un emoji, o la ruta a una imagen (ej. "img/miapp.png")
   - descarga: enlace al archivo en GitHub Releases, por ejemplo:
     https://github.com/TU_USUARIO/TU_REPO/releases/latest/download/MiApp.zip
     (con "latest" el botón siempre baja la última versión)
   - Si un texto lo pones normal ("texto") sale igual en todos los idiomas. */
const PROGRAMAS = [
  {
    nombre: "Renombrador Rápido",
    icono: "📁",
    version: "1.2.0",
    fecha: "2026-11-20",
    categoria: { es: "Utilidades", en: "Utilities", pt: "Utilitários" },
    sistema: "Windows",
    tamano: "2,4 MB",
    resumen: {
      es: "Renombra cientos de archivos de golpe con reglas sencillas.",
      en: "Rename hundreds of files at once with simple rules.",
      pt: "Renomeie centenas de arquivos de uma vez com regras simples.",
    },
    descripcion: {
      es: "Añade prefijos, numera, cambia mayúsculas o reemplaza texto en los nombres de muchos archivos a la vez. Con vista previa antes de aplicar los cambios.",
      en: "Add prefixes, number files, change case or replace text in many file names at once. With a preview before applying changes.",
      pt: "Adicione prefixos, numere, mude maiúsculas ou substitua texto nos nomes de vários arquivos de uma vez. Com prévia antes de aplicar as mudanças.",
    },
    novedades: {
      es: ["Vista previa en tiempo real", "Deshacer el último renombrado", "Corregidos errores con tildes"],
      en: ["Real-time preview", "Undo last rename", "Fixed bugs with accented characters"],
      pt: ["Prévia em tempo real", "Desfazer a última renomeação", "Corrigidos erros com acentos"],
    },
    descarga: "https://github.com/TU_USUARIO/renombrador/releases/latest/download/Renombrador.zip",
    codigo: "https://github.com/TU_USUARIO/renombrador",
  },
  {
    nombre: "NotaClick",
    icono: "📝",
    version: "0.9.1",
    fecha: "2026-10-02",
    categoria: { es: "Productividad", en: "Productivity", pt: "Produtividade" },
    sistema: "Windows",
    tamano: "5,1 MB",
    resumen: {
      es: "Notas rápidas que se quedan siempre encima de las demás ventanas.",
      en: "Quick notes that always stay on top of other windows.",
      pt: "Notas rápidas que ficam sempre por cima das outras janelas.",
    },
    descripcion: {
      es: "Pulsa un atajo de teclado y escribe. Las notas se guardan solas y puedes fijarlas sobre cualquier ventana.",
      en: "Press a keyboard shortcut and type. Notes save automatically and you can pin them over any window.",
      pt: "Aperte um atalho de teclado e escreva. As notas são salvas sozinhas e você pode fixá-las sobre qualquer janela.",
    },
    novedades: {
      es: ["Modo oscuro", "Atajo de teclado configurable"],
      en: ["Dark mode", "Configurable keyboard shortcut"],
      pt: ["Modo escuro", "Atalho de teclado configurável"],
    },
    descarga: "https://github.com/TU_USUARIO/notaclick/releases/latest/download/NotaClick-Setup.exe",
    codigo: "https://github.com/TU_USUARIO/notaclick",
  },
  {
    nombre: "Conversor de Imágenes",
    icono: "🖼️",
    version: "2.0.0",
    fecha: "2026-12-01",
    categoria: { es: "Multimedia", en: "Multimedia", pt: "Multimídia" },
    sistema: "Windows, Linux",
    tamano: "8,7 MB",
    resumen: {
      es: "Convierte y comprime imágenes entre PNG, JPG y WEBP.",
      en: "Convert and compress images between PNG, JPG and WEBP.",
      pt: "Converta e comprima imagens entre PNG, JPG e WEBP.",
    },
    descripcion: {
      es: "Arrastra una carpeta, elige el formato y la calidad, y listo. Ideal para preparar imágenes para la web.",
      en: "Drag a folder, pick the format and quality, and you're done. Perfect for preparing images for the web.",
      pt: "Arraste uma pasta, escolha o formato e a qualidade, e pronto. Ideal para preparar imagens para a web.",
    },
    novedades: {
      es: ["Soporte para WEBP", "Procesado en paralelo (4× más rápido)"],
      en: ["WEBP support", "Parallel processing (4× faster)"],
      pt: ["Suporte a WEBP", "Processamento paralelo (4× mais rápido)"],
    },
    descarga: "https://github.com/TU_USUARIO/conversor/releases/latest/download/Conversor.zip",
    codigo: "",
  },
];
