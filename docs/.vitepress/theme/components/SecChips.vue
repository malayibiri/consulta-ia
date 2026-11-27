<script setup lang="ts">
import { computed } from 'vue'
import { extraerSecs, urlSec } from '../lib/data'
const props = defineProps<{ refs: string | string[] }>()
const lista = computed(() => {
  const txt = Array.isArray(props.refs) ? props.refs.join(', ') : props.refs
  return extraerSecs(txt)
})
</script>
<template>
  <span class="chips sec-chips" aria-label="Secciones de la norma">
    <a v-for="s in lista" :key="s" class="chip chip-sec" :href="urlSec(s)" :title="`Ver §${s} en el texto de la Gaceta`">§{{ s }}</a>
  </span>
</template>
