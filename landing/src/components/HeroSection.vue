<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import PhoneFrame from './mock/PhoneFrame.vue'
import AppRow from './mock/AppRow.vue'
import AppIcon from './mock/AppIcon.vue'
import ShapeIcon from './mock/ShapeIcon.vue'
import WavyProgress from './mock/WavyProgress.vue'
import { formatBs, useCountUp } from '../composables/useCountUp'
import { prefersReducedMotion } from '../composables/useInView'
import { appUrl, guideUrl } from '../links'

// Illustrative figures for the mock-up; the server renders the final state.
const AVAILABLE = 1050
const available = useCountUp(AVAILABLE)
// While `pending`, the new row is hidden and the others sit one row up; transforms only, so nothing shifts layout.
const pending = ref(false)
const play = ref(false)
let timer = 0

const headline = ['Todo', 'tu', 'dinero,', 'en', 'un', 'mismo']

onMounted(() => {
  if (prefersReducedMotion()) return
  play.value = true
  available.set(0)
  pending.value = true
  available.to(AVAILABLE, 1600, 700)
  timer = window.setTimeout(() => (pending.value = false), 2600)
})

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="container grid">
      <div class="copy">
        <p class="label enter" style="--d: 0">Presupuesto personal, local-first</p>
        <h1 id="hero-title">
          <template v-for="(word, i) in headline" :key="word">
            <span class="word enter" :style="{ '--d': 80 + i * 60 }">{{ word }}</span>{{ ' ' }}
          </template>
          <span class="word enter" :style="{ '--d': 80 + headline.length * 60 }"><span class="cauce"><em>cauce</em><svg viewBox="0 0 200 14" aria-hidden="true"><path pathLength="1" d="M4 7C13-1 19-1 28 7s15 8 24 0 15-8 24 0 15 8 24 0 15-8 24 0 15 8 24 0 15-8 24 0 15 8 24 0" /></svg></span>.</span>
        </h1>
        <p class="lede enter" style="--d: 520">
          Dale un trabajo a cada boliviano: decide a dónde va tu dinero antes de gastarlo y ten claro, en todo momento,
          cuánto te queda para lo que importa.
        </p>
        <div class="ctas enter" style="--d: 620">
          <a class="btn btn-filled" :href="appUrl">
            Abrir Cuenca
            <AppIcon class="arrow" name="arrowRight" />
          </a>
          <a class="btn btn-outlined" :href="guideUrl">Lee la guía</a>
        </div>
        <p class="note enter" style="--d: 700">
          App para Android y cliente web para computadora. <a href="#planes">Mira los planes</a>.
        </p>
      </div>

      <figure class="visual enter" style="--d: 300">
        <div
          class="stage"
          :class="{ play }"
          role="img"
          aria-label="Ejemplo ilustrativo de la pantalla Inicio de Cuenca: Bs 1.050,00 sin plan todavía con el botón Repartir en presupuestos, lo gastado este mes de lo planeado, y los movimientos recientes Almuerzo, Sueldo y Taxi."
        >
          <svg class="burst" aria-hidden="true"><use href="#forma-estallido" /></svg>
          <PhoneFrame tab="inicio" fab>
            <template #top>
              <span class="space">Personal<AppIcon name="chevronDown" /></span>
              <span class="action"><AppIcon name="bell" /></span>
              <span class="action"><AppIcon name="eye" /></span>
            </template>
            <div class="home">
              <div class="balance">
                <svg class="balance-burst" aria-hidden="true"><use href="#forma-estallido" /></svg>
                <p class="balance-label">Sin plan todavía</p>
                <p class="balance-amount num">{{ formatBs(available.value.value) }}</p>
                <span class="balance-action">Repartir en presupuestos</span>
              </div>
              <p class="heading">Este mes</p>
              <div class="month">
                <p class="month-line"><span>Gastado de lo planeado</span><span class="month-day">día 12 de 30</span></p>
                <p class="month-line num"><span><strong>Bs 1.500,00</strong> de Bs 3.750,00</span></p>
                <WavyProgress class="month-bar" :value="0.4" />
                <p class="pace">Vas al ritmo esperado</p>
              </div>
              <p class="heading">Recientes</p>
              <div class="segmentada recent" :class="{ pending }">
                <AppRow class="new" icon="utensils" shape="galleta" tone="amarillo" title="Almuerzo" subtitle="Hoy · Billetera" amount="−Bs 38,00" />
                <AppRow class="rest" icon="arrowDownLeft" shape="trebol" tone="verde" title="Sueldo" subtitle="Hoy · Banco" amount="+Bs 4.800,00" income />
                <AppRow class="rest" icon="car" shape="circulo" tone="azul" title="Taxi" subtitle="Ayer · Billetera" amount="−Bs 25,00" />
              </div>
            </div>
          </PhoneFrame>

          <div class="float parallax tono-violeta" aria-hidden="true">
            <ShapeIcon class="float-icon" icon="key" tone="violeta" />
            <span class="float-text">
              <span class="float-title"><span>Alquiler</span><span class="num">Bs 1.500</span></span>
              <WavyProgress class="float-bar" :value="1" />
            </span>
          </div>
        </div>
        <figcaption>Ejemplo ilustrativo</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero {
  overflow: clip;
  padding-block: clamp(3rem, 7vw, 6rem) clamp(4rem, 8vw, 7rem);
}

.grid {
  display: grid;
  align-items: center;
  gap: clamp(4.5rem, 12vw, 6rem);
}

@media (min-width: 960px) {
  .grid {
    grid-template-columns: 1.15fr 0.85fr;
  }
}

.copy {
  display: grid;
  justify-items: start;
  gap: var(--s6);
}

.word {
  display: inline-block;
}

/* The wave of the app's progress bars, drawn as the current under «cauce». */
.cauce {
  position: relative;
  display: inline-block;
}

.cauce svg {
  position: absolute;
  top: 96%;
  left: 0;
  width: 100%;
  overflow: visible;
}

.cauce path {
  fill: none;
  stroke: var(--md-primary);
  stroke-width: 5;
  stroke-linecap: round;
}

.ctas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s3);
  margin-top: var(--s2);
}

.note {
  color: var(--md-on-surface-variant);
  font-size: var(--texto-body-md);
}

.note a {
  color: var(--md-primary);
  font-weight: var(--peso-medio);
  text-underline-offset: 3px;
}

.visual {
  justify-self: center;
  margin: 0;
}

.visual figcaption {
  position: relative;
  margin-top: var(--s5);
  color: var(--md-on-surface-variant);
  font-size: var(--texto-label-lg);
  text-align: center;
}

.stage {
  --phone-fs: clamp(11.5px, 3.3vw, 14px);
  position: relative;
}

/* Large burst behind the phone, the decoration of the app's main card at page scale. */
.burst {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 178%;
  max-width: none;
  aspect-ratio: 1;
  fill: var(--md-primary-container);
  transform: translate(-50%, -50%);
}

/* Header of Inicio: space selector, notifications and hide amounts. */
.space {
  display: inline-flex;
  align-items: center;
  gap: calc(4 * var(--dp));
  height: calc(40 * var(--dp));
  margin-right: auto;
  padding: 0 calc(10 * var(--dp)) 0 calc(16 * var(--dp));
  border-radius: var(--forma-completa);
  background: var(--md-surface-container-high);
  font-size: calc(15 * var(--dp));
  font-weight: var(--peso-titulo);
}

.space svg,
.action svg {
  width: calc(22 * var(--dp));
}

.action {
  display: grid;
  place-items: center;
  width: calc(44 * var(--dp));
  color: var(--md-on-surface-variant);
}

.home {
  padding-top: calc(12 * var(--dp));
}

.balance {
  position: relative;
  padding: calc(20 * var(--dp));
  overflow: hidden;
  border-radius: calc(28 * var(--dp));
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.balance-burst {
  position: absolute;
  top: calc(-66 * var(--dp));
  right: calc(-48 * var(--dp));
  width: calc(148 * var(--dp));
  height: calc(148 * var(--dp));
  fill: var(--md-primary);
  opacity: 0.13;
}

.balance-label {
  font-weight: var(--peso-medio);
}

.balance-amount {
  font-size: calc(45 * var(--dp));
  font-weight: var(--peso-negrita);
  line-height: calc(56 * var(--dp));
  letter-spacing: -0.01em;
  white-space: nowrap;
}

.balance-action {
  display: inline-flex;
  align-items: center;
  height: calc(48 * var(--dp));
  margin-top: calc(14 * var(--dp));
  padding: 0 calc(18 * var(--dp));
  border-radius: var(--forma-completa);
  background: var(--md-primary);
  color: var(--md-on-primary);
  font-weight: var(--peso-titulo);
}

.heading {
  padding: calc(18 * var(--dp)) calc(4 * var(--dp)) calc(8 * var(--dp));
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-titulo);
  line-height: calc(16 * var(--dp));
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.month {
  padding: calc(18 * var(--dp)) calc(20 * var(--dp));
  border-radius: calc(20 * var(--dp));
  background: var(--md-surface-container);
}

.month-line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  color: var(--md-on-surface-variant);
  font-weight: var(--peso-medio);
}

.month-line.num {
  font-weight: var(--peso-normal);
}

.month-day {
  font-size: calc(12 * var(--dp));
}

.month strong {
  color: var(--md-on-surface);
  font-size: calc(22 * var(--dp));
  font-weight: var(--peso-negrita);
}

.month-bar {
  --onda: calc(14 * var(--dp));
  margin-block: calc(10 * var(--dp));
  color: var(--md-primary);
}

.pace {
  display: flex;
  align-items: center;
  gap: calc(8 * var(--dp));
}

.pace::before {
  width: calc(8 * var(--dp));
  height: calc(8 * var(--dp));
  border-radius: 50%;
  background: var(--ingreso);
  content: '';
}

.recent > * {
  --extremo: calc(20 * var(--dp));
}

/* Floating budget from the Planes screen. */
.float {
  --drift: 24px;
  position: absolute;
  bottom: 13%;
  left: -50%;
  display: none;
  align-items: center;
  gap: var(--s3);
  width: 15.5rem;
  padding: var(--s3);
  border: var(--borde-tarjeta);
  border-radius: var(--forma-lg-ampliada);
  background: var(--md-surface-container-lowest);
  box-shadow: var(--sombra-elevada);
  font-size: var(--texto-label-lg);
}

@media (min-width: 1100px) {
  .float {
    display: flex;
  }
}

.float-icon {
  --lado: 2.5rem;
}

.float-text {
  display: grid;
  flex: 1;
  gap: 0.4rem;
}

.float-title {
  display: flex;
  justify-content: space-between;
  font-weight: var(--peso-titulo);
}

.float-bar {
  color: var(--tono-tinta);
}

@media (prefers-reduced-motion: no-preference) {
  .cauce path {
    stroke-dasharray: 1;
    animation: draw 1.4s var(--ease-in-out) 700ms both;
  }

  .recent .new,
  .recent .rest {
    transition:
      transform 640ms var(--ease-out),
      opacity var(--dur-3) var(--ease-out) 200ms;
  }

  .recent.pending .new {
    opacity: 0;
    transition: none;
  }

  .recent.pending .rest {
    transform: translateY(-100%);
    transition: none;
  }

  .play .month-bar,
  .play .float-bar {
    animation: avance 1.2s var(--ease-out) 1.2s both;
  }

  @keyframes draw {
    from {
      stroke-dashoffset: 1;
    }
    to {
      stroke-dashoffset: 0;
    }
  }
}
</style>
