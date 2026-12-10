<script setup lang="ts">
/**
 * Marca de Consulta IA: barras ascendentes con línea de tendencia.
 * `sello` añade el fondo blanco redondeado (icono de app); `claro` la vuelve
 * monocroma blanca para fondos oscuros.
 */
withDefaults(defineProps<{ size?: number; sello?: boolean; claro?: boolean }>(), { size: 32 })
</script>

<template>
  <span class="marca" :class="{ sello, claro }" :style="{ '--lado': `${size}px` }">
    <svg viewBox="0 0 320 342" aria-hidden="true" focusable="false">
      <g class="barras">
        <rect x="3" y="232" width="50" height="103" rx="2" />
        <rect x="69" y="175" width="50" height="160" rx="2" />
        <rect x="135" y="118" width="50" height="217" rx="2" />
        <rect x="202" y="61" width="50" height="274" rx="2" />
        <rect x="268" y="3" width="50" height="332" rx="2" />
      </g>
      <path
        class="linea"
        d="M28 288 L95 229 L160 276 L160 173 L227 215 L227 120 L293 152 L293 61"
      />
      <g class="nodos">
        <circle class="aro" cx="28" cy="288" r="18" /><circle class="punto rojo" cx="28" cy="288" r="10" />
        <circle class="aro" cx="95" cy="229" r="18" /><circle class="punto" cx="95" cy="229" r="10" />
        <circle class="aro" cx="160" cy="276" r="18" /><circle class="punto" cx="160" cy="276" r="10" />
        <circle class="aro" cx="160" cy="173" r="18" /><circle class="punto rojo" cx="160" cy="173" r="10" />
        <circle class="aro" cx="227" cy="215" r="18" /><circle class="punto" cx="227" cy="215" r="10" />
        <circle class="aro" cx="227" cy="120" r="18" /><circle class="punto" cx="227" cy="120" r="10" />
        <circle class="aro" cx="293" cy="152" r="18" /><circle class="punto" cx="293" cy="152" r="10" />
        <circle class="aro" cx="293" cy="61" r="18" /><circle class="punto rojo" cx="293" cy="61" r="10" />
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
.claro { --tinta: #fff; --rojo: #fff; }
</style>
