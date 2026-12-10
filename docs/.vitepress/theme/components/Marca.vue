<script setup lang="ts">
/**
 * Marca de Consulta IA: barras ascendentes con línea de tendencia.
 *
 * - `invertido`: barras blancas y línea/anillos en negativo (transparente),
 *   para usar sobre fondos oscuros sin ficha blanca.
 * - `sello`: fondo blanco redondeado; se reserva para el icono de la app.
 * - `claro`: monocroma blanca.
 */
import { useId } from 'vue'

withDefaults(defineProps<{ size?: number; sello?: boolean; invertido?: boolean; claro?: boolean }>(), {
  size: 32
})

const uid = useId()
const mascara = `marca-${uid}`
const linea = 'M28 288 L95 229 L160 276 L160 173 L227 215 L227 120 L293 152 L293 61'
const barras = [
  { x: 3, y: 232, w: 50, h: 103 },
  { x: 69, y: 175, w: 50, h: 160 },
  { x: 135, y: 118, w: 50, h: 217 },
  { x: 202, y: 61, w: 50, h: 274 },
  { x: 268, y: 3, w: 50, h: 332 }
]
const nodos = [
  { x: 28, y: 288, rojo: true },
  { x: 95, y: 229, rojo: false },
  { x: 160, y: 276, rojo: false },
  { x: 160, y: 173, rojo: true },
  { x: 227, y: 215, rojo: false },
  { x: 227, y: 120, rojo: false },
  { x: 293, y: 152, rojo: false },
  { x: 293, y: 61, rojo: true }
]
</script>

<template>
  <span
    class="marca"
    :class="{ sello, invertido, claro }"
    :style="{ '--lado': `${size}px` }"
    :aria-hidden="true"
  >
    <svg viewBox="0 0 320 342" aria-hidden="true" focusable="false">
      <defs v-if="invertido">
        <mask :id="mascara" maskUnits="userSpaceOnUse" x="0" y="0" width="320" height="342">
          <rect width="320" height="342" fill="#fff" />
          <path :d="linea" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />
          <circle v-for="n in nodos" :key="`${n.x}-${n.y}`" :cx="n.x" :cy="n.y" r="18" fill="#000" />
        </mask>
      </defs>
      <g class="barras" :mask="invertido ? `url(#${mascara})` : undefined">
        <rect v-for="b in barras" :key="b.x" :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="2" />
      </g>
      <path v-if="!invertido" class="linea" :d="linea" />
      <g class="nodos">
        <template v-for="n in nodos" :key="`n-${n.x}-${n.y}`">
          <template v-if="invertido">
            <circle class="punto" :class="{ rojo: n.rojo }" :cx="n.x" :cy="n.y" r="10" />
          </template>
          <template v-else>
            <circle class="aro" :cx="n.x" :cy="n.y" r="18" />
            <circle class="punto" :class="{ rojo: n.rojo }" :cx="n.x" :cy="n.y" r="10" />
          </template>
        </template>
      </g>
    </svg>
  </span>
</template>

<style scoped>
.marca {
  --tinta: #162c58;
  --rojo: #c1203a;
  display: inline-flex;
  flex: none;
  width: var(--lado);
  height: var(--lado);
  vertical-align: middle;
}
.marca.sello {
  background: #fff;
  border-radius: calc(var(--lado) * 0.22);
  padding: calc(var(--lado) * 0.13);
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(10, 18, 48, 0.25);
}
.marca svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.barras { fill: var(--tinta); }
.linea { fill: none; stroke: #fff; stroke-width: 9; stroke-linecap: round; stroke-linejoin: round; }
.aro { fill: #fff; }
.punto { fill: var(--tinta); }
.punto.rojo { fill: var(--rojo); }
.invertido { --tinta: #fff; }
.claro { --tinta: #fff; --rojo: #fff; }
</style>
