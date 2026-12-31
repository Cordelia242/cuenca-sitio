<script setup lang="ts">
import ShapeIcon, { type Tone } from './mock/ShapeIcon.vue'
import type { IconName } from './mock/icons'
import { rowShape } from './mock/shapes'

const moments: { when: string; text: string; icon: IconName; tone: Tone }[] = [
  {
    when: 'Antes de pagar el almuerzo',
    text: 'Miras tu presupuesto Comida y sabes si alcanza, sin hacer cuentas en la cabeza.',
    icon: 'utensils',
    tone: 'amarillo',
  },
  {
    when: 'Cuando te pasas',
    text: 'No pasa nada: cubres el sobregasto moviendo dinero desde otro presupuesto, y el plan sigue cuadrando.',
    icon: 'swap',
    tone: 'azul',
  },
  {
    when: 'A fin de mes',
    text: 'Las cuotas, el alquiler y los servicios ya tenían su dinero apartado; las metas avanzan solas.',
    icon: 'key',
    tone: 'violeta',
  },
  {
    when: 'Con quien vives',
    text: 'Compartes un espacio, registran juntos y Cuenca muestra quién debe cuánto.',
    icon: 'users',
    tone: 'verde',
  },
]
</script>

<template>
  <section id="dia-a-dia" class="section" aria-labelledby="dia-title">
    <div class="container layout">
      <div class="section-head head" data-reveal>
        <p class="label">Día a día</p>
        <h2 id="dia-title">Lo que cambia en tu <em>día a día</em></h2>
        <p class="lede">El cambio no es anotar gastos: es decidir antes a dónde va tu dinero.</p>
      </div>
      <ol class="moments segmentada">
        <li v-for="(m, i) in moments" :key="m.when" class="moment" data-reveal :style="{ '--i': i }">
          <ShapeIcon class="icon" :icon="m.icon" :shape="rowShape(i)" :tone="m.tone" />
          <div>
            <h3>{{ m.when }}</h3>
            <p>{{ m.text }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  gap: clamp(2.5rem, 5vw, 4rem);
}

@media (min-width: 960px) {
  .layout {
    grid-template-columns: 0.9fr 1.1fr;
    align-items: start;
  }

  .head {
    position: sticky;
    top: calc(var(--header-h) + 3rem);
  }
}

.moment {
  display: flex;
  gap: var(--s4);
  padding: clamp(1.25rem, 3vw, 1.75rem);
  background: var(--md-surface-container);
}

.icon {
  --lado: 3.25rem;
}

.moment:hover :deep(.back) {
  transform: rotate(40deg);
}

.moment p {
  margin-top: var(--s1);
  color: var(--md-on-surface-variant);
}

@media (prefers-reduced-motion: reduce) {
  .moment:hover :deep(.back) {
    transform: none;
  }
}
</style>
