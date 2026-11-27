<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { withBase } from 'vitepress'
import { norma, servicioPorId, copiar } from '../lib/data'

const dims = norma.dimensiones
const N = dims.length
const INI = () => dims.map(() => 2)
const META = () => [...norma.metaPreset]
const KEY = 'consulta-ia:radar:v1'

const v = ref<number[]>(INI())
const meta = ref<number[]>(META())
const verMeta = ref(false)
const msg = ref('')
let msgT: any

onMounted(() => {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return
    const d = JSON.parse(raw)
    const ok = (a: any) => Array.isArray(a) && a.length === N && a.every((x) => Number.isInteger(x) && x >= 0 && x <= 5)
    if (ok(d.v)) v.value = d.v
    if (ok(d.meta)) meta.value = d.meta
    verMeta.value = !!d.verMeta
  } catch { /* sin almacenamiento: se usa el estado inicial */ }
})
watch([v, meta, verMeta], () => {
  try { localStorage.setItem(KEY, JSON.stringify({ v: v.value, meta: meta.value, verMeta: verMeta.value })) } catch { /* ignorar */ }
}, { deep: true })

const indice = (a: number[]) => Math.round((a.reduce((s, x) => s + x, 0) / (N * 5)) * 100)
const banda = (i: number) => (i < 30 ? norma.bandas[0] : i < 60 ? norma.bandas[1] : i <= 85 ? norma.bandas[2] : norma.bandas[3])
const idx = computed(() => indice(v.value))
const idxMeta = computed(() => indice(meta.value))
const bd = computed(() => banda(idx.value))
const promDatos = computed(() => norma.datosDims.reduce((s, n) => s + v.value[n - 1], 0) / norma.datosDims.length)
const datosBajo = computed(() => promDatos.value < 3)
const s1 = servicioPorId('S1')
const s3 = servicioPorId('S3')

// ---- geometría ----
const W = 620, H = 580, cx = W / 2, cy = 290, R = 150
const ang = (i: number) => ((-90 + (i * 360) / N) * Math.PI) / 180
const pt = (i: number, val: number, r = R) => [cx + Math.cos(ang(i)) * (val / 5) * r, cy + Math.sin(ang(i)) * (val / 5) * r]
const poly = (a: number[]) => a.map((x, i) => pt(i, x).map((n) => n.toFixed(1)).join(',')).join(' ')
const anillos = [1, 2, 3, 4, 5].map((k) => Array.from({ length: N }, (_, i) => pt(i, k).map((n) => n.toFixed(1)).join(',')).join(' '))
function partir(t: string): string[] {
  const w = t.split(' ')
  if (t.length <= 13 || w.length < 2) return [t]
  let mejor = 1, dif = 99
  for (let k = 1; k < w.length; k++) {
    const d = Math.abs(w.slice(0, k).join(' ').length - w.slice(k).join(' ').length)
    if (d < dif) { dif = d; mejor = k }
  }
  return [w.slice(0, mejor).join(' '), w.slice(mejor).join(' ')]
}
const etiquetas = computed(() =>
  dims.map((d, i) => {
    const c = Math.cos(ang(i)), s = Math.sin(ang(i))
    const lineas = partir(d.corto)
    const total = lineas.length + 1
    const x = cx + c * (R + 24), y0 = cy + s * (R + 24)
    const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'
    const top = s < -0.5 ? y0 - (total - 1) * 17 : s > 0.5 ? y0 + 6 : y0 - ((total - 1) * 17) / 2
    return { n: d.n, x, top, anchor, lineas, valor: v.value[i] }
  })
)

// ---- acciones ----
function aviso(t: string) { msg.value = t; clearTimeout(msgT); msgT = setTimeout(() => (msg.value = ''), 2500) }
function reiniciar() { v.value = INI(); meta.value = META(); verMeta.value = false; aviso('Autoevaluación reiniciada.') }
function presetMeta() { meta.value = META(); aviso('Meta 2027 restablecida (4 en dimensiones de datos).') }
function datos() {
  return {
    fuente: 'Consulta IA · Autoevaluación de madurez (Resolución 24/2026, §4.3.6). Referencial: no sustituye el diagnóstico.',
    fecha: new Date().toISOString(),
    indice_madurez: idx.value,
    banda: bd.value.nombre,
    indice_meta_2027: verMeta.value ? idxMeta.value : undefined,
    dimensiones: dims.map((d, i) => ({ n: d.n, nombre: d.nombre, valor: v.value[i], ...(verMeta.value ? { meta: meta.value[i] } : {}) }))
  }
}
function exportar() {
  const blob = new Blob([JSON.stringify(datos(), null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'autoevaluacion-madurez.json'
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  aviso('Archivo descargado.')
}
async function copiarResumen() {
  const l = [`Autoevaluación de madurez (Resolución 24/2026, §4.3.6)`, `Índice de madurez: ${idx.value}/100 — ${bd.value.nombre}`]
  if (verMeta.value) l.push(`Meta 2027: ${idxMeta.value}/100`)
  dims.forEach((d, i) => l.push(`${d.n}. ${d.nombre}: ${v.value[i]}/5` + (verMeta.value ? ` (meta ${meta.value[i]})` : '')))
  aviso((await copiar(l.join('\n'))) ? '¡Resumen copiado!' : 'No se pudo copiar.')
}
const setV = (i: number, e: Event) => { v.value[i] = Number((e.target as HTMLInputElement).value) }
const setM = (i: number, e: Event) => { meta.value[i] = Number((e.target as HTMLInputElement).value) }
</script>

<template>
  <div class="radar">
    <div class="vista">
      <svg :viewBox="`0 0 ${W} ${H}`" class="svg-resp" role="img" aria-labelledby="rd-t rd-d">
        <title id="rd-t">Radar de madurez: 10 dimensiones, escala 0 a 5</title>
        <desc id="rd-d">Índice de madurez {{ idx }} de 100, nivel {{ bd.nombre }}. {{ dims.map((d, i) => `${d.nombre}: ${v[i]}`).join('; ') }}.</desc>
        <polygon v-for="(r, k) in anillos" :key="k" :points="r" class="anillo" :class="{ ext: k === 4 }" />
        <line v-for="(_, i) in dims" :key="'e' + i" :x1="cx" :y1="cy" :x2="pt(i, 5)[0]" :y2="pt(i, 5)[1]" class="eje" />
        <text :x="cx + 6" :y="cy - (R / 5) * 5 - 4" class="esc">5</text>
        <text :x="cx + 6" :y="cy - (R / 5) * 3 - 4" class="esc">3</text>
        <text :x="cx + 6" :y="cy - (R / 5) * 1 - 4" class="esc">1</text>
        <polygon v-if="verMeta" :points="poly(meta)" class="p-meta" />
        <polygon :points="poly(v)" class="p-val" />
        <circle v-for="(x, i) in v" :key="'c' + i" :cx="pt(i, x)[0]" :cy="pt(i, x)[1]" r="5" class="punto" />
        <g v-for="e in etiquetas" :key="e.n">
          <text :x="e.x" :y="e.top" :text-anchor="e.anchor" class="lab">
            <tspan v-for="(l, k) in e.lineas" :key="k" :x="e.x" :dy="k ? 17 : 0">{{ l }}</tspan>
            <tspan :x="e.x" dy="17" class="val">{{ e.valor }}/5</tspan>
          </text>
        </g>
      </svg>
      <div class="leyenda">
        <span><i class="l-val" /> Su entidad hoy</span>
        <span v-if="verMeta"><i class="l-meta" /> Meta 2027</span>
        <span class="nota-pie">Anillos = niveles 1 a 5</span>
      </div>
    </div>

    <div class="control">
      <div class="indice" :class="'b-' + bd.id" aria-live="polite">
        <div class="ind-num"><span class="num">{{ idx }}</span><small>/100</small></div>
        <div class="ind-txt">
          <strong>Índice de madurez: {{ bd.nombre }}</strong>
          <span>{{ bd.texto }}</span>
          <span v-if="verMeta" class="meta-ind num">Meta 2027: {{ idxMeta }}/100 ({{ banda(idxMeta).nombre }})</span>
        </div>
      </div>
      <div class="barra" aria-hidden="true">
        <i v-for="b in norma.bandas" :key="b.id" :style="{ flex: b.max - b.min }" :class="'s-' + b.id"><em>{{ b.nombre }}</em></i>
        <b :style="{ left: idx + '%' }" />
      </div>

      <div class="acciones">
        <label class="toggle"><input v-model="verMeta" type="checkbox" /> Comparar con meta 2027</label>
        <button v-if="verMeta" class="btn btn-borde btn-sm" type="button" @click="presetMeta">Preset: 4 en datos</button>
      </div>

      <div class="sliders scroll-marca" role="group" aria-label="Autoevaluación: 10 dimensiones, de 0 a 5">
        <div v-for="(d, i) in dims" :key="d.n" class="fila">
          <label :for="`rd-${d.n}`" class="et"><span class="num n">{{ d.n }}</span> {{ d.nombre }}</label>
          <input :id="`rd-${d.n}`" type="range" min="0" max="5" step="1" :value="v[i]" :aria-valuetext="`${v[i]} de 5`" :title="d.def" @input="setV(i, $event)" />
          <output class="num" :for="`rd-${d.n}`">{{ v[i] }}</output>
          <template v-if="verMeta">
            <label :for="`rm-${d.n}`" class="et meta-et">Meta {{ d.n }}</label>
            <input :id="`rm-${d.n}`" class="rng-meta" type="range" min="0" max="5" step="1" :value="meta[i]" :aria-valuetext="`meta ${meta[i]} de 5`" @input="setM(i, $event)" />
            <output class="num" :for="`rm-${d.n}`">{{ meta[i] }}</output>
          </template>
        </div>
      </div>

      <div class="botones">
        <button class="btn btn-borde btn-sm" type="button" @click="reiniciar">Reiniciar</button>
        <button class="btn btn-azul btn-sm" type="button" @click="exportar">Exportar JSON</button>
        <button class="btn btn-azul btn-sm" type="button" @click="copiarResumen">Copiar resumen</button>
        <span class="msg" role="status" aria-live="polite">{{ msg }}</span>
      </div>
      <p class="nota-pie">Sus respuestas se guardan solo en este navegador. Es una referencia: el diagnóstico con evidencia lo hace el servicio S1 o S2.</p>

      <div class="cta" :class="{ alerta: datosBajo }">
        <template v-if="datosBajo && s1">
          <strong>¿Resultado bajo en datos?</strong>
          <span>Su promedio en las dimensiones de datos es {{ promDatos.toFixed(1) }} de 5. Empiece por el diagnóstico {{ s1.id }}: {{ s1.nombre }}.</span>
          <a class="btn btn-rojo btn-sm" :href="withBase('/servicios.html#S1')">Ver servicio S1</a>
        </template>
        <template v-else-if="s3">
          <strong>Buena base en datos.</strong>
          <span>El siguiente paso es la {{ s3.nombre }} ({{ s3.id }}).</span>
          <a class="btn btn-azul btn-sm" :href="withBase('/servicios.html#S3')">Ver servicio S3</a>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.radar { display: grid; gap: 24px; align-items: start; }
@media (min-width: 1000px) { .radar { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } .vista { position: sticky; top: calc(var(--vp-nav-height) + 16px); } }
.vista, .control { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 18px; padding: 16px; box-shadow: var(--sombra); }
.anillo { fill: none; stroke: var(--borde); stroke-width: 1; }
.anillo.ext { stroke: var(--texto-2); stroke-width: 1.5; }
.eje { stroke: var(--borde); stroke-width: 1; }
.esc { font-size: 12px; fill: var(--texto-2); }
.p-val { fill: color-mix(in srgb, var(--azul-electrico) 38%, transparent); stroke: var(--azul-electrico); stroke-width: 3; stroke-linejoin: round; }
.p-meta { fill: color-mix(in srgb, var(--rojo-bandera) 14%, transparent); stroke: var(--rojo-bandera); stroke-width: 2.5; stroke-dasharray: 8 6; stroke-linejoin: round; }
.dark .p-meta { stroke: var(--rojo-vivo); }
.punto { fill: var(--azul-electrico); stroke: var(--bg-card); stroke-width: 2; }
.lab { font-size: 16px; font-weight: 700; fill: var(--texto); }
.val { fill: var(--acento); font-weight: 800; font-variant-numeric: tabular-nums; }
.leyenda { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 13.5px; align-items: center; margin-top: 4px; }
.leyenda i { display: inline-block; width: 22px; height: 10px; border-radius: 3px; vertical-align: middle; margin-right: 6px; }
.l-val { background: var(--azul-electrico); }
.l-meta { background: repeating-linear-gradient(90deg, var(--rojo-bandera) 0 6px, transparent 6px 9px); height: 4px !important; }
.indice { display: flex; gap: 16px; align-items: center; padding: 14px 16px; border-radius: 14px; border-left: 8px solid var(--azul-electrico); background: var(--bg-hundido); }
.ind-num { font-weight: 800; line-height: 1; color: var(--acento); white-space: nowrap; }
.ind-num .num { font-size: 3.2rem; } .ind-num small { font-size: 1.1rem; color: var(--texto-2); margin-left: 2px; }
.ind-txt { display: flex; flex-direction: column; gap: 2px; font-size: 14.5px; }
.ind-txt strong { font-size: 1.05rem; }
.meta-ind { color: var(--rojo-texto); font-weight: 700; }
.b-inicial { border-left-color: var(--rojo-bandera); } .b-desarrollo { border-left-color: var(--aviso); } .b-avanzado { border-left-color: var(--azul-electrico); } .b-maduro { border-left-color: var(--exito); }
.barra { position: relative; display: flex; height: 22px; border-radius: 6px; margin: 12px 0 6px; overflow: visible; }
.barra i { display: block; position: relative; font-style: normal; }
.barra i em { position: absolute; top: 24px; left: 0; font-style: normal; font-size: 11px; color: var(--texto-2); white-space: nowrap; }
.barra i:first-child { border-radius: 6px 0 0 6px; } .barra i:nth-child(4) { border-radius: 0 6px 6px 0; }
.s-inicial { background: #cf142b; } .s-desarrollo { background: #f5a524; } .s-avanzado { background: #2b6bff; } .s-maduro { background: #0e9f6e; }
.barra b { position: absolute; top: -5px; width: 4px; height: 32px; margin-left: -2px; background: var(--texto); border-radius: 2px; box-shadow: 0 0 0 2px var(--bg-card); transition: left 0.2s; }
.acciones { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; margin: 34px 0 10px; }
.toggle { display: inline-flex; gap: 8px; align-items: center; font-weight: 700; cursor: pointer; min-height: 36px; }
.toggle input { width: 20px; height: 20px; accent-color: var(--rojo-bandera); }
.sliders { display: grid; gap: 8px; max-height: 440px; overflow-y: auto; padding: 4px 8px 4px 2px; border-top: 1px solid var(--borde); border-bottom: 1px solid var(--borde); }
.fila { display: grid; grid-template-columns: 1fr minmax(110px, 150px) 24px; gap: 4px 10px; align-items: center; padding: 6px 0; }
.et { font-size: 14px; font-weight: 600; line-height: 1.25; }
.et .n { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--azul-bandera); color: #fff; font-size: 12px; font-weight: 800; margin-right: 4px; }
.meta-et { color: var(--rojo-texto); font-size: 13px; padding-left: 28px; }
output { font-weight: 800; text-align: right; font-size: 15px; }
input[type='range'] { width: 100%; accent-color: var(--azul-electrico); height: 28px; cursor: pointer; }
.rng-meta { accent-color: var(--rojo-bandera); }
.botones { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 14px 0 6px; }
.msg { font-size: 14px; font-weight: 700; color: var(--exito-texto); min-height: 20px; }
.cta { display: grid; gap: 6px; justify-items: start; margin-top: 14px; padding: 16px; border-radius: 14px; background: var(--bg-hundido); border: 1px solid var(--borde); font-size: 14.5px; }
.cta.alerta { border-color: var(--rojo-bandera); border-width: 2px; background: color-mix(in srgb, var(--rojo-bandera) 8%, var(--bg-card)); }
p { margin: 10px 0 0; }
@media (max-width: 520px) { .fila { grid-template-columns: 1fr 24px; } .fila input[type='range'] { grid-column: 1 / -1; grid-row: 2; } .fila .et { grid-column: 1; } .fila output { grid-column: 2; grid-row: 1; } .meta-et { grid-row: 3; } .rng-meta { grid-row: 4; } .fila output:last-child { grid-row: 3; } }
</style>
