<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { referencias } from '../lib/data'
import textoCrudo from '../../../public/gaceta-24-2026.txt?raw'

type Bloque = { id: string; num: string; titulo: string; nivel: number; parrafos: string[] }

const lineas = textoCrudo.replace(/\r/g, '').split('\n')
const inicio = lineas.findIndex((l) => /^1\.\s+INTRODUCCI/.test(l))
const arranque = inicio > 0 ? inicio : 0

function aParrafos(lines: string[]): string[] {
  const out: string[] = []
  let buf: string[] = []
  for (const l of lines) {
    const t = l.trim()
    if (!t || /^-{3,}$/.test(t)) {
      if (buf.length) { out.push(buf.join(' ')); buf = [] }
      continue
    }
    if (/^[-•]\s/.test(t)) {
      if (buf.length) { out.push(buf.join(' ')); buf = [] }
      out.push(t.replace(/^[-•]\s+/, ''))
      continue
    }
    buf.push(t)
  }
  if (buf.length) out.push(buf.join(' '))
  return out
}

const bloques: Bloque[] = []
const sub: Record<number, number> = {}
let top = 0
let actual: Bloque | null = null

for (const l of lineas.slice(arranque)) {
  const m = l.match(/^(\d+(?:\.\d+)*)\.\s+(.+)$/)
  if (m) {
    const num = m[1]
    const titulo = m[2].trim()
    const partes = num.split('.').map(Number)
    let ok = false
    if (partes.length === 1) {
      ok = partes[0] === top + 1 && titulo === titulo.toUpperCase() && titulo.length < 90
      if (ok) { top = partes[0]; for (const k of Object.keys(sub)) delete sub[Number(k)] }
    } else if (partes[0] === top) {
      const d = partes.length - 1
      ok = true
      for (let i = 1; i <= d; i++) {
        const p = partes[i]
        if (i === d) { if (p <= (sub[i] || 0)) ok = false }
        else if (p !== sub[i]) ok = false
      }
      if (ok) {
        for (let k = d + 1; k <= 4; k++) delete sub[k]
        sub[d] = partes[d]
      }
    }
    if (ok && !/[.;:,]$/.test(titulo)) {
      actual = { id: 's-' + num.replace(/\./g, '-'), num, titulo, nivel: partes.length, parrafos: [] }
      bloques.push(actual)
      continue
    }
  }
  if (actual) actual.parrafos.push(l)
}

for (const b of bloques) b.parrafos = aParrafos(b.parrafos)

const preambulo = aParrafos(
  lineas.slice(0, arranque).filter((l) => !/^\d{1,2}\.\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(l))
)
const indice = bloques.filter((b) => b.nivel <= 2)
const pdf = referencias.referencias.find((r) => r.titulo.startsWith('Resolución 24/2026'))
const descarga = withBase('/gaceta-24-2026.txt')
const nivelEtiqueta = computed(() => (bloques.length ? String(bloques.length) : ''))
</script>

<template>
  <div class="gaceta">
    <header class="cab">
      <p class="kicker">Fuente normativa · transcripción de trabajo</p>
      <h1>Resolución 24/2026 del MINCOM, texto completo</h1>
      <p class="sub">Metodología para la Transformación Digital y la Introducción de la Inteligencia Artificial en la Administración Pública. Cada sección tiene ancla propia: los enlaces <code>§4.3.6</code> del sitio apuntan aquí.</p>
      <div class="acciones">
        <a class="btn btn-rojo" :href="descarga" download="gaceta-24-2026.txt">Descargar el texto (.txt)</a>
        <a v-if="pdf && pdf.url" class="btn btn-azul" :href="pdf.url" target="_blank" rel="noopener">PDF oficial en la Gaceta</a>
      </div>
      <p class="aviso"><strong>Transcripción de trabajo.</strong> Si hay discrepancia, prevalece el PDF oficial. Las cifras y citas del sitio se contrastan con este texto.</p>
    </header>

    <details v-if="preambulo.length" class="pre">
      <summary>Encabezado y considerandos</summary>
      <p v-for="(p, i) in preambulo" :key="i">{{ p }}</p>
    </details>

    <div class="cuerpo">
      <nav class="indice" aria-label="Índice del texto">
        <p class="rotulo">Índice · {{ nivelEtiqueta }} secciones</p>
        <ol>
          <li v-for="b in indice" :key="b.id" :class="'n' + b.nivel">
            <a :href="'#' + b.id"><span class="num">{{ b.num }}</span> {{ b.titulo }}</a>
          </li>
        </ol>
      </nav>
      <article class="texto">
        <section v-for="b in bloques" :id="b.id" :key="b.id" :class="'bloque n' + b.nivel">
          <component :is="b.nivel === 1 ? 'h2' : b.nivel === 2 ? 'h3' : 'h4'">
            <span class="num">{{ b.num }}</span> {{ b.titulo }}
          </component>
          <p v-for="(p, i) in b.parrafos" :key="i">{{ p }}</p>
        </section>
      </article>
    </div>
  </div>
</template>

<style scoped>
.gaceta { max-width: 1240px; margin: 0 auto; padding: 44px 24px 80px; }
.cab { max-width: 860px; margin-bottom: 26px; }
.kicker { margin: 0 0 8px; font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--rojo-texto); }
.cab h1 { font-size: clamp(1.8rem, 3.6vw, 2.7rem); line-height: 1.1; margin: 0 0 12px; }
.sub { color: var(--texto-2); font-size: 1.05rem; line-height: 1.6; max-width: 760px; }
.acciones { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0 14px; }
.aviso { font-size: .9rem; color: var(--texto-2); border-left: 4px solid var(--aviso); padding: 8px 12px; background: var(--bg-hundido); border-radius: 0 8px 8px 0; }
.pre { margin: 0 0 24px; border: 1px solid var(--borde); border-radius: 12px; background: var(--bg-card); padding: 12px 16px; }
.pre summary { cursor: pointer; font-weight: 800; }
.pre p { color: var(--texto-2); font-size: .92rem; line-height: 1.65; }
.cuerpo { display: grid; grid-template-columns: 290px minmax(0, 1fr); gap: 36px; align-items: start; }
.indice { position: sticky; top: calc(var(--vp-nav-height) + 18px); max-height: calc(100vh - 120px); overflow: auto;
  border: 1px solid var(--borde); border-radius: 14px; background: var(--bg-card); padding: 14px 12px; }
.rotulo { margin: 0 0 8px; font-size: 11.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--texto-2); }
.indice ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
.indice a { display: block; padding: 5px 8px; border-radius: 6px; color: var(--texto); text-decoration: none; font-size: .86rem; line-height: 1.35; }
.indice a:hover { background: var(--bg-hundido); color: var(--enlace); }
.indice .n2 a { padding-left: 22px; color: var(--texto-2); font-size: .82rem; }
.indice .num { color: var(--rojo-texto); font-weight: 800; font-variant-numeric: tabular-nums; margin-right: 4px; }
.texto { max-width: 74ch; }
.bloque { padding-bottom: 18px; margin-bottom: 22px; border-bottom: 1px solid var(--borde); }
.bloque:last-child { border-bottom: 0; }
.bloque h2 { margin: 0 0 12px; font-size: 1.45rem; line-height: 1.2; }
.bloque h3 { margin: 0 0 10px; font-size: 1.16rem; line-height: 1.3; }
.bloque h4 { margin: 0 0 8px; font-size: 1.02rem; }
.bloque .num { color: var(--rojo-texto); font-variant-numeric: tabular-nums; }
.bloque p { margin: 0 0 10px; font-size: .97rem; line-height: 1.75; color: var(--texto); }
.bloque:target { background: var(--bg-hundido); border-radius: 10px; padding: 12px 14px; border-bottom-color: transparent; }
.bloque:target h2, .bloque:target h3 { color: var(--enlace); }
@media (max-width: 960px) {
  .cuerpo { grid-template-columns: 1fr; gap: 18px; }
  .indice { position: static; max-height: 220px; }
}
@media (max-width: 640px) { .gaceta { padding: 30px 18px 60px; } }
</style>
