// Iconos placeholder de la PWA. Sustituir los PNG por el icono definitivo cuando exista.
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const salida = join(raiz, 'docs', 'public', 'icons')
mkdirSync(salida, { recursive: true })

function svg(size, texto = 200, margen = 0) {
  const c = size / 2
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#002A8F"/>
  <rect x="${margen}" y="${margen}" width="${size - margen * 2}" height="${size - margen * 2}" rx="${Math.round(size * 0.18)}" fill="#001B5E" opacity="0.35"/>
  <text x="${c}" y="${c}" text-anchor="middle" dominant-baseline="central"
    font-family="DejaVu Sans, Liberation Sans, sans-serif" font-weight="700" font-size="${texto}"
    letter-spacing="${Math.round(texto * 0.02)}" fill="#FFFFFF">IA</text>
</svg>`)
}

const tareas = [
  ['icon-192.png', 192, 78, 0],
  ['icon-512.png', 512, 200, 0],
  ['icon-maskable-512.png', 512, 150, 76],
  ['icon-180.png', 180, 72, 0]
]

for (const [nombre, size, texto, margen] of tareas) {
  await sharp(svg(size, texto, margen)).png().toFile(join(salida, nombre))
  console.log('✔', nombre)
}
