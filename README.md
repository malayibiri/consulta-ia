# Consulta IA — guía del dueño

Este sitio presenta servicios de consultoría en transformación digital, gestión de información
e inteligencia artificial, organizado en cuatro líneas y cuatro ámbitos de aplicación. Conserva
un módulo especializado que explica la Resolución 24/2026 del MINCOM como uno de los marcos de
referencia, sin que esa norma defina por sí sola la identidad del sitio.

Está hecho con VitePress y se publica solo en GitHub Pages cada vez que se guarda un cambio en
la rama `main`. No necesita servidor ni base de datos.

## 1. Antes de publicar: datos pendientes

El usuario de GitHub ya está configurado en `docs/_data/sitio.json`
(`hostname` y `repo` apuntan a `malayibiri/consulta-ia`). Falta:

1. **Su contacto real** en `docs/_data/contacto.json`: `whatsapp` solo dígitos con prefijo de
   país (ejemplo `5351234567`), `telegram` sin `@`, `email` real. Es el único lugar donde se
   definen los contactos; todo el sitio los toma de ahí. Hoy tiene datos de prueba.
2. **Su nombre o marca**, si no es «Consulta IA», en `sitio.json` (`nombre`, `tagline`,
   `titular`, `aviso`).

Los archivos editables de `docs/_data/` se cambian con el lápiz de GitHub y el cambio se
publica solo. Si un dato queda mal, el sitio no se compila y el Action falla: el mensaje dice qué
campo corregir.

## 2. Cambiar servicios, líneas y ámbitos

Todo el catálogo se edita en `docs/_data/servicios.json`:

- `servicios[]`: `id`, `nombre`, `linea` (`L1`–`L4`), `tipo`, `horizonte`, `tagline`,
  `descripcion`, `problemas`, `ambitos`, `modalidades`, `alcance`, `incluye`,
  `entregables`, `capacidades`, `marcos`, `tecnologias` (con `nota_tecnologias` opcional),
  `prerrequisitos`, `duracion`, `esfuerzo` y `estado`.
- `estado`: `disponible` (alcance y entregables definidos), `en_preparacion` (capacidad en
  desarrollo) o `a_medida` (requiere diagnóstico y definición de alcance; el validador exige
  `alcance` y `modalidades`).
- `destacado: true` hace que el servicio aparezca en la portada.
- `lineas[]`: nombre, descripción y `capacidades[]` con su estado; las capacidades con
  `servicio` enlazan al paquete correspondiente.
- `rutas[]` arma recorridos recomendados; los pasos deben ser ids existentes (`S0`…`S8`).

Los **ámbitos de aplicación** están en `docs/_data/ambitos.json` (cuatro grupos: Administración
pública; Empresas y organizaciones económicas; Educación, ciencia e investigación; Salud y
servicios sociales). Cada ámbito tiene ruta propia bajo `/ambitos/`, lista de problemas,
oportunidades, servicios y marcos. El texto editorial de cada ámbito vive en
`docs/ambitos/*.md`; los conceptos que se comparten entre páginas salen del JSON.

Las rutas antiguas `/sectores/*` se conservan como páginas de redirección hacia `/ambitos/`.

## 3. Cambiar textos de las páginas

Cada página es un archivo `.md` dentro de `docs/` (por ejemplo `docs/servicios.md` o
`docs/ambitos/index.md`). Se edita igual que el JSON: lápiz, cambio, commit. Los datos y cifras
vienen de `docs/_data/`; el texto explicativo, del `.md`.

Los marcos, fuentes y estándares están en `docs/_data/fuentes.json` y `docs/_data/matriz.json`.
No se inventan URLs ni obligaciones: lo no verificado se marca con nota.

## 4. Probar en su computadora

Necesita Node 20 o superior. En este equipo:

```bash
nvm use v24
npm ci
npm run docs:dev
```

Abra la dirección que muestra la terminal. Para ver el sitio tal como se publica:

```bash
npm run docs:build
npm run docs:preview
```

Debe abrirlo en `http://localhost:4173/consulta-ia/` (el sitio vive bajo `/consulta-ia/`).

Antes del build se ejecuta `npm run validar`, que revisa esquema, ids, referencias cruzadas y
contacto. El build también genera `data/datos.json` y `sw.js`. Para regenerar los iconos de la
app desde `docs/public/logo.svg`:

```bash
npm run iconos
```

## 5. Publicar

1. El repositorio debe llamarse `consulta-ia`.
2. Suba los cambios a la rama `main`.
3. En GitHub: **Settings → Pages → Source: GitHub Actions**.
4. Cada push a `main` ejecuta `.github/workflows/deploy.yml` y publica el sitio.

La primera vez, el Action necesita `package-lock.json` en el repositorio para `npm ci`.

## 6. Regenerar la imagen para redes (og.png)

```bash
npm run og
```

Vuelve a crear `docs/public/og.png` (1200×630) con el fondo oscuro y la marca invertida. Se
commitea el archivo generado.

## 7. Aviso legal

El sitio es un servicio profesional independiente. Presenta servicios de consultoría y resume
con fines informativos marcos estratégicos y normativos, incluida la Resolución 24/2026; **no
es un canal oficial del MINCOM** ni de otro organismo. Ante cualquier discrepancia prevalecen
los textos publicados en la Gaceta Oficial. El aviso se edita en `sitio.json` y se muestra en el
pie de página.

## 8. PWA y actualización de datos sin recompilar

El sitio se puede instalar desde el navegador («Añadir a pantalla de inicio») y funciona sin
conexión después de la primera visita. El service worker se genera solo en cada build; no se
edita a mano.

`servicios.json` y `contacto.json` también se publican como un paquete en
`data/datos.json`. El sitio arranca con la copia incluida en el build y, si hay internet,
busca una versión más nueva en:

```text
https://malayibiri.github.io/consulta-ia/data/datos.json
```

Para actualizar servicios o contacto:

1. Edite el JSON en `docs/_data/`.
2. Haga commit y push a `main`.
3. Espere a que GitHub Pages publique el nuevo `data/datos.json`.
4. El sitio y la futura app lo recogen al abrirse. No hay que recompilar ni reinstalar.

Si el JSON remoto viene roto, se ignora y se conserva la última versión buena. El paquete remoto
solo lleva `servicios` y `contacto`; los ámbitos se consultan desde la copia del build.

Los iconos de la PWA están en `docs/public/icons/` y se generan con `npm run iconos` a
partir de `docs/public/logo.svg` (la marca original sobre ficha blanca). El pie y la
tarjeta OG usan `docs/public/logo-invertido.svg`; si cambia el logo, regenere iconos y
`og.png`.
