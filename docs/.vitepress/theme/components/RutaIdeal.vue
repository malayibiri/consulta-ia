<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { norma, reducedMotion } from '../lib/data'
const etapas = norma.etapas
const sel = ref(0)
const visible = ref(false)
const raiz = ref<HTMLElement>()
const tabs = ref<HTMLButtonElement[]>([])
let io: IntersectionObserver | undefined
onMounted(() => {
  if (reducedMotion() || !('IntersectionObserver' in window)) { visible.value = true; return }
  io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { visible.value = true; io?.disconnect() } }, { threshold: 0.3 })
  if (raiz.value) io.observe(raiz.value)
})
onBeforeUnmount(() => io?.disconnect())
async function tecla(e: KeyboardEvent) {
  let n = sel.value
  if (e.key === 'ArrowRight') n = (n + 1) % etapas.length
  else if (e.key === 'ArrowLeft') n = (n + etapas.length - 1) % etapas.length
  else if (e.key === 'Home') n = 0
  else if (e.key === 'End') n = etapas.length - 1
  else return
  e.preventDefault()
  sel.value = n
  await nextTick()
  tabs.value[n]?.focus()
}
</script>
<template>
  <div ref="raiz" class="ruta" :class="{ vis: visible }">
    <div class="fila" role="tablist" aria-label="Las 4 etapas de la metodología (modelo IDEAL)" @keydown="tecla">
      <svg class="conect" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true">
        <line v-for="i in 3" :key="i" :x1="(i - 1) * 100 + 14" y1="28" :x2="i * 100 - 14" y2="28" pathLength="1" />
      </svg>
      <button v-for="(e, i) in etapas" :id="`tab-etapa-${e.n}`" :key="e.n" :ref="(el) => { if (el) tabs[i] = el as HTMLButtonElement }" role="tab" class="paso"
        :class="{ on: sel === i, hecho: i < sel }" :aria-selected="sel === i" :aria-controls="`panel-etapa`" :tabindex="sel === i ? 0 : -1" @click="sel = i">
        <span class="nodo num">{{ e.n }}</span>
        <span class="nom">{{ e.nombre }}</span>
        <span class="sec">{{ e.sec }}</span>
      </button>
    </div>
    <div id="panel-etapa" class="detalle" role="tabpanel" :aria-labelledby="`tab-etapa-${etapas[sel].n}`" tabindex="0">
      <h3>Etapa {{ etapas[sel].n }}: {{ etapas[sel].nombre }} <SecChips :refs="etapas[sel].sec" /></h3>
      <p class="obj"><strong>Objetivo.</strong> {{ etapas[sel].objetivo }}</p>
      <div class="es">
        <div><h4>Entradas</h4><ul><li v-for="x in etapas[sel].entradas" :key="x">{{ x }}</li></ul></div>
        <div><h4>Salidas</h4><ul><li v-for="x in etapas[sel].salidas" :key="x">{{ x }}</li></ul></div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.fila { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; margin-bottom: 18px; }
.conect { position: absolute; left: 12.5%; width: 75%; top: 0; height: 56px; pointer-events: none; overflow: visible; }
.conect line { stroke: var(--borde); stroke-width: 4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
.ruta .conect line { stroke: var(--azul-electrico); stroke-dasharray: 1; stroke-dashoffset: 1; }
.ruta.vis .conect line { stroke-dashoffset: 0; transition: stroke-dashoffset 0.7s ease; }
.ruta.vis .conect line:nth-child(2) { transition-delay: 0.25s; }
.ruta.vis .conect line:nth-child(3) { transition-delay: 0.5s; }
.paso { display: flex; flex-direction: column; align-items: center; gap: 6px; background: none; border: 0; cursor: pointer; padding: 0 2px 8px; color: var(--texto); font-family: inherit; text-align: center; position: relative; }
.nodo { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; font-size: 22px; font-weight: 800; background: var(--bg-card); border: 4px solid var(--azul-electrico); color: var(--acento); transition: all 0.2s; position: relative; z-index: 1; }
.paso:hover .nodo { transform: scale(1.06); }
.paso.hecho .nodo { background: var(--azul-bandera); border-color: var(--azul-bandera); color: #fff; }
.dark .paso.hecho .nodo { background: var(--azul-electrico); border-color: var(--azul-electrico); }
.paso.on .nodo { background: var(--rojo-bandera); border-color: var(--rojo-bandera); color: #fff; box-shadow: 0 0 0 6px color-mix(in srgb, var(--rojo-bandera) 25%, transparent); }
.nom { font-weight: 800; font-size: 14.5px; line-height: 1.2; }
.sec { font-size: 12.5px; color: var(--texto-2); font-variant-numeric: tabular-nums; }
.paso:focus-visible .nodo { outline: 3px solid var(--foco); outline-offset: 3px; }
.paso:focus-visible { outline: none; }
.detalle { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 18px; padding: 22px; box-shadow: var(--sombra); animation: ent 0.25s ease; }
@keyframes ent { from { opacity: 0; transform: translateY(8px); } }
h3 { margin: 0 0 10px; font-size: 1.35rem; display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; }
h4 { margin: 0 0 6px; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--rojo-texto); }
.obj { margin: 0 0 14px; line-height: 1.6; }
.es { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
ul { margin: 0; padding-left: 20px; } li { margin: 4px 0; line-height: 1.5; }
@media (max-width: 520px) { .nodo { width: 44px; height: 44px; font-size: 18px; } .conect { height: 44px; } .nom { font-size: 13px; } }
</style>
