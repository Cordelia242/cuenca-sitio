<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PhoneFrame from './mock/PhoneFrame.vue'
import AppIcon from './mock/AppIcon.vue'
import BudgetRow from './mock/BudgetRow.vue'
import { rowShape } from './mock/shapes'
import type { IconName } from './mock/icons'
import { formatBs, useCountUp } from '../composables/useCountUp'

const steps = [
  'Registra tus cuentas y tu dinero.',
  'Asigna cada boliviano a un presupuesto hasta que «Disponible para asignar» llegue a Bs 0.',
  'Registra tus gastos (a mano, con un atajo o con tu voz).',
  'Ajusta sobre la marcha: mueve dinero cuando la vida cambia.',
]

// Illustrative screen state for each step: available amount, what was assigned to each budget, what is left, and a status line.
const budgets: { name: string; icon: IconName }[] = [
  { name: 'Alquiler', icon: 'key' },
  { name: 'Comida', icon: 'utensils' },
  { name: 'Transporte', icon: 'bus' },
  { name: 'Ahorro', icon: 'flag' },
]
const states = [
  { available: 4800, assigned: [0, 0, 0, 0], left: [0, 0, 0, 0], status: 'Billetera Bs 1.200 · Banco Bs 3.600', icon: 'wallet' },
  { available: 0, assigned: [2000, 1400, 600, 800], left: [2000, 1400, 600, 800], status: 'Todo tu dinero tiene un trabajo', icon: 'check' },
  { available: 0, assigned: [2000, 1400, 600, 800], left: [2000, 980, 600, 800], status: 'Supermercado −Bs 420,00 en Comida', icon: 'utensils' },
  { available: 0, assigned: [2000, 1600, 400, 800], left: [2000, 1180, 400, 800], status: 'Movido Bs 200 de Transporte a Comida', icon: 'swap' },
] as const

// The server renders the last step, which is also what readers without JS see next to the full list.
const FIRST = states[0]
const FINAL = states[3]
const active = ref(states.length - 1)
const state = computed(() => states[active.value] ?? FINAL)
const available = useCountUp(FINAL.available)
const left = budgets.map((_, i) => useCountUp(FINAL.left[i] ?? 0))
const groupTotal = computed(() => left.reduce((sum, count) => sum + count.value.value, 0))

function note(i: number) {
  const assigned = state.value.assigned[i] ?? 0
  return assigned > 0 ? `de ${formatBs(assigned)} asignados` : undefined
}

// Share of the budget still available, against what the step has assigned to it.
function share(i: number) {
  const assigned = state.value.assigned[i] ?? 0
  return assigned > 0 ? Math.min((left[i]?.value.value ?? 0) / assigned, 1) : 0
}

watch(active, () => {
  available.to(state.value.available, 700)
  left.forEach((count, i) => count.to(state.value.left[i] ?? 0, 700))
})

const stepEls = ref<HTMLElement[]>([])
// Set once the observer drives the steps; only then are inactive steps dimmed.
const ready = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  ready.value = true
  active.value = 0
  available.set(FIRST.available)
  left.forEach((count, i) => count.set(FIRST.left[i] ?? 0))
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = Number((entry.target as HTMLElement).dataset.step)
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  stepEls.value.forEach((el) => observer?.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="como-funciona" class="section how" aria-labelledby="como-title">
    <div class="container">
      <div class="section-head" data-reveal>
        <p class="label">Paso a paso</p>
        <h2 id="como-title">Cómo <em>funciona</em></h2>
      </div>

      <div class="story" :class="{ ready }">
        <div class="pin">
          <div
            class="stage"
            role="img"
            aria-label="Ejemplo ilustrativo de la pantalla Planes: Disponible para asignar y cuatro presupuestos, Alquiler, Comida, Transporte y Ahorro, que cambian con cada paso."
          >
            <PhoneFrame tab="planes">
              <template #top>
                <span class="title">Planes</span>
                <span class="month"><AppIcon name="chevronLeft" />dic 2026<AppIcon name="chevronRight" /></span>
                <span class="find"><AppIcon name="search" /></span>
              </template>
              <div class="plan">
                <div class="avail">
                  <p class="avail-label">Disponible para asignar <AppIcon name="more" /></p>
                  <p class="avail-amount num">{{ formatBs(available.value.value) }}</p>
                  <span class="assign" :class="{ off: state.available === 0 }"><span>Asignar</span></span>
                </div>
                <p class="group"><span>Mes a mes</span><span class="group-total num">{{ formatBs(groupTotal) }}</span><AppIcon name="chevronDown" /></p>
                <div class="segmentada list">
                  <BudgetRow
                    v-for="(b, i) in budgets"
                    :key="b.name"
                    :icon="b.icon"
                    :shape="rowShape(i)"
                    tone="violeta"
                    :name="b.name"
                    :note="note(i)"
                    :amount="formatBs(left[i]?.value.value ?? 0)"
                    :value="share(i)"
                  />
                </div>
                <Transition name="status" mode="out-in">
                  <p :key="active" class="status">
                    <AppIcon :name="state.icon" />
                    {{ state.status }}
                  </p>
                </Transition>
              </div>
            </PhoneFrame>
          </div>
        </div>

        <ol class="steps">
          <li
            v-for="(s, i) in steps"
            :key="s"
            ref="stepEls"
            class="step"
            :class="{ on: active === i }"
            :data-step="i"
            :aria-current="active === i ? 'step' : undefined"
          >
            <span class="n" aria-hidden="true"><svg><use href="#forma-galleta" /></svg>{{ i + 1 }}</span>
            <p>{{ s }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.story {
  display: grid;
  gap: var(--s7);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

.pin {
  display: none;
}

.steps {
  display: grid;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}

.step {
  display: grid;
  gap: var(--s4);
  padding-block: var(--s6);
}

/* Step number inside the app's burst shape. */
.n {
  position: relative;
  display: grid;
  place-items: center;
  width: 4rem;
  height: 4rem;
  color: var(--md-on-primary-container);
  font-size: var(--texto-title-lg);
  font-weight: var(--peso-negrita);
}

.n svg {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  fill: var(--md-primary-container);
}

.steps {
  isolation: isolate;
}

.step p {
  max-width: 26ch;
  font-size: var(--texto-headline);
  font-weight: var(--peso-medio);
  line-height: 1.25;
  letter-spacing: -0.01em;
}

/* Pinned storytelling: the phone stays while the steps scroll past. */
@media (min-width: 960px) {
  .story {
    grid-template-columns: 0.9fr 1.1fr;
    gap: clamp(3rem, 6vw, 6rem);
  }

  .pin {
    position: sticky;
    top: calc(var(--header-h) + 2rem);
    display: grid;
    place-items: center;
    align-self: start;
    height: calc(100vh - var(--header-h) - 4rem);
  }

  .stage {
    --phone-fs: clamp(11px, 1.6vh, 14px);
  }

  .step {
    align-content: center;
    min-height: 70vh;
    border-top: 0;
  }

  /* Inactive steps step back; the colour keeps AA contrast. */
  .ready .step p,
  .ready .step .n,
  .ready .step .n svg {
    transition:
      color var(--dur-3) var(--ease-in-out),
      fill var(--dur-3) var(--ease-in-out),
      transform var(--dur-reveal) var(--ease-out);
  }

  .ready .step:not(.on) p,
  .ready .step:not(.on) .n {
    color: var(--md-on-surface-variant);
  }

  .ready .step:not(.on) .n svg {
    fill: var(--md-surface-container-high);
    transform: rotate(-40deg);
  }
}

/* Header of Planes: title, month and search. */
.title {
  margin-right: auto;
  padding-left: calc(8 * var(--dp));
  font-size: calc(28 * var(--dp));
  font-weight: var(--peso-negrita);
}

.month {
  display: inline-flex;
  align-items: center;
  gap: calc(10 * var(--dp));
  font-weight: var(--peso-titulo);
}

.month svg,
.find svg {
  width: calc(22 * var(--dp));
  color: var(--md-on-surface-variant);
}

.find {
  display: grid;
  place-items: center;
  width: calc(44 * var(--dp));
}

.plan {
  padding: calc(14 * var(--dp)) calc(4 * var(--dp)) 0;
}

.avail {
  padding: calc(16 * var(--dp));
  border-radius: calc(28 * var(--dp));
  background: var(--md-primary);
  color: var(--md-on-primary);
}

.avail-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-medio);
}

.avail-label svg {
  width: calc(20 * var(--dp));
}

.avail-amount {
  font-size: calc(32 * var(--dp));
  font-weight: var(--peso-negrita);
  line-height: calc(40 * var(--dp));
}

.assign {
  display: grid;
  place-items: center;
  height: calc(48 * var(--dp));
  margin-top: calc(8 * var(--dp));
  border-radius: var(--forma-completa);
  background: var(--md-on-primary);
  color: var(--md-primary);
  font-weight: var(--peso-titulo);
  transition: opacity var(--dur-3) var(--ease-in-out);
}

/* Nothing left to assign: the app disables the button. */
.assign.off {
  opacity: 0.5;
}

.group {
  display: flex;
  align-items: center;
  gap: calc(8 * var(--dp));
  height: calc(48 * var(--dp));
  padding-inline: calc(8 * var(--dp));
  color: var(--grupo-violeta-tinta);
  font-weight: var(--peso-titulo);
}

.group::before {
  width: calc(8 * var(--dp));
  height: calc(8 * var(--dp));
  background: currentColor;
  content: '';
  transform: rotate(45deg);
}

.group-total {
  margin-left: auto;
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
}

.group svg {
  width: calc(14 * var(--dp));
  color: var(--md-on-surface-variant);
}

.list > * {
  --extremo: calc(20 * var(--dp));
}

/* The app's toast, over the content. */
.status {
  position: absolute;
  right: calc(12 * var(--dp));
  bottom: calc(12 * var(--dp));
  left: calc(12 * var(--dp));
  display: flex;
  align-items: center;
  gap: calc(10 * var(--dp));
  padding: calc(12 * var(--dp)) calc(16 * var(--dp));
  border-radius: calc(12 * var(--dp));
  background: var(--md-inverse-surface);
  box-shadow: var(--sombra-elevada);
  color: var(--md-inverse-on-surface);
  font-size: calc(13 * var(--dp));
  font-weight: var(--peso-medio);
}

.status svg {
  flex: none;
  width: calc(18 * var(--dp));
}

.status-enter-active,
.status-leave-active {
  transition:
    opacity var(--dur-3) var(--ease-out),
    transform var(--dur-3) var(--ease-out);
}

.status-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.status-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .ready .step:not(.on) .n svg {
    transform: none;
  }

  .status-enter-from,
  .status-leave-to {
    transform: none;
  }
}
</style>
