// Utilidades compartidas por el build y el generador de datos remotos.
// La validación es pura: también se usa en el navegador antes de aceptar un JSON remoto.
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { validarPaquete } from '../docs/.vitepress/theme/lib/validar-paquete.mjs'

export { validarPaquete }

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..')
const DATOS = join(RAIZ, 'docs', '_data')

export const HOSTNAME_DATOS = 'https://malayibiri.github.io/consulta-ia/'

function leerJson(nombre) {
  return JSON.parse(readFileSync(join(DATOS, nombre), 'utf8'))
}

/** Paquete que consume el sitio: solo los datos que se pueden actualizar en caliente. */
export function generarPaquete() {
  const servicios = leerJson('servicios.json')
  const contacto = leerJson('contacto.json')
  const version = createHash('sha256')
    .update(JSON.stringify({ servicios, contacto }))
    .digest('hex')
    .slice(0, 16)
  const mtime = Math.max(
    statSync(join(DATOS, 'servicios.json')).mtimeMs,
    statSync(join(DATOS, 'contacto.json')).mtimeMs
  )
  return { version, generado: new Date(mtime).toISOString(), servicios, contacto }
}
