// Genera sw.js después del build: precachea el sitio para que funcione sin conexión.
// El JSON de datos remotos queda fuera del precache a propósito.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const salida = resolve(raiz, process.env.OUT_DIR || 'docs/.vitepress/dist')
const sitio = JSON.parse(readFileSync(join(raiz, 'docs', '_data', 'sitio.json'), 'utf8'))
const base = sitio.base.endsWith('/') ? sitio.base : sitio.base + '/'
const datos = base + 'data/datos.json'

const archivos = []
function recorrer(dir, rel = '') {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const r = rel + e.name
    if (e.isDirectory()) recorrer(join(dir, e.name), r + '/')
    else if (!e.name.startsWith('.') && !/\.map$/.test(e.name) && r !== 'sw.js' && r !== 'data/datos.json') archivos.push(r)
  }
}
recorrer(salida)

const hash = createHash('sha256')
for (const f of archivos.sort()) {
  hash.update(f)
  hash.update(readFileSync(join(salida, f)))
}
const version = hash.digest('hex').slice(0, 12)
const precache = archivos.map((f) => base + f)
const manifiesto = JSON.stringify(precache, null, 2)

const sw = `/* Generado por scripts/generar-sw.mjs. No editar a mano. */
const CACHE = 'consulta-ia-${version}'
const DATOS = ${JSON.stringify(datos)}
const PRECACHE = ${manifiesto}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

function buscarNavegacion(req) {
  const u = new URL(req.url)
  const candidatos = [req, u.pathname]
  if (u.pathname.endsWith('/')) candidatos.push(u.pathname + 'index.html')
  else if (!u.pathname.endsWith('.html')) candidatos.push(u.pathname + '.html')
  return candidatos.reduce(
    (p, c) => p.then((r) => r || caches.match(c)),
    Promise.resolve(undefined)
  )
}

function redPrimero(req) {
  return fetch(req)
    .then((res) => {
      if (res && res.ok && new URL(req.url).origin === self.location.origin) {
        const copia = res.clone()
        caches.open(CACHE).then((c) => c.put(req, copia))
      }
      return res
    })
    .catch(() => buscarNavegacion(req))
}

function cachePrimero(req) {
  return caches.match(req).then((r) => {
    if (r) return r
    return fetch(req).then((res) => {
      if (res && res.ok && new URL(req.url).origin === self.location.origin) {
        const copia = res.clone()
        caches.open(CACHE).then((c) => c.put(req, copia))
      }
      return res
    })
  })
}

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // Los datos se piden siempre a la red; si falla, la app usa su copia local.
  if (url.pathname === DATOS) return

  if (req.mode === 'navigate') {
    e.respondWith(redPrimero(req))
    return
  }
  e.respondWith(cachePrimero(req))
})
`

writeFileSync(join(salida, 'sw.js'), sw)
console.log(`✔ Service worker generado: ${precache.length} archivos, caché consulta-ia-${version}.`)
