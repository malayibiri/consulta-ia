<script setup lang="ts">
import { withBase } from 'vitepress'
import { ambitos } from '../lib/data'
</script>

<template>
  <div class="ambitos">
    <a v-for="(a, i) in ambitos.ambitos" :key="a.id" v-reveal="i" class="ambito" :href="withBase(a.ruta)">
      <span class="n num">{{ String(i + 1).padStart(2, '0') }}</span>
      <strong>{{ a.nombre }}</strong>
      <span class="tx">{{ a.resumen }}</span>
      <span class="go" aria-hidden="true">Ver ámbito →</span>
    </a>
  </div>
</template>

<style scoped>
.ambitos { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 14px; margin: 18px 0; }
.ambito { display: flex; flex-direction: column; gap: 6px; padding: 18px; border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde);
  border-left: 5px solid var(--azul-bandera); text-decoration: none !important; color: var(--texto) !important; box-shadow: var(--sombra); transition: transform .2s, border-color .2s; }
.ambito:hover { transform: translateY(-3px); border-left-color: var(--rojo-bandera); }
.n { font-size: 12px; font-weight: 800; color: var(--rojo-texto); }
strong { font-size: 1.05rem; line-height: 1.25; }
.tx { font-size: .88rem; color: var(--texto-2); line-height: 1.45; flex: 1; }
.go { font-size: .85rem; font-weight: 800; color: var(--enlace); }
</style>
