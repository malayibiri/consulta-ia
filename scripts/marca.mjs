// Utilidades de marca compartidas por los generadores de iconos y de la tarjeta OG.
import sharp from 'sharp'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const logoSvg = readFileSync(join(raiz, 'docs', 'public', 'logo.svg'))
const logoUri = `data:image/svg+xml;base64,${logoSvg.toString('base64')}`
const logoInvertido = readFileSync(join(raiz, 'docs', 'public', 'logo-invertido.svg'))

/** Radio del logo dentro del cuadrado: proporción del lado ocupada por el dibujo. */
export const PROPORCION_LOGO = 320 / 342

/**
 * Cuadrado con la marca centrada sobre un fondo sólido.
 * `relleno` es la fracción del lado que ocupa el dibujo (0.74 = 74 %).
 */
export async function sello({ size, relleno = 0.74, fondo = '#ffffff', radio = 0.22 }) {
  const alto = size * relleno
  const ancho = alto * PROPORCION_LOGO
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${(size * radio).toFixed(2)}" fill="${fondo}"/>
  <image href="${logoUri}" x="${((size - ancho) / 2).toFixed(2)}" y="${((size - alto) / 2).toFixed(2)}"
    width="${ancho.toFixed(2)}" height="${alto.toFixed(2)}" preserveAspectRatio="xMidYMid meet"/>
</svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

/** Marca invertida (barras blancas, línea y anillos en negativo) para fondos oscuros. */
export async function marcaInvertida({ alto }) {
  return sharp(logoInvertido).resize({ height: alto }).png().toBuffer()
}
