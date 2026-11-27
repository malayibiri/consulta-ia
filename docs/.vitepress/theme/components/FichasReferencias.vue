<script setup lang="ts">
import { computed, ref } from 'vue'
import { extraerSecs, referencias } from '../lib/data'

const q = ref('')
const grupo = ref('todos')
const grupos = referencias.grupos

const lista = computed(() => {
  const t = q.value.trim().toLowerCase()
  return referencias.referencias.filter((r) => {
    if (grupo.value !== 'todos' && r.grupo !== grupo.value) return false
    if (!t) return true
    return [r.titulo, r.institucion, r.porque, r.nota].join(' ').toLowerCase().includes(t)
  })
})

const cuenta = (id: string) => referencias.referencias.filter((r) => r.grupo === id).length
const nombreGrupo = (id: string) => grupos.find((g) => g.id === id)?.nombre ?? id
const hayFiltro = computed(() => q.value !== '' || grupo.value !== 'todos')
function limpiar() { q.value = ''; grupo.value = 'todos' }
</script>

<template>
  <div class="refs">
    <div class="filtros">
      <label class="buscar">
        <span>Buscar</span>
        <input v-model="q" type="search" placeholder="Título, institución, tema…" autocomplete="off" />
      </label>
      <div class="grupos" role="group" aria-label="Filtrar por grupo">
        <button type="button" :class="{ on: grupo === 'todos' }" :aria-pressed="grupo === 'todos'" @click="grupo = 'todos'">
          Todas <span class="ct">{{ referencias.referencias.length }}</span>
        </button>
        <button v-for="g in grupos" :key="g.id" type="button" :class="{ on: grupo === g.id }" :aria-pressed="grupo === g.id" @click="grupo = g.id">
          {{ g.nombre }} <span class="ct">{{ cuenta(g.id) }}</span>
        </button>
      </div>
      <button v-if="hayFiltro" class="limpiar" type="button" @click="limpiar">Limpiar filtros</button>
    </div>

    <p class="res" aria-live="polite"><b>{{ lista.length }}</b> de {{ referencias.referencias.length }} referencias</p>

    <div v-if="lista.length" class="grid">
      <article v-for="r in lista" :key="r.titulo" class="ficha">
        <div class="top"><span class="gr">{{ nombreGrupo(r.grupo) }}</span><span class="anio num">{{ r.anio }}</span></div>
        <h3>{{ r.titulo }}</h3>
        <p class="inst">{{ r.institucion }}</p>
        <p class="por">{{ r.porque }}</p>
        <p v-if="r.seccion" class="sec">
          <span>Sección:</span> {{ r.seccion }}
          <SecChips v-if="extraerSecs(r.seccion).length" :refs="r.seccion" />
        </p>
        <a v-if="r.url" class="ir" :href="r.url" target="_blank" rel="noopener">Abrir fuente <span aria-hidden="true">↗</span></a>
        <p v-if="r.nota" class="nota">{{ r.nota }}</p>
      </article>
    </div>
    <p v-else class="vacio">Ninguna referencia coincide. <button type="button" class="enlace" @click="limpiar">Ver todas</button></p>
  </div>
</template>

<style scoped>
.filtros { display: grid; gap: 12px; background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; padding: 16px 18px; box-shadow: var(--sombra); margin-bottom: 16px; }
.buscar { display: grid; gap: 5px; font-size: 12px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.buscar input { font: inherit; font-size: .95rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--texto); background: var(--bg);
  border: 1px solid var(--borde); border-radius: 9px; padding: 9px 12px; }
.grupos { display: flex; flex-wrap: wrap; gap: 7px; }
.grupos button { font: inherit; font-size: .82rem; font-weight: 700; color: var(--texto); background: var(--bg); border: 1px solid var(--borde);
  border-radius: 999px; padding: 6px 11px; cursor: pointer; }
.grupos button:hover { border-color: var(--azul-electrico); }
.grupos button.on { background: var(--azul-bandera); border-color: var(--azul-bandera); color: #fff; }
.ct { opacity: .7; font-variant-numeric: tabular-nums; }
.limpiar { justify-self: start; background: none; border: 0; color: var(--enlace); font: inherit; font-size: .85rem; text-decoration: underline; cursor: pointer; }
.res { margin: 0 0 12px; color: var(--texto-2); font-size: .9rem; }
.grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
.ficha { display: flex; flex-direction: column; gap: 6px; background: var(--bg-card); border: 1px solid var(--borde); border-radius: 14px; padding: 16px 18px; box-shadow: var(--sombra); }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.gr { font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--rojo-texto); }
.anio { font-size: 12px; color: var(--texto-2); }
.ficha h3 { margin: 2px 0 0; font-size: 1rem; line-height: 1.35; }
.inst { margin: 0; font-size: .85rem; color: var(--texto-2); }
.por { margin: 6px 0 0; font-size: .9rem; line-height: 1.5; flex: 1; }
.sec { margin: 4px 0 0; font-size: .82rem; color: var(--texto-2); }
.sec span { font-weight: 800; }
.ir { margin-top: 6px; font-size: .85rem; font-weight: 800; color: var(--enlace); text-decoration: none; }
.ir:hover { text-decoration: underline; }
.nota { margin: 4px 0 0; font-size: .8rem; color: var(--texto-2); line-height: 1.45; border-left: 3px solid var(--borde); padding-left: 8px; }
.vacio { padding: 22px; text-align: center; color: var(--texto-2); }
.enlace { background: none; border: 0; color: var(--enlace); font: inherit; text-decoration: underline; cursor: pointer; }
</style>
