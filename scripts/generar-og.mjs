// Genera docs/public/og.png (1200×630) con sharp.
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', 'public', 'og.png')
const star = (cx, cy, R) => {
  const r = R * 0.382, pts = []
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r : R
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`)
  }
  return pts.join(' ')
}
const franjas = [0, 1, 2, 3, 4].map((i) =>
  `<rect x="0" y="${520 + i * 22}" width="1200" height="22" fill="${i % 2 ? '#FFFFFF' : '#002A8F'}"/>`).join('')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><radialGradient id="g" cx="85%" cy="15%" r="70%"><stop offset="0" stop-color="#2B6BFF" stop-opacity=".55"/><stop offset="1" stop-color="#0A1230" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="630" fill="#0A1230"/><rect width="1200" height="630" fill="url(#g)"/>
<polygon points="0,0 0,520 420,260" fill="#CF142B" opacity=".92"/>
<polygon points="${star(150, 260, 100)}" fill="#fff"/>
<polygon points="${star(1010, 190, 230)}" fill="#fff" opacity=".07"/>
<text x="520" y="215" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="92" fill="#fff">Consulta IA</text>
<text x="520" y="300" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#fff">La Resolución 24/2026</text>
<text x="520" y="355" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="44" fill="#FF4D5E">explicada simple</text>
<text x="520" y="430" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#C9D4F5">Evaluación y plan de IA y datos para su institución</text>
${franjas}</svg>`
await sharp(Buffer.from(svg)).png().toFile(out)
console.log('✔ ' + out)
