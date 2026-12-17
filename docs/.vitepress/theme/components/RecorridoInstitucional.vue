<script setup lang="ts">
import { withBase } from 'vitepress'

const pasos = [
  {
    n: '01',
    titulo: 'Procesos',
    texto: 'Entender cómo trabaja la institución y simplificar trámites, flujos y tareas antes de automatizarlos.',
    href: '/metodologia/etapa-1-comprension.html',
    enlace: 'Comprender la organización'
  },
  {
    n: '02',
    titulo: 'Información y datos',
    texto: 'Ordenar, gobernar, integrar y cuidar la calidad de los datos y documentos que sostienen la operación.',
    href: '/servicios.html#S2',
    enlace: 'Diagnóstico de datos y gobernanza'
  },
  {
    n: '03',
    titulo: 'Conocimiento',
    texto: 'Organizar, preservar y hacer accesible la documentación, las colecciones y los repositorios institucionales.',
    href: '/servicios.html#S8',
    enlace: 'Repositorios institucionales'
  },
  {
    n: '04',
    titulo: 'Inteligencia artificial',
    texto: 'Incorporar asistentes, automatización y analítica sobre bases confiables, con supervisión humana.',
    href: '/servicios.html#S6',
    enlace: 'Pilotos de IA aplicada'
  },
  {
    n: '05',
    titulo: 'Mejora institucional',
    texto: 'Formar capacidades, gobernar riesgos, medir resultados y sostener la mejora con seguimiento.',
    href: '/metodologia/etapa-5-evaluacion.html',
    enlace: 'Evaluación y mejora continua'
  }
]
</script>

<template>
  <ol class="recorrido" aria-label="Recorrido de transformación institucional">
    <li v-for="(p, i) in pasos" :key="p.n" v-reveal="i" class="paso">
      <span class="n num">{{ p.n }}</span>
      <h3>{{ p.titulo }}</h3>
      <p>{{ p.texto }}</p>
      <a :href="withBase(p.href)">{{ p.enlace }} <span aria-hidden="true">→</span></a>
    </li>
  </ol>
</template>

<style scoped>
.recorrido { list-style: none; margin: 18px 0; padding: 0; display: grid; gap: 14px;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); }
.paso { position: relative; display: flex; flex-direction: column; gap: 6px; padding: 18px 16px 16px;
  border-radius: 16px; background: var(--bg-card); border: 1px solid var(--borde);
  border-top: 5px solid var(--azul-bandera); box-shadow: var(--sombra); }
.paso:nth-child(even) { border-top-color: var(--rojo-bandera); }
.paso:not(:last-child)::after { content: '→'; position: absolute; right: -12px; top: 50%; transform: translateY(-50%);
  width: 22px; height: 22px; display: grid; place-items: center; border-radius: 50%;
  background: var(--azul-bandera); color: #fff; font-size: 12px; font-weight: 800; z-index: 2; }
.n { font-size: 12px; font-weight: 800; letter-spacing: .05em; color: var(--rojo-texto); }
h3 { margin: 0; font-size: 1.02rem; line-height: 1.25; }
p { margin: 0; font-size: .86rem; line-height: 1.45; color: var(--texto-2); flex: 1; }
a { font-size: .82rem; font-weight: 800; color: var(--enlace); text-decoration: none; }
a:hover { text-decoration: underline; }
@media (max-width: 760px) {
  .paso:not(:last-child)::after { right: auto; left: 50%; top: auto; bottom: -18px; transform: translateX(-50%) rotate(90deg); }
}
@media (prefers-reduced-motion: reduce) {
  .paso { transition: none; }
}
</style>
