<script setup lang="ts">
import { onMounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { withBase } from 'vitepress'
import { iniciarDatosRemotos } from './lib/datos-remotos'
const { Layout } = DefaultTheme
onMounted(() => iniciarDatosRemotos())
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <Marca invertido :size="34" class="marca-nav" />
    </template>
    <template #nav-bar-content-after>
      <a class="cta-nav" :href="withBase('/contacto.html')">Contactar</a>
    </template>
    <template #layout-bottom>
      <SiteFooter />
    </template>
  </Layout>
</template>
