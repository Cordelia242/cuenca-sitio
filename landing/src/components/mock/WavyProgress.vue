<script setup lang="ts">
// Wavy progress bar of the app (`ProgresoOnduladoLineal`): active wave, gap, flat track and stop dot. The wave takes the text colour
// and `--onda` sets its length, from which the height and the stroke follow.
defineProps<{ value: number }>()
</script>

<template>
  <span class="progress" :style="{ '--avance': value }" aria-hidden="true"><i class="wave"></i><i class="track"></i></span>
</template>

<style>
/* Registered so that the wave can grow with an animation. */
@property --avance {
  syntax: '<number>';
  inherits: true;
  initial-value: 0;
}
</style>

<style scoped>
.progress {
  --largo: var(--onda, 14px);
  position: relative;
  display: block;
  height: calc(var(--largo) * 0.57);
}

.wave,
.track {
  position: absolute;
  inset: 0;
}

.wave {
  background: currentColor;
  clip-path: inset(0 calc(100% - var(--avance) * 100%) 0 0 round var(--largo));
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 8'%3E%3Cpath d='M-7 4C-4.45 6.93-2.55 6.93 0 4S4.45 1.07 7 4s4.45 2.93 7 0 4.45-2.93 7 0' fill='none' stroke='%23000' stroke-width='3'/%3E%3C/svg%3E")
    0 0 / var(--largo) 100% repeat-x;
}

.track {
  top: 50%;
  bottom: auto;
  height: calc(var(--largo) * 0.25);
  border-radius: var(--forma-completa);
  background: var(--md-surface-container-highest);
  clip-path: inset(0 0 0 min(var(--avance) * 100% + var(--largo) * 0.45, var(--avance) * 1000%) round var(--forma-completa));
  transform: translateY(-50%);
}

.track::after {
  position: absolute;
  right: 0;
  width: calc(var(--largo) * 0.25);
  height: 100%;
  border-radius: 50%;
  background: currentColor;
  content: '';
}
</style>
