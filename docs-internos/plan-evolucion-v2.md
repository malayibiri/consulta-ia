# Plan de evolución a Consulta IA 2.0

Documento vivo. Se actualiza al cerrar cada fase.

## Principios de trabajo

- Evolución aditiva: no se reconstruye el sitio ni se cambia el stack.
- Se conserva íntegro el módulo de la Resolución 24/2026 y sus rutas.
- La Resolución es un instrumento metodológico para la Administración Pública, no una
  obligación general para empresas, cooperativas o universidades.
- Los instrumentos de 2024 (Política de Transformación Digital, Agenda Digital Cubana y
  Estrategia Nacional de IA) son el marco estratégico general.
- La metodología de Consulta IA se presenta como recomendación profesional, separada de
  la metodología normativa.
- Toda afirmación normativa debe rastrearse a una fuente del repositorio o a una fuente
  externa verificable. Lo no verificado se marca como pendiente.

## Decisiones de arquitectura

1. **Rutas nuevas sin romper las antiguas.** Se mantienen `/servicios.html`,
   `/referencias.html`, `/contacto.html`, `/fuente.html` y `/resolucion/*`. Las secciones
   nuevas viven en `/transformacion-digital/`, `/marcos/`, `/metodologia/`, `/sectores/`,
   `/recursos/` y `/acerca/`.
2. **Datos centralizados.** `fuentes.json` es el registro de fuentes; `matriz.json`
   contiene la matriz de correspondencia; `servicios.json` se amplía con líneas,
   sectores, problemas, capacidades, marcos y modalidad; `sectores.json` centraliza
   nombres y rutas de los sectores.
3. **Markdown para lo editorial.** Las explicaciones de la Agenda Digital, la Estrategia
   de IA, la metodología propia y los sectores son Markdown. Los JSON solo guardan datos
   reutilizables y listas.
4. **Componentes nuevos reutilizables.** `ListaFuentes`, `MatrizCorrespondencia`,
   `LineasServicio` y `SectoresEnlace` leen los JSON; no duplican texto en las páginas.
5. **Compatibilidad PWA y datos remotos.** El paquete remoto sigue llevando solo
   `servicios` y `contacto`. Los validadores se amplían en el mismo commit.
6. **Puente editorial.** El módulo de la Resolución enlaza a los instrumentos de 2024 y
   la nueva sección de marcos enlaza de vuelta a la norma, sin duplicar su contenido.

## Fases

### Fase 0. Auditoría — completada

- `docs-internos/auditoria-v1.md` con inventario de páginas, componentes, datos,
  scripts, funcionalidades y checklist de preservación.
- Build de partida verificado con Node 24.

### Fase 1. Arquitectura de información — completada

- Nueva navegación con Inicio, Marcos, Metodología, Servicios, Sectores, Recursos y
  Acerca.
- Sidebars por sección; se conserva la sidebar de `/resolucion/`.
- Metadatos, descripción del sitio y manifest actualizados al posicionamiento amplio.

### Fase 2. Sistema de fuentes — completada

- `docs/_data/fuentes.json` con instrumentos nacionales, normativa cubana, estándares y
  marcos metodológicos, categoría, ámbito, archivo local, secciones y estado.
- Páginas: Política de Transformación Digital, Agenda Digital Cubana, Estrategia Nacional
  de IA y matriz de correspondencia.
- `ListaFuentes` reutilizable y ampliación de `/referencias.html`.
- PDF de 2024 enlazado como archivo local.

### Fase 3. Metodología propia — completada

- `/metodologia/` con enfoque de cinco etapas, diferenciado de la norma.
- Páginas por etapa con objetivo, actividades, técnicas, participantes, resultados y
  entregables.
- Referencias cruzadas a la metodología de la Resolución, sin confundirlas.

### Fase 4. Catálogo y sectores — completada

- Catálogo agrupado en cuatro líneas; se conservan S0–S7, duración, esfuerzo, alcance,
  entregables y rutas.
- Capacidades por línea con estado (`disponible` / `en preparación`) para no presentar
  como oferta lo que aún no tiene alcance cerrado.
- Cinco páginas sectoriales con advertencias de encuadre jurídico cuando corresponde.

### Fase 5. Portada — completada

- Nueva portada con problemas, destinatarios, líneas, método, marcos y valor.
- La Resolución 24/2026 aparece como servicio especializado, no como identidad total.

### Fase 6. Verificación — completada

- `npm run validar`, build, enlaces internos, anclas, rutas antiguas, componentes,
  PWA, responsive y búsqueda.
- Comprobado al cierre: 38 páginas `.html` además de `404.html`; build sin enlaces
  muertos; todas las rutas antiguas y nuevas bajo `/consulta-ia/` responden 200 en
  `docs:preview`; `dist/data/datos.json` pasa `validarPaquete`; `sw.js` generado con
  150 archivos; PDF de 2024 y anclas `§` de `/fuente.html` presentes.
- `contacto.json` y `referencias.json` sin cambios.

## Contenidos pendientes y avisos

- **Contacto de ejemplo**: WhatsApp, Telegram y correo siguen siendo datos de prueba.
  No se modifican en esta evolución. Deben sustituirse antes de publicar.
- **Verificación jurídica pendiente**: el encuadre de la consultoría privada y de las
  cooperativas se apoya en el Decreto 160/2026 citado en `referencias.json`. Antes de
  afirmar una modalidad contractual concreta debe validarse con asesoría jurídica.
- **Fuentes sin URL estable**: se muestran con nota de búsqueda; no se inventan enlaces.
- **Servicios en preparación**: las capacidades marcadas como tales no se ofrecen como
  paquete cerrado hasta definir metodología, alcance y capacidad de ejecución.
- **APK Android / Play Store**: fuera del alcance de esta evolución.

## Evolución 2.1 — consolidación de posicionamiento

Rama de trabajo `v2.1-consolidacion` (sin tocar `main` ni publicar). Objetivo: ampliar el sitio
a una consultoría general en transformación digital, gestión de información e IA, conservando
íntegro el módulo de la Resolución 24/2026.

### Fase 1. Coherencia de posicionamiento — completada

- `sitio.json` con tagline, titular y aviso generales.
- Navegación superior: Inicio, Servicios, Metodología, Ámbitos de aplicación, Marcos de
  referencia, Recursos y Acerca de. En anchos menores de 1366 px se usa el menú desplegable para
  evitar desbordamiento.
- Sidebar de Ámbitos y metadatos/descripción generales; pie con «Ámbitos de aplicación».
- Portada reordenada: hero general, problemas, cuatro líneas, recorrido Procesos → Información
  y datos → Conocimiento → IA → Mejora institucional, metodología, ámbitos, destacados, marcos y
  contacto. Se retiraron de la portada los gráficos específicos de la norma para reducir su peso
  como eje central.

### Fase 2. Servicios y repositorios — completada

- Nuevo servicio S8 «Repositorios institucionales de documentos y datos» con estado `a_medida`,
  tres modalidades (repositorios documentales e institucionales, repositorios de datos,
  modernización e integración), alcance, entregables, plataformas posibles y advertencia de que
  no son intercambiables.
- Esquema ampliado en `servicios.json`: `ambitos`, `modalidades`, `alcance`, `tecnologias`,
  `nota_tecnologias`; estado nuevo `a_medida`. Actualizados `validar-datos.mjs` y
  `validar-paquete.mjs`.
- Líneas L1–L4 ampliadas con capacidades de diagnóstico de madurez y preparación IA,
  estrategias, priorización de automatización, arquitectura/modelado, catálogos y metadatos,
  calidad/normalización, repositorios, bibliotecas digitales, preservación, automatización y
  extracción documental, analítica, gobernanza, riesgos y mejora continua.
- Catálogo, líneas, destacados y composición muestran estado, ámbito, alcance, modalidades y
  tecnologías.
- Página /servicios con estados y distinción entre repositorio documental, repositorio de datos,
  catálogo de datos, sistema de gestión documental y biblioteca digital.

### Fase 3. Ámbitos de aplicación — completada

- `ambitos.json` reemplaza a `sectores.json` con cuatro ámbitos: Administración pública;
  Empresas y organizaciones económicas; Educación, ciencia e investigación; Salud y servicios
  sociales.
- Nuevas páginas `/ambitos/` (panorama + cuatro fichas) con problemas, oportunidades, servicios,
  marcos y advertencias de aplicabilidad de la Resolución 24/2026.
- Antiguas rutas `/sectores/*` conservadas como redirecciones a `/ambitos/`.
- Universidad y centros de investigación integrados en Educación, ciencia e investigación;
  se añade Salud y servicios sociales.

### Fase 4. Metodología y marcos — completada

- Metodología y referencias cruzadas actualizadas a «ámbitos»; se añade S8 a los servicios
  relacionados.
- Fuentes añadidas a `fuentes.json`: DataCite y OAI-PMH; DCAT, Dublin Core y FAIR ya estaban
  registrados y se usan como marcos de referencia de repositorios.
- Aviso de «Acerca de» alineado con el posicionamiento general.

### Fase 5. Documentación y verificación — completada

- README actualizado: propósito general, esquema de servicios, estados, ámbitos, rutas
  redirigidas y datos remotos.
- Verificación ejecutada con Node 24: `npm run validar`, `npm run docs:build` (45 páginas HTML,
  `data/datos.json` y `sw.js` con 168 archivos), enlaces internos y anclas sin roturas, rutas
  nuevas 200 y antiguas con redirección, catálogo y drawer S8 por hash, menú desplegable en
  360/768/1024/1280/1365 px y menú horizontal en 1366/1440 px sin desbordamiento horizontal.
- `contacto.json` y `referencias.json` sin cambios.
