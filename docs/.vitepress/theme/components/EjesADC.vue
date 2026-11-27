<script setup lang="ts">
import { norma } from '../lib/data'

const iconos: Record<string, string> = {
  libro: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5V5a2 2 0 0 1 2-2h14v14H6.5A2.5 2.5 0 0 0 4 19.5z',
  red: 'M12 3v4m0 10v4M3 12h4m10 0h4M5.6 5.6l2.8 2.8m7.2 7.2 2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8',
  moneda: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5v8m2.5-5.5c0-1-.9-1.5-2.5-1.5s-2.5.6-2.5 1.5 1 1.4 2.5 1.7 2.5.7 2.5 1.8-1 1.5-2.5 1.5-2.5-.5-2.5-1.5',
  birrete: 'M2 9l10-5 10 5-10 5L2 9zm4 2.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6',
  edificio: 'M4 21V6l8-3 8 3v15M9 21v-4h6v4M8 9h.01M12 9h.01M16 9h.01M8 12h.01M12 12h.01M16 12h.01',
  bombilla: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  escudo: 'M12 3l8 3v6c0 4.5-3.4 7.7-8 9-4.6-1.3-8-4.5-8-9V6l8-3z',
  pagina: 'M6 2h9l5 5v15H6V2zm9 0v5h5M9 13h6M9 17h6'
}
</script>

<template>
  <ol class="ejes" aria-label="Los 8 ejes de la Agenda Digital Cubana">
    <li v-for="e in norma.ejes" :key="e.n">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path :d="iconos[e.icono] || iconos.pagina" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <div>
        <span class="n num">{{ String(e.n).padStart(2, '0') }}</span>
        <h3>{{ e.nombre }}</h3>
        <p>{{ e.texto }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.ejes { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }
.ejes li { display: grid; grid-template-columns: 42px 1fr; gap: 14px; padding: 18px; border-radius: 16px;
  background: var(--bg-card); border: 1px solid var(--borde); box-shadow: var(--sombra); }
.ejes svg { width: 34px; height: 34px; color: var(--azul-bandera); margin-top: 4px; }
.dark .ejes svg { color: #8bb0ff; }
.n { font-size: 12px; font-weight: 800; letter-spacing: .08em; color: var(--rojo-texto); }
.ejes h3 { margin: 2px 0 6px; font-size: 1rem; line-height: 1.3; }
.ejes p { margin: 0; font-size: .92rem; line-height: 1.5; color: var(--texto-2); }
@media (max-width: 480px) { .ejes li { grid-template-columns: 34px 1fr; gap: 10px; padding: 14px; } .ejes svg { width: 28px; height: 28px; } }
</style>
