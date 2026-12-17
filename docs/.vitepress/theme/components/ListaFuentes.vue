<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { fuentes, type Fuente } from '../lib/data'

const props = defineProps<{ ids?: string; categoria?: string; compacto?: boolean }>()

const q = ref('')
const cat = ref(props.categoria || 'todos')

const lista = computed(() => {
  const pedidos = props.ids ? props.ids.split(',').map((x) => x.trim()).filter(Boolean) : null
  const t = q.value.trim().toLowerCase()
  return fuentes.fuentes.filter((f: Fuente) => {
    if (pedidos && !pedidos.includes(f.id)) return false
    if (props.categoria && f.categoria !== props.categoria) return false
    if (!pedidos && cat.value !== 'todos' && f.categoria !== cat.value) return false
    if (!t) return true
    return [f.titulo, f.autor, f.descripcion, f.tipo, f.ambito, f.nota].join(' ').toLowerCase().includes(t)
  })
})

const categorias = fuentes.categorias as Record<string, string>
const estados = fuentes.estados as Record<string, string>
const cuenta = (id: string) => fuentes.fuentes.filter((f) => f.categoria === id).length
const filtros = computed(() => !props.ids && !props.categoria)

const badge = (f: Fuente) => categorias[f.categoria] || f.categoria
const fecha = (f: Fuente) => (f.fecha === 's. f.' ? 'sin fecha' : f.fecha)
</script>

<template>
  <div class="fuentes">
    <div v-if="filtros" class="filtros">
      <label class="buscar">
        <span>Buscar fuente</span>
        <input v-model="q" type="search" placeholder="Título, organismo, tema…" autocomplete="off" />
      </label>
      <div class="cats" role="group" aria-label="Filtrar por categoría de fuente">
        <button type="button" :class="{ on: cat === 'todos' }" :aria-pressed="cat === 'todos'" @click="cat = 'todos'">
          Todas <span class="ct">{{ fuentes.fuentes.length }}</span>
        </button>
        <button v-for="(nombre, id) in categorias" :key="id" type="button" :class="{ on: cat === id }"
          :aria-pressed="cat === id" @click="cat = id">
          {{ nombre }} <span class="ct">{{ cuenta(id) }}</span>
        </button>
      </div>
    </div>

    <p v-if="filtros" class="res" aria-live="polite"><b>{{ lista.length }}</b> de {{ fuentes.fuentes.length }} fuentes</p>

    <div class="grid" :class="{ compacto }">
      <article v-for="f in lista" :key="f.id" :id="'fuente-' + f.id" class="ficha" :class="'cat-' + f.categoria">
        <div class="top">
          <span class="badge">{{ badge(f) }}</span>
          <span class="estado" :class="f.estado">{{ estados[f.estado] || f.estado }}</span>
        </div>
        <h3>{{ f.titulo }}</h3>
        <p class="meta"><span>{{ f.autor }}</span> · <span class="num">{{ fecha(f) }}</span> · {{ f.tipo }}</p>
        <p v-if="!compacto" class="desc">{{ f.descripcion }}</p>
        <p v-if="!compacto && f.secciones && f.secciones.length" class="sec">
          <strong>Ámbito:</strong> {{ f.ambito }} · <strong>Secciones:</strong> {{ f.secciones.join('; ') }}
        </p>
        <p v-if="f.nota" class="nota">{{ f.nota }}</p>
        <div class="enlaces">
          <a v-if="f.url" class="ir" :href="f.url" target="_blank" rel="noopener">Abrir fuente <span aria-hidden="true">↗</span></a>
          <a v-if="f.archivo" class="ir" :href="withBase(f.archivo)" target="_blank" rel="noopener">Abrir archivo local <span aria-hidden="true">↗</span></a>
          <span v-if="!f.url && !f.archivo" class="sin">Sin enlace directo verificado</span>
        </div>
      </article>
    </div>
    <p v-if="!lista.length" class="vacio">Ninguna fuente coincide con esos filtros.</p>
  </div>
</template>

<style scoped>
.filtros { display: grid; gap: 12px; background: var(--bg-card); border: 1px solid var(--borde); border-radius: 16px; padding: 16px 18px; box-shadow: var(--sombra); margin-bottom: 16px; }
.buscar { display: grid; gap: 5px; font-size: 12px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.buscar input { font: inherit; font-size: .95rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--texto); background: var(--bg);
  border: 1px solid var(--borde); border-radius: 9px; padding: 9px 12px; }
.cats { display: flex; flex-wrap: wrap; gap: 7px; }
.cats button { font: inherit; font-size: .82rem; font-weight: 700; color: var(--texto); background: var(--bg); border: 1px solid var(--borde);
  border-radius: 999px; padding: 6px 11px; cursor: pointer; }
.cats button:hover { border-color: var(--azul-electrico); }
.cats button.on { background: var(--azul-bandera); border-color: var(--azul-bandera); color: #fff; }
.ct { opacity: .7; font-variant-numeric: tabular-nums; }
.res { margin: 0 0 12px; color: var(--texto-2); font-size: .9rem; }
.grid { display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); }
.grid.compacto { grid-template-columns: 1fr; }
.ficha { display: flex; flex-direction: column; gap: 5px; background: var(--bg-card); border: 1px solid var(--borde); border-left: 5px solid var(--borde);
  border-radius: 14px; padding: 16px 18px; box-shadow: var(--sombra); }
.ficha.cat-normativa { border-left-color: var(--rojo-bandera); }
.ficha.cat-politica { border-left-color: var(--azul-bandera); }
.ficha.cat-estandar { border-left-color: #0E9F6E; }
.ficha.cat-marco { border-left-color: #7C4DFF; }
.ficha.cat-literatura { border-left-color: #12B5CB; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.badge { font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.estado { font-size: 11px; font-weight: 800; border-radius: 999px; padding: 2px 8px; background: var(--bg-hundido); color: var(--texto-2); }
.estado.vigente, .estado.aprobada { background: rgba(14, 159, 110, .14); color: #0b7a54; }
.dark .estado.vigente, .dark .estado.aprobada { color: #6ee7b7; }
.estado.en_tramite, .estado.pendiente_verificacion { background: rgba(245, 165, 36, .16); color: #9a5b00; }
.dark .estado.en_tramite, .dark .estado.pendiente_verificacion { color: #fcd34d; }
.ficha h3 { margin: 2px 0 0; font-size: 1rem; line-height: 1.35; }
.meta { margin: 0; font-size: .84rem; color: var(--texto-2); }
.desc { margin: 6px 0 0; font-size: .9rem; line-height: 1.5; }
.sec { margin: 2px 0 0; font-size: .82rem; color: var(--texto-2); line-height: 1.45; }
.nota { margin: 4px 0 0; font-size: .8rem; color: var(--texto-2); line-height: 1.45; border-left: 3px solid var(--borde); padding-left: 8px; }
.enlaces { display: flex; flex-wrap: wrap; gap: 10px; margin-top: auto; padding-top: 7px; }
.ir { font-size: .85rem; font-weight: 800; color: var(--enlace); text-decoration: none; }
.ir:hover { text-decoration: underline; }
.sin { font-size: .78rem; color: var(--texto-2); font-style: italic; }
.vacio { padding: 20px; text-align: center; color: var(--texto-2); }
</style>
