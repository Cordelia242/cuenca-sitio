<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'
import type { ShapeName } from './shapes'

export type Tone = 'neutro' | 'amarillo' | 'verde' | 'azul' | 'violeta'

// Icon inside an expressive shape, the leading element of every list of the app. `--lado` sets its size.
withDefaults(defineProps<{ icon: IconName; shape?: ShapeName; tone?: Tone }>(), { shape: 'galleta', tone: 'neutro' })
</script>

<template>
  <span class="shape" :class="`tono-${tone}`" aria-hidden="true">
    <svg class="back"><use :href="`#forma-${shape}`" /></svg>
    <AppIcon class="glyph" :name="icon" />
  </span>
</template>

<style scoped>
.shape {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--lado, 3rem);
  height: var(--lado, 3rem);
  color: var(--tono-tinta);
}

.back,
.glyph {
  grid-area: 1 / 1;
}

.back {
  width: 100%;
  height: 100%;
  fill: var(--tono-fondo);
  transition: transform var(--dur-reveal) var(--ease-out);
}

.glyph {
  width: 50%;
  height: 50%;
}

@media (prefers-reduced-motion: reduce) {
  .back {
    transition: none;
  }
}
</style>
