import { defineConfig } from 'vitepress'
import sitio from '../_data/sitio.json'
import { generarPaquete } from '../../scripts/datos-comunes.mjs'

const og = `${sitio.hostname}og.png`
const datos = generarPaquete()

const sidebarMarcos = [
  {
    text: 'Panorama',
    items: [
      { text: 'Marcos estratégicos y normativos', link: '/marcos/' }
    ]
  },
  {
    text: 'Marcos estratégicos',
    items: [
      {
        text: 'Transformación digital',
        link: '/transformacion-digital/',
        collapsed: true,
        items: [
          { text: 'Política de Transformación Digital', link: '/transformacion-digital/politica.html' },
          { text: 'Agenda Digital Cubana', link: '/transformacion-digital/agenda-digital.html' },
          { text: 'Estrategia Nacional de IA', link: '/transformacion-digital/estrategia-ia.html' },
          { text: 'Matriz de correspondencia', link: '/transformacion-digital/matriz.html' }
        ]
      }
    ]
  },
  {
    text: 'Marcos normativos',
    items: [
      { text: 'Panorama normativo', link: '/marcos/normativos.html' },
      { text: 'Protección de datos personales', link: '/marcos/proteccion-datos.html' },
      { text: 'Ciberseguridad', link: '/marcos/ciberseguridad.html' },
      { text: 'Otras disposiciones aplicables', link: '/marcos/otras-disposiciones.html' },
      {
        text: 'Resolución 24/2026',
        link: '/resolucion/',
        collapsed: true,
        items: [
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
  }
]

const sidebarMetodologia = [
  {
    text: 'Metodología de Consulta IA',
    items: [
      { text: 'Enfoque general', link: '/metodologia/' },
      { text: '1. Comprensión de la organización', link: '/metodologia/etapa-1-comprension.html' },
      { text: '2. Diagnóstico integral', link: '/metodologia/etapa-2-diagnostico.html' },
      { text: '3. Planificación y priorización', link: '/metodologia/etapa-3-planificacion.html' },
      { text: '4. Implementación', link: '/metodologia/etapa-4-implementacion.html' },
      { text: '5. Evaluación y mejora continua', link: '/metodologia/etapa-5-evaluacion.html' }
    ]
  }
]

const sidebarSectores = [
  {
    text: 'Sectores de aplicación',
    items: [
      { text: 'Panorama', link: '/sectores/' },
      { text: 'Administración Pública', link: '/sectores/administracion-publica.html' },
      { text: 'Empresas estatales', link: '/sectores/empresas-estatales.html' },
      { text: 'Empresas privadas y mipymes', link: '/sectores/empresas-privadas-mipymes.html' },
      { text: 'Cooperativas', link: '/sectores/cooperativas.html' },
      { text: 'Universidades y centros de investigación', link: '/sectores/universidades.html' }
    ]
  }
]

const sidebarRecursos = [
  {
    text: 'Recursos',
    items: [
      { text: 'Panorama de recursos', link: '/recursos/' },
      { text: 'Herramientas de autoevaluación', link: '/recursos/herramientas.html' },
      { text: 'Recursos técnicos', link: '/recursos/tecnicos.html' },
      { text: 'Referencias y fuentes', link: '/referencias.html' },
      { text: 'Glosario', link: '/resolucion/glosario.html' },
      { text: 'Texto de la Gaceta', link: '/fuente.html' }
    ]
  }
]

const sidebarAcerca = [
  {
    text: 'Acerca de Consulta IA',
    items: [
      { text: 'Presentación y enfoque', link: '/acerca/' },
      { text: 'Contacto', link: '/contacto.html' }
    ]
  }
]

export default defineConfig({
  lang: 'es-ES',
  title: sitio.nombre,
  titleTemplate: `:title · ${sitio.nombre}`,
  description:
    'Consultoría en transformación digital, gestión de información e inteligencia artificial. Marcos nacionales, metodología de diagnóstico e implementación, servicios por líneas y sectores de aplicación.',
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
      { text: 'Inicio', link: '/' },
      { text: 'Marcos', link: '/marcos/' },
      { text: 'Metodología', link: '/metodologia/' },
      { text: 'Servicios', link: '/servicios.html' },
      { text: 'Sectores', link: '/sectores/' },
      { text: 'Recursos', link: '/recursos/' },
      { text: 'Acerca de', link: '/acerca/' }
    ],
    sidebar: {
      '/referencias.md': sidebarRecursos,
      '/fuente.md': sidebarRecursos,
      '/contacto.md': sidebarAcerca,
      '/resolucion/': sidebarMarcos,
      '/transformacion-digital/': sidebarMarcos,
      '/marcos/': sidebarMarcos,
      '/metodologia/': sidebarMetodologia,
      '/sectores/': sidebarSectores,
      '/recursos/': sidebarRecursos,
      '/acerca/': sidebarAcerca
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
