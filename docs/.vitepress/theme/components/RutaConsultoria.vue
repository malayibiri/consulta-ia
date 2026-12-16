<script setup lang="ts">
import { withBase } from 'vitepress'
import metodologia from '../../../_data/metodologia.json'

const etapas = metodologia.etapas
</script>

<template>
  <ol class="ruta">
    <li v-for="e in etapas" :key="e.id">
      <a :href="withBase(e.ruta)">
        <span class="n num">{{ e.n }}</span>
        <span class="cuerpo">
          <strong>{{ e.nombre }}</strong>
          <span class="obj">{{ e.objetivo }}</span>
          <span class="ent"><b>Entregable clave:</b> {{ e.entregable }}</span>
        </span>
        <span class="go" aria-hidden="true">→</span>
      </a>
    </li>
  </ol>
</template>

<style scoped>
.ruta { list-style: none; margin: 18px 0; padding: 0; display: grid; gap: 12px; }
.ruta a { display: flex; gap: 16px; align-items: flex-start; padding: 16px 18px; border-radius: 16px; background: var(--bg-card);
  border: 1px solid var(--borde); border-left: 5px solid var(--azul-bandera); text-decoration: none !important; color: var(--texto) !important;
  box-shadow: var(--sombra); transition: transform .2s, border-color .2s; }
.ruta a:hover { transform: translateX(4px); border-left-color: var(--rojo-bandera); }
.n { flex: none; width: 42px; height: 42px; display: grid; place-items: center; border-radius: 50%; background: var(--azul-bandera); color: #fff; font-weight: 800; font-size: 17px; }
.cuerpo { display: flex; flex-direction: column; gap: 3px; flex: 1; min-width: 0; }
strong { font-size: 1.05rem; line-height: 1.3; }
.obj { color: var(--texto-2); font-size: .92rem; line-height: 1.45; }
.ent { font-size: .82rem; color: var(--texto-2); }
.ent b { color: var(--texto); }
.go { color: var(--rojo-texto); font-weight: 800; font-size: 20px; }
@media (max-width: 520px) { .ruta a { gap: 11px; padding: 14px; } .n { width: 34px; height: 34px; font-size: 14px; } }
</style>
