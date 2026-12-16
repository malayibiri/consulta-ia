<script setup lang="ts">
import { withBase } from 'vitepress'
import { sectores } from '../lib/data'
</script>

<template>
  <div class="sectores">
    <a v-for="(s, i) in sectores.sectores" :key="s.id" v-reveal="i" class="sector" :href="withBase(s.ruta)">
      <span class="n num">{{ String(i + 1).padStart(2, '0') }}</span>
      <strong>{{ s.nombre }}</strong>
      <span class="tx">{{ s.resumen }}</span>
      <span class="go" aria-hidden="true">Ver sector →</span>
    </a>
  </div>
</template>

<style scoped>
.sectores { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 14px; margin: 18px 0; }
.sector { display: flex; flex-direction: column; gap: 6px; padding: 18px; border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde);
  border-left: 5px solid var(--azul-bandera); text-decoration: none !important; color: var(--texto) !important; box-shadow: var(--sombra); transition: transform .2s, border-color .2s; }
.sector:hover { transform: translateY(-3px); border-left-color: var(--rojo-bandera); }
.n { font-size: 12px; font-weight: 800; color: var(--rojo-texto); }
strong { font-size: 1.05rem; line-height: 1.25; }
.tx { font-size: .88rem; color: var(--texto-2); line-height: 1.45; flex: 1; }
.go { font-size: .85rem; font-weight: 800; color: var(--enlace); }
</style>
