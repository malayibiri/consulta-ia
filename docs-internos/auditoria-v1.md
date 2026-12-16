# Auditoría de Consulta IA v1

Fecha: 16 de diciembre de 2026.
Alcance: estado del repositorio antes de iniciar la evolución a la versión 2.0.
Método: inspección de archivos, lectura de datos y ejecución del build de producción.

## 1. Estado de partida

- Rama de trabajo: `main`, sin cambios locales salvo el PDF de los instrumentos de 2024
  (`docs/public/politica-transformacion-digital.pdf`, sin seguimiento en git al iniciar).
- Node del sistema: v10 (rompe VitePress). El build se ejecutó con Node v24.15.0, como
  indica `AGENTS.md`.
- `npm run docs:build`: **correcto**. Genera cliente, servidor, sitemap, `data/datos.json`
  y `sw.js` (75 archivos precacheados). Sin dead links.
- No hay backend, base de datos, cookies, analítica ni CDN en runtime.

## 2. Inventario de páginas (13 + 404)

| Ruta publicada | Archivo | Función |
|---|---|---|
| `/` | `docs/index.md` | Portada centrada en la Resolución 24/2026 |
| `/servicios.html` | `docs/servicios.md` | Catálogo de 8 servicios |
| `/referencias.html` | `docs/referencias.md` | Bibliografía anotada |
| `/contacto.html` | `docs/contacto.md` | Contacto con mensaje prerrellenado |
| `/fuente.html` | `docs/fuente.md` | Texto completo de la Gaceta con anclas |
| `/resolucion/` | `docs/resolucion/index.md` | Qué es y a quién obliga |
| `/resolucion/metodologia.html` | `docs/resolucion/metodologia.md` | 4 etapas IDEAL |
| `/resolucion/diagnostico.html` | `docs/resolucion/diagnostico.md` | 10 dimensiones + radar |
| `/resolucion/piramide-ia.html` | `docs/resolucion/piramide-ia.md` | Pirámide funcional |
| `/resolucion/estrategia.html` | `docs/resolucion/estrategia.md` | 8 ejes, fases, capas, horizontes |
| `/resolucion/ia-responsable.html` | `docs/resolucion/ia-responsable.md` | 9 principios y soberanía |
| `/resolucion/seguimiento.html` | `docs/resolucion/seguimiento.md` | Gobierno, Scrumban, ciclos |
| `/resolucion/glosario.html` | `docs/resolucion/glosario.md` | 18 términos |

## 3. Inventario de componentes (27)

Auto-registrados por `theme/index.ts` a partir de `components/*.vue`.

**Gráficos y herramientas interactivas**

| ID | Componente | Estado / función |
|---|---|---|
| G1 | `PiramideIA.vue` | 7 niveles, teclado, panel de detalle, badge de fase |
| G2 | `RutaIdeal.vue` | Stepper de 4 etapas, expandible |
| G3 | `RadarMadurez.vue` | 10 sliders, radar, índice/bandas, meta 2027, exportar/copiar/reiniciar, localStorage |
| G4 | `DatosPrimero.vue` | 6 bloques → Tres I → IA |
| G5 | `LineaTiempo.vue` | Carriles horizontes/fases/capas, hitos, checkboxes |
| G6 | `ScrumbanDemo.vue` | Tablero con play/pausa/velocidad/WIP/reinicio |
| G7 | `GobiernoTD.vue` | Comité / Oficina / Equipos |
| G8 | `EjesADC.vue` | Rejilla de los 8 ejes con iconos propios |
| G9 | `CalendarioSeguimiento.vue` | Ciclos semanal→anual e instrumentos |

**Estructura y contenido**

`HeroHome`, `Franjas`, `Banda`, `BandaContacto`, `CifrasClave`, `TarjetasEnlace`,
`EnSimple`, `ListaNorma`, `SecChips`, `GacetaTexto`, `Marca`, `SiteFooter`, `Contador`.

**Datos y servicios**

`CatalogoServicios` (filtros, drawer con foco y Esc, rutas, tabla, principios),
`ServiciosDestacados`, `FichasReferencias`, `BotonesContacto` (mensaje por servicio).

## 4. Inventario de datos editables

| Archivo | Contenido | Uso |
|---|---|---|
| `sitio.json` | Nombre, tagline, titular, base, hostname, repo, aviso | Config, SEO, footer |
| `servicios.json` | 6 tipos, 4 horizontes, 5 principios, 8 servicios (S0–S7), 2 rutas | Portada, catálogo, fichas, contacto |
| `referencias.json` | 4 grupos y 40 referencias anotadas | `/referencias` |
| `contacto.json` | WhatsApp, Telegram, correo, mensajes, ubicación | Botones y footer |
| `norma.json` | Cifras, etapas, dimensiones, pirámide, ejes, horizontes, fases, capas, hitos, Tres I, principios, soberanía, gobierno, seguimiento, criterios, documentos | Todos los gráficos |

## 5. Inventario de scripts y despliegue

- `scripts/validar-datos.mjs`: contrato de los JSON; aborta el build.
- `scripts/datos-comunes.mjs`: arma `{ version, generado, servicios, contacto }`.
- `scripts/generar-datos.mjs`: escribe `dist/data/datos.json`.
- `scripts/generar-sw.mjs`: precachea el sitio y genera `dist/sw.js`.
- `scripts/generar-iconos.mjs`, `scripts/generar-og.mjs`, `scripts/marca.mjs`.
- `.github/workflows/deploy.yml`: Node 20, build y Pages.
- `base: /consulta-ia/`, `cleanUrls: false`, URLs `.html`.

## 6. Funcionalidades que no se pueden perder

1. Módulo completo de la Resolución 24/2026, con sus 8 páginas y referencias `§`.
2. Texto íntegro de la Gaceta con anclas `s-4-3-6` y descarga.
3. G1–G9 y sus interacciones (teclado, persistencia, exportación, animación).
4. Catálogo con búsqueda, filtros, drawer por hash, foco atrapado, Esc y mensaje por servicio.
5. Contacto con WhatsApp, Telegram y correo prerrellenados desde `contacto.json`.
6. PWA: manifest, iconos, service worker solo en producción y datos remotos.
7. Búsqueda local, modo claro/oscuro, `v-reveal`, `prefers-reduced-motion`.
8. SEO: sitemap, OG/Twitter, `lastUpdated`, `editLink`.
9. Rutas existentes: `/servicios.html`, `/contacto.html`, `/fuente.html`,
   `/referencias.html`, `/resolucion/`, `/resolucion/piramide-ia.html`.

## 7. Contenidos que deben preservarse (checklist)

- Explicación general de la resolución y ámbito de aplicación.
- Cuatro etapas metodológicas y los seis documentos encadenados.
- Expediente Digital de Arranque (EDA).
- Diez dimensiones de madurez, DAFO y meta 2027.
- Pirámide Funcional de IA y sus siete niveles con ejemplos.
- Tres I (integridad, integración, inteligencia).
- Ocho ejes de la Agenda Digital Cubana.
- Fases, capas y horizontes 2026–2030.
- Nueve principios de IA responsable, soberanía y «primero los datos».
- Gobierno de datos, modelo de gestión, Scrumban y seguimiento.
- Glosario y referencias normativas y técnicas.
- Catálogo S0–S7: identificadores, duración, esfuerzo, alcance, entregables y rutas.
- Aviso de servicio profesional independiente.

## 8. Observaciones de la auditoría

1. La portada y la metadescripción identifican el sitio casi por completo con la
   Resolución 24/2026; la versión 2.0 debe ampliar el marco sin borrar ese contenido.
2. `EjesADC.vue` describe los 8 ejes con textos propios, pero no explica objetivos ni
   líneas de acción de la Agenda Digital. Falta la fuente estructurada de 2024.
3. La Estrategia Nacional de IA solo aparece como referencia externa; no tiene página.
4. La metodología del sitio es la de la norma; no existe una metodología general de
   consultoría diferenciada.
5. El catálogo está organizado por tipo y horizonte, no por línea de servicio ni sector.
6. No hay páginas sectoriales.
7. `referencias.json` es una bibliografía anotada, no un registro de fuentes con
   categoría, vigencia, archivo local y estado de verificación.
8. El PDF de los tres instrumentos de 2024 ya está en `docs/public/` y puede citarse
   con archivo local; su texto se ha revisado para esta evolución.

## 9. Conclusión

El proyecto está sano y construye sin errores. La evolución debe ser aditiva: conservar
las rutas y los componentes, ampliar el sistema de datos y añadir las secciones nuevas
sobre transformación digital, marcos, metodología propia, sectores y recursos.
