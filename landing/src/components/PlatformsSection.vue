<script setup lang="ts">
import { ref, watch } from 'vue'
import PhoneFrame from './mock/PhoneFrame.vue'
import AppRow from './mock/AppRow.vue'
import AppIcon from './mock/AppIcon.vue'
import type { IconName } from './mock/icons'
import { prefersReducedMotion, useInView } from '../composables/useInView'

const desk = ref<HTMLElement | null>(null)
const deskInView = useInView(desk)
const armed = ref(false)
watch(deskInView, (seen) => {
  if (seen && !prefersReducedMotion()) armed.value = true
})

const rail: { label: string; icon: IconName }[] = [
  { label: 'Inicio', icon: 'home' },
  { label: 'Planes', icon: 'pie' },
  { label: 'Movimientos', icon: 'list' },
  { label: 'Reportes', icon: 'chart' },
]
const commands = [
  { label: 'Registrar gasto', keys: 'G' },
  { label: 'Ir a Planes', keys: 'P' },
  { label: 'Abrir el calendario', keys: 'C' },
]
</script>

<template>
  <section id="plataformas" class="section" aria-labelledby="plataformas-title">
    <div class="container">
      <div class="section-head" data-reveal>
        <p class="label">Teléfono y web</p>
        <h2 id="plataformas-title">En el bolsillo y en el <em>escritorio</em></h2>
        <p class="lede">Con una cuenta, tus espacios se sincronizan entre tus dispositivos.</p>
      </div>

      <div class="cols">
        <article class="col" data-reveal>
          <div
            class="art phone-art"
            role="img"
            aria-label="Ilustración de la pantalla Movimientos de la app para Android, con movimientos de hoy y de ayer."
          >
            <div class="phone-clip parallax">
              <PhoneFrame tab="movimientos" fab>
                <template #top><span class="title">Movimientos</span></template>
                <div class="moves">
                  <div class="tools">
                    <span class="search"><AppIcon name="search" />Buscar movimientos</span>
                    <span class="filters"><AppIcon name="sliders" /></span>
                  </div>
                  <p class="day"><span>Hoy</span><span class="num">+Bs 4.737,00</span></p>
                  <div class="group">
                    <AppRow icon="arrowDownLeft" shape="galleta" tone="verde" title="Sueldo" subtitle="Banco" amount="+Bs 4.800,00" income />
                    <AppRow icon="utensils" shape="trebol" tone="amarillo" title="Almuerzo" subtitle="Billetera" amount="−Bs 38,00" />
                    <AppRow icon="car" shape="circulo" tone="azul" title="Taxi" subtitle="Billetera" amount="−Bs 25,00" />
                  </div>
                  <p class="day"><span>Ayer</span><span class="num">−Bs 60,00</span></p>
                  <div class="group">
                    <AppRow icon="wrench" shape="galleta" tone="violeta" title="Plomero" subtitle="Banco" amount="−Bs 60,00" />
                  </div>
                </div>
              </PhoneFrame>
            </div>
          </div>
          <h3>App para Android</h3>
          <p>Registra al momento, incluso sin conexión; atajos en la pantalla de inicio y en tu reloj Wear OS.</p>
        </article>

        <article class="col" data-reveal style="--i: 1">
          <div
            ref="desk"
            class="art desk"
            :class="{ armed }"
            role="img"
            aria-label="Ilustración del cliente web de Cuenca en una computadora, con la barra de navegación y la paleta de comandos abierta."
          >
            <div class="window">
              <div class="chrome"><i></i><i></i><i></i></div>
              <div class="app">
                <div class="rail">
                  <span class="rail-new"><AppIcon name="plus" /></span>
                  <span v-for="(item, i) in rail" :key="item.label" class="rail-item" :class="{ on: i === 2 }">
                    <span class="indicator"><AppIcon :name="item.icon" /></span>{{ item.label }}
                  </span>
                </div>
                <div class="main">
                  <span class="main-title">Movimientos</span>
                  <span class="sheet">
                    <span v-for="n in 5" :key="n" class="line"><i></i><b :style="{ '--w': `${72 - n * 8}%` }"></b></span>
                  </span>
                </div>
                <div class="palette">
                  <span class="palette-input">
                    <AppIcon name="search" />
                    <span class="typed">Paleta de comandos</span>
                  </span>
                  <span v-for="(c, i) in commands" :key="c.label" class="cmd" :class="{ on: i === 0 }" :style="{ '--i': i }">
                    {{ c.label }}<kbd>{{ c.keys }}</kbd>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <h3>Cliente web para computadora</h3>
          <p>
            Pensado para pantallas grandes y teclado, con paleta de comandos, atajos de teclado y calendario; para revisar el
            mes con calma. Requiere iniciar sesión con Google.
          </p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cols {
  display: grid;
  gap: var(--s4);
  margin-top: clamp(2.5rem, 5vw, 4rem);
}

@media (min-width: 900px) {
  .cols {
    grid-template-columns: 0.8fr 1.2fr;
  }
}

.col {
  display: flex;
  flex-direction: column;
  gap: var(--s3);
  padding: clamp(1.25rem, 3vw, 2rem);
  overflow: hidden;
  border-radius: var(--forma-xl);
  background: var(--md-surface-container);
}

.col h3 {
  font-size: var(--texto-title-lg);
}

.col p {
  color: var(--md-on-surface-variant);
}

.art {
  display: grid;
  place-items: center;
  height: clamp(17rem, 34vw, 22rem);
  margin-bottom: var(--s4);
  overflow: hidden;
  border-radius: var(--forma-lg-ampliada);
  background: var(--md-primary-container);
}

/* The phone peeks out of its panel. */
.phone-art {
  place-items: start center;
  padding-top: 2rem;
}

.phone-clip {
  --drift: 18px;
  --phone-fs: 12px;
}

.moves {
  padding-top: calc(12 * var(--dp));
}

.title {
  flex: 1;
  font-size: calc(22 * var(--dp));
  font-weight: var(--peso-titulo);
  text-align: center;
}

.tools {
  display: flex;
  gap: calc(8 * var(--dp));
}

.search,
.filters {
  display: flex;
  align-items: center;
  height: calc(48 * var(--dp));
  border-radius: var(--forma-completa);
  background: var(--md-surface-container-high);
  color: var(--md-on-surface-variant);
}

.search {
  flex: 1;
  gap: calc(10 * var(--dp));
  padding-inline: calc(16 * var(--dp));
  font-size: calc(16 * var(--dp));
}

.filters {
  justify-content: center;
  width: calc(48 * var(--dp));
}

.search svg,
.filters svg {
  width: calc(22 * var(--dp));
}

.day {
  display: flex;
  justify-content: space-between;
  padding: calc(16 * var(--dp)) calc(12 * var(--dp)) calc(8 * var(--dp));
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-titulo);
}

/* One surface per day, with hairlines between its movements. */
.group {
  overflow: hidden;
  border-radius: calc(20 * var(--dp));
  background: var(--md-surface-container-lowest);
}

.group > * + * {
  border-top: 1px solid var(--md-outline-variant);
}

/* Desktop window with the navigation rail of the web client. */
.desk {
  padding: 1.5rem;
}

.window {
  width: 100%;
  max-width: 34rem;
  overflow: hidden;
  border-radius: var(--forma-lg);
  background: var(--md-surface-container);
  box-shadow: var(--sombra-elevada);
  font-size: var(--texto-label-md);
}

.chrome {
  display: flex;
  gap: 0.35rem;
  padding: 0.6rem 0.9rem;
}

.chrome i {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: var(--md-outline-variant);
}

.app {
  position: relative;
  display: grid;
  grid-template-columns: 5rem 1fr;
  min-height: 16.5rem;
}

.rail {
  display: grid;
  align-content: start;
  justify-items: center;
  gap: 0.45rem;
  padding: 0.2rem 0 0.6rem;
}

.rail-new {
  display: grid;
  place-items: center;
  width: 2.4rem;
  height: 2.4rem;
  margin-bottom: 0.2rem;
  border-radius: var(--forma-md);
  background: var(--md-primary-container);
  color: var(--md-on-primary-container);
}

.rail svg {
  width: 1.1rem;
}

.rail-item {
  display: grid;
  justify-items: center;
  color: var(--md-on-surface-variant);
  font-size: 0.625rem;
  font-weight: var(--peso-medio);
  line-height: 1.4;
}

.indicator {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 1.4rem;
  border-radius: var(--forma-completa);
}

.rail-item.on {
  color: var(--md-on-surface);
  font-weight: var(--peso-titulo);
}

.on .indicator {
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

.main {
  display: grid;
  align-content: start;
  gap: 0.7rem;
  padding: 0.9rem 1rem;
  border-top-left-radius: var(--forma-lg-ampliada);
  background: var(--md-surface);
}

.main-title {
  font-size: 1.1rem;
  font-weight: var(--peso-titulo);
}

.sheet {
  display: grid;
  gap: 2px;
  overflow: hidden;
  border-radius: var(--forma-md);
}

.line {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.5rem 0.7rem;
  background: var(--md-surface-container-lowest);
}

.line i {
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 50%;
  background: var(--md-secondary-container);
}

.line b {
  width: var(--w);
  height: 0.5rem;
  border-radius: var(--forma-completa);
  background: var(--md-surface-container-highest);
}

.palette {
  position: absolute;
  top: 3rem;
  left: 50%;
  display: grid;
  width: min(80%, 19rem);
  padding: 0.5rem;
  border-radius: var(--forma-xl);
  background: var(--md-surface-container-high);
  box-shadow: var(--sombra-telefono), var(--sombra-elevada);
  transform: translateX(-50%);
}

.palette-input {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.75rem 0.7rem;
  color: var(--md-on-surface-variant);
}

.palette-input svg {
  width: 1rem;
}

.cmd {
  display: flex;
  justify-content: space-between;
  margin-top: 0.15rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--forma-lg-ampliada);
}

.cmd.on {
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}

kbd {
  padding: 0 0.4rem;
  border: 1px solid var(--md-outline-variant);
  border-radius: var(--forma-xs);
  font-family: inherit;
  font-size: 0.7rem;
}

@media (prefers-reduced-motion: no-preference) {
  .armed .palette {
    animation: palette var(--dur-reveal) var(--ease-out) 300ms both;
  }

  .armed .typed {
    animation: type 900ms steps(18, end) 700ms both;
  }

  .armed .cmd {
    animation: fade var(--dur-3) var(--ease-out) calc(1100ms + var(--i) * var(--stagger)) both;
  }

  .armed .cmd.on {
    animation:
      fade var(--dur-3) var(--ease-out) 1100ms both,
      highlight 500ms var(--ease-in-out) 1500ms both;
  }

  @keyframes palette {
    from {
      opacity: 0;
      transform: translate(-50%, 12px) scale(0.96);
    }
  }

  @keyframes type {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }

  @keyframes highlight {
    from {
      background: transparent;
    }
  }
}
</style>
