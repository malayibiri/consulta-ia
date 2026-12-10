# Consulta IA — guía del dueño

Este sitio explica la Resolución 24/2026 del MINCOM y presenta sus servicios de consultoría.
Está hecho con VitePress y se publica solo en GitHub Pages cada vez que se guarda un cambio
en la rama `main`. No necesita servidor ni base de datos.

## 1. Antes de publicar: datos pendientes

El usuario de GitHub ya está configurado en `docs/_data/sitio.json`
(`hostname` y `repo` apuntan a `malayibiri/consulta-ia`). Falta:

1. **Su contacto real** en `docs/_data/contacto.json`: `whatsapp` solo dígitos con prefijo de
   país (ejemplo `5351234567`), `telegram` sin `@`, `email` real. Es el único lugar donde se
   definen los contactos; todo el sitio los toma de ahí. Hoy tiene datos de prueba.
2. **Su nombre o marca**, si no es «Consulta IA», en `sitio.json` (`nombre`, `tagline`,
   `titular`).

Los archivos editables de `docs/_data/` se cambian con el lápiz de GitHub y el cambio se
publica solo. Si un dato queda mal, el sitio no se compila y el Action falla: el mensaje dice qué
campo corregir.

## 2. Cambiar servicios y precios

Abra `docs/_data/servicios.json`, pulse el lápiz, edite el servicio (nombre, tagline,
duración, esfuerzo, qué incluye, entregables, secciones de la norma) y haga commit. El
catálogo, la home y el detalle se actualizan juntos: no hay que tocar ninguna página.

- `destacado: true` hace que el servicio aparezca en la portada.
- `rutas` arma los recorridos recomendados; los pasos deben ser ids existentes (`S0`…`S7`).

## 3. Cambiar textos de las páginas

Cada página es un archivo `.md` dentro de `docs/` (por ejemplo `docs/servicios.md`). Se edita
igual que el JSON: lápiz, cambio, commit. Los datos y cifras vienen de `docs/_data/`; el
texto explicativo, del `.md`.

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

El build también genera `data/datos.json` y `sw.js`. Para regenerar los iconos de la app
desde `docs/public/logo.svg`:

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

El sitio es un servicio profesional independiente. Resume la Resolución 24/2026 con fines
informativos y **no es un canal oficial del MINCOM**. Ante cualquier discrepancia prevalece
el texto publicado en la Gaceta Oficial. El aviso se edita en `sitio.json` y se muestra en el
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

Si el JSON remoto viene roto, se ignora y se conserva la última versión buena.

Los iconos de la PWA están en `docs/public/icons/` y se generan con `npm run iconos` a
partir de `docs/public/logo.svg` (la marca original sobre ficha blanca). El pie y la
tarjeta OG usan `docs/public/logo-invertido.svg`; si cambia el logo, regenere iconos y
`og.png`.
