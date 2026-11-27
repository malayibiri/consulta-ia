<script setup lang="ts">
import { withBase } from 'vitepress'
defineProps<{ items: { href: string; titulo: string; texto: string; icono?: string }[] }>()
</script>
<template>
  <div class="tl">
    <a v-for="(it, i) in items" :key="it.href" v-reveal="i" class="t" :href="withBase(it.href)">
      <span class="n num">{{ String(i + 1).padStart(2, '0') }}</span>
      <strong>{{ it.titulo }}</strong>
      <span class="tx">{{ it.texto }}</span>
      <span class="go" aria-hidden="true">Abrir →</span>
    </a>
  </div>
</template>
<style scoped>
.tl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; margin: 18px 0; }
.t { display: flex; flex-direction: column; gap: 6px; padding: 18px; border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde); text-decoration: none !important; color: var(--texto) !important; box-shadow: var(--sombra); transition: transform 0.2s, border-color 0.2s; position: relative; overflow: hidden; }
.t::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--azul-bandera); transition: background 0.2s; }
.t:hover { transform: translateY(-3px); border-color: var(--rojo-bandera); }
.t:hover::before { background: var(--rojo-bandera); }
.n { font-size: 13px; font-weight: 800; color: var(--rojo-texto); }
strong { font-size: 1.1rem; line-height: 1.25; }
.tx { font-size: 14.5px; color: var(--texto-2); }
.go { margin-top: auto; padding-top: 6px; font-weight: 800; color: var(--enlace); font-size: 14px; }
</style>
