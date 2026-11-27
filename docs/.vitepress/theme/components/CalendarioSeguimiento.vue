<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { norma } from '../lib/data'

const ciclos = norma.seguimiento
const sel = ref(0)
const botones = ref<HTMLButtonElement[]>([])
const actual = computed(() => ciclos[sel.value])

async function ir(i: number) {
  const n = ciclos.length
  sel.value = (i + n) % n
  await nextTick()
  botones.value[sel.value]?.focus()
}

function tecla(e: KeyboardEvent) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); ir(sel.value + 1) }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); ir(sel.value - 1) }
  else if (e.key === 'Home') { e.preventDefault(); ir(0) }
  else if (e.key === 'End') { e.preventDefault(); ir(ciclos.length - 1) }
}
</script>

<template>
  <div class="cal">
    <div class="escala" role="tablist" aria-label="Ciclos de seguimiento" @keydown="tecla">
      <button v-for="(c, i) in ciclos" :id="'cal-tab-' + c.id" :key="c.id" :ref="(el) => { if (el) botones[i] = el as HTMLButtonElement }"
        role="tab" class="ciclo" :class="{ on: sel === i }" :aria-selected="sel === i" aria-controls="cal-panel" :tabindex="sel === i ? 0 : -1"
        @click="sel = i">
        <span class="punto" aria-hidden="true" />
        <span class="nom">{{ c.nombre }}</span>
        <span class="cada">cada {{ c.dias }} días</span>
      </button>
    </div>
    <div id="cal-panel" class="det" role="tabpanel" :aria-labelledby="'cal-tab-' + actual.id" tabindex="0" aria-live="polite">
      <h3>{{ actual.nombre }}</h3>
      <dl>
        <div><dt>Quién</dt><dd>{{ actual.quien }}</dd></div>
        <div><dt>Instrumento</dt><dd>{{ actual.instrumento }}</dd></div>
      </dl>
      <p class="ref">Fuente: <SecChips :refs="actual.sec" /></p>
    </div>
  </div>
</template>

<style scoped>
.cal { display: grid; gap: 18px; }
.escala { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; position: relative; }
.ciclo { position: relative; display: grid; justify-items: center; gap: 4px; padding: 14px 6px 12px; background: transparent; border: 0;
  border-top: 3px solid var(--borde); color: var(--texto); cursor: pointer; text-align: center; }
.ciclo:hover { border-top-color: var(--azul-electrico); }
.ciclo.on { border-top-color: var(--rojo-bandera); }
.punto { width: 11px; height: 11px; border-radius: 50%; background: var(--borde); margin-top: -21px; border: 2px solid var(--bg); }
.ciclo.on .punto { background: var(--rojo-bandera); box-shadow: 0 0 0 4px rgba(207, 20, 43, .16); }
.nom { font-weight: 800; font-size: .95rem; }
.cada { font-size: 12px; color: var(--texto-2); }
.det { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; padding: 18px 20px; box-shadow: var(--sombra); }
.det h3 { margin: 0 0 10px; font-size: 1.1rem; }
.det dl { display: grid; gap: 12px; margin: 0; }
.det dl div { display: grid; grid-template-columns: 110px 1fr; gap: 10px; }
.det dt { font-weight: 800; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; color: var(--texto-2); padding-top: 2px; }
.det dd { margin: 0; font-size: .95rem; line-height: 1.5; }
.ref { margin: 14px 0 0; font-size: 13px; color: var(--texto-2); }
@media (max-width: 720px) { .escala { grid-template-columns: repeat(2, 1fr); } .ciclo { border-top-width: 2px; } .punto { display: none; } .det dl div { grid-template-columns: 1fr; gap: 2px; } }
</style>
