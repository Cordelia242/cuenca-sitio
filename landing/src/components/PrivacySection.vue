<script setup lang="ts">
import { ref, watch } from 'vue'
import AppIcon from './mock/AppIcon.vue'
import { prefersReducedMotion, useInView } from '../composables/useInView'
import { privacyPolicyUrl } from '../links'

const points = [
  'Tus datos se guardan en tu dispositivo y funciona sin conexión.',
  'Para uso personal no necesitas cuenta.',
  'Si inicias sesión (con Google), tus espacios se sincronizan entre dispositivos.',
  'La clave del asistente (Gemini, OpenAI o Claude) se queda en tu dispositivo y solo se envía a ese proveedor.',
  'Los reportes de errores son opcionales y vienen desactivados. Si los activas, se envían sin tu identidad y se filtran para quitar montos, títulos, notas y nombres.',
  'Puedes ver y cerrar sesiones en otros dispositivos, y borrar tu cuenta.',
]

const diagram = ref<HTMLElement | null>(null)
const inView = useInView(diagram)
const armed = ref(false)
watch(inView, (seen) => {
  if (seen && !prefersReducedMotion()) armed.value = true
})
</script>

<template>
  <section id="privacidad" class="section tonal" aria-labelledby="privacidad-title">
    <div class="container layout">
      <div>
        <div class="section-head" data-reveal>
          <p class="label">Privacidad</p>
          <h2 id="privacidad-title">Tus datos, primero en tu <em>dispositivo</em></h2>
        </div>
        <ul class="points">
          <li v-for="(p, i) in points" :key="p" data-reveal :style="{ '--i': i }">
            <span class="check"><AppIcon name="check" /></span>
            <span>{{ p }}</span>
          </li>
        </ul>
        <p class="policy" data-reveal>
          <a :href="privacyPolicyUrl">Lee la política de privacidad <AppIcon class="arrow" name="arrowRight" /></a>
        </p>
      </div>

      <div ref="diagram" class="diagram-wrap" :class="{ armed }" data-reveal>
        <svg
          class="diagram"
          viewBox="0 -28 320 348"
          role="img"
          aria-label="Diagrama: tu dispositivo en el centro, con un anillo punteado opcional de sincronización"
        >
          <g class="rings">
            <use v-for="(r, i) in [116, 98, 80]" :key="r" href="#forma-galleta" :x="160 - r" :y="160 - r" :width="2 * r" :height="2 * r" :style="{ '--i': 2 - i }" />
          </g>
          <circle
            class="sync"
            cx="160"
            cy="160"
            r="140"
            fill="none"
            stroke="var(--md-primary)"
            stroke-width="2"
            stroke-dasharray="3 9"
            stroke-linecap="round"
          />
          <g class="device">
            <rect x="132" y="120" width="56" height="80" rx="12" fill="var(--md-surface-container-lowest)" stroke="var(--md-on-surface)" stroke-width="2" />
            <g transform="translate(143.2 130) scale(0.6)">
              <rect x="0" y="0" width="56" height="10" rx="3" fill="var(--marca-magenta)" />
              <rect x="8" y="14" width="40" height="10" rx="3" fill="var(--marca-naranja)" />
              <rect x="16" y="28" width="24" height="10" rx="3" fill="var(--marca-verde)" />
              <rect x="23" y="42" width="10" height="10" rx="3" fill="var(--marca-anil)" />
            </g>
          </g>
          <g class="labels" font-size="13" font-weight="500" fill="var(--md-on-primary-container)" text-anchor="middle">
            <text x="160" y="216">Tu dispositivo</text>
            <text class="sync-label" x="160" y="-8" fill="var(--md-primary)">Sincronización (opcional)</text>
          </g>
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  align-items: center;
  gap: clamp(3rem, 6vw, 5rem);
}

@media (min-width: 960px) {
  .layout {
    grid-template-columns: 1.1fr 0.9fr;
  }
}

.points {
  display: grid;
  gap: var(--s4);
  margin: var(--s8) 0 0;
  padding: 0;
  list-style: none;
}

.points li {
  display: flex;
  gap: var(--s3);
  color: var(--md-on-surface-variant);
}

.check {
  display: grid;
  flex: none;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  margin-top: 0.05rem;
  border-radius: 50%;
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.check svg {
  width: 0.95rem;
  height: 0.95rem;
}

.policy {
  margin-top: var(--s8);
}

.policy a {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--md-primary);
  font-weight: var(--peso-titulo);
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition: text-decoration-color var(--dur-2) var(--ease-out);
}

.policy a:hover {
  text-decoration-color: var(--md-primary);
}

.diagram-wrap {
  justify-self: center;
  width: min(100%, 26rem);
}

/* Tonal layers around the device, with the app's scalloped shape. */
.rings use {
  fill: var(--md-surface-container-high);
}

.rings use:nth-child(2) {
  fill: var(--md-surface-container-highest);
}

.rings use:nth-child(3) {
  fill: var(--md-primary-container);
}

.diagram {
  display: block;
  width: 100%;
  overflow: visible;
}

.rings use,
.device {
  transform-box: view-box;
  transform-origin: 160px 160px;
}

@media (prefers-reduced-motion: no-preference) {
  .armed .rings use {
    animation: ripple var(--dur-slow) var(--ease-out) calc(200ms + var(--i) * 120ms) both;
  }

  .armed .device {
    animation: settle var(--dur-reveal) var(--ease-out) both;
  }

  .armed .sync {
    animation: dash 1.6s var(--ease-in-out) 600ms both;
  }

  .armed .sync-label {
    animation: fade var(--dur-reveal) var(--ease-out) 1.2s both;
  }

  @keyframes ripple {
    from {
      opacity: 0;
      transform: scale(0.6);
    }
  }

  @keyframes settle {
    from {
      opacity: 0;
      transform: scale(0.85);
    }
  }

  @keyframes dash {
    from {
      opacity: 0;
      stroke-dashoffset: 120;
    }
  }
}
</style>
