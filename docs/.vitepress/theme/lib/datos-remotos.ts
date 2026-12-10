// Actualiza servicios y contacto desde el JSON publicado en GitHub Pages.
// Nunca bloquea el arranque: si no hay red, se usa la copia del build o la última caché válida.
import { aplicarDatos, datosBase } from './data'
import sitio from '../../../_data/sitio.json'
import { validarPaquete } from './validar-paquete.mjs'

type Paquete = {
  version: string
  generado: string
  servicios: Record<string, any>
  contacto: Record<string, any>
}

const CLAVE = 'consulta-ia:datos:v1'
let iniciado = false

function leerCache(): Paquete | null {
  try {
    const crudo = localStorage.getItem(CLAVE)
    if (!crudo) return null
    const d = JSON.parse(crudo)
    return validarPaquete(d).length ? null : d
  } catch {
    return null
  }
}

function guardarCache(d: Paquete) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(d))
  } catch {
    /* sin almacenamiento: se seguirá usando la copia del build */
  }
}

const fecha = (d: Paquete) => Date.parse(d.generado) || 0

async function pedir(url: string): Promise<Paquete> {
  const res = await fetch(url, { cache: 'no-store' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

/** Se llama una sola vez al montar el layout. */
export function iniciarDatosRemotos() {
  if (iniciado || typeof window === 'undefined') return
  // En desarrollo no hay data/datos.json publicado; el build de producción sí lo genera.
  if (!import.meta.env.PROD) return
  iniciado = true

  let actual: Paquete = {
    version: datosBase.version,
    generado: datosBase.generado,
    servicios: {},
    contacto: {}
  }

  const cache = leerCache()
  if (cache && fecha(cache) >= fecha(actual)) {
    aplicarDatos(cache)
    actual = cache
  }

  const urls = new Set<string>([`${import.meta.env.BASE_URL}data/datos.json`])
  const publico = new URL(sitio.hostname)
  const origenPublico = publico.origin
  // En el APK (https://localhost) sí hace falta la URL absoluta; en la web es la misma.
  if (window.location.origin !== origenPublico && window.location.protocol === 'https:') {
    urls.add(new URL('data/datos.json', publico).href)
  }

  Promise.allSettled([...urls].map((u) => pedir(u))).then((resultados) => {
    const validos = resultados
      .filter((r): r is PromiseFulfilledResult<Paquete> => r.status === 'fulfilled')
      .map((r) => r.value)
      .filter((d) => validarPaquete(d).length === 0)
      .sort((a, b) => fecha(b) - fecha(a))
    const mejor = validos[0]
    if (mejor && mejor.version !== actual.version && fecha(mejor) >= fecha(actual)) {
      aplicarDatos(mejor)
      guardarCache(mejor)
    }
  })
}
