<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { servicioPorId, servicios } from '../lib/data'
const props = defineProps<{ ids: string }>()
const lista = computed(() => props.ids.split(',').map((s) => servicioPorId(s.trim())).filter(Boolean) as NonNullable<ReturnType<typeof servicioPorId>>[])
</script>
<template>
  <div class="ca">
    <a v-for="s in lista" :key="s.id" class="s" :href="withBase(`/servicios.html#${s.id}`)">
      <span class="cod">{{ s.id }}</span>
      <span class="cuerpo">
        <strong>{{ s.nombre }}</strong>
        <span>{{ s.tagline }}</span>
        <em>{{ servicios.tipos[s.tipo as keyof typeof servicios.tipos] }} · {{ s.duracion }} · {{ s.esfuerzo }}</em>
      </span>
      <span class="go" aria-hidden="true">→</span>
    </a>
  </div>
</template>
<style scoped>
.ca { display: grid; gap: 12px; margin: 16px 0; }
.s { display: flex; gap: 16px; align-items: center; padding: 16px 18px; border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde); text-decoration: none !important; color: var(--texto) !important; box-shadow: var(--sombra); transition: transform 0.2s, border-color 0.2s; }
.s:hover { transform: translateX(4px); border-color: var(--rojo-bandera); }
.cod { flex: none; width: 52px; height: 52px; display: grid; place-items: center; border-radius: 12px; background: var(--azul-bandera); color: #fff; font-weight: 800; font-size: 18px; }
.cuerpo { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
.cuerpo span { color: var(--texto-2); font-size: 14.5px; }
.cuerpo em { font-style: normal; font-size: 13px; color: var(--texto-2); }
strong { font-size: 1.05rem; }
.go { font-size: 22px; color: var(--rojo-texto); font-weight: 800; }
</style>
