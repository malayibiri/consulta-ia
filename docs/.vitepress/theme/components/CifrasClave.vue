<script setup lang="ts">
import { norma } from '../lib/data'
</script>
<template>
  <div class="cifras">
    <Contador v-for="(c, i) in norma.cifras" :key="c.etiqueta" v-reveal="i" :valor="c.valor" :texto="c.texto" :etiqueta="c.etiqueta" :refs="c.ref" />
  </div>
</template>
<style scoped>
.cifras { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 14px; }
</style>
