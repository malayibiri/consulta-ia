<script setup lang="ts">
import { matriz } from '../lib/data'

const ejesIA = matriz.ejesIA as { id: string; nombre: string; objetivo: string }[]
const nombreIA = (id: string) => ejesIA.find((e) => e.id === id)?.nombre || id
const compR24 = matriz.componentesR24 as { id: string; nombre: string; sec: string }[]
const nombreR24 = (id: string) => compR24.find((c) => c.id === id)?.nombre || id
const secR24 = (id: string) => compR24.find((c) => c.id === id)?.sec || ''
const intensidad = { alta: 'Relación alta', media: 'Relación media', indirecta: 'Relación indirecta' } as Record<string, string>
</script>

<template>
  <div class="matriz">
    <p class="intro">{{ matriz.introduccion }}</p>

    <div class="leyenda">
      <div>
        <h3>Los seis ejes de la Estrategia Nacional de IA</h3>
        <ul>
          <li v-for="e in ejesIA" :key="e.id"><b>{{ e.id }}.</b> {{ e.nombre }} — <span>{{ e.objetivo }}</span></li>
        </ul>
      </div>
      <div>
        <h3>Componentes de la estrategia institucional (Resolución 24/2026)</h3>
        <ul>
          <li v-for="c in compR24" :key="c.id"><b>{{ c.nombre }}</b> <span class="sec">{{ c.sec }}</span></li>
        </ul>
      </div>
    </div>

    <div class="filas">
      <article v-for="f in matriz.filas" :key="f.adc" class="fila" :class="'i-' + f.intensidad">
        <header>
          <div>
            <span class="n">Eje ADC {{ String(f.adc).padStart(2, '0') }}</span>
            <h3>{{ f.adcNombre }}</h3>
          </div>
          <span class="int">{{ intensidad[f.intensidad] }}</span>
        </header>
        <div class="chips">
          <div>
            <span class="lbl">Estrategia Nacional de IA</span>
            <span v-for="id in f.ejesIA" :key="id" class="chip ia">{{ id }} · {{ nombreIA(id) }}</span>
            <span v-if="!f.ejesIA.length" class="vacio">Sin eje específico</span>
          </div>
          <div>
            <span class="lbl">Resolución 24/2026</span>
            <span v-for="id in f.r24" :key="id" class="chip r24" :title="secR24(id)">{{ nombreR24(id) }}</span>
          </div>
        </div>
        <p class="rel">{{ f.relacion }}</p>
        <p v-if="f.nota" class="nota"><strong>Precisión:</strong> {{ f.nota }}</p>
      </article>
    </div>
  </div>
</template>

<style scoped>
.intro { font-size: 1rem; line-height: 1.6; margin: 0 0 22px; }
.leyenda { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); margin-bottom: 24px; }
.leyenda > div { background: var(--bg-card); border: 1px solid var(--borde); border-radius: 14px; padding: 16px 18px; }
.leyenda h3 { margin: 0 0 8px; font-size: .95rem; }
.leyenda ul { margin: 0; padding-left: 18px; display: grid; gap: 5px; }
.leyenda li { font-size: .86rem; line-height: 1.45; }
.leyenda li span { color: var(--texto-2); }
.leyenda .sec { font-size: .78rem; color: var(--texto-2); }
.filas { display: grid; gap: 14px; }
.fila { background: var(--bg-card); border: 1px solid var(--borde); border-left: 5px solid var(--azul-bandera); border-radius: 14px; padding: 16px 18px; box-shadow: var(--sombra); }
.fila.i-alta { border-left-color: var(--rojo-bandera); }
.fila.i-media { border-left-color: #F5A524; }
.fila.i-indirecta { border-left-color: #7C4DFF; }
.fila header { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; flex-wrap: wrap; }
.n { font-size: 11px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--rojo-texto); }
.fila h3 { margin: 2px 0 0; font-size: 1.08rem; }
.int { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .03em; background: var(--bg-hundido); border-radius: 999px; padding: 3px 9px; color: var(--texto-2); white-space: nowrap; }
.chips { display: grid; gap: 10px; margin: 12px 0; }
.chips > div { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.lbl { flex: 1 0 100%; font-size: 11px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); }
.chip { font-size: .8rem; font-weight: 600; border-radius: 999px; padding: 4px 10px; background: var(--bg-hundido); color: var(--texto); }
.chip.ia { border: 1px solid rgba(43, 107, 255, .35); }
.chip.r24 { border: 1px solid rgba(207, 20, 43, .35); }
.vacio { font-size: .8rem; color: var(--texto-2); font-style: italic; }
.rel { margin: 0; font-size: .92rem; line-height: 1.55; }
.nota { margin: 8px 0 0; font-size: .84rem; line-height: 1.5; color: var(--texto-2); border-left: 3px solid var(--borde); padding-left: 10px; }
</style>
