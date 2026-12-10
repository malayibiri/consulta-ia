// Genera docs/public/og.png (1200×630) con sharp.
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { sello } from './marca.mjs'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(raiz, 'docs', 'public', 'og.png')

const franjas = [0, 1, 2, 3, 4]
  .map((i) => `<rect x="0" y="${520 + i * 22}" width="1200" height="22" fill="${i % 2 ? '#FFFFFF' : '#002A8F'}"/>`)
  .join('')

const fondo = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="85%" cy="15%" r="70%"><stop offset="0" stop-color="#2B6BFF" stop-opacity=".55"/><stop offset="1" stop-color="#0A1230" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#0A1230"/><rect width="1200" height="630" fill="url(#g)"/>
<text x="470" y="215" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="92" fill="#fff">Consulta IA</text>
<text x="470" y="300" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#fff">La Resolución 24/2026</text>
<text x="470" y="355" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#FF4D5E">explicada simple</text>
<text x="470" y="430" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#C9D4F5">Evaluación y plan de IA y datos para su institución</text>
${franjas}</svg>`

const marca = await sello({ size: 320, relleno: 0.76, radio: 0.22 })
const png = await sharp(Buffer.from(fondo))
  .composite([{ input: marca, left: 90, top: 152 }])
  .png()
  .toBuffer()
writeFileSync(out, png)
console.log('✔ ' + out)
