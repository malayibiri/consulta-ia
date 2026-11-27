<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { reducedMotion } from '../lib/data'
const props = defineProps<{ valor?: number; texto?: string; etiqueta: string; refs?: string }>()
const mostrado = ref(props.valor ?? 0)
const el = ref<HTMLElement>()
let io: IntersectionObserver | undefined
let raf = 0
onMounted(() => {
  if (props.valor == null || reducedMotion()) return
  mostrado.value = 0
  io = new IntersectionObserver((es) => {
    if (!es.some((e) => e.isIntersecting)) return
    io?.disconnect()
    const t0 = performance.now(), dur = 900
    const paso = (t: number) => {
      const p = Math.min(1, (t - t0) / dur)
      mostrado.value = Math.round((1 - Math.pow(1 - p, 3)) * props.valor!)
      if (p < 1) raf = requestAnimationFrame(paso)
    }
    raf = requestAnimationFrame(paso)
  }, { threshold: 0.4 })
  if (el.value) io.observe(el.value)
})
onBeforeUnmount(() => { io?.disconnect(); cancelAnimationFrame(raf) })
</script>
<template>
  <div ref="el" class="contador">
    <div class="cifra num">{{ valor != null ? mostrado : texto }}</div>
    <div class="etq">{{ etiqueta }}</div>
    <div v-if="refs" class="ref">{{ refs }}</div>
  </div>
</template>
<style scoped>
.contador { padding: 18px 14px; border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde); border-top: 5px solid var(--rojo-bandera); text-align: left; box-shadow: var(--sombra); }
.cifra { font-size: clamp(2rem, 4.5vw, 2.9rem); font-weight: 800; line-height: 1; color: var(--acento); font-variant-numeric: tabular-nums; }
.etq { margin-top: 8px; font-weight: 700; font-size: 15px; line-height: 1.25; }
.ref { margin-top: 2px; font-size: 12.5px; color: var(--texto-2); font-variant-numeric: tabular-nums; }
</style>
