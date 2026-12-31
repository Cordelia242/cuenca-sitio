<script setup lang="ts">
import ShapeIcon, { type Tone } from './ShapeIcon.vue'
import type { IconName } from './icons'
import type { ShapeName } from './shapes'

// One movement of the app's lists: shape with the icon of its budget, title and detail, and the amount on the right.
defineProps<{
  icon: IconName
  shape: ShapeName
  tone: Tone
  title: string
  subtitle: string
  amount: string
  income?: boolean
}>()
</script>

<template>
  <div class="row">
    <ShapeIcon class="lead" :icon="icon" :shape="shape" :tone="tone" />
    <span class="text">
      <span class="t">{{ title }}</span>
      <span class="s">{{ subtitle }}</span>
    </span>
    <span class="amount num" :class="{ income }">{{ amount }}</span>
  </div>
</template>

<style scoped>
.row {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--dp));
  padding: calc(12 * var(--dp));
}

.lead {
  --lado: calc(40 * var(--dp));
}

.text {
  display: grid;
  flex: 1;
  min-width: 0;
}

.t,
.s {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.t,
.amount {
  font-size: calc(14 * var(--dp));
  font-weight: var(--peso-titulo);
  line-height: calc(20 * var(--dp));
}

.s {
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-medio);
  line-height: calc(16 * var(--dp));
}

.amount {
  white-space: nowrap;
}

.income {
  color: var(--ingreso);
}
</style>
