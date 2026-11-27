<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { norma } from '../lib/data'

const grupos = norma.gobierno
const sel = ref(0)
const botones = ref<HTMLButtonElement[]>([])
const actual = computed(() => grupos[sel.value])

async function ir(i: number) {
  const n = grupos.length
  sel.value = (i + n) % n
  await nextTick()
  botones.value[sel.value]?.focus()
}

function tecla(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); ir(sel.value + 1) }
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); ir(sel.value - 1) }
  else if (e.key === 'Home') { e.preventDefault(); ir(0) }
  else if (e.key === 'End') { e.preventDefault(); ir(grupos.length - 1) }
}
</script>

<template>
  <div class="gob">
    <div class="tabs" role="tablist" aria-label="Niveles de gobierno de la transformación digital" @keydown="tecla">
      <button v-for="(g, i) in grupos" :id="'gob-tab-' + g.id" :key="g.id" :ref="(el) => { if (el) botones[i] = el as HTMLButtonElement }"
        role="tab" class="tab" :class="{ on: sel === i }" :aria-selected="sel === i" :aria-controls="'gob-panel'" :tabindex="sel === i ? 0 : -1"
        @click="sel = i">
        <span class="nivel num">{{ i + 1 }} · {{ g.nivel }}</span>
        <strong>{{ g.nombre }}</strong>
      </button>
    </div>
    <div id="gob-panel" class="panel" role="tabpanel" :aria-labelledby="'gob-tab-' + actual.id" tabindex="0">
      <h3>{{ actual.nombre }}</h3>
      <p class="quien">{{ actual.quien }}</p>
      <p class="rotulo">Qué hace</p>
      <ul><li v-for="f in actual.funciones" :key="f">{{ f }}</li></ul>
      <p class="ref">Fuente: <SecChips :refs="actual.sec" /></p>
    </div>
  </div>
</template>

<style scoped>
.gob { display: grid; grid-template-columns: minmax(220px, 0.85fr) 1.4fr; gap: 20px; align-items: start; }
.tabs { display: grid; gap: 10px; }
.tab { text-align: left; padding: 14px 16px; background: var(--bg-card); border: 1px solid var(--borde);
  border-left: 5px solid var(--borde); border-radius: 12px; cursor: pointer; color: var(--texto); transition: border-color .18s, transform .18s; }
.tab:hover { border-left-color: var(--azul-electrico); }
.tab.on { border-left-color: var(--rojo-bandera); box-shadow: var(--sombra); transform: translateX(2px); }
.tab .nivel { display: block; font-size: 12px; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); font-weight: 700; }
.tab strong { display: block; margin-top: 3px; font-size: 1rem; line-height: 1.25; }
.panel { background: var(--bg-card); border: 1px solid var(--borde); border-top: 5px solid var(--azul-bandera); border-radius: 16px;
  padding: 20px 22px; box-shadow: var(--sombra); min-height: 230px; }
.panel h3 { margin: 0 0 8px; font-size: 1.2rem; }
.quien { margin: 0 0 14px; color: var(--texto-2); font-size: .95rem; line-height: 1.55; }
.rotulo { margin: 0 0 6px; font-size: 12px; text-transform: uppercase; letter-spacing: .05em; font-weight: 800; color: var(--rojo-texto); }
.panel ul { margin: 0; padding-left: 20px; display: grid; gap: 5px; }
.panel li { font-size: .95rem; line-height: 1.5; }
.ref { margin: 16px 0 0; font-size: 13px; color: var(--texto-2); }
@media (max-width: 720px) { .gob { grid-template-columns: 1fr; } .tab.on { transform: none; } }
</style>
