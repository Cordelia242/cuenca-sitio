<script setup lang="ts">
import ShapeIcon, { type Tone } from './ShapeIcon.vue'
import WavyProgress from './WavyProgress.vue'
import type { IconName } from './icons'
import type { ShapeName } from './shapes'

// One budget of the Planes screen: shape in the colour of its group, name, what was assigned, what is left and the wavy bar.
defineProps<{
  icon: IconName
  shape: ShapeName
  tone: Tone
  name: string
  note?: string
  amount: string
  value: number
}>()
</script>

<template>
  <div class="budget" :class="`tono-${tone}`">
    <div class="line">
      <ShapeIcon class="lead" :icon="icon" :shape="shape" :tone="tone" />
      <span class="text">
        <span class="name">{{ name }}</span>
        <span v-if="note" class="note">{{ note }}</span>
      </span>
      <span class="amount num">{{ amount }}</span>
    </div>
    <WavyProgress class="bar" :value="value" />
  </div>
</template>

<style scoped>
.budget {
  display: grid;
  gap: calc(8 * var(--dp));
  padding: calc(12 * var(--dp));
}

.line {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--dp));
}

.lead {
  --lado: calc(40 * var(--dp));
}

.text {
  display: grid;
  flex: 1;
  min-width: 0;
}

.name,
.amount {
  font-size: calc(14 * var(--dp));
  font-weight: var(--peso-titulo);
  line-height: calc(20 * var(--dp));
}

.note {
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-medio);
  line-height: calc(16 * var(--dp));
}

.bar {
  --onda: calc(14 * var(--dp));
  color: var(--tono-tinta);
}
</style>
