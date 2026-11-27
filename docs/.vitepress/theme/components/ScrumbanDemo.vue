<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import { norma, reducedMotion, serieGraficos } from '../lib/data'

type Card = { id: number; col: number; orden: number; edad: number }
const COLS = ['Backlog', 'Listo', 'En curso', 'Hecho']
const DUR = 3 // pasos que tarda una tarjeta en curso
const CAP_LISTO = 3
const CAP_BACKLOG = 4
const VEL = { lenta: 1400, normal: 800, rapida: 350 } as const

const cards = ref<Card[]>([])
const wip = ref(2)
const vel = ref<keyof typeof VEL>('normal')
const corriendo = ref(false)
const hechas = ref(0)
const estrecho = ref(false)
const quieto = ref(false)
let siguiente = 1
let orden = 0
let timer: ReturnType<typeof setInterval> | null = null

function nueva(col: number) { cards.value.push({ id: siguiente++, col, orden: orden++, edad: 0 }) }
function iniciar() {
  cards.value = []; siguiente = 1; orden = 0; hechas.value = 0
  for (let i = 0; i < CAP_BACKLOG; i++) nueva(0)
  nueva(1)
}
const en = (c: number) => cards.value.filter((x) => x.col === c).sort((a, b) => a.orden - b.orden)

function paso() {
  const mover = (c: Card, col: number) => { c.col = col; c.orden = orden++; c.edad = 0 }
  // 1. terminar trabajo en curso
  for (const c of en(2)) { c.edad++; if (c.edad >= DUR) { mover(c, 3); hechas.value++ } }
  // 2. Hecho conserva las últimas 4
  const h = en(3)
  while (h.length > 4) { const v = h.shift()!; cards.value = cards.value.filter((x) => x.id !== v.id) }
  // 3. tirar de Listo si hay holgura de WIP
  if (en(2).length < wip.value && en(1).length) mover(en(1)[0], 2)
  // 4. tirar de Backlog hacia Listo
  if (en(1).length < CAP_LISTO && en(0).length) mover(en(0)[0], 1)
  // 5. reponer el backlog
  while (en(0).length < CAP_BACKLOG) nueva(0)
}
function parar() { if (timer) { clearInterval(timer); timer = null } corriendo.value = false }
function arrancar() {
  if (quieto.value) return
  if (timer) clearInterval(timer) // un solo bucle
  timer = setInterval(paso, VEL[vel.value])
  corriendo.value = true
}
const alternar = () => (corriendo.value ? parar() : arrancar())
function reiniciar() { parar(); iniciar() }
watch(vel, () => { if (corriendo.value) arrancar() })

function medir() { estrecho.value = window.innerWidth < 640 }
onMounted(() => {
  quieto.value = reducedMotion()
  medir(); window.addEventListener('resize', medir)
})
onBeforeUnmount(() => { parar(); window.removeEventListener('resize', medir) })
iniciar()

// ---- geometría ----
const geo = computed(() => {
  if (!estrecho.value) return { W: 640, H: 252, cw: 152, ch: 40, col: (i: number) => ({ x: 4 + i * 159, y: 0 }), alto: 246 }
  return { W: 360, H: 436, cw: 176, ch: 34, col: (i: number) => ({ x: 4 + (i % 2) * 180, y: Math.floor(i / 2) * 214 }), alto: 206 }
})
const pos = (c: Card) => {
  const g = geo.value, o = g.col(c.col)
  const rank = en(c.col).findIndex((x) => x.id === c.id)
  const paso = g.ch + 6
  return { x: o.x + 8, y: o.y + 38 + rank * paso }
}
const colorDe = (id: number) => serieGraficos[(id - 1) % 8]
const enCurso = computed(() => en(2).length)
const cola = computed(() => en(1).length)
const congestion = computed(() => cola.value >= CAP_LISTO)
</script>

<template>
  <div class="sb">
    <div class="ctrl" role="group" aria-label="Controles de la demostración Scrumban">
      <button class="btn btn-rojo btn-sm" type="button" :disabled="quieto" :aria-pressed="corriendo" @click="alternar">{{ corriendo ? '⏸ Pausa' : '▶ Iniciar' }}</button>
      <button class="btn btn-borde btn-sm" type="button" @click="paso">Un paso</button>
      <button class="btn btn-borde btn-sm" type="button" @click="reiniciar">Reiniciar</button>
      <div class="vel" role="radiogroup" aria-label="Velocidad">
        <button v-for="(_, k) in VEL" :key="k" class="chip" type="button" role="radio" :aria-checked="vel === k" :aria-pressed="vel === k" @click="vel = k as any">{{ k === 'rapida' ? 'Rápida' : k === 'lenta' ? 'Lenta' : 'Normal' }}</button>
      </div>
      <div class="wip" role="group" aria-label="Límite de trabajo en curso (WIP)">
        <span>Límite WIP</span>
        <button class="btn btn-borde btn-sm paso-b" type="button" :disabled="wip <= 1" aria-label="Reducir límite WIP" @click="wip--">−</button>
        <output class="num" aria-live="polite">{{ wip }}</output>
        <button class="btn btn-borde btn-sm paso-b" type="button" :disabled="wip >= 3" aria-label="Aumentar límite WIP" @click="wip++">+</button>
      </div>
    </div>
    <p v-if="quieto" class="nota-pie">Su sistema pide menos movimiento: la animación automática está desactivada. Use «Un paso» para avanzar el tablero.</p>

    <svg :viewBox="`0 0 ${geo.W} ${geo.H}`" class="svg-resp" role="img" aria-labelledby="sb-t sb-d">
      <title id="sb-t">Tablero Scrumban: Backlog, Listo, En curso, Hecho</title>
      <desc id="sb-d">Tablero animado. Límite de trabajo en curso: {{ wip }}. En curso: {{ enCurso }}. En Listo: {{ cola }} de {{ CAP_LISTO }}. Terminadas: {{ hechas }}.</desc>
      <g v-for="(n, i) in COLS" :key="n">
        <rect :x="geo.col(i).x" :y="geo.col(i).y" :width="geo.cw + 16" :height="geo.alto" rx="12" class="col" :class="{ alerta: i === 1 && congestion, curso: i === 2 }" />
        <text :x="geo.col(i).x + 12" :y="geo.col(i).y + 25" class="col-t">{{ n }}<tspan v-if="i === 2" class="lim"> {{ enCurso }}/{{ wip }}</tspan><tspan v-if="i === 1" class="lim"> {{ cola }}/{{ CAP_LISTO }}</tspan><tspan v-if="i === 3" class="lim"> ✔ {{ hechas }}</tspan></text>
        <template v-if="i === 2">
          <rect v-for="s in 3" :key="s" :x="geo.col(i).x + 8" :y="geo.col(i).y + 38 + (s - 1) * (geo.ch + 6)" :width="geo.cw" :height="geo.ch" rx="8" class="slot" :class="{ bloq: s > wip }" />
        </template>
      </g>
      <g v-for="c in cards" :key="c.id" class="tarjeta" :style="{ transform: `translate(${pos(c).x}px, ${pos(c).y}px)` }">
        <rect :width="geo.cw" :height="geo.ch" rx="8" class="t-bg" :class="{ hecha: c.col === 3 }" />
        <rect :width="7" :height="geo.ch" rx="3" :fill="colorDe(c.id)" />
        <text x="18" :y="geo.ch / 2 + 5" class="t-tx">Iniciativa {{ c.id }}</text>
        <text v-if="c.col === 2" :x="geo.cw - 10" :y="geo.ch / 2 + 5" text-anchor="end" class="t-ed">{{ c.edad }}/{{ 3 }}</text>
        <text v-if="c.col === 3" :x="geo.cw - 10" :y="geo.ch / 2 + 6" text-anchor="end" class="t-ok">✔</text>
      </g>
    </svg>

    <div class="lectura" aria-live="polite">
      <span class="badge" :class="congestion ? 'badge-rojo' : 'badge-azul'">{{ congestion ? 'Cola llena en «Listo»: el límite WIP frena el flujo' : 'Flujo sin congestión' }}</span>
      <span class="num"><b>{{ hechas }}</b> terminadas · <b>{{ enCurso }}</b> en curso (límite {{ wip }})</span>
    </div>
    <ul class="beneficios">
      <li v-for="b in norma.scrumban" :key="b">{{ b }}</li>
    </ul>
  </div>
</template>

<style scoped>
.sb { display: grid; gap: 12px; }
.ctrl { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; background: var(--bg-card); border: 1px solid var(--borde); border-radius: 14px; padding: 10px 14px; color: var(--texto); }
.vel { display: inline-flex; gap: 6px; }
.wip { display: inline-flex; gap: 8px; align-items: center; font-weight: 700; font-size: 14px; }
.wip output { min-width: 20px; text-align: center; font-size: 18px; font-weight: 800; color: var(--acento); }
.paso-b { min-width: 36px; padding: 0 10px; font-size: 18px; }
svg { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; padding: 6px; }
.col { fill: var(--bg-hundido); stroke: var(--borde); stroke-width: 1.5; }
.col.alerta { stroke: var(--rojo-bandera); stroke-width: 3; }
.col.curso { stroke: var(--azul-electrico); }
.col-t { font-size: 16px; font-weight: 800; fill: var(--texto); }
.lim { fill: var(--texto-2); font-variant-numeric: tabular-nums; font-size: 14px; }
.slot { fill: none; stroke: var(--azul-electrico); stroke-dasharray: 5 4; stroke-width: 1.5; opacity: 0.6; }
.slot.bloq { stroke: var(--texto-2); opacity: 0.35; fill: repeating-linear-gradient(45deg, transparent, transparent 4px, #0002 4px, #0002 8px); }
.tarjeta { transition: transform 0.6s cubic-bezier(0.3, 0.7, 0.2, 1); }
.t-bg { fill: var(--bg-card); stroke: var(--texto-2); stroke-width: 1.5; }
.t-bg.hecha { fill: color-mix(in srgb, var(--exito) 16%, var(--bg-card)); stroke: var(--exito); }
.t-tx { font-size: 14px; font-weight: 700; fill: var(--texto); }
.t-ed { font-size: 12px; fill: var(--texto-2); font-variant-numeric: tabular-nums; font-weight: 700; }
.t-ok { font-size: 15px; fill: var(--exito-texto); font-weight: 800; }
.lectura { display: flex; flex-wrap: wrap; gap: 10px 18px; align-items: center; font-size: 14.5px; }
.beneficios { margin: 0; padding-left: 20px; font-size: 14.5px; color: var(--texto-2); columns: 2 280px; }
@media (prefers-reduced-motion: reduce) { .tarjeta { transition: none; } }
</style>
