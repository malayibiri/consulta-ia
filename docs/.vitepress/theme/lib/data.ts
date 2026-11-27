import servicios from '../../../_data/servicios.json'
import referencias from '../../../_data/referencias.json'
import contacto from '../../../_data/contacto.json'
import sitio from '../../../_data/sitio.json'
import norma from '../../../_data/norma.json'
import { withBase } from 'vitepress'

export { servicios, referencias, contacto, sitio, norma }

export const serieGraficos = ['#2B6BFF', '#CF142B', '#F5A524', '#0E9F6E', '#12B5CB', '#7C4DFF', '#E23A8E', '#002A8F']

export type Servicio = (typeof servicios.servicios)[number]

export const servicioPorId = (id: string): Servicio | undefined =>
  servicios.servicios.find((s) => s.id === id)

/** Puntos de una estrella de 5 puntas. */
export function estrella(cx: number, cy: number, R: number, rot = -90): string {
  const r = R * 0.382
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180
    const rr = i % 2 ? r : R
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`)
  }
  return pts.join(' ')
}

/** «§4.3.6» → «s-4-3-6» (ancla en /fuente). */
export const anclaSec = (n: string) => 's-' + n.replace(/^§\s*/, '').trim().replace(/\./g, '-')
export const urlSec = (n: string) => withBase(`/fuente.html#${anclaSec(n)}`)

/** Extrae los números de sección de un texto como «§4.3.6, §8.5 (dim. 4)». */
export function extraerSecs(txt: string): string[] {
  const out: string[] = []
  const re = /§\s*(\d+(?:\.\d+)*)/g
  let m: RegExpExecArray | null
  while ((m = re.exec(txt))) out.push(m[1])
  return out
}

export const numeroLegible = (d: string) => {
  if (d.startsWith('53') && d.length === 10) return `+53 ${d.slice(2, 6)} ${d.slice(6)}`
  return '+' + d
}

export const waUrl = (texto: string) =>
  `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(texto)}`
export const tgUrl = () => `https://t.me/${contacto.telegram}`
export const mailUrl = (asunto: string, cuerpo?: string) =>
  `mailto:${contacto.email}?subject=${encodeURIComponent(asunto)}` + (cuerpo ? `&body=${encodeURIComponent(cuerpo)}` : '')

export const mensajeServicio = (s: Servicio) =>
  `Hola, me interesa el servicio ${s.id} — ${s.nombre} (${sitio.nombre}).`

export async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const t = document.createElement('textarea')
    t.value = texto
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.appendChild(t)
    t.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    t.remove()
    return ok
  }
}

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
