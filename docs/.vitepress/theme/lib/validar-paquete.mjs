// Validación pura y compartida: la usan el build (Node) y el navegador antes
// de aceptar un paquete de datos remoto. No importa APIs de Node.
const noVacio = (v) => typeof v === 'string' && v.trim().length > 0
const lista = (v) => Array.isArray(v) && v.length > 0

/** Devuelve una lista de errores; vacía si el paquete es aceptable. */
export function validarPaquete(d) {
  const errores = []
  if (!d || typeof d !== 'object') return ['El paquete no es un objeto.']
  if (!noVacio(d.version)) errores.push('Falta «version».')
  if (!noVacio(d.generado) || Number.isNaN(Date.parse(d.generado))) errores.push('Falta «generado» o no es una fecha válida.')

  const serv = d.servicios
  if (!serv || typeof serv !== 'object') errores.push('Falta «servicios».')
  else {
    if (!serv.tipos || typeof serv.tipos !== 'object') errores.push('servicios: falta «tipos».')
    if (!serv.horizontes || typeof serv.horizontes !== 'object') errores.push('servicios: falta «horizontes».')
    if (!serv.estados_servicio || typeof serv.estados_servicio !== 'object') errores.push('servicios: falta «estados_servicio».')
    if (!Array.isArray(serv.lineas) || !serv.lineas.length) errores.push('servicios: falta «lineas».')
    const lineas = new Set((serv.lineas || []).map((l) => l?.id))
    for (const l of serv.lineas || []) {
      if (!noVacio(l?.id) || !noVacio(l?.nombre) || !noVacio(l?.descripcion)) errores.push('servicios: línea incompleta.')
      for (const cap of l?.capacidades || [])
        if (!noVacio(cap?.nombre) || !(cap?.estado in (serv.estados_servicio || {}))) errores.push(`servicios: capacidad inválida en línea ${l?.id}.`)
    }
    if (!Array.isArray(serv.servicios) || !serv.servicios.length) errores.push('servicios: la lista está vacía.')
    const ids = new Set()
    for (const [i, s] of (serv.servicios || []).entries()) {
      const c = `servicios #${i + 1}`
      if (!noVacio(s?.id)) errores.push(`${c}: falta «id».`)
      else if (ids.has(s.id)) errores.push(`${c}: id repetido «${s.id}».`)
      ids.add(s?.id)
      for (const k of ['nombre', 'tagline', 'descripcion', 'para_quien', 'modalidad'])
        if (!noVacio(s?.[k])) errores.push(`${c}: falta «${k}».`)
      if (!(s?.tipo in (serv.tipos || {}))) errores.push(`${c}: tipo desconocido.`)
      if (!(s?.horizonte in (serv.horizontes || {}))) errores.push(`${c}: horizonte desconocido.`)
      if (!lineas.has(s?.linea)) errores.push(`${c}: línea desconocida.`)
      if (!(s?.estado in (serv.estados_servicio || {}))) errores.push(`${c}: estado desconocido.`)
      if (!noVacio(s?.duracion) || !noVacio(s?.esfuerzo)) errores.push(`${c}: faltan duración o esfuerzo.`)
      for (const k of ['incluye', 'entregables', 'problemas', 'capacidades', 'marcos', 'ambitos'])
        if (!lista(s?.[k])) errores.push(`${c}: «${k}» debe ser una lista no vacía.`)
      if (!Array.isArray(s?.secciones_norma)) errores.push(`${c}: «secciones_norma» debe ser una lista.`)
      if (!Array.isArray(s?.prerrequisitos)) errores.push(`${c}: «prerrequisitos» debe ser una lista.`)
      if (s?.modalidades !== undefined && !lista(s.modalidades)) errores.push(`${c}: «modalidades» debe ser una lista no vacía.`)
      if (s?.tecnologias !== undefined && !lista(s.tecnologias)) errores.push(`${c}: «tecnologias» debe ser una lista no vacía.`)
      if (s?.alcance !== undefined && !noVacio(s.alcance)) errores.push(`${c}: «alcance» no puede estar vacío.`)
      if (s?.estado === 'a_medida' && (!noVacio(s?.alcance) || !lista(s?.modalidades)))
        errores.push(`${c}: un servicio «a_medida» debe declarar alcance y modalidades.`)
    }
    for (const r of serv.rutas || [])
      for (const p of r.pasos || [])
        if (!ids.has(p)) errores.push(`ruta ${r.id}: paso «${p}» inexistente.`)
    if (!lista(serv.principios_servicio)) errores.push('servicios: falta «principios_servicio».')
  }

  const c = d.contacto
  if (!c || typeof c !== 'object') errores.push('Falta «contacto».')
  else {
    if (!/^\d{8,15}$/.test(String(c.whatsapp || ''))) errores.push('contacto: «whatsapp» inválido.')
    if (!noVacio(c.telegram) || /[@\s]/.test(c.telegram)) errores.push('contacto: «telegram» inválido.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(c.email || ''))) errores.push('contacto: «email» inválido.')
    for (const k of ['mensaje_whatsapp', 'asunto_correo', 'nota_respuesta', 'ubicacion'])
      if (!noVacio(c[k])) errores.push(`contacto: falta «${k}».`)
  }
  return errores
}
