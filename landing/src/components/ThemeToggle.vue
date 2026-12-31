<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppIcon from './mock/AppIcon.vue'
import { useTheme } from '../composables/useTheme'

const { theme, toggle } = useTheme()
// The toggle needs JS; until the page is interactive it keeps its space but stays hidden, so nothing shifts.
const ready = ref(false)
onMounted(() => (ready.value = true))
</script>

<template>
  <button
    type="button"
    class="toggle"
    :class="[theme, { ready }]"
    :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
    @click="toggle"
  >
    <AppIcon class="sun" name="sun" />
    <AppIcon class="moon" name="moon" />
  </button>
</template>

<style scoped>
.toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--md-on-surface-variant);
  cursor: pointer;
  transition:
    background-color var(--dur-2) var(--ease-out),
    transform var(--dur-3) var(--ease-out);
}

.toggle:not(.ready) {
  visibility: hidden;
}

.toggle:hover {
  background: color-mix(in srgb, currentColor var(--capa-hover), transparent);
  transform: rotate(-12deg);
}

.toggle svg {
  grid-area: 1 / 1;
  width: 1.4rem;
  height: 1.4rem;
  transition:
    transform var(--dur-3) var(--ease-out),
    opacity var(--dur-2) var(--ease-out);
}

.moon {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}

.dark .sun {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}

.dark .moon {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .toggle,
  .toggle svg {
    transition: opacity var(--dur-2);
  }

  .toggle:hover,
  .moon,
  .dark .sun {
    transform: none;
  }
}
</style>
