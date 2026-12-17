<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { ambitoPorId, fuentePorId, mailUrl, mensajeServicio, servicioPorId, servicios, tgUrl, waUrl } from '../lib/data'

const q = ref('')
const tipo = ref('todos')
const hor = ref('todos')
const linea = ref('todos')
const estado = ref('todos')
const abierto = ref<string | null>(null)
const ultimoFoco = ref<HTMLElement | null>(null)
const cerrarBtn = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()

const tipos = computed(() => servicios.tipos)
const horizons = computed(() => servicios.horizontes)
const estados = computed(() => servicios.estados_servicio as Record<string, string>)
const lineas = computed(() => servicios.lineas as { id: string; nombre: string }[])
const opcionesHor = computed(() =>
  Object.entries(horizons.value)
    .filter(([id]) => id !== 'todos')
    .map(([id, nombre]) => ({ id, nombre }))
)

const nombreLinea = (id: string) => lineas.value.find((l) => l.id === id)?.nombre ?? id
const tituloFuente = (id: string) => fuentePorId(id)?.titulo ?? id
const nombreAmbito = (id: string) => ambitoPorId(id)?.nombre ?? id

const lista = computed(() => {
  const t = q.value.trim().toLowerCase()
  return servicios.servicios.filter((s) => {
    if (linea.value !== 'todos' && s.linea !== linea.value) return false
    if (tipo.value !== 'todos' && s.tipo !== tipo.value) return false
    if (hor.value !== 'todos' && s.horizonte !== hor.value) return false
    if (estado.value !== 'todos' && s.estado !== estado.value) return false
    if (!t) return true
    const texto = [
      s.id, s.nombre, s.tagline, s.descripcion, ...s.incluye, ...s.entregables,
      ...(s.problemas || []), ...(s.capacidades || []), ...(s.marcos || []).map(tituloFuente),
      ...(s.ambitos || []).map(nombreAmbito), ...(s.modalidades || []), s.alcance || '',
      ...(s.tecnologias || [])
    ].join(' ').toLowerCase()
    return texto.includes(t)
  })
})

const actual = computed(() => (abierto.value ? servicioPorId(abierto.value) : undefined))
const cuenta = (id: string) => servicios.servicios.filter((s) => s.tipo === id).length
const cuentaLinea = (id: string) => servicios.servicios.filter((s) => s.linea === id).length
const hayFiltro = computed(() => q.value !== '' || tipo.value !== 'todos' || hor.value !== 'todos' || linea.value !== 'todos' || estado.value !== 'todos')

function limpiar() { q.value = ''; tipo.value = 'todos'; hor.value = 'todos'; linea.value = 'todos'; estado.value = 'todos' }

async function abrir(id: string) {
  if (!servicioPorId(id)) return
  ultimoFoco.value = document.activeElement as HTMLElement
  abierto.value = id
  history.replaceState(null, '', '#' + id)
  await nextTick()
  cerrarBtn.value?.focus()
}

function cerrar() {
  abierto.value = null
  history.replaceState(null, '', location.pathname + location.search)
  ultimoFoco.value?.focus()
}

function leerHash() {
  const id = decodeURIComponent(location.hash.slice(1))
  if (id && servicioPorId(id)) abierto.value = id
}

function onKey(e: KeyboardEvent) {
  if (!abierto.value) return
  if (e.key === 'Escape') { e.preventDefault(); cerrar(); return }
  if (e.key !== 'Tab' || !panel.value) return
  const f = Array.from(panel.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    .filter((el) => el.offsetParent !== null)
  if (!f.length) return
  const first = f[0]
  const last = f[f.length - 1]
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}

watch(abierto, (v) => {
  if (typeof document !== 'undefined') document.body.style.overflow = v ? 'hidden' : ''
})

onMounted(() => {
  leerHash()
  window.addEventListener('hashchange', leerHash)
})
onBeforeUnmount(() => {
  window.removeEventListener('hashchange', leerHash)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="cat">
    <div class="filtros panel">
      <label class="buscar">
        <span>Buscar</span>
        <input v-model="q" type="search" placeholder="Nombre, problema, capacidad, entregable…" autocomplete="off" />
      </label>
      <div class="tipos" role="group" aria-label="Filtrar por línea de servicio">
        <button type="button" :class="{ on: linea === 'todos' }" :aria-pressed="linea === 'todos'" @click="linea = 'todos'">
          Todas las líneas <span class="ct">{{ servicios.servicios.length }}</span>
        </button>
        <button v-for="l in lineas" :key="l.id" type="button" :class="{ on: linea === l.id }" :aria-pressed="linea === l.id" @click="linea = l.id">
          {{ l.id }} · {{ l.nombre }} <span class="ct">{{ cuentaLinea(l.id) }}</span>
        </button>
      </div>
      <div class="tipos" role="group" aria-label="Filtrar por tipo de servicio">
        <button type="button" :class="{ on: tipo === 'todos' }" :aria-pressed="tipo === 'todos'" @click="tipo = 'todos'">
          Todos los tipos <span class="ct">{{ servicios.servicios.length }}</span>
        </button>
        <button v-for="(nombre, id) in tipos" :key="id" type="button" :class="{ on: tipo === id }" :aria-pressed="tipo === id" @click="tipo = id">
          {{ nombre }} <span class="ct">{{ cuenta(id) }}</span>
        </button>
      </div>
      <label class="sel">
        <span>Horizonte</span>
        <select v-model="hor">
          <option value="todos">Todos</option>
          <option v-for="o in opcionesHor" :key="o.id" :value="o.id">{{ o.nombre }}</option>
        </select>
      </label>
      <label class="sel">
        <span>Estado</span>
        <select v-model="estado">
          <option value="todos">Todos</option>
          <option v-for="(nombre, id) in estados" :key="id" :value="id">{{ nombre }}</option>
        </select>
      </label>
      <button v-if="hayFiltro" class="limpiar" type="button" @click="limpiar">Limpiar filtros</button>
    </div>

    <p class="res" aria-live="polite"><b>{{ lista.length }}</b> de {{ servicios.servicios.length }} servicios</p>

    <div v-if="lista.length" class="grid">
      <button v-for="s in lista" :key="s.id" type="button" class="card" :class="{ dest: s.destacado }" @click="abrir(s.id)">
        <span class="top"><span class="cod">{{ s.id }} · {{ s.linea }}</span><span class="badges"><span class="badge estado" :class="'est-' + s.estado">{{ estados[s.estado] }}</span><span class="badge">{{ tipos[s.tipo as keyof typeof tipos] }}</span></span></span>
        <strong>{{ s.nombre }}</strong>
        <span class="tag">{{ s.tagline }}</span>
        <span class="meta num">{{ s.duracion }} · {{ s.esfuerzo }}</span>
        <span class="ver" aria-hidden="true">Ver alcance →</span>
      </button>
    </div>
    <p v-else class="vacio">Ningún servicio coincide con esos filtros. <button type="button" class="enlace" @click="limpiar">Ver todos</button></p>

    <section class="rutas" aria-labelledby="rutas-t">
      <h2 id="rutas-t">Dos rutas sugeridas</h2>
      <p class="lead">No hace falta contratar todo. Estas dos secuencias cubren el Horizonte 1 y el ciclo completo hasta 2030.</p>
      <div class="rg">
        <article v-for="r in servicios.rutas" :key="r.id" class="rcard">
          <h3>{{ r.nombre }}</h3>
          <p>{{ r.descripcion }}</p>
          <ol class="pasos">
            <li v-for="id in r.pasos" :key="id">
              <button type="button" @click="abrir(id)"><b>{{ id }}</b> {{ servicioPorId(id)?.nombre }}</button>
            </li>
          </ol>
        </article>
      </div>
    </section>

    <details class="tabla">
      <summary>Comparar los servicios</summary>
      <div class="scroll">
        <table>
          <thead><tr><th>ID</th><th>Servicio</th><th>Línea</th><th>Tipo</th><th>Duración</th><th>Esfuerzo</th></tr></thead>
          <tbody>
            <tr v-for="s in servicios.servicios" :key="s.id">
              <td class="num"><b>{{ s.id }}</b></td>
              <td>{{ s.nombre }}</td>
              <td>{{ s.linea }}</td>
              <td>{{ tipos[s.tipo as keyof typeof tipos] }}</td>
              <td>{{ s.duracion }}</td>
              <td class="num">{{ s.esfuerzo }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>

    <section class="principios" aria-labelledby="prin-t">
      <h2 id="prin-t">Cómo trabajamos</h2>
      <ul><li v-for="x in servicios.principios_servicio" :key="x">{{ x }}</li></ul>
    </section>

    <Teleport to="body">
      <div v-if="actual" class="velo" @click.self="cerrar">
        <div ref="panel" class="drawer" role="dialog" aria-modal="true" :aria-labelledby="'svc-' + actual.id" @keydown="onKey">
          <button ref="cerrarBtn" class="x" type="button" aria-label="Cerrar detalle" @click="cerrar">×</button>
          <p class="cod">{{ actual.id }} · {{ actual.linea }} · {{ tipos[actual.tipo as keyof typeof tipos] }}</p>
          <h2 :id="'svc-' + actual.id">{{ actual.nombre }}</h2>
          <p class="tag">{{ actual.tagline }}</p>
          <p class="desc">{{ actual.descripcion }}</p>
          <p class="para"><strong>Para quién.</strong> {{ actual.para_quien }}</p>
          <div class="meta">
            <span :class="'est-' + actual.estado">{{ estados[actual.estado] }}</span>
            <span>{{ actual.duracion }}</span><span>{{ actual.esfuerzo }}</span>
            <span>{{ horizons[actual.horizonte] }}</span><span>{{ nombreLinea(actual.linea) }}</span>
          </div>

          <section v-if="actual.alcance" class="bloque">
            <h3>Alcance</h3>
            <p class="linea-txt">{{ actual.alcance }}</p>
          </section>

          <section v-if="actual.problemas?.length" class="bloque">
            <h3>Problemas que resuelve</h3>
            <ul><li v-for="x in actual.problemas" :key="x">{{ x }}</li></ul>
          </section>

          <div class="dos">
            <section><h3>Qué incluye</h3><ul><li v-for="x in actual.incluye" :key="x">{{ x }}</li></ul></section>
            <section><h3>Qué recibe</h3><ul><li v-for="x in actual.entregables" :key="x">{{ x }}</li></ul></section>
          </div>

          <section v-if="actual.capacidades?.length" class="bloque">
            <h3>Capacidades requeridas</h3>
            <ul><li v-for="x in actual.capacidades" :key="x">{{ x }}</li></ul>
          </section>

          <section class="bloque">
            <h3>Modalidad y ámbitos de aplicación</h3>
            <p class="linea-txt"><strong>Modalidad.</strong> {{ actual.modalidad }}</p>
            <ul v-if="actual.modalidades && actual.modalidades.length" class="lista-simple">
              <li v-for="m in actual.modalidades" :key="m">{{ m }}</li>
            </ul>
            <ul class="chips">
              <li v-for="id in actual.ambitos" :key="id">
                <a :href="withBase(ambitoPorId(id)?.ruta || '/ambitos/')">{{ nombreAmbito(id) }}</a>
              </li>
            </ul>
          </section>

          <section v-if="actual.tecnologias && actual.tecnologias.length" class="bloque">
            <h3>Tecnologías y plataformas posibles</h3>
            <ul><li v-for="x in actual.tecnologias" :key="x">{{ x }}</li></ul>
            <p v-if="actual.nota_tecnologias" class="nota-tec">{{ actual.nota_tecnologias }}</p>
          </section>

          <section v-if="actual.marcos?.length" class="bloque">
            <h3>Marcos de referencia</h3>
            <ul><li v-for="id in actual.marcos" :key="id">{{ tituloFuente(id) }}</li></ul>
          </section>

          <section v-if="actual.prerrequisitos && actual.prerrequisitos.length" class="pre">
            <h3>Qué necesita de su parte</h3>
            <ul><li v-for="x in actual.prerrequisitos" :key="x">{{ x }}</li></ul>
          </section>
          <p v-if="actual.secciones_norma && actual.secciones_norma.length" class="ref">Base normativa: <SecChips :refs="actual.secciones_norma" /></p>
          <div class="cta">
            <a class="btn btn-rojo" :href="waUrl(mensajeServicio(actual))" target="_blank" rel="noopener">WhatsApp</a>
            <a class="btn btn-azul" :href="tgUrl()" target="_blank" rel="noopener">Telegram</a>
            <a class="btn btn-borde" :href="mailUrl('Consulta ' + actual.id + ' — ' + actual.nombre, mensajeServicio(actual))">Correo</a>
          </div>
          <p class="nota">Mensaje prerrellenado con el código <b>{{ actual.id }}</b>. Puede editarlo antes de enviar.</p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.cat { margin: 22px 0 10px; }
.panel { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; box-shadow: var(--sombra); }
.filtros { display: grid; gap: 14px; padding: 16px 18px; margin-bottom: 16px; }
.buscar, .sel { display: grid; gap: 5px; font-size: 12px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.buscar input, .sel select { font: inherit; font-size: .95rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--texto);
  background: var(--bg); border: 1px solid var(--borde); border-radius: 9px; padding: 9px 12px; width: 100%; }
.tipos { display: flex; flex-wrap: wrap; gap: 7px; }
.tipos button { font: inherit; font-size: .85rem; font-weight: 700; color: var(--texto); background: var(--bg); border: 1px solid var(--borde);
  border-radius: 999px; padding: 6px 12px; cursor: pointer; }
.tipos button:hover { border-color: var(--azul-electrico); }
.tipos button.on { background: var(--azul-bandera); border-color: var(--azul-bandera); color: #fff; }
.ct { opacity: .7; font-variant-numeric: tabular-nums; }
.limpiar { justify-self: start; background: none; border: 0; color: var(--enlace); font: inherit; font-size: .85rem; text-decoration: underline; cursor: pointer; }
.res { margin: 0 0 12px; color: var(--texto-2); font-size: .9rem; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 14px; }
.card { display: flex; flex-direction: column; gap: 7px; text-align: left; font: inherit; color: var(--texto); background: var(--bg-card);
  border: 1px solid var(--borde); border-top: 4px solid var(--borde); border-radius: 15px; padding: 16px 17px; cursor: pointer;
  box-shadow: var(--sombra); transition: transform .18s, border-color .18s; }
.card:hover { transform: translateY(-3px); border-top-color: var(--rojo-bandera); }
.card.dest { border-top-color: var(--rojo-bandera); }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.top .badges { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; }
.cod { font-weight: 800; color: var(--rojo-texto); font-variant-numeric: tabular-nums; }
.badge { font-size: 11px; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; color: var(--texto-2); background: var(--bg-hundido); border-radius: 999px; padding: 3px 8px; }
.badge.est-disponible { color: #0b7a54; background: rgba(14, 159, 110, .14); }
.badge.est-en_preparacion { color: #8a5a00; background: rgba(245, 165, 36, .16); }
.badge.est-a_medida { color: #0b3bbf; background: rgba(43, 107, 255, .14); }
.dark .badge.est-disponible { color: #6ee7b7; }
.dark .badge.est-en_preparacion { color: #fcd34d; }
.dark .badge.est-a_medida { color: #9db9ff; }
.card strong { font-size: 1.05rem; line-height: 1.3; }
.tag { color: var(--texto-2); font-size: .9rem; line-height: 1.45; flex: 1; }
.meta { font-size: .8rem; color: var(--texto-2); }
.ver { margin-top: 6px; font-size: .85rem; font-weight: 800; color: var(--enlace); }
.vacio { padding: 22px; text-align: center; color: var(--texto-2); }
.enlace { background: none; border: 0; color: var(--enlace); font: inherit; text-decoration: underline; cursor: pointer; }
.rutas { margin: 34px 0 10px; }
.rutas h2, .principios h2 { font-size: 1.35rem; margin: 0 0 6px; }
.lead { color: var(--texto-2); margin: 0 0 14px; }
.rg { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); }
.rcard { background: var(--bg-card); border: 1px solid var(--borde); border-left: 5px solid var(--azul-bandera); border-radius: 14px; padding: 16px 18px; }
.rcard h3 { margin: 0 0 6px; font-size: 1.05rem; }
.rcard p { margin: 0 0 10px; color: var(--texto-2); font-size: .92rem; line-height: 1.5; }
.pasos { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.pasos button { width: 100%; text-align: left; font: inherit; font-size: .88rem; color: var(--texto); background: var(--bg); border: 1px solid var(--borde);
  border-radius: 8px; padding: 7px 10px; cursor: pointer; }
.pasos button:hover { border-color: var(--rojo-bandera); }
.pasos b { color: var(--rojo-texto); margin-right: 6px; }
.tabla { margin: 26px 0; border: 1px solid var(--borde); border-radius: 12px; background: var(--bg-card); padding: 10px 14px; }
.tabla summary { cursor: pointer; font-weight: 800; }
.scroll { overflow-x: auto; }
table { border-collapse: collapse; width: 100%; margin-top: 12px; font-size: .9rem; }
th, td { text-align: left; padding: 8px 10px; border-bottom: 1px solid var(--borde); white-space: nowrap; }
th { font-size: 11px; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.principios { margin: 30px 0 0; background: var(--bg-hundido); border-radius: 14px; padding: 18px 20px; }
.principios ul { margin: 8px 0 0; padding-left: 20px; display: grid; gap: 7px; }
.principios li { font-size: .93rem; line-height: 1.5; }
.velo { position: fixed; inset: 0; z-index: 120; background: rgba(4, 10, 30, .58); display: flex; justify-content: flex-end; }
.drawer { width: min(600px, 100%); height: 100%; overflow: auto; background: var(--bg); padding: 26px 26px 46px; box-shadow: -12px 0 40px rgba(0,0,0,.3); animation: entrar .22s ease; }
@keyframes entrar { from { transform: translateX(40px); opacity: .4; } }
.x { position: absolute; top: 14px; right: 16px; width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--borde); background: var(--bg-card);
  color: var(--texto); font-size: 24px; line-height: 1; cursor: pointer; z-index: 2; }
.drawer .cod { margin: 0 0 4px; font-size: 12.5px; letter-spacing: .06em; text-transform: uppercase; }
.drawer h2 { margin: 0 0 8px; font-size: 1.5rem; line-height: 1.15; padding-right: 40px; }
.drawer .tag { font-size: 1rem; color: var(--texto-2); margin: 0 0 12px; }
.desc { font-size: .95rem; line-height: 1.6; }
.para { margin: 0 0 12px; font-size: .93rem; line-height: 1.55; }
.drawer .meta { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; }
.drawer .meta span { font-size: .8rem; background: var(--bg-hundido); border-radius: 999px; padding: 4px 10px; }
.dos { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 14px; }
.dos h3, .pre h3, .bloque h3 { font-size: .8rem; letter-spacing: .05em; text-transform: uppercase; color: var(--rojo-texto); margin: 0 0 6px; }
.dos ul, .pre ul, .bloque ul { margin: 0; padding-left: 18px; display: grid; gap: 5px; }
.dos li, .pre li, .bloque li { font-size: .88rem; line-height: 1.45; }
.bloque { margin-top: 16px; }
.lista-simple { margin: 0 0 10px; padding-left: 18px; display: grid; gap: 5px; }
.lista-simple li { font-size: .88rem; line-height: 1.45; }
.nota-tec { margin: 8px 0 0; font-size: .82rem; line-height: 1.5; color: var(--texto-2); border-left: 3px solid var(--borde); padding-left: 9px; }
.drawer .meta span.est-disponible { color: #0b7a54; background: rgba(14, 159, 110, .14); }
.drawer .meta span.est-en_preparacion { color: #8a5a00; background: rgba(245, 165, 36, .16); }
.drawer .meta span.est-a_medida { color: #0b3bbf; background: rgba(43, 107, 255, .14); }
.dark .drawer .meta span.est-disponible { color: #6ee7b7; }
.dark .drawer .meta span.est-en_preparacion { color: #fcd34d; }
.dark .drawer .meta span.est-a_medida { color: #9db9ff; }
.bloque .chips { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.bloque .chips li { background: var(--bg-hundido); border-radius: 999px; padding: 4px 10px; }
.bloque .chips a { color: var(--texto); text-decoration: none; font-size: .82rem; }
.bloque .chips a:hover { text-decoration: underline; }
.linea-txt { margin: 0 0 8px; font-size: .88rem; line-height: 1.5; }
.pre { margin-top: 16px; }
.ref { margin: 18px 0 14px; font-size: .88rem; color: var(--texto-2); }
.cta { display: flex; flex-wrap: wrap; gap: 8px; }
.btn-borde { background: transparent; color: var(--texto); border: 1px solid var(--borde); }
.nota { margin: 12px 0 0; font-size: .8rem; color: var(--texto-2); }
@media (max-width: 640px) { .dos { grid-template-columns: 1fr; } .drawer { padding: 22px 18px 40px; } }
</style>
