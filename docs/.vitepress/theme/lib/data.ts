import serviciosBase from '../../../_data/servicios.json'
import referencias from '../../../_data/referencias.json'
import contactoBase from '../../../_data/contacto.json'
import sitio from '../../../_data/sitio.json'
import norma from '../../../_data/norma.json'
import fuentes from '../../../_data/fuentes.json'
import matriz from '../../../_data/matriz.json'
import sectores from '../../../_data/sectores.json'
import { reactive } from 'vue'
import { withBase } from 'vitepress'

// La copia inicial viene del build. Si hay un JSON remoto válido, se reemplaza en caliente.
const clonar = <T>(v: T): T => JSON.parse(JSON.stringify(v))
export const servicios = reactive(clonar(serviciosBase))
export const contacto = reactive(clonar(contactoBase))
export { referencias, sitio, norma, fuentes, matriz, sectores }

export const datosBase = {
  version: __DATOS_VERSION__,
  generado: __DATOS_GENERADO__
}

function reemplazar(destino: Record<string, any>, origen: Record<string, any>) {
  for (const k of Object.keys(destino)) if (!(k in origen)) delete destino[k]
  for (const [k, v] of Object.entries(origen)) destino[k] = v
}

/** Aplica un paquete remoto ya validado sin recargar la página. */
export function aplicarDatos(d: { servicios: Record<string, any>; contacto: Record<string, any> }) {
  reemplazar(servicios, d.servicios)
  reemplazar(contacto, d.contacto)
}

export const serieGraficos = ['#2B6BFF', '#CF142B', '#F5A524', '#0E9F6E', '#12B5CB', '#7C4DFF', '#E23A8E', '#002A8F']

export type Servicio = (typeof serviciosBase.servicios)[number]

export const servicioPorId = (id: string): Servicio | undefined =>
  servicios.servicios.find((s) => s.id === id)

export type Fuente = (typeof fuentes.fuentes)[number]
export const fuentePorId = (id: string): Fuente | undefined =>
  fuentes.fuentes.find((f) => f.id === id)

export type Sector = (typeof sectores.sectores)[number]
export const sectorPorId = (id: string): Sector | undefined =>
  sectores.sectores.find((s) => s.id === id)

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
