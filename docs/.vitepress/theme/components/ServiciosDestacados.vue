<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { servicios } from '../lib/data'
const lista = computed(() => servicios.servicios.filter((s) => s.destacado))
</script>
<template>
  <div>
    <div class="grid">
      <a v-for="(s, i) in lista" :key="s.id" v-reveal="i" class="sv" :href="withBase(`/servicios.html#${s.id}`)">
        <span class="top"><span class="cod">{{ s.id }}</span><span class="badge">{{ servicios.tipos[s.tipo as keyof typeof servicios.tipos] }}</span></span>
        <strong>{{ s.nombre }}</strong>
        <span class="tg">{{ s.tagline }}</span>
        <span class="meta num">{{ s.duracion }} · {{ s.esfuerzo }}</span>
        <span class="go" aria-hidden="true">Ver detalle →</span>
      </a>
    </div>
    <p class="mas"><a class="btn btn-azul" :href="withBase('/servicios.html')">Ver el catálogo completo</a></p>
  </div>
</template>
<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 18px; }
.sv { display: flex; flex-direction: column; gap: 8px; padding: 22px; border-radius: 18px; background: var(--bg-card); border: 1px solid var(--borde); text-decoration: none !important; color: var(--texto) !important; box-shadow: var(--sombra); transition: transform 0.2s, border-color 0.2s; border-top: 6px solid var(--azul-bandera); }
.sv:hover { transform: translateY(-4px); border-top-color: var(--rojo-bandera); }
.top { display: flex; align-items: center; justify-content: space-between; }
.cod { font-size: 28px; font-weight: 800; color: var(--acento); }
strong { font-size: 1.15rem; line-height: 1.25; }
.tg { color: var(--texto-2); font-size: 15px; }
.meta { font-size: 13.5px; font-weight: 700; }
.go { margin-top: auto; padding-top: 6px; font-weight: 800; color: var(--enlace); font-size: 14px; }
.mas { margin: 26px 0 0; }
</style>
