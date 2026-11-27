<script setup lang="ts">
import { computed } from 'vue'
import { norma } from '../lib/data'

type Tipo = 'dimensiones' | 'principios' | 'criterios'
const props = withDefaults(defineProps<{ tipo?: Tipo }>(), { tipo: 'dimensiones' })

const lista = computed(() => {
  const fuente = norma[props.tipo]
  return fuente.map((x, i) => ({
    n: 'n' in x ? x.n : i + 1,
    nombre: String(x.nombre),
    texto: 'def' in x ? x.def : x.texto
  }))
})
</script>

<template>
  <ol class="ln">
    <li v-for="x in lista" :key="x.n">
      <span class="n num" aria-hidden="true">{{ x.n }}</span>
      <div>
        <h3>{{ x.nombre }}</h3>
        <p>{{ x.texto }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.ln { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
.ln li { display: grid; grid-template-columns: 44px 1fr; gap: 14px; padding: 16px 18px; background: var(--bg-card);
  border: 1px solid var(--borde); border-radius: 14px; box-shadow: var(--sombra); }
.n { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 50%; font-weight: 800;
  color: #fff; background: var(--azul-bandera); font-size: 15px; }
.ln h3 { margin: 2px 0 4px; font-size: 1.02rem; line-height: 1.25; color: var(--texto); }
.ln p { margin: 0; color: var(--texto-2); font-size: 0.95rem; line-height: 1.55; }
.ln li:nth-child(even) .n { background: var(--rojo-bandera); }
@media (max-width: 480px) { .ln li { grid-template-columns: 34px 1fr; gap: 10px; padding: 14px; } .n { width: 30px; height: 30px; font-size: 13px; } }
</style>
