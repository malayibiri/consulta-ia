// Genera los iconos de la PWA a partir de docs/public/logo.svg.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sello } from './marca.mjs'

const salida = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'public', 'icons')
mkdirSync(salida, { recursive: true })

const tareas = [
  // [archivo, lado, relleno del dibujo, radio del cuadrado]
  ['icon-180.png', 180, 0.74, 0.22],
  ['icon-192.png', 192, 0.74, 0.22],
  ['icon-512.png', 512, 0.74, 0.22],
  // Maskable: fondo a sangre y el dibujo dentro de la zona segura (80 %).
  ['icon-maskable-512.png', 512, 0.56, 0]
]

for (const [nombre, size, relleno, radio] of tareas) {
  writeFileSync(join(salida, nombre), await sello({ size, relleno, radio }))
  console.log('✔', nombre)
}
