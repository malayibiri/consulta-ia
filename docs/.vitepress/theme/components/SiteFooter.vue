<script setup lang="ts">
import { withBase } from 'vitepress'
import { sitio, contacto } from '../lib/data'
</script>
<template>
  <footer class="site-footer">
    <Franjas />
    <div class="in">
      <div class="marca">
        <Marca invertido :size="96" />
        <div><strong>{{ sitio.nombre }}</strong><span>{{ sitio.titular }}</span></div>
      </div>
      <nav aria-label="Pie de página" class="links">
        <a :href="withBase('/marcos/')">Marcos de referencia</a>
        <a :href="withBase('/resolucion/')">Resolución 24/2026</a>
        <a :href="withBase('/metodologia/')">Metodología</a>
        <a :href="withBase('/servicios.html')">Servicios</a>
        <a :href="withBase('/ambitos/')">Ámbitos de aplicación</a>
        <a :href="withBase('/recursos/')">Recursos</a>
        <a :href="withBase('/referencias.html')">Referencias</a>
        <a :href="withBase('/fuente.html')">Texto de la Gaceta</a>
        <a :href="withBase('/acerca/')">Acerca de</a>
        <a :href="withBase('/contacto.html')">Contacto</a>
        <a :href="sitio.repo" target="_blank" rel="noopener">Repositorio</a>
      </nav>
      <p class="aviso footer-aviso">{{ sitio.aviso }}</p>
      <p class="copy">{{ contacto.ubicacion }}</p>
    </div>
  </footer>
</template>
<style scoped>
.site-footer { background: var(--azul-noche); color: #c1cdee; margin-top: 0; position: relative; z-index: 26; }
.in { max-width: 1180px; margin: 0 auto; padding: 36px 24px 44px; display: grid; gap: 20px; }
.marca { display: flex; align-items: center; gap: 16px; color: #fff; }
.marca div { display: flex; flex-direction: column; line-height: 1.25; }
.marca span { font-size: 14px; color: #c1cdee; }
.links { display: flex; flex-wrap: wrap; gap: 8px 22px; }
.links a { color: #fff; font-weight: 600; text-decoration: none; }
.links a:hover { color: var(--rojo-vivo); text-decoration: underline; }
.aviso { margin: 0; max-width: 860px; font-size: 14px; line-height: 1.6; border-left: 4px solid var(--rojo-bandera); padding-left: 14px; color: #dbe3fb; }
.copy { margin: 0; font-size: 13px; color: #9fb0da; }
</style>
