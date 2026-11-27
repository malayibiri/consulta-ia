<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { norma } from '../lib/data'
const props = defineProps<{ compacto?: boolean }>()

const niveles = norma.piramide
const sel = ref(3)
const verEjemplos = ref(true)
const refs = ref<SVGGElement[]>([])
const actual = computed(() => niveles.find((n) => n.n === sel.value)!)

const colores = ['#5a6478', '#6b7690', '#2B6BFF', '#5B5BE0', '#8A4FB8', '#B03A8A', '#CF142B']
const W = 520, TOP = 150, H = 58, GAP = 4
const total = 7 * H + 6 * GAP
const ancho = (y: number) => TOP + (W - TOP) * (y / total)
const bandas = niveles.map((n) => {
  const i = 7 - n.n // 0 = arriba
  const y = i * (H + GAP)
  const w1 = ancho(y), w2 = ancho(y + H), c = W / 2
  return {
    ...n, y,
    pts: `${c - w1 / 2},${y} ${c + w1 / 2},${y} ${c + w2 / 2},${y + H} ${c - w2 / 2},${y + H}`,
    color: colores[n.n - 1]
  }
})
const orden = [...bandas].reverse() // IA5 primero (arriba)

async function ir(n: number) {
  sel.value = Math.max(1, Math.min(7, n))
  await nextTick()
  refs.value.find((g) => g?.dataset.n === String(sel.value))?.focus()
}
function tecla(e: KeyboardEvent) {
  const k = e.key
  if (k === 'ArrowUp' || k === 'ArrowRight') { e.preventDefault(); ir(sel.value + 1) }
  else if (k === 'ArrowDown' || k === 'ArrowLeft') { e.preventDefault(); ir(sel.value - 1) }
  else if (k === 'Home') { e.preventDefault(); ir(7) }
  else if (k === 'End') { e.preventDefault(); ir(1) }
}
</script>

<template>
  <div class="piramide">
    <div class="izq">
      <svg :viewBox="`0 0 ${W} ${total}`" class="svg-resp" role="radiogroup" aria-label="Pirámide Funcional de IA, 7 niveles. Use las flechas para cambiar de nivel." @keydown="tecla">
        <title>Pirámide Funcional de IA: 7 niveles</title>
        <desc>De abajo hacia arriba: Pre-IA 1 Principiantes, Pre-IA 2 Observadores, IA 1 Conversadores, IA 2 Pensadores, IA 3 Hacedores, IA 4 Creadores, IA 5 Líderes.</desc>
        <g v-for="b in orden" :key="b.n" :ref="(el) => { if (el) refs[b.n] = el as SVGGElement }" :data-n="b.n" class="banda-g" :class="{ on: sel === b.n }"
          role="radio" :aria-checked="sel === b.n" :aria-label="`${b.codigo}: ${b.nombre}`" :tabindex="sel === b.n ? 0 : -1" @click="sel = b.n" @focus="sel = b.n">
          <polygon :points="b.pts" :fill="b.color" />
          <text :x="W / 2" :y="b.y + H / 2 - 4" class="t1" text-anchor="middle">{{ b.codigo }}</text>
          <text :x="W / 2" :y="b.y + H / 2 + 16" class="t2" text-anchor="middle">{{ b.nombre }}</text>
        </g>
      </svg>
      <p class="leyenda">
        <span><i style="background:#6b7690" /> Pre-IA: punto de partida</span>
        <span><i style="background:#2B6BFF" /> → <i style="background:#CF142B" /> IA 1 a IA 5</span>
      </p>
    </div>

    <div class="der" aria-live="polite">
      <div class="det">
        <div class="cab">
          <span class="badge" :style="{ background: bandas.find((x) => x.n === sel)!.color, color: '#fff', borderColor: 'transparent' }">{{ actual.codigo }}</span>
          <span v-if="actual.fase" class="badge badge-rojo">{{ actual.fase }}</span>
        </div>
        <h3>{{ actual.nombre }}</h3>
        <p>{{ actual.desc }}</p>
        <template v-if="!compacto">
          <label class="toggle"><input v-model="verEjemplos" type="checkbox" /> Mostrar ejemplos en OACE y territorios</label>
          <div v-if="verEjemplos">
            <ul v-if="actual.ejemplos.length" class="ej">
              <li v-for="e in actual.ejemplos" :key="e">{{ e }}</li>
            </ul>
            <p v-else class="nota-pie">La norma no da ejemplos para este nivel: es el punto de partida que se mide en el diagnóstico.</p>
          </div>
        </template>
        <p class="sec-ref">Fuente: <SecChips :refs="actual.sec" /></p>
        <p v-if="compacto"><a class="btn btn-claro btn-sm" :href="withBase('/resolucion/piramide-ia.html')">Explorar la pirámide completa</a></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.piramide { display: grid; gap: 28px; align-items: start; }
@media (min-width: 900px) { .piramide { grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); } }
.banda-g { cursor: pointer; outline: none; }
.banda-g polygon { transition: filter 0.2s, opacity 0.2s, stroke-width 0.2s; stroke: transparent; stroke-width: 0; opacity: 0.88; }
.banda-g:hover polygon { opacity: 1; filter: brightness(1.12); }
.banda-g.on polygon { opacity: 1; stroke: #fff; stroke-width: 4; }
.dark .banda-g.on polygon { stroke: #fff; }
.banda-g:focus-visible polygon { stroke: var(--foco); stroke-width: 5; opacity: 1; }
.t1 { fill: #fff; font-weight: 800; font-size: 17px; pointer-events: none; font-variant-numeric: tabular-nums; }
.t2 { fill: #fff; font-weight: 600; font-size: 14.5px; pointer-events: none; }
.leyenda { display: flex; flex-wrap: wrap; gap: 6px 20px; font-size: 13px; color: var(--texto-2); margin: 10px 0 0; }
.leyenda i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -1px; }
.det { background: var(--bg-card); border: 1px solid var(--borde); border-top: 6px solid var(--rojo-bandera); border-radius: 18px; padding: 22px; box-shadow: var(--sombra); color: var(--texto); }
.cab { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
h3 { margin: 4px 0 8px; font-size: 1.6rem; color: var(--texto); }
p { margin: 0 0 12px; line-height: 1.6; }
.toggle { display: flex; gap: 8px; align-items: center; font-weight: 700; font-size: 14.5px; margin: 14px 0 8px; cursor: pointer; }
.toggle input { width: 20px; height: 20px; accent-color: var(--rojo-bandera); }
.ej { margin: 0 0 12px; padding-left: 20px; }
.ej li { margin: 4px 0; }
.sec-ref { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 14px; }
</style>
