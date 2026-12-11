# Cómo publicar tu web GRATIS en GitHub Pages

Coste total: **0 €**. Tu web quedará en `https://TU_USUARIO.github.io`.

> ℹ️ GitHub Pages **no usa Cloudflare**, así que no le afectan los bloqueos de LaLiga en España durante los partidos de fútbol.
> Si algún día pones un dominio propio, **no** actives el "proxy" (nube naranja) de Cloudflare.

## 1. Crea tu cuenta
Regístrate en https://github.com (gratis).

## 2. Crea el repositorio de la web
1. Pulsa **New repository**.
2. Nombre: **`TU_USUARIO.github.io`** (exactamente tu usuario + `.github.io`).
3. Márcalo como **Public** y pulsa **Create repository**.

## 3. Sube los archivos
1. En el repositorio, pulsa **Add file → Upload files**.
2. Arrastra **todo el contenido** de esta carpeta (`index.html`, `css/`, `js/`).
3. Pulsa **Commit changes**.

En 1–2 minutos tu web estará en `https://TU_USUARIO.github.io` 🎉
(Si no aparece: **Settings → Pages → Branch: main → Save**.)

## 4. Sube tus programas (GitHub Releases)
Haz esto por cada programa:
1. Crea un repositorio para el programa (ej. `notaclick`).
2. Ve a **Releases → Create a new release**.
3. Etiqueta: la versión, por ejemplo `v1.0.0`.
4. Arrastra tu `.exe` o `.zip` (hasta **2 GB** por archivo) y pulsa **Publish release**.

El enlace de descarga directo será:
```
https://github.com/TU_USUARIO/notaclick/releases/latest/download/NOMBRE_DEL_ARCHIVO
```
Con `latest`, el botón siempre descarga la última versión. Al publicar una versión nueva, **usa el mismo nombre de archivo**.

## 5. Pon tu usuario (una sola vez)
Abre **`js/programas.js`** en GitHub, pulsa el lápiz ✏️, cambia `TU_USUARIO` por tu usuario de GitHub y pulsa **Commit changes**.

A partir de ahí **la web se actualiza sola**: cada repositorio público que subas aparece en la web con el mismo diseño. No tienes que tocar la web nunca más.

## 6. Qué rellenar en cada repositorio para que quede bonito
| Lo que pones en GitHub | Dónde sale en la web |
|---|---|
| **Description** (rueda ⚙️ junto a "About") | Texto de la tarjeta |
| **Topics** (mismo sitio, ej. `utilidades`) | Categoría y filtros |
| **Release** con tu `.exe` / `.zip` | Versión, fecha, tamaño y botón ⬇ Descargar |
| Líneas de la Release que empiecen por `- ` | Lista de "Novedades" |
| Archivo **`icon.png`** en la raíz del repositorio | Icono de la tarjeta |

- Sin Release, el botón dice "Ver código" y lleva al repositorio.
- Para **ocultar** un repositorio de la web, ponle el topic `ocultar`.
- Los forks, los repositorios archivados y el de la propia web no salen nunca.
- Los cambios tardan hasta **30 minutos** en verse, porque la web guarda los datos un rato para no superar el límite de GitHub.

Si prefieres escribir los programas a mano, pon `automatico: false` en `js/programas.js` y edita la lista `PROGRAMAS`.

## 7. Idiomas (Español · English · Português BR)
- La web elige sola el idioma del navegador del visitante. Si no es ninguno de los tres, mira si está en Brasil por su zona horaria. Si tampoco, sale en **español**.
- Arriba a la derecha hay una **banderita** para cambiar de idioma. La web recuerda la elección.
- Enlace directo a un idioma: `https://TU_USUARIO.github.io/?lang=en` (o `?lang=pt`, `?lang=es`).
- **Descripción de tus repositorios en 3 idiomas:** sepáralos con ` | ` en este orden: español | inglés | portugués. Ejemplo:
  `Renombra archivos de golpe | Rename files in bulk | Renomeia arquivos em massa`
  Si escribes un solo texto, sale igual en los tres idiomas.
- Los textos de botones y menús están en `js/idiomas.js`. Tus textos (subtítulo, "Sobre mí", cinta) están en `js/programas.js`.

## Dominio propio (opcional)
- Gratis: `tunombre.is-a.dev` (https://is-a.dev) o `tunombre.eu.org` (https://nic.eu.org).
- De pago: un `.com` cuesta unos 10 €/año en Porkbun o Namecheap.
- Se configura en **Settings → Pages → Custom domain**.
