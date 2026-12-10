// Genera dist/data/datos.json: la copia pública que el sitio y la app consultan
// para actualizar servicios y contacto sin recompilar el APK.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { generarPaquete, validarPaquete } from './datos-comunes.mjs'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const salida = resolve(raiz, process.env.OUT_DIR || 'docs/.vitepress/dist')
const paquete = generarPaquete()
const errores = validarPaquete(paquete)

if (errores.length) {
  console.error('\n✖ No se puede publicar el paquete de datos:\n')
  errores.forEach((e) => console.error('  • ' + e))
  process.exit(1)
}

mkdirSync(join(salida, 'data'), { recursive: true })
writeFileSync(join(salida, 'data', 'datos.json'), JSON.stringify(paquete, null, 2) + '\n')
console.log(`✔ Datos remotos generados (versión ${paquete.version}, ${paquete.generado}).`)
