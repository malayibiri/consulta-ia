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
const fuentes = leer('fuentes.json')
const matriz = leer('matriz.json')
const ambitos = leer('ambitos.json')
const metodo = leer('metodologia.json')

if (metodo) {
  if (!Array.isArray(metodo.etapas) || metodo.etapas.length !== 5)
    err('metodologia.json: «etapas» debe contener las cinco etapas de la metodología general.')
  const vistos = new Set()
  for (const [i, e] of (metodo.etapas || []).entries()) {
    const c = `metodologia.json → etapa #${i + 1}`
    if (!noVacio(e.id) || !noVacio(e.nombre)) err(`${c}: falta «id» o «nombre».`)
    if (vistos.has(e.id)) err(`${c}: id repetido «${e.id}».`)
    vistos.add(e.id)
    if (e.n !== i + 1) err(`${c}: el número «n» debe ser ${i + 1}.`)
    for (const k of ['ruta', 'objetivo', 'entregable'])
      if (!noVacio(e[k])) err(`${c}: falta «${k}».`)
  }
}

// Fuentes
const idsFuente = new Set()
if (fuentes) {
  if (!fuentes.categorias || typeof fuentes.categorias !== 'object') err('fuentes.json: falta el objeto «categorias».')
  if (!fuentes.estados || typeof fuentes.estados !== 'object') err('fuentes.json: falta el objeto «estados».')
  if (!Array.isArray(fuentes.fuentes) || !fuentes.fuentes.length) err('fuentes.json: «fuentes» debe ser una lista con al menos una fuente.')
  for (const [i, f] of (fuentes.fuentes || []).entries()) {
    const c = `fuentes.json → fuente #${i + 1} (${f.id || 'sin id'})`
    if (!noVacio(f.id)) err(`${c}: falta «id».`)
    else if (idsFuente.has(f.id)) err(`${c}: el id «${f.id}» está repetido.`)
    idsFuente.add(f.id)
    if (!noVacio(f.titulo)) err(`${c}: falta «titulo».`)
    if (!noVacio(f.autor)) err(`${c}: falta «autor».`)
    if (!noVacio(f.fecha)) err(`${c}: falta «fecha».`)
    if (!noVacio(f.tipo)) err(`${c}: falta «tipo».`)
    if (!noVacio(f.ambito)) err(`${c}: falta «ambito».`)
    if (!noVacio(f.descripcion)) err(`${c}: falta «descripcion».`)
    if (!noVacio(f.consulta)) err(`${c}: falta «consulta».`)
    if (!(f.categoria in (fuentes.categorias || {}))) err(`${c}: la categoría «${f.categoria}» no existe en «categorias».`)
    if (!(f.estado in (fuentes.estados || {}))) err(`${c}: el estado «${f.estado}» no existe en «estados».`)
    if (f.estado === 'pendiente_verificacion' && !noVacio(f.nota)) err(`${c}: una fuente pendiente de verificación debe explicar la duda en «nota».`)
  }
}

// Ámbitos de aplicación
const idsAmbito = new Set()
if (ambitos) {
  if (!Array.isArray(ambitos.ambitos) || !ambitos.ambitos.length)
    err('ambitos.json: «ambitos» debe ser una lista con al menos un ámbito.')
  for (const [i, a] of (ambitos.ambitos || []).entries()) {
    const c = `ambitos.json → ámbito #${i + 1} (${a.id || 'sin id'})`
    if (!noVacio(a.id)) err(`${c}: falta «id».`)
    else if (idsAmbito.has(a.id)) err(`${c}: el id «${a.id}» está repetido.`)
    idsAmbito.add(a.id)
    for (const k of ['nombre', 'corto', 'ruta', 'resumen', 'encuadre'])
      if (!noVacio(a[k])) err(`${c}: falta «${k}».`)
    for (const k of ['incluye', 'problemas', 'oportunidades', 'servicios', 'marcos'])
      if (!lista(a[k])) err(`${c}: «${k}» debe ser una lista con al menos un elemento.`)
    for (const id of a.marcos || [])
      if (!idsFuente.has(id)) err(`${c}: el marco «${id}» no existe en fuentes.json.`)
  }
}

// Servicios
const idsServicio = new Set()
if (serv) {
  if (!serv.tipos || typeof serv.tipos !== 'object') err('servicios.json: falta el objeto «tipos».')
  if (!serv.horizontes || typeof serv.horizontes !== 'object') err('servicios.json: falta el objeto «horizontes».')
  if (!serv.estados_servicio || typeof serv.estados_servicio !== 'object') err('servicios.json: falta el objeto «estados_servicio».')
  if (!Array.isArray(serv.lineas) || !serv.lineas.length) err('servicios.json: «lineas» debe ser una lista con al menos una línea.')
  const idsLinea = new Set((serv.lineas || []).map((l) => l.id))
  for (const [i, l] of (serv.lineas || []).entries()) {
    const c = `servicios.json → línea #${i + 1} (${l.id || 'sin id'})`
    if (!noVacio(l.id)) err(`${c}: falta «id».`)
    if (!noVacio(l.nombre)) err(`${c}: falta «nombre».`)
    if (!noVacio(l.descripcion)) err(`${c}: falta «descripcion».`)
    if (!lista(l.capacidades)) err(`${c}: «capacidades» debe ser una lista no vacía.`)
    for (const [j, cap] of (l.capacidades || []).entries()) {
      if (!noVacio(cap.nombre)) err(`${c} capacidad #${j + 1}: falta «nombre».`)
      if (!(cap.estado in (serv.estados_servicio || {}))) err(`${c} capacidad #${j + 1}: estado desconocido «${cap.estado}».`)
      if (cap.servicio && !(idsServicio.has(cap.servicio) || (serv.servicios || []).some((s) => s.id === cap.servicio)))
        err(`${c} capacidad #${j + 1}: el servicio «${cap.servicio}» no existe.`)
    }
  }
  if (!Array.isArray(serv.servicios) || !serv.servicios.length) err('servicios.json: «servicios» debe ser una lista con al menos un servicio.')
  for (const [i, s] of (serv.servicios || []).entries()) {
    const c = `servicios.json → servicio #${i + 1} (${s.id || 'sin id'})`
    if (!noVacio(s.id)) err(`${c}: falta «id».`)
    else if (idsServicio.has(s.id)) err(`${c}: el id «${s.id}» está repetido.`)
    idsServicio.add(s.id)
    if (!noVacio(s.nombre)) err(`${c}: falta «nombre».`)
    if (!(s.tipo in (serv.tipos || {}))) err(`${c}: el tipo «${s.tipo}» no existe en «tipos».`)
    if (!(s.horizonte in (serv.horizontes || {}))) err(`${c}: el horizonte «${s.horizonte}» no existe en «horizontes».`)
    if (!idsLinea.has(s.linea)) err(`${c}: la línea «${s.linea}» no existe en «lineas».`)
    if (!(s.estado in (serv.estados_servicio || {}))) err(`${c}: el estado «${s.estado}» no existe en «estados_servicio».`)
    if (!noVacio(s.duracion)) err(`${c}: falta «duracion».`)
    if (!noVacio(s.esfuerzo)) err(`${c}: falta «esfuerzo».`)
    if (!noVacio(s.modalidad)) err(`${c}: falta «modalidad».`)
    for (const k of ['incluye', 'entregables', 'problemas', 'capacidades', 'marcos', 'ambitos'])
      if (!lista(s[k])) err(`${c}: «${k}» debe ser una lista con al menos un elemento.`)
    if (!Array.isArray(s.secciones_norma)) err(`${c}: «secciones_norma» debe ser una lista, aunque sea vacía.`)
    if (!Array.isArray(s.prerrequisitos)) err(`${c}: «prerrequisitos» debe ser una lista, aunque sea vacía.`)
    if (s.modalidades !== undefined && !lista(s.modalidades)) err(`${c}: «modalidades» debe ser una lista no vacía.`)
    if (s.tecnologias !== undefined && !lista(s.tecnologias)) err(`${c}: «tecnologias» debe ser una lista no vacía.`)
    if (s.alcance !== undefined && !noVacio(s.alcance)) err(`${c}: «alcance» no puede estar vacío.`)
    if (s.estado === 'a_medida' && !noVacio(s.alcance)) err(`${c}: un servicio «a_medida» debe indicar su «alcance».`)
    if (s.estado === 'a_medida' && !lista(s.modalidades)) err(`${c}: un servicio «a_medida» debe declarar sus «modalidades».`)
    for (const id of s.ambitos || [])
      if (!idsAmbito.has(id)) err(`${c}: el ámbito «${id}» no existe en ambitos.json.`)
    for (const id of s.marcos || [])
      if (!idsFuente.has(id)) err(`${c}: el marco «${id}» no existe en fuentes.json.`)
  }
  for (const a of ambitos?.ambitos || [])
    for (const id of a.servicios || [])
      if (!idsServicio.has(id)) err(`ambitos.json → ámbito ${a.id}: el servicio «${id}» no existe en servicios.json.`)
  for (const r of serv.rutas || []) {
    for (const p of r.pasos || [])
      if (!idsServicio.has(p)) err(`servicios.json → ruta ${r.id}: el paso «${p}» no es un id de servicio existente.`)
  }
}

// Matriz
if (matriz) {
  const ejesIA = new Set((matriz.ejesIA || []).map((e) => e.id))
  const comp = new Set((matriz.componentesR24 || []).map((c) => c.id))
  if (ejesIA.size !== 6) err('matriz.json: «ejesIA» debe tener los 6 ejes de la Estrategia Nacional de IA.')
  if (!comp.size) err('matriz.json: falta «componentesR24».')
  if (!Array.isArray(matriz.filas) || matriz.filas.length !== 8) err('matriz.json: «filas» debe tener una fila por cada eje de la Agenda Digital (8).')
  const vistos = new Set()
  for (const f of matriz.filas || []) {
    if (vistos.has(f.adc)) err(`matriz.json: el eje ADC ${f.adc} está repetido.`)
    vistos.add(f.adc)
    if (!noVacio(f.adcNombre)) err(`matriz.json: la fila ${f.adc} no tiene «adcNombre».`)
    if (!['alta', 'media', 'indirecta'].includes(f.intensidad)) err(`matriz.json: fila ${f.adc}: intensidad inválida «${f.intensidad}».`)
    if (!noVacio(f.relacion)) err(`matriz.json: fila ${f.adc}: falta «relacion».`)
    for (const id of f.ejesIA || [])
      if (!ejesIA.has(id)) err(`matriz.json: fila ${f.adc}: el eje de IA «${id}» no existe.`)
    for (const id of f.r24 || [])
      if (!comp.has(id)) err(`matriz.json: fila ${f.adc}: el componente «${id}» no existe.`)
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
