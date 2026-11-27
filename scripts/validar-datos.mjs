// Valida los JSON editables de docs/_data. Aborta el build con mensajes claros.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs', '_data')
const errores = []
const err = (m) => errores.push(m)

function leer(nombre) {
  try {
    return JSON.parse(readFileSync(join(dir, nombre), 'utf8'))
  } catch (e) {
    err(`${nombre}: no es un JSON válido (${e.message}). Revise comas y comillas.`)
    return null
  }
}
const noVacio = (v) => typeof v === 'string' && v.trim().length > 0
const lista = (v) => Array.isArray(v) && v.length > 0

const serv = leer('servicios.json')
const ref = leer('referencias.json')
const con = leer('contacto.json')
const sit = leer('sitio.json')

if (serv) {
  if (!serv.tipos || typeof serv.tipos !== 'object') err('servicios.json: falta el objeto «tipos».')
  if (!serv.horizontes || typeof serv.horizontes !== 'object') err('servicios.json: falta el objeto «horizontes».')
  if (!Array.isArray(serv.servicios) || !serv.servicios.length) err('servicios.json: «servicios» debe ser una lista con al menos un servicio.')
  const ids = new Set()
  for (const [i, s] of (serv.servicios || []).entries()) {
    const c = `servicios.json → servicio #${i + 1} (${s.id || 'sin id'})`
    if (!noVacio(s.id)) err(`${c}: falta «id».`)
    else if (ids.has(s.id)) err(`${c}: el id «${s.id}» está repetido.`)
    ids.add(s.id)
    if (!noVacio(s.nombre)) err(`${c}: falta «nombre».`)
    if (!(s.tipo in (serv.tipos || {}))) err(`${c}: el tipo «${s.tipo}» no existe en «tipos».`)
    if (!(s.horizonte in (serv.horizontes || {}))) err(`${c}: el horizonte «${s.horizonte}» no existe en «horizontes».`)
    if (!noVacio(s.duracion)) err(`${c}: falta «duracion».`)
    if (!noVacio(s.esfuerzo)) err(`${c}: falta «esfuerzo».`)
    for (const k of ['incluye', 'entregables', 'secciones_norma'])
      if (!lista(s[k])) err(`${c}: «${k}» debe ser una lista con al menos un elemento.`)
  }
  for (const r of serv.rutas || []) {
    for (const p of r.pasos || [])
      if (!ids.has(p)) err(`servicios.json → ruta ${r.id}: el paso «${p}» no es un id de servicio existente.`)
  }
}
if (ref) {
  const g = new Set((ref.grupos || []).map((x) => x.id))
  if (!g.size) err('referencias.json: falta la lista «grupos».')
  for (const r of ref.referencias || []) {
    if (!noVacio(r.titulo)) err(`referencias.json: la referencia «${r.id}» no tiene título.`)
    if (!g.has(r.grupo)) err(`referencias.json: la referencia «${r.id}» usa un grupo inexistente («${r.grupo}»).`)
  }
}
if (con) {
  if (!/^\d{8,15}$/.test(String(con.whatsapp || ''))) err('contacto.json: «whatsapp» debe tener solo dígitos con prefijo de país (8 a 15 dígitos), sin +, espacios ni guiones.')
  if (!noVacio(con.telegram) || /[@\s]/.test(con.telegram)) err('contacto.json: «telegram» es obligatorio y va sin @ ni espacios.')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(con.email || ''))) err('contacto.json: «email» no parece un correo válido.')
}
if (sit) {
  for (const k of ['nombre', 'tagline', 'titular', 'base', 'hostname', 'repo', 'aviso'])
    if (!noVacio(sit[k])) err(`sitio.json: falta «${k}».`)
}

if (errores.length) {
  console.error('\n✖ Los datos editables tienen errores. El build se detiene:\n')
  errores.forEach((e) => console.error('  • ' + e))
  console.error('\nCorrija los archivos de docs/_data/ y vuelva a intentarlo.\n')
  process.exit(1)
}
console.log('✔ Datos editables válidos.')
