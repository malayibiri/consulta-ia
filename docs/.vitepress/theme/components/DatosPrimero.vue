<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { norma, reducedMotion } from '../lib/data'

defineProps<{ claro?: boolean }>()

const bloques = norma.datosPrimero.bloques
const tresI = norma.tresI
const sel = ref<string>('politica')
const construido = ref(false)
const estrecho = ref(false)
const raiz = ref<HTMLElement>()
let io: IntersectionObserver | undefined

function medir() { estrecho.value = window.innerWidth < 640 }
onMounted(() => {
  medir()
  window.addEventListener('resize', medir)
  if (reducedMotion() || !('IntersectionObserver' in window)) { construido.value = true; return }
  io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { construido.value = true; io?.disconnect() } }, { threshold: 0.25 })
  if (raiz.value) io.observe(raiz.value)
})
onBeforeUnmount(() => { window.removeEventListener('resize', medir); io?.disconnect() })

const W = computed(() => (estrecho.value ? 360 : 720))
const H = computed(() => (estrecho.value ? 520 : 440))

type Caja = { id: string; x: number; y: number; w: number; h: number; t: string[]; capa: number; tipo: 'base' | 'col' | 'cima'; color: string }
const cajas = computed<Caja[]>(() => {
  const out: Caja[] = []
  const partir = (t: string) => {
    const w = t.split(' ')
    if (t.length <= 14 || w.length < 2) return [t]
    const k = Math.ceil(w.length / 2)
    return [w.slice(0, k).join(' '), w.slice(k).join(' ')]
  }
  if (!estrecho.value) {
    bloques.forEach((b, i) => out.push({ id: b.id, x: 8 + i * 119, y: 310, w: 113, h: 100, t: partir(b.nombre), capa: 0, tipo: 'base', color: '#002A8F' }))
    tresI.forEach((c, i) => out.push({ id: c.id, x: 8 + i * 237, y: 168, w: 227, h: 124, t: [c.nombre], capa: 1, tipo: 'col', color: ['#2B6BFF', '#12B5CB', '#7C4DFF'][i] }))
    out.push({ id: 'ia', x: 150, y: 14, w: 420, h: 136, t: ['IA'], capa: 2, tipo: 'cima', color: '#CF142B' })
  } else {
    bloques.forEach((b, i) => out.push({ id: b.id, x: 6 + (i % 2) * 176, y: 340 + Math.floor(i / 2) * 62, w: 172, h: 56, t: partir(b.nombre), capa: 0, tipo: 'base', color: '#002A8F' }))
    tresI.forEach((c, i) => out.push({ id: c.id, x: 6 + i * 118, y: 196, w: 112, h: 126, t: [c.nombre], capa: 1, tipo: 'col', color: ['#2B6BFF', '#12B5CB', '#7C4DFF'][i] }))
    out.push({ id: 'ia', x: 40, y: 10, w: 280, h: 168, t: ['IA'], capa: 2, tipo: 'cima', color: '#CF142B' })
  }
  return out
})
const def = computed(() => {
  if (sel.value === 'ia') return { n: 'La IA, al final', d: 'La inteligencia artificial se construye sobre datos ya gobernados, íntegros e integrados. Sin ese cimiento, cualquier proyecto de IA falla o se vuelve riesgoso.', cap: 'Cúspide' }
  const b = bloques.find((x) => x.id === sel.value)
  if (b) return { n: b.nombre, d: b.def, cap: 'Cimiento: gobierno de datos' }
  const c = tresI.find((x) => x.id === sel.value)!
  return { n: c.nombre, d: c.def, cap: 'Las «Tres I» de los datos' }
})
const colorTexto = (c: Caja) => (c.color === '#12B5CB' ? '#00131f' : '#fff')
function sombra(c: Caja) { return c.tipo === 'cima' ? '0,0 0,0' : '' }
</script>

<template>
  <div ref="raiz" class="dp" :class="{ construido, claro }">
    <svg :viewBox="`0 0 ${W} ${H}`" class="svg-resp" role="group" aria-labelledby="dp-t dp-d">
      <title id="dp-t">Primero los datos, la IA después</title>
      <desc id="dp-d">Diagrama en tres capas: un cimiento de seis bloques de gobierno de datos, tres columnas (Integridad, Integración, Inteligencia) y la IA en la cúspide.</desc>
      <g v-for="c in cajas" :key="c.id" class="caja" :class="[c.tipo, { on: sel === c.id }]" :style="{ transitionDelay: `${c.capa * 0.45 + (c.id.length % 3) * 0.08}s` }"
        role="button" tabindex="0" :aria-pressed="sel === c.id" :aria-label="c.id === 'ia' ? 'Inteligencia artificial, cúspide' : c.t.join(' ')"
        @click="sel = c.id" @mouseenter="sel = c.id" @focus="sel = c.id" @keydown.enter.prevent="sel = c.id" @keydown.space.prevent="sel = c.id">
        <polygon v-if="c.tipo === 'cima'" :points="`${c.x + c.w * 0.5},${c.y} ${c.x + c.w},${c.y + c.h} ${c.x},${c.y + c.h}`" :fill="c.color" />
        <rect v-else :x="c.x" :y="c.y" :width="c.w" :height="c.h" rx="10" :fill="c.color" />
        <template v-if="c.tipo === 'cima'">
          <text :x="c.x + c.w / 2" :y="c.y + c.h - 52" text-anchor="middle" class="ia-big">IA</text>
          <text :x="c.x + c.w / 2" :y="c.y + c.h - 22" text-anchor="middle" class="ia-sm">Inteligencia artificial</text>
        </template>
        <template v-else>
          <text v-for="(l, k) in c.t" :key="k" :x="c.x + c.w / 2" :y="c.y + c.h / 2 + (k - (c.t.length - 1) / 2) * 17 + 5" text-anchor="middle" :class="c.tipo === 'col' ? 'col-t' : 'base-t'" :fill="colorTexto(c)">{{ l }}</text>
        </template>
      </g>
      <text :x="W / 2" :y="estrecho ? 334 : 302" text-anchor="middle" class="rotulo">▲ Cimiento: gobierno de datos (§11.3) ▲</text>
      <text :x="W / 2" :y="estrecho ? 190 : 162" text-anchor="middle" class="rotulo">▲ Las «Tres I» (§8.6) ▲</text>
    </svg>

    <div class="det" aria-live="polite">
      <span class="badge badge-rojo">{{ def.cap }}</span>
      <h3>{{ def.n }}</h3>
      <p>{{ def.d }}</p>
      <p class="sec-ref">Fuente: <SecChips :refs="norma.datosPrimero.secs.join(', ')" /></p>
    </div>
  </div>
</template>

<style scoped>
.dp { display: grid; gap: 18px; }
@media (min-width: 900px) { .dp { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); align-items: center; } }
.caja { cursor: pointer; outline: none; opacity: 0; transform: translateY(46px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); }
.construido .caja { opacity: 1; transform: none; }
.caja rect, .caja polygon { stroke: transparent; stroke-width: 0; transition: filter 0.2s, stroke 0.2s; }
.caja:hover rect, .caja:hover polygon { filter: brightness(1.15); }
.caja.on rect, .caja.on polygon { stroke: #fff; stroke-width: 4; }
.caja:focus-visible rect, .caja:focus-visible polygon { stroke: #ffd24d; stroke-width: 5; }
.base-t { font-size: 14px; font-weight: 800; pointer-events: none; }
.col-t { font-size: 22px; font-weight: 800; pointer-events: none; }
.ia-big { fill: #fff; font-size: 56px; font-weight: 800; pointer-events: none; }
.ia-sm { fill: #fff; font-size: 14px; font-weight: 700; pointer-events: none; }
.rotulo { font-size: 12px; fill: var(--texto-2); font-weight: 700; letter-spacing: 0.06em; }
.claro .rotulo { fill: #ffe6e9; }
.det { background: var(--bg-card); color: var(--texto); border-radius: 18px; padding: 20px; border: 1px solid var(--borde); box-shadow: var(--sombra); }
h3 { margin: 8px 0; font-size: 1.4rem; color: var(--texto); }
p { margin: 0 0 10px; line-height: 1.6; }
.sec-ref { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; font-size: 13.5px; }
</style>
