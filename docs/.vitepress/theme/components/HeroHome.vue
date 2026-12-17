<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { sitio, reducedMotion } from '../lib/data'
const marca = ref<HTMLElement>()
let raf = 0
function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    if (marca.value) marca.value.style.transform = `translate3d(0, ${Math.min(window.scrollY, 700) * 0.18}px, 0)`
  })
}
onMounted(() => { if (!reducedMotion()) window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) })
</script>
<template>
  <section class="hero" aria-labelledby="hero-t">
    <div class="aurora" aria-hidden="true"><i class="a1" /><i class="a2" /><i class="a3" /></div>
    <div class="grano" aria-hidden="true" />
    <div ref="marca" class="marca-agua" aria-hidden="true">
      <svg viewBox="0 0 320 342">
        <g fill="#fff" opacity="0.07">
          <rect x="3" y="232" width="50" height="103" rx="2" />
          <rect x="69" y="175" width="50" height="160" rx="2" />
          <rect x="135" y="118" width="50" height="217" rx="2" />
          <rect x="202" y="61" width="50" height="274" rx="2" />
          <rect x="268" y="3" width="50" height="332" rx="2" />
        </g>
        <g fill="none" stroke="#fff" stroke-width="6" opacity="0.22">
          <path d="M28 288 L95 229 L160 276 L160 173 L227 215 L227 120 L293 152 L293 61" stroke-linecap="round" stroke-linejoin="round" />
          <circle cx="28" cy="288" r="13" /><circle cx="95" cy="229" r="13" />
          <circle cx="160" cy="276" r="13" /><circle cx="160" cy="173" r="13" />
          <circle cx="227" cy="215" r="13" /><circle cx="227" cy="120" r="13" />
          <circle cx="293" cy="152" r="13" /><circle cx="293" cy="61" r="13" />
        </g>
      </svg>
    </div>
    <div class="in">
      <div class="titular">
        <Marca invertido :size="168" class="marca-titulo" />
        <div class="texto">
          <h1 id="hero-t">{{ sitio.titular }}</h1>
          <p class="sub">{{ sitio.tagline }}</p>
          <div class="cta">
            <a class="btn btn-rojo" :href="withBase('/servicios.html')">Ver servicios</a>
            <a class="btn btn-borde-claro" :href="withBase('/marcos/')">Explorar los marcos</a>
          </div>
          <ul class="pistas" aria-label="Datos clave">
            <li><b>Estrategia, procesos y datos</b> como punto de partida</li>
            <li><b>Inteligencia artificial aplicada</b> con supervisión humana</li>
            <li><b>Soluciones abiertas</b> e interoperables</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.hero { position: relative; overflow: hidden; isolation: isolate; color: #fff; padding: 84px 24px 96px;
  background: linear-gradient(135deg, #0a1230 0%, #002a8f 55%, #2b6bff 130%); }
.hero::after { content: ''; position: absolute; right: -10%; bottom: -35%; width: 60%; height: 90%; z-index: -1; background: radial-gradient(closest-side, rgba(207, 20, 43, 0.55), transparent); }
.aurora { position: absolute; inset: 0; z-index: -1; filter: blur(60px); opacity: 0.7; }
.aurora i { position: absolute; border-radius: 50%; }
.a1 { width: 46vw; height: 46vw; left: -10%; top: -30%; background: #2b6bff; animation: der 22s ease-in-out infinite alternate; }
.a2 { width: 34vw; height: 34vw; right: 10%; top: 10%; background: #12b5cb; opacity: 0.45; animation: izq 28s ease-in-out infinite alternate; }
.a3 { width: 30vw; height: 30vw; left: 30%; bottom: -30%; background: #cf142b; opacity: 0.5; animation: der 26s ease-in-out infinite alternate; }
@keyframes der { to { transform: translate(14vw, 8vh) scale(1.15); } }
@keyframes izq { to { transform: translate(-16vw, 10vh) scale(0.9); } }
.grano { position: absolute; inset: 0; z-index: -1; opacity: 0.18; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.marca-agua { position: absolute; right: -6%; top: -8%; width: min(68vw, 720px); z-index: -1; opacity: 0.9; will-change: transform; }
.marca-agua svg { width: 100%; height: auto; display: block; }
.in { max-width: 1180px; margin: 0 auto; }
.titular { display: flex; align-items: flex-start; gap: clamp(24px, 3vw, 44px); }
.texto { flex: 1 1 auto; min-width: 0; }
.marca-titulo { margin-top: 6px; filter: drop-shadow(0 6px 24px rgba(5, 12, 35, 0.35)); }
h1 { font-size: clamp(2.2rem, 6.2vw, 4.2rem); line-height: 1.04; font-weight: 800; letter-spacing: -0.03em; max-width: 920px; margin: 0 0 18px; color: #fff; border: 0; padding: 0; }
.sub { font-size: clamp(1.05rem, 2vw, 1.35rem); max-width: 720px; color: #dbe5ff; margin: 0 0 30px; line-height: 1.5; }
.cta { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 34px; }
.pistas { display: flex; flex-wrap: wrap; gap: 10px 28px; list-style: none; padding: 0; margin: 0; font-size: 15px; color: #cfdaff; }
.pistas li { padding: 0; margin: 0; }
.pistas b { color: #fff; }
@media (max-width: 900px) {
  .titular { display: block; }
  .marca-titulo { --lado: 116px !important; margin: 0 0 24px; }
}
@media (max-width: 1279px) { .marca-agua { display: none; } }
@media (max-width: 640px) { .hero { padding: 56px 18px 64px; } }
</style>
