<script setup lang="ts">
import { ref, watch } from 'vue'
import AppIcon from './mock/AppIcon.vue'
import { prefersReducedMotion, useInView } from '../composables/useInView'
import { appUrl, guideUrl } from '../links'

const panel = ref<HTMLElement | null>(null)
const inView = useInView(panel)
const armed = ref(false)
watch(inView, (seen) => {
  if (seen && !prefersReducedMotion()) armed.value = true
})
</script>

<template>
  <section class="cta" aria-labelledby="cta-title">
    <div class="container">
      <div ref="panel" class="panel" :class="{ armed }" data-reveal>
        <!-- The four stepped stripes of the brand mark, drawn large as outlines. -->
        <svg class="streams" viewBox="0 0 100 100" aria-hidden="true">
          <g fill="none">
            <rect pathLength="1" x="8" y="11" width="84" height="15" rx="4.5" />
            <rect pathLength="1" x="20" y="32" width="60" height="15" rx="4.5" />
            <rect pathLength="1" x="32" y="53" width="36" height="15" rx="4.5" />
            <rect pathLength="1" x="42.5" y="74" width="15" height="15" rx="4.5" />
          </g>
        </svg>
        <h2 id="cta-title">Empieza a darle trabajo a tu <em>dinero</em></h2>
        <div class="ctas">
          <a class="btn on-panel-filled" :href="appUrl">
            Abrir Cuenca
            <AppIcon class="arrow" name="arrowRight" />
          </a>
          <a class="btn on-panel-outlined" :href="guideUrl">Lee la guía</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding-block: clamp(4rem, 9vw, 8rem);
}

/* The main card of Planes at page scale: `primary` surface with its action inverted. */
.panel {
  position: relative;
  display: grid;
  justify-items: center;
  gap: var(--s8);
  padding: clamp(3.5rem, 9vw, 7rem) var(--s6);
  overflow: hidden;
  border-radius: clamp(var(--forma-xl), 5vw, 3.5rem);
  background: var(--md-primary);
  color: var(--md-on-primary);
  text-align: center;
}

.panel h2 {
  position: relative;
  max-width: 16ch;
}

.panel h2 em {
  color: inherit;
  text-decoration: underline wavy 0.05em;
  text-underline-offset: 0.16em;
}

.streams {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(120%, 52rem);
  transform: translate(-50%, -50%);
}

.streams rect {
  stroke: currentColor;
  stroke-opacity: 0.1;
  stroke-width: 1.2;
}

.ctas {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--s3);
}

.on-panel-filled {
  --fondo: var(--md-on-primary);
  --tinta: var(--md-primary);
}

.on-panel-outlined {
  --fondo: var(--md-primary);
  --tinta: var(--md-on-primary);
  border-color: currentColor;
}

:focus-visible {
  outline-color: var(--md-on-primary);
}

@media (prefers-reduced-motion: no-preference) {
  .armed .streams rect {
    stroke-dasharray: 1.02;
    animation: stream 1.8s var(--ease-in-out) both;
  }

  .armed .streams rect:nth-child(2) {
    animation-delay: 150ms;
  }

  .armed .streams rect:nth-child(3) {
    animation-delay: 300ms;
  }

  .armed .streams rect:nth-child(4) {
    animation-delay: 450ms;
  }

  @keyframes stream {
    from {
      stroke-dashoffset: 1.02;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
}
</style>
