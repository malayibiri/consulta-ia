<script setup lang="ts">
import { ref, computed } from 'vue'
import { norma } from '../lib/data'

const lanes = [
  { id: 'h', nombre: 'Horizontes', sec: '§9.2', items: norma.horizontes, color: '#2B6BFF', txt: '#fff', cod: (i: any) => i.id },
  { id: 'f', nombre: 'Fases de la estrategia de IA', sec: '§8.3', items: norma.fases, color: '#F5A524', txt: '#1b1300', cod: (i: any) => 'F' + i.id.slice(1) },
  { id: 'c', nombre: 'Capas de la estrategia de IA', sec: '§8.4', items: norma.capas, color: '#7C4DFF', txt: '#fff', cod: (i: any) => i.id }
]
const mostrar = ref<Record<string, boolean>>({ h: true, f: true, c: true, hitos: true })
const sel = ref<string | null>(null)

const W = 600, PAD = 14, AX = 40
const yw = (W - PAD * 2) / 5
const x = (a: number) => PAD + (a - 2026) * yw

const layout = computed(() => {
  let y = AX + 8
  const res: any[] = []
  for (const l of lanes) {
    if (!mostrar.value[l.id]) continue
    // asignación de sub-filas
    const filas: number[] = []
    const items = l.items.map((it: any) => {
      const ini = it.desde, fin = it.hasta + 1
      let r = filas.findIndex((f) => f <= ini)
      if (r < 0) { r = filas.length; filas.push(fin) } else filas[r] = fin
      return { it, r, x: x(ini), w: (fin - ini) * yw }
    })
    res.push({ ...l, y, items, h: 22 + filas.length * 36 })
    y += 22 + filas.length * 36 + 12
  }
  return { lanes: res, H: y + (mostrar.value.hitos ? 44 : 6) }
})
const hitosX = norma.hitos.map((h) => ({ ...h, x: x(h.fecha) }))
const corto = (h: { id: string }) => (h.id === 'vigencia' ? '24/11/2026' : '≈11/2027')
const visibles = computed(() => layout.value.lanes)
</script>

<template>
  <div class="lt">
    <fieldset class="ctrl">
      <legend>Mostrar en la línea de tiempo</legend>
      <label v-for="l in lanes" :key="l.id"><input v-model="mostrar[l.id]" type="checkbox" /> {{ l.nombre }}</label>
      <label><input v-model="mostrar.hitos" type="checkbox" /> Hitos normativos</label>
    </fieldset>

    <svg :viewBox="`0 0 ${W} ${layout.H}`" class="svg-resp" role="img" aria-labelledby="lt-t lt-d">
      <title id="lt-t">Línea de tiempo 2026–2030</title>
      <desc id="lt-d">Horizontes 1 (2026–2027), 2 (2028) y 3 (2029–2030); fases 1 a 3; capas 1 a 3; vigencia el 24/11/2026 y evaluación de la Secretaría hacia noviembre de 2027.</desc>
      <g>
        <rect v-for="a in 5" :key="a" :x="x(2025 + a)" y="0" :width="yw" :height="layout.H" :class="a % 2 ? 'banda-a' : 'banda-b'" />
        <text v-for="a in 5" :key="'t' + a" :x="x(2025 + a) + yw / 2" y="26" text-anchor="middle" class="anio num">{{ 2025 + a }}</text>
        <line :x1="PAD" :x2="W - PAD" :y1="AX" :y2="AX" class="eje" />
      </g>
      <g v-for="l in layout.lanes" :key="l.id">
        <text :x="PAD + 2" :y="l.y + 14" class="lane-t">{{ l.nombre }} <tspan class="lane-s">{{ l.sec }}</tspan></text>
        <g v-for="b in l.items" :key="b.it.id" class="barra" :class="{ on: sel === b.it.id }" role="button" tabindex="0" :aria-pressed="sel === b.it.id"
          :aria-label="`${b.it.nombre}: ${b.it.titulo}, ${b.it.desde}${b.it.hasta !== b.it.desde ? '–' + b.it.hasta : ''}`"
          @click="sel = sel === b.it.id ? null : b.it.id" @keydown.enter.prevent="sel = sel === b.it.id ? null : b.it.id" @keydown.space.prevent="sel = sel === b.it.id ? null : b.it.id">
          <rect :x="b.x + 2" :y="l.y + 22 + b.r * 36" :width="b.w - 4" height="30" rx="8" :fill="l.color" />
          <text :x="b.x + b.w / 2" :y="l.y + 22 + b.r * 36 + 20" text-anchor="middle" class="bar-t" :fill="l.txt">{{ l.cod(b.it) }} · {{ b.it.desde }}{{ b.it.hasta !== b.it.desde ? '–' + String(b.it.hasta).slice(2) : '' }}</text>
        </g>
      </g>
      <g v-if="mostrar.hitos">
        <g v-for="h in hitosX" :key="h.id" class="hito">
          <line :x1="h.x" :x2="h.x" :y1="AX" :y2="layout.H - 30" />
          <polygon :points="`${h.x},${layout.H - 30} ${h.x + 8},${layout.H - 22} ${h.x},${layout.H - 14} ${h.x - 8},${layout.H - 22}`" />
          <text :x="h.id === 'vigencia' ? h.x - 12 : h.x + 12" :y="layout.H - 17" :text-anchor="h.id === 'vigencia' ? 'end' : 'start'" class="hito-t">{{ corto(h) }}</text>
        </g>
      </g>
    </svg>

    <div class="leyenda">
      <div v-for="l in visibles" :key="l.id" class="lg">
        <h4 :style="{ borderColor: l.color }">{{ l.nombre }} <SecChips :refs="l.sec" /></h4>
        <ul>
          <li v-for="b in l.items" :key="b.it.id" :class="{ on: sel === b.it.id }">
            <strong>{{ l.cod(b.it) }}</strong> <span class="num">({{ b.it.desde }}{{ b.it.hasta !== b.it.desde ? '–' + b.it.hasta : '' }})</span> {{ b.it.titulo }}.
            <span class="txt">{{ b.it.objetivo || b.it.texto }}</span>
          </li>
        </ul>
      </div>
      <div v-if="mostrar.hitos" class="lg">
        <h4 style="border-color: var(--rojo-bandera)">Hitos normativos</h4>
        <ul>
          <li v-for="h in norma.hitos" :key="h.id"><strong>{{ h.etiqueta }}.</strong> <span class="txt">{{ h.texto }}</span></li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lt { display: grid; gap: 14px; }
.ctrl { display: flex; flex-wrap: wrap; gap: 8px 22px; border: 1px solid var(--borde); border-radius: 14px; padding: 10px 16px; background: var(--bg-card); color: var(--texto); }
.ctrl legend { font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; color: var(--texto-2); padding: 0 6px; }
.ctrl label { display: inline-flex; gap: 8px; align-items: center; font-weight: 700; font-size: 14.5px; min-height: 32px; cursor: pointer; }
.ctrl input { width: 20px; height: 20px; accent-color: var(--rojo-bandera); }
svg { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; }
.banda-a { fill: transparent; } .banda-b { fill: color-mix(in srgb, var(--azul-bandera) 7%, transparent); }
.anio { font-size: 16px; font-weight: 800; fill: var(--texto); }
.eje { stroke: var(--texto-2); stroke-width: 1.5; }
.lane-t { font-size: 14.5px; font-weight: 800; fill: var(--texto); } .lane-s { fill: var(--texto-2); font-weight: 600; }
.barra { cursor: pointer; outline: none; } .barra rect { stroke: transparent; stroke-width: 3; transition: filter 0.15s; }
.barra:hover rect { filter: brightness(1.12); } .barra.on rect { stroke: var(--texto); } .barra:focus-visible rect { stroke: var(--foco); stroke-width: 4; }
.bar-t { font-size: 14px; font-weight: 800; pointer-events: none; font-variant-numeric: tabular-nums; }
.hito line { stroke: var(--rojo-bandera); stroke-width: 2.5; stroke-dasharray: 5 4; } .hito polygon { fill: var(--rojo-bandera); stroke: var(--bg-card); stroke-width: 2; }
.hito-t { font-size: 14px; font-weight: 800; fill: var(--rojo-texto); font-variant-numeric: tabular-nums; }
.leyenda { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
.lg h4 { margin: 0 0 8px; padding-left: 10px; border-left: 6px solid; font-size: 15px; display: flex; flex-wrap: wrap; gap: 6px 10px; align-items: center; color: var(--texto); }
.lg ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.lg li { padding: 8px 10px; border-radius: 10px; background: var(--bg-card); border: 1px solid var(--borde); font-size: 14px; line-height: 1.45; color: var(--texto); margin: 0; }
.lg li.on { border-color: var(--rojo-bandera); box-shadow: 0 0 0 2px var(--rojo-bandera); }
.txt { color: var(--texto-2); display: block; }
</style>
