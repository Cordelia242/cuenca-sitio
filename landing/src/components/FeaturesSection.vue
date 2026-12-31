<script setup lang="ts">
import { ref, watch } from 'vue'
import BudgetRow from './mock/BudgetRow.vue'
import ShapeIcon from './mock/ShapeIcon.vue'
import { rowShape } from './mock/shapes'
import type { IconName } from './mock/icons'
import { formatBs, useCountUp } from '../composables/useCountUp'
import { prefersReducedMotion, useInView } from '../composables/useInView'

const features: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Metas',
    text: 'Aparta un monto, rellena hasta un tope o mantén un saldo, con fecha límite si la necesitas.',
    icon: 'flag',
  },
  {
    title: 'Movimientos y programadas',
    text: 'Gastos, ingresos y transferencias, divididos entre presupuestos, con etiquetas; pagos que se repiten, con un calendario en la web.',
    icon: 'swap',
  },
  {
    title: 'Espacios compartidos',
    text: 'Invita con un código de un solo uso, registren gastos en común y vean los saldos entre personas.',
    icon: 'users',
  },
  {
    title: 'Préstamos',
    text: 'Lo que debes y lo que te deben, con tabla de amortización, abonos extraordinarios y simulador; exporta la tabla a Excel o PDF.',
    icon: 'receipt',
  },
  {
    title: 'Asistente de voz y atajos',
    text: 'Dicta un gasto y revísalo antes de guardarlo; usa tu propia clave de Google Gemini. Los atajos registran un movimiento con un toque.',
    icon: 'mic',
  },
  {
    title: 'Importa y respalda',
    text: 'Importa el CSV de tu banco con detección de duplicados; exporta un respaldo o un CSV cuando quieras.',
    icon: 'download',
  },
]

// Illustrative plan for the lead card. The server renders the assigned state (Bs 0 available, full bars).
const budgets = [
  { name: 'Alquiler', amount: 2000, value: 1, icon: 'key' },
  { name: 'Comida', amount: 1400, value: 1, icon: 'utensils' },
  { name: 'Transporte', amount: 600, value: 1, icon: 'bus' },
  { name: 'Ahorro', amount: 800, value: 1, icon: 'flag' },
] as const
const TOTAL = budgets.reduce((sum, b) => sum + b.amount, 0)

// Illustrative bars for the reports card (relative heights, no real data).
const bars = [0.42, 0.66, 0.5, 0.82, 0.58, 0.74, 0.9]

const lead = ref<HTMLElement | null>(null)
const inView = useInView(lead)
const available = useCountUp(0)
const armed = ref(false)
const wide = ref<HTMLElement | null>(null)
const wideInView = useInView(wide)
const chartArmed = ref(false)

watch(inView, (seen) => {
  if (!seen || prefersReducedMotion()) return
  armed.value = true
  available.set(TOTAL)
  available.to(0, 1400, 150)
})

watch(wideInView, (seen) => {
  if (seen && !prefersReducedMotion()) chartArmed.value = true
})
</script>

<template>
  <section id="funciones" class="section tonal" aria-labelledby="funciones-title">
    <div class="container">
      <div class="section-head" data-reveal>
        <p class="label">Funciones</p>
        <h2 id="funciones-title">Todo lo que necesitas para llevar tu <em>plan</em></h2>
        <p class="lede">Bolivianos por defecto; también USD y EUR.</p>
      </div>

      <ul class="bento">
        <li ref="lead" class="card item lead" data-reveal>
          <div class="text">
            <ShapeIcon class="icon" icon="target" shape="estallido" />
            <h3>Presupuesto base cero</h3>
            <p>
              Todo lo que registras aparece en «Disponible para asignar» hasta que le das un trabajo. Grupos de
              presupuestos y auto-asignar el mes.
            </p>
          </div>
          <div class="plan" :class="{ armed }" aria-hidden="true">
            <div class="plan-avail">
              <p class="plan-label">Disponible para asignar</p>
              <p class="plan-value num">{{ formatBs(available.value.value) }}</p>
            </div>
            <div class="segmentada">
              <BudgetRow
                v-for="(b, i) in budgets"
                :key="b.name"
                :style="{ '--i': i }"
                :icon="b.icon"
                :shape="rowShape(i)"
                tone="violeta"
                :name="b.name"
                :note="`de ${formatBs(b.amount)} asignados`"
                :amount="formatBs(b.amount)"
                :value="b.value"
              />
            </div>
          </div>
        </li>

        <li v-for="(f, i) in features" :key="f.title" class="card item" data-reveal :style="{ '--i': (i % 2) + 1 }">
          <ShapeIcon class="icon" :icon="f.icon" :shape="rowShape(i)" />
          <h3>{{ f.title }}</h3>
          <p>{{ f.text }}</p>
        </li>

        <li ref="wide" class="card item wide" data-reveal style="--i: 1">
          <div class="text">
            <ShapeIcon class="icon" icon="chart" shape="trebol" />
            <h3>Reportes y tableros</h3>
            <p>Arma tus propios gráficos o usa los listos: gasto por presupuesto, flujo neto, tendencias.</p>
          </div>
          <div class="chart" :class="{ armed: chartArmed }" aria-hidden="true">
            <i v-for="(h, i) in bars" :key="i" :style="{ '--h': h, '--i': i }"></i>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.bento {
  display: grid;
  gap: var(--s4);
  margin: clamp(2.5rem, 5vw, 4rem) 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 700px) {
  .bento {
    grid-template-columns: repeat(2, 1fr);
  }

  .lead,
  .wide {
    grid-column: span 2;
  }
}

@media (min-width: 1100px) {
  .bento {
    grid-template-columns: repeat(4, 1fr);
  }

  .lead {
    grid-row: span 2;
  }
}

.item {
  display: flex;
  flex-direction: column;
  gap: var(--s3);
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  border-radius: var(--forma-xl);
}

.icon {
  margin-bottom: var(--s2);
}

.item:hover .icon :deep(.back) {
  transform: rotate(40deg);
}

.item p {
  color: var(--md-on-surface-variant);
  font-size: var(--texto-body-md);
}

.text {
  display: flex;
  flex-direction: column;
  gap: var(--s3);
}

.lead {
  gap: var(--s7);
}

/* The lead card uses the app's highlighted surface. */
.lead.card {
  border-color: transparent;
  background: var(--md-primary-container);
  box-shadow: none;
}

.lead .text h3 {
  font-size: var(--texto-title-lg);
}

.lead .text h3,
.lead .text p {
  color: var(--md-on-primary-container);
}

.lead .icon {
  --tono-fondo: var(--md-primary);
  --tono-tinta: var(--md-on-primary);
}

.lead,
.wide {
  justify-content: space-between;
}

/* Mini Planes screen, at the real size of the app. */
.plan {
  --dp: 1px;
  display: grid;
  gap: var(--s2);
}

.plan .plan-avail {
  padding: var(--s4);
  border-radius: var(--forma-lg-ampliada);
  background: var(--md-primary);
}

.plan .plan-avail p {
  color: var(--md-on-primary);
}

.plan .plan-label {
  font-size: var(--texto-label-lg);
  font-weight: var(--peso-medio);
}

.plan .plan-value {
  font-size: clamp(1.9rem, 3vw, 2.4rem);
  font-weight: var(--peso-negrita);
  line-height: 1.2;
}

.plan .segmentada > * {
  --extremo: var(--forma-lg-ampliada);
}

/* Bars of the reports card. */
.chart {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  height: 7rem;
  padding-top: var(--s4);
}

.chart i {
  flex: 1;
  height: 100%;
  border-radius: var(--forma-sm) var(--forma-sm) var(--forma-xs) var(--forma-xs);
  background: var(--md-surface-container-highest);
  transform: scaleY(var(--h));
  transform-origin: bottom;
}

.chart i:last-child {
  background: var(--md-primary);
}

@media (min-width: 700px) {
  .wide {
    flex-direction: row;
    align-items: flex-end;
    gap: var(--s7);
  }

  .wide .text {
    flex: 1;
  }

  .chart {
    flex: 1;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .armed .segmentada > * :deep(.progress) {
    animation: avance var(--dur-slow) var(--ease-out) calc(200ms + var(--i) * var(--stagger)) both;
  }

  .armed.chart i {
    animation: fill-y var(--dur-reveal) var(--ease-out) calc(300ms + var(--i) * 50ms) both;
  }

  @keyframes fill-y {
    from {
      transform: scaleY(0.04);
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .item:hover .icon :deep(.back) {
    transform: none;
  }
}
</style>
