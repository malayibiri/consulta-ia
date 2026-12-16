<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { servicios } from '../lib/data'

const props = withDefaults(defineProps<{ compacto?: boolean }>(), { compacto: false })

const lineas = computed(() => servicios.lineas as any[])
const serviciosDe = (id: string) => servicios.servicios.filter((s) => s.linea === id)
const estados = servicios.estados_servicio as Record<string, string>
</script>

<template>
  <div class="lineas" :class="{ compacto }">
    <article v-for="l in lineas" :key="l.id" class="linea">
      <div class="cab">
        <span class="id">{{ l.id }}</span>
        <h3>{{ l.nombre }}</h3>
      </div>
      <p class="desc">{{ l.descripcion }}</p>

      <div v-if="serviciosDe(l.id).length" class="ofertas">
        <span class="lbl">Servicios de la línea</span>
        <ul>
          <li v-for="s in serviciosDe(l.id)" :key="s.id">
            <a :href="withBase('/servicios.html#' + s.id)"><b>{{ s.id }}</b> {{ s.nombre }}</a>
          </li>
        </ul>
      </div>

      <div v-if="!compacto" class="caps">
        <span class="lbl">Capacidades de la línea</span>
        <ul>
          <li v-for="c in l.capacidades" :key="c.nombre" :class="c.estado">
            <span class="punto" aria-hidden="true" />
            <span class="nom">{{ c.nombre }}</span>
            <span class="est">{{ estados[c.estado] }}<template v-if="c.nota"> · {{ c.nota }}</template></span>
          </li>
        </ul>
        <p class="nota">Las capacidades «en preparación» muestran áreas que se pueden trabajar, pero todavía no se venden como servicios cerrados porque falta definir metodología, alcance y capacidad de ejecución. Las capacidades «a medida» requieren diagnóstico y definición de alcance.</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.lineas { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); margin: 18px 0; }
.linea { display: flex; flex-direction: column; gap: 8px; background: var(--bg-card); border: 1px solid var(--borde); border-top: 5px solid var(--azul-bandera); border-radius: 16px; padding: 18px 19px; box-shadow: var(--sombra); }
.linea:nth-child(even) { border-top-color: var(--rojo-bandera); }
.cab { display: flex; align-items: center; gap: 10px; }
.id { font-size: 12px; font-weight: 800; letter-spacing: .05em; background: var(--azul-bandera); color: #fff; border-radius: 8px; padding: 3px 7px; }
.linea:nth-child(even) .id { background: var(--rojo-bandera); }
.linea h3 { margin: 0; font-size: 1.05rem; line-height: 1.25; }
.desc { margin: 0; font-size: .9rem; line-height: 1.5; color: var(--texto-2); }
.lbl { display: block; font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--texto-2); margin-bottom: 4px; }
.ofertas ul, .caps ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.ofertas a { font-size: .88rem; color: var(--enlace); text-decoration: none; }
.ofertas a:hover { text-decoration: underline; }
.ofertas b { color: var(--rojo-texto); }
.caps { margin-top: auto; }
.caps li { display: grid; grid-template-columns: 10px 1fr; column-gap: 7px; font-size: .84rem; line-height: 1.35; align-items: baseline; }
.caps .punto { width: 7px; height: 7px; border-radius: 50%; background: var(--azul-bandera); }
.caps li.en_preparacion .punto { background: var(--borde); border: 1px solid var(--texto-2); }
.caps li.a_medida .punto { background: #7c4dff; }
.caps .est { grid-column: 2; font-size: .74rem; color: var(--texto-2); }
.caps li.disponible .nom { font-weight: 600; }
.caps li.a_medida .nom { font-weight: 600; }
.caps .nota { margin: 8px 0 0; font-size: .76rem; line-height: 1.45; color: var(--texto-2); border-left: 3px solid var(--borde); padding-left: 8px; }
.compacto .linea { padding: 14px 16px; }
</style>
