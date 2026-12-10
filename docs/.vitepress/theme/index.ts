import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './custom.css'

const comps = import.meta.glob('./components/*.vue', { eager: true }) as Record<string, { default: any }>

// PWA: solo en el build de producción. En desarrollo se sirve sin service worker.
if (import.meta.env.PROD && typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const registrar = () => {
    const base = import.meta.env.BASE_URL
    navigator.serviceWorker
      .register(`${base}sw.js`, { scope: base, updateViaCache: 'none' })
      .catch(() => { /* sin service worker: el sitio sigue funcionando */ })
  }
  if (document.readyState === 'complete') registrar()
  else window.addEventListener('load', registrar)
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    for (const [path, mod] of Object.entries(comps)) {
      const name = path.split('/').pop()!.replace('.vue', '')
      app.component(name, mod.default)
    }
    // Entrada escalonada: aparece al entrar en pantalla (visible por defecto sin JS).
    app.directive('reveal', {
      mounted(el: HTMLElement, b) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) return
        el.classList.add('rv')
        el.style.setProperty('--rv-d', `${(Number(b.value) || 0) * 70}ms`)
        const io = new IntersectionObserver(
          (es) => {
            if (es.some((e) => e.isIntersecting)) {
              el.classList.add('rv-in')
              io.disconnect()
            }
          },
          { threshold: 0.12 }
        )
        io.observe(el)
      },
      getSSRProps: () => ({})
    })
  }
} satisfies Theme
