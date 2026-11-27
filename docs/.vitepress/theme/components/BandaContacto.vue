<script setup lang="ts">
import { withBase } from 'vitepress'
import { contacto, sitio, waUrl, tgUrl, mailUrl } from '../lib/data'
</script>
<template>
  <section class="banda-contacto" aria-labelledby="bc-t">
    <div class="in">
      <div>
        <h2 id="bc-t">¿Por dónde empezar con su institución?</h2>
        <p>Cuéntenos su caso en un mensaje corto. {{ contacto.nota_respuesta }}</p>
      </div>
      <div class="acciones">
        <a class="btn btn-rojo" :href="waUrl(contacto.mensaje_whatsapp)" target="_blank" rel="noopener">WhatsApp</a>
        <a class="btn btn-borde-claro" :href="tgUrl()" target="_blank" rel="noopener">Telegram</a>
        <a class="btn btn-borde-claro" :href="mailUrl(contacto.asunto_correo)">Correo</a>
        <a class="btn btn-borde-claro" :href="withBase('/contacto.html')">Ver todo el contacto</a>
      </div>
    </div>
  </section>
</template>
<style scoped>
.banda-contacto { margin: 56px calc(50% - 50vw) 0; width: 100vw; padding: 44px 24px; background: linear-gradient(120deg, var(--azul-noche), var(--azul-bandera)); color: #fff; position: relative; }
.banda-contacto::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 10px; background: var(--rojo-bandera); }
.in { max-width: 1100px; margin: 0 auto; display: flex; gap: 28px; align-items: center; justify-content: space-between; flex-wrap: wrap; }
h2 { margin: 0 0 6px !important; padding: 0; border: 0; font-size: 1.6rem; color: #fff; }
h2::before { display: none !important; }
p { margin: 0; color: #d3dcf7; max-width: 520px; }
.acciones { display: flex; gap: 10px; flex-wrap: wrap; }
</style>
