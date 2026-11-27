<script setup lang="ts">
defineProps<{ variante?: 'azul' | 'rojo' | 'noche' | 'papel' | 'card'; id?: string }>()
</script>
<template>
  <section :id="id" :class="['banda', 'banda-' + (variante || 'papel')]">
    <div class="banda-in"><slot /></div>
  </section>
</template>
