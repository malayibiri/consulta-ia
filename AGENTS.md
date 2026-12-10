# AGENTS.md — Sitio «Consulta IA»

Guía de trabajo para agentes y colaboradores. Léela completa antes de tocar el repo.
Idioma del proyecto, del contenido y de los commits: **español**.

## 1. Qué es

Sitio estático (VitePress 1.x + Vue 3) que explica en lenguaje claro la **Resolución 24/2026
del MINCOM** (Metodología para la Transformación Digital y la Introducción de la IA en la
Administración Pública, Cuba) y presenta los paquetes de servicios de una consultoría
unipersonal de IA y datos. Audiencia: directivos y especialistas de instituciones públicas
cubanas (OACE, delegaciones, gobiernos municipales, universidades), no técnicos.

Despliegue: GitHub Pages, base `/consulta-ia/`. Sin backend, sin cookies, sin analítica,
sin formularios, sin CDN en runtime.

## 2. Regla de verdad (no negociable)

- Fuente legal única: `docs/public/gaceta-24-2026.txt`. No hay otra.
- Prohibido inventar obligaciones, plazos, cifras, artículos, secciones o URLs.
- Toda afirmación normativa cita su sección (`§4.3.6`) y enlaza a `/fuente.html#s-4-3-6`.
- Los JSON de `docs/_data/` están sembrados desde la Gaceta: si un cambio no se puede
  rastrear al texto, no se hace.
- Es un servicio profesional independiente: el aviso de `sitio.json.aviso` va en el footer
  y no se suaviza.

## 3. Entorno

- Node **≥ 20**. En esta máquina el `node` por defecto es v10 y **rompe** VitePress.

```bash
export NVM_DIR="$HOME/.nvm" && . "$NVM_DIR/nvm.sh" && nvm use v24
node -v   # v24.x
```

- `.nvmrc` fija 24; el CI (`.github/workflows/deploy.yml`) usa Node 20. No cambies esa
  versión sin motivo.
- Reproduce con `npm ci`; `node_modules/`, `docs/.vitepress/dist` y `cache` están ignorados.

## 4. Comandos

| Comando | Qué hace |
|---|---|
| `npm ci` / `npm i` | instala dependencias |
| `npm run validar` | valida los JSON de `docs/_data`; aborta con mensajes en español |
| `npm run docs:dev` | valida + servidor local |
| `npm run docs:build` | valida + build + genera `data/datos.json` y `sw.js` |
| `npm run docs:preview` | sirve el build (comprobar bajo `/consulta-ia/`) |
| `npm run iconos` | regenera los iconos placeholder de la PWA |
| `npm run og` | regenera `docs/public/og.png` (sharp, 1200×630) |

`docs:dev` y `docs:build` encadenan `validar`: si un JSON rompe el esquema, no hay build.
`docs:build` termina con `scripts/generar-datos.mjs` y `scripts/generar-sw.mjs`; no editar
`dist/data/datos.json` ni `dist/sw.js` a mano.

## 5. Estado actual (snapshot 9-dic-2026)

Verificar antes de confiar; actualizar este bloque al cerrar hitos.

**Hecho**
- `package.json`, `package-lock.json`, `.gitignore`, `.nvmrc`,
  `.github/workflows/deploy.yml`.
- `scripts/validar-datos.mjs` (pasa) y `scripts/generar-og.mjs`; `docs/public/og.png`,
  `favicon.svg`, `.nojekyll` y el texto de la Gaceta.
- `docs/.vitepress/config.mts`: `base` y `hostname` desde `sitio.json`, `lang: es-ES`,
  `appearance`, `lastUpdated`, `cleanUrls: false`, `sitemap`, búsqueda local traducida,
  `editLink`, nav, sidebar de `/resolucion/`, `skipToContentLabel` y head OG/Twitter.
- Tema: `theme/index.ts` (auto-registro + `v-reveal`), `custom.css`, `Layout.vue` y
  `lib/data.ts`. **27 componentes**: los gráficos G1–G9, el catálogo
  (`CatalogoServicios`), las fichas (`FichasReferencias`), el contacto
  (`BotonesContacto`), la lista de la norma (`ListaNorma`) y el texto de la Gaceta
  (`GacetaTexto`), además de los de portada y estructura.
- **13 páginas de contenido** (14 HTML con `404`): `index.md`; las 8 de `resolucion/`;
  `servicios.md`, `referencias.md`, `contacto.md` y `fuente.md`.
- **PWA**: `manifest.webmanifest`, iconos generados desde `logo.svg` en `public/icons/`,
  `sw.js` generado en cada build con precache del sitio. Registro solo en producción.
- **Datos remotos**: `data/datos.json` generado desde `servicios.json` y `contacto.json`.
  `theme/lib/datos-remotos.ts` actualiza el catálogo y el contacto en caliente, valida el
  JSON y conserva la última copia buena si falla.
- `sitio.json` apunta a `malayibiri/consulta-ia`.
- QA local: build limpio; 321 enlaces internos y 68 anclas `§` sin roturas; 0 desbordamiento
  a 360/768/1440; claro/oscuro; teclado en G1/G3/G5; drawer del catálogo con hash, Esc y
  foco; `wa.me`, `t.me` y `mailto` con mensaje prerrellenado; `/fuente` con 65 anclas y
  descarga; PWA offline y actualización remota probadas; Lighthouse móvil 95–97/99/100.

**Falta**
- `contacto.json`: WhatsApp, Telegram y correo siguen siendo de ejemplo. Cambiarlos antes de
  publicar.
- Publicar en GitHub Pages y comprobar la URL real bajo `/consulta-ia/`.
- APK Android (Capacitor) y, más adelante, Play Store.

## 6. Mapa del repo

```text
docs/
├─ index.md · servicios.md · referencias.md · contacto.md · fuente.md
├─ resolucion/  index · metodologia · diagnostico · piramide-ia · estrategia ·
│              ia-responsable · seguimiento · glosario
├─ public/  .nojekyll · favicon.svg · logo.svg · og.png · gaceta-24-2026.txt ·
│            manifest.webmanifest · icons/*.png
├─ _data/   servicios.json · referencias.json · contacto.json · sitio.json · norma.json
└─ .vitepress/
   ├─ config.mts
   └─ theme/
      ├─ index.ts · custom.css · Layout.vue
      ├─ lib/data.ts · datos-remotos.ts · validar-paquete.mjs
      └─ components/*.vue
scripts/  validar-datos.mjs · datos-comunes.mjs · generar-datos.mjs ·
          generar-sw.mjs · generar-iconos.mjs · generar-og.mjs · marca.mjs
design/   identidad.png · identidad.jpeg (fuente de la marca; no se publica)
```

## 7. Arquitectura VitePress

`config.mts` ya declara el contrato: `base` y `hostname` de `sitio.json`, `lang: es-ES`,
`appearance: true`, `lastUpdated: true`, `cleanUrls: false` (URLs `.html`; nunca activar
`cleanUrls`), `sitemap` con `hostname`, `editLink` («Editar esta página en GitHub»), búsqueda
local traducida y `head` con OG/Twitter usando `og.png`.

Enlaces internos: usa `.html` para páginas planas (`/servicios.html`) y `/resolucion/` para el
índice de una carpeta; con `cleanUrls: false` un enlace sin `.html` da 404 en Pages.

Tema:

- `theme/index.ts` extiende el tema por defecto, monta `Layout.vue` y auto-registra **todos**
  los `components/*.vue` por nombre de archivo: crear el `.vue` basta para usarlo en Markdown
  como `<RadarMadurez />`.
- Directiva global `v-reveal="i"`: entrada escalonada con IntersectionObserver; se anula con
  `prefers-reduced-motion` y el contenido es visible sin JS (`getSSRProps`).
- `Layout.vue` aporta el CTA de nav y `SiteFooter`; el salto a contenido se localiza con
  `themeConfig.skipToContentLabel`.

### PWA y datos remotos

- `docs/public/manifest.webmanifest` e `icons/` son la base de la PWA. El service worker
  `sw.js` **no** se versiona: se genera en `docs/.vitepress/dist` después del build.
- `theme/index.ts` registra el SW solo con `import.meta.env.PROD`; en `docs:dev` no hay SW.
- `scripts/datos-comunes.mjs` arma `{ version, generado, servicios, contacto }`;
  `scripts/generar-datos.mjs` lo escribe en `dist/data/datos.json`.
- `config.mts` inyecta `__DATOS_VERSION__` y `__DATOS_GENERADO__` con `vite.define`.
- `theme/lib/datos-remotos.ts` se monta desde `Layout.vue`: lee la caché local, pide el JSON
  remoto por red (`cache: 'no-store'`), valida con `validar-paquete.mjs` y aplica los datos
  sin recargar. Si falla, conserva la copia del build o la última caché buena.
- `servicios` y `contacto` son objetos reactivos en `lib/data.ts`. No capture sus propiedades
  en constantes de setup: use `computed` para que una actualización remota se refleje.

Helpers (`theme/lib/data.ts`): `servicios`, `referencias`, `contacto`, `sitio`, `norma`,
`serieGraficos`, `servicioPorId`, `estrella`, `anclaSec`, `urlSec`, `extraerSecs`,
`numeroLegible`, `waUrl`, `tgUrl`, `mailUrl`, `mensajeServicio`, `copiar`, `reducedMotion`.
No dupliques esa lógica dentro de componentes.

Anclas de la norma: `anclaSec('§4.3.6')` → `s-4-3-6`; `urlSec()` produce
`/fuente.html#s-4-3-6`. La página `/fuente` **debe** emitir esos `id`. Si cambia el formato,
cambia solo en `lib/data.ts`.

## 8. Datos editables

Todo texto de servicios, contacto, referencias y cifras vive en `docs/_data/`:

- `servicios.json`: `tipos`, `horizontes`, `principios_servicio`, `servicios[]` (`id`,
  `nombre`, `tagline`, `tipo`, `horizonte`, `duracion`, `esfuerzo`, `destacado`, `incluye[]`,
  `entregables[]`, `secciones_norma[]`, …) y `rutas[]` (referencian ids existentes).
- `referencias.json`: `grupos[]` + `referencias[]` (`titulo`, `grupo`, `institucion`, `anio`,
  `porque`, `seccion`?, `url`?, `nota`?). **Sin `url` no hay enlace**: se muestra `nota`.
- `contacto.json`: `whatsapp` (8–15 dígitos, sin `+` ni espacios), `telegram` (sin `@`),
  `email`.
- `sitio.json`: `nombre`, `tagline`, `titular`, `base`, `hostname`, `repo`, `aviso`.
- `norma.json`: datos derivados para los gráficos (cifras, etapas, dimensiones, `metaPreset`,
  bandas, Tres I, pirámide, ejes, horizontes, fases, capas, hitos, scrumban, criterios,
  documentos). También es contenido: no editarlo sin respaldo en la Gaceta.

Reglas:

1. **Cero texto de servicios/contacto/referencias hardcodeado** en componentes o Markdown.
   Se importa el JSON: cambiar un JSON + rebuild = sitio actualizado.
2. `scripts/validar-datos.mjs` es el contrato (id único, tipo ∈ `tipos`, horizonte válido,
   listas no vacías, rutas con ids existentes, regex de contacto). Si amplías el esquema,
   amplía el validador en el mismo commit.
3. Las claves que empiezan con `_` (`_editar`) son notas para el dueño: no se renderizan ni
   se borran.
4. `dist/data/datos.json` es generado: no se edita ni se commitea. La fuente sigue siendo
   `docs/_data/servicios.json` y `contacto.json`. Al cambiar el esquema, actualice
   `theme/lib/validar-paquete.mjs` y `scripts/validar-datos.mjs` en el mismo commit.

## 9. Sistema de diseño «Bandera»

Tokens en `custom.css`, definidos para claro y oscuro: `--azul-bandera #002A8F`,
`--azul-profundo #001B5E`, `--azul-noche #0A1230`, `--azul-electrico #2B6BFF`,
`--rojo-bandera #CF142B`, `--rojo-vivo #FF4D5E`, `--papel #F4F6FB`, `--tinta #0B1226`,
`--gris-azulado #5A6478`, `--exito`/`--aviso`. Serie de gráficos en `serieGraficos`
(8 tonos, siempre con etiqueta directa).

- Marca: barras ascendentes con línea de tendencia y nodos rojos (`logo.svg`). En el nav va
  sobre ficha blanca (`sello`), con los colores originales. En la portada (a la izquierda del
  título), el pie y la tarjeta OG se usa invertida (`logo-invertido.svg`): barras blancas con
  línea y anillos en negativo, para fondos oscuros y transparentes. `Marca.vue` expone
  `invertido`, `sello` (fondo blanco redondeado) y `claro` (monocroma). El favicon es la marca
  completa sobre ficha blanca; los iconos de la PWA se generan desde `logo.svg` y la tarjeta
  OG desde `logo-invertido.svg` (`scripts/marca.mjs`). El diseño original está en
  `design/identidad.png` (no se publica).
- Divisor de secciones: 5 franjas (`Franjas.vue`). Hero: degradado + aurora + grano +
  parallax suave de la marca.
- Movimiento 150–300 ms; todo se desactiva con `prefers-reduced-motion`.
- Contraste AA en ambos temas, foco visible, todo operable por teclado.

## 10. Gráficos (SVG propio, sin librerías)

| ID | Componente | Contenido | Estado |
|---|---|---|---|
| G1 | `PiramideIA.vue` | 7 niveles, flechas de teclado, panel de detalle, badge de fase | hecho |
| G2 | `RutaIdeal.vue` | stepper 4 etapas IDEAL, expandible | hecho |
| G3 | `RadarMadurez.vue` | 10 sliders 0–5, radar, índice/bandas, meta 2027, exportar/copiar/reiniciar, localStorage | hecho |
| G4 | `DatosPrimero.vue` | 6 bloques → Tres I → IA | hecho |
| G5 | `LineaTiempo.vue` | carriles horizontes/fases/capas + hitos, checkboxes | hecho |
| G6 | `ScrumbanDemo.vue` | tablero con play/pausa/velocidad/WIP/reinicio | hecho |
| G7 | `GobiernoTD.vue` | Comité de TD / Oficina de TD / Equipos de proyecto | hecho |
| G8 | `EjesADC.vue` | rejilla de los 8 ejes con iconos SVG propios | hecho |
| G9 | `CalendarioSeguimiento.vue` | ciclos semanal→anual e instrumentos | hecho |

Reglas: `role="img"` + `<title>/<desc>` o controles etiquetados; `viewBox` responsive; un solo
bucle rAF/interval por componente, limpio al desmontar; estático con `reduced-motion`; nada de
dependencias externas ni CDN.

## 11. Redacción

Frases cortas, trato de «su institución», primero la respuesta y después el detalle.
Cifras exactas del texto: 7 niveles, 10 dimensiones, 8 ejes, 4 etapas, 3 fases, 3 capas,
3 horizontes, 9 principios, 5 criterios, hoja de ruta 2026–2030.
Cada página técnica: caja «En simple» (2–3 frases) → «Qué exige la norma» con § → su gráfico →
«Cómo le ayudamos» con `<ComoAyudamos ids="S1,S2" />`.
Los servicios son alcance cerrado de una sola persona, con herramientas abiertas, despliegue
local (soberanía tecnológica, §11.2) y colaboración con universidades cubanas.
Prohibido: lorem ipsum, TODO visible, botones sin acción, texto de servicios fuera del JSON,
URLs inventadas.

## 12. QA antes de dar algo por terminado

1. `nvm use v24 && npm run docs:build` sin errores ni dead links; `docs:preview` funciona bajo
   `/consulta-ia/` y **existe `index.html`**.
2. 360/768/1440 px sin solapes, clipping ni scroll horizontal; header fijo compensado en anclas.
3. Claro y oscuro legibles (textos, controles, gráficos).
4. G1 por teclado; G3 sliders/persistencia/exportar; G5 toggles; G6 sin bucles duplicados.
5. Cambiar un `nombre` en `servicios.json` → rebuild → se ve en home, catálogo y drawer.
6. `wa.me`, `t.me` y `mailto` salen de `contacto.json`, con mensaje prerrellenado por servicio.
7. `/fuente` renderiza el texto completo con anclas y descarga; glosario completo.
8. Sin errores de consola; `reduced-motion` respetado; foco visible.
9. Lighthouse móvil ≥ 90 en rendimiento, accesibilidad y buenas prácticas.
10. PWA: `sw.js` se registra, precachea el sitio y una navegación directa funciona en modo
    avión (incluido `/resolucion/`).
11. Datos remotos: cambiar `servicios.json` o `contacto.json`, reconstruir y comprobar que el
    sitio toma la versión nueva sin recompilar; un JSON inválido no borra la copia buena.
12. `manifest.webmanifest`, iconos e instalación desde Chrome sin errores.

## 13. Reglas para agentes

- No reescribas los archivos provistos (`gaceta-24-2026.txt` y los 4 JSON): se editan, no se
  regeneran.
- No renombres componentes ni rutas ya referenciadas: `/servicios.html`, `/contacto.html`,
  `/fuente.html`, `/referencias.html`, `/resolucion/`, `/resolucion/piramide-ia.html`.
- No añadas dependencias de UI, gráficos, fuentes por CDN ni analítica.
- No actives `cleanUrls`, no cambies `base`, no rompas las URLs `.html`.
- No edites `dist/sw.js` ni `dist/data/datos.json`: se generan en cada build. Los iconos de
  la PWA se generan con `npm run iconos` desde `docs/public/logo.svg`.
- Antes de decir «listo», ejecuta el QA del §12 y di qué comprobaste. Si algo falla, se
  arregla o se reporta; no se maquilla.
- Commits en español, imperativo y acotados; no mezcles contenido con refactor.
