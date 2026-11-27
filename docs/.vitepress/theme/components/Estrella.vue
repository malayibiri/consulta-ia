<script setup lang="ts">
import { estrella } from '../lib/data'
defineProps<{ size?: number; solo?: boolean }>()
const pts = estrella(17, 32, 11)
</script>
<template>
  <svg :width="size || 32" :height="size || 32" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <polygon v-if="!solo" points="2,4 2,60 46,32" fill="#CF142B" />
    <polygon :points="pts" fill="#fff" />
  </svg>
</template>
