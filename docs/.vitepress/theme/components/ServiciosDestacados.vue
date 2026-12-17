<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { servicios } from '../lib/data'
const lista = computed(() => servicios.servicios.filter((s) => s.destacado))
const estados = computed(() => servicios.estados_servicio as Record<string, string>)
</script>
<template>
  <div>
    <div class="grid">
      <a v-for="(s, i) in lista" :key="s.id" v-reveal="i" class="sv" :href="withBase(`/servicios.html#${s.id}`)">
        <span class="top"><span class="cod">{{ s.id }}</span><span class="badges"><span class="badge estado" :class="'est-' + s.estado">{{ estados[s.estado] }}</span><span class="badge">{{ servicios.tipos[s.tipo as keyof typeof servicios.tipos] }}</span></span></span>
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
.top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.top .badges { display: flex; flex-wrap: wrap; gap: 5px; justify-content: flex-end; }
.cod { font-size: 28px; font-weight: 800; color: var(--acento); }
.badge { font-size: 11px; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; color: var(--texto-2); background: var(--bg-hundido); border-radius: 999px; padding: 3px 8px; }
.badge.est-disponible { color: #0b7a54; background: rgba(14, 159, 110, .14); }
.badge.est-en_preparacion { color: #8a5a00; background: rgba(245, 165, 36, .16); }
.badge.est-a_medida { color: #0b3bbf; background: rgba(43, 107, 255, .14); }
.dark .badge.est-disponible { color: #6ee7b7; }
.dark .badge.est-en_preparacion { color: #fcd34d; }
.dark .badge.est-a_medida { color: #9db9ff; }
strong { font-size: 1.15rem; line-height: 1.25; }
.tg { color: var(--texto-2); font-size: 15px; }
.meta { font-size: 13.5px; font-weight: 700; }
.go { margin-top: auto; padding-top: 6px; font-weight: 800; color: var(--enlace); font-size: 14px; }
.mas { margin: 26px 0 0; }
</style>
