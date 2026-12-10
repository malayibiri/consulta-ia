import { defineConfig } from 'vitepress'
import sitio from '../_data/sitio.json'
import { generarPaquete } from '../../scripts/datos-comunes.mjs'

const og = `${sitio.hostname}og.png`
const datos = generarPaquete()

export default defineConfig({
  lang: 'es-ES',
  title: sitio.nombre,
  titleTemplate: `:title · ${sitio.nombre}`,
  description:
    'La Resolución 24/2026 del MINCOM, explicada simple: qué exige, a quién obliga, cómo evaluarse y qué hacer. Evaluación, estrategia y plan de IA y datos para instituciones públicas.',
  base: sitio.base,
  cleanUrls: false,
  appearance: true,
  lastUpdated: true,
  sitemap: { hostname: sitio.hostname },
  vite: {
    define: {
      __DATOS_VERSION__: JSON.stringify(datos.version),
      __DATOS_GENERADO__: JSON.stringify(datos.generado)
    }
  },
  head: [
    ['meta', { name: 'theme-color', content: '#002A8F' }],
    ['link', { rel: 'manifest', href: `${sitio.base}manifest.webmanifest` }],
    ['link', { rel: 'apple-touch-icon', href: `${sitio.base}icons/icon-180.png` }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: sitio.nombre }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${sitio.base}favicon.svg` }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: sitio.nombre }],
    ['meta', { property: 'og:locale', content: 'es_CU' }],
    ['meta', { property: 'og:image', content: og }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: og }]
  ],
  themeConfig: {
    skipToContentLabel: 'Saltar al contenido',
    siteTitle: sitio.nombre,
    nav: [
      { text: 'La norma', link: '/resolucion/' },
      { text: 'Servicios', link: '/servicios.html' },
      { text: 'Referencias', link: '/referencias.html' },
      { text: 'Fuente', link: '/fuente.html' }
    ],
    sidebar: {
      '/resolucion/': [
        {
          text: 'La Resolución 24/2026',
          items: [
            { text: 'Qué es y a quién obliga', link: '/resolucion/' },
            { text: 'Metodología: 4 etapas', link: '/resolucion/metodologia.html' },
            { text: 'Diagnóstico y madurez', link: '/resolucion/diagnostico.html' },
            { text: 'Pirámide Funcional de IA', link: '/resolucion/piramide-ia.html' },
            { text: 'Estrategia 2026–2030', link: '/resolucion/estrategia.html' },
            { text: 'IA responsable', link: '/resolucion/ia-responsable.html' },
            { text: 'Seguimiento y gobierno', link: '/resolucion/seguimiento.html' },
            { text: 'Glosario', link: '/resolucion/glosario.html' }
          ]
        }
      ]
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar en el sitio' },
          modal: {
            noResultsText: 'Sin resultados para',
            resetButtonTitle: 'Limpiar la búsqueda',
            footer: {
              selectText: 'para abrir',
              navigateText: 'para navegar',
              closeText: 'para cerrar'
            }
          }
        }
      }
    },
    editLink: {
      pattern: `${sitio.repo}/edit/main/docs/:path`,
      text: 'Editar esta página en GitHub'
    },
    lastUpdated: { text: 'Última actualización' },
    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    darkModeSwitchLabel: 'Apariencia',
    lightModeSwitchTitle: 'Cambiar al tema claro',
    darkModeSwitchTitle: 'Cambiar al tema oscuro',
    sidebarMenuLabel: 'Menú',
    returnToTopLabel: 'Volver arriba',
    langMenuLabel: 'Idioma',
    externalLinkIcon: true
  }
})
