<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { contacto, copiar, mailUrl, mensajeServicio, numeroLegible, servicioPorId, servicios, tgUrl, waUrl } from '../lib/data'

const elegido = ref('')
const copiado = ref(false)
let t: ReturnType<typeof setTimeout> | undefined

const mensaje = computed(() => {
  const s = elegido.value ? servicioPorId(elegido.value) : undefined
  return s ? mensajeServicio(s) : contacto.mensaje_whatsapp
})
const wa = computed(() => waUrl(mensaje.value))
const correo = computed(() => mailUrl(contacto.asunto_correo, mensaje.value))

async function copiarMensaje() {
  const ok = await copiar(mensaje.value)
  copiado.value = ok
  clearTimeout(t)
  t = setTimeout(() => { copiado.value = false }, 2400)
}
onBeforeUnmount(() => clearTimeout(t))
</script>

<template>
  <div class="cont">
    <label class="sel">
      <span>¿Sobre qué quiere hablar?</span>
      <select v-model="elegido">
        <option value="">Consulta general</option>
        <option v-for="s in servicios.servicios" :key="s.id" :value="s.id">{{ s.id }} · {{ s.nombre }}</option>
      </select>
    </label>

    <p class="vista"><span>Mensaje que se enviará:</span> {{ mensaje }}</p>

    <div class="acciones">
      <a class="btn btn-rojo" :href="wa" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn btn-azul" :href="tgUrl()" target="_blank" rel="noopener">Telegram</a>
      <a class="btn btn-borde" :href="correo">Correo</a>
      <button class="btn btn-copiar" type="button" @click="copiarMensaje">{{ copiado ? 'Copiado' : 'Copiar mensaje' }}</button>
    </div>
    <p class="sr" aria-live="polite">{{ copiado ? 'Mensaje copiado al portapapeles.' : '' }}</p>

    <dl class="datos">
      <div><dt>WhatsApp</dt><dd><a :href="wa" target="_blank" rel="noopener">{{ numeroLegible(contacto.whatsapp) }}</a></dd></div>
      <div><dt>Telegram</dt><dd><a :href="tgUrl()" target="_blank" rel="noopener">@{{ contacto.telegram }}</a></dd></div>
      <div><dt>Correo</dt><dd><a :href="'mailto:' + contacto.email">{{ contacto.email }}</a></dd></div>
      <div v-if="contacto.ubicacion"><dt>Base</dt><dd>{{ contacto.ubicacion }}</dd></div>
    </dl>

    <p class="nota">{{ contacto.nota_respuesta }}</p>
  </div>
</template>

<style scoped>
.cont { margin: 18px 0 8px; }
.sel { display: grid; gap: 6px; font-size: 12px; font-weight: 800; letter-spacing: .04em; text-transform: uppercase; color: var(--texto-2); max-width: 520px; min-width: 0; }
.sel select { font: inherit; font-size: .95rem; font-weight: 500; letter-spacing: 0; text-transform: none; color: var(--texto); background: var(--bg-card);
  border: 1px solid var(--borde); border-radius: 9px; padding: 10px 12px; width: 100%; min-width: 0; }
.vista { margin: 14px 0; padding: 12px 14px; background: var(--bg-hundido); border-left: 4px solid var(--azul-bandera); border-radius: 0 8px 8px 0; font-size: .93rem; line-height: 1.5; }
.vista span { display: block; font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--texto-2); margin-bottom: 3px; }
.acciones { display: flex; flex-wrap: wrap; gap: 9px; margin: 16px 0 6px; }
.btn-copiar { background: var(--bg-card); color: var(--texto); border: 1px solid var(--borde); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.datos { display: grid; gap: 8px; margin: 20px 0 12px; padding: 16px 18px; background: var(--bg-card); border: 1px solid var(--borde); border-radius: 14px; }
.datos div { display: grid; grid-template-columns: 100px 1fr; gap: 10px; }
.datos dt { font-size: 11px; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; color: var(--texto-2); padding-top: 2px; }
.datos dd { margin: 0; font-size: .93rem; }
.datos a { color: var(--enlace); }
.nota { font-size: .85rem; color: var(--texto-2); line-height: 1.5; }
@media (max-width: 520px) { .datos div { grid-template-columns: 1fr; gap: 2px; } }
</style>
