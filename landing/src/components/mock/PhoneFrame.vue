<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'

// Recreation of the app's shell: status bar, header of each screen (`top` slot), content and the bottom navigation bar.
// Every measure is in `--dp`, the app's own unit, so `--phone-fs` (16 dp) scales the whole screen. Decorative: callers name it.
defineProps<{ tab: 'inicio' | 'planes' | 'movimientos'; fab?: boolean }>()

const tabs: { id: string; label: string; icon: IconName }[] = [
  { id: 'inicio', label: 'Inicio', icon: 'home' },
  { id: 'planes', label: 'Planes', icon: 'pie' },
  { id: 'movimientos', label: 'Movimientos', icon: 'list' },
  { id: 'mas', label: 'Más', icon: 'more' },
]
</script>

<template>
  <div class="phone" aria-hidden="true">
    <div class="status">
      <span class="num">10:00</span>
      <span class="battery"></span>
    </div>
    <div class="top">
      <slot name="top" />
    </div>
    <div class="screen">
      <slot />
      <span v-if="fab" class="fab"><AppIcon name="plus" /></span>
    </div>
    <div class="tabs">
      <span v-for="t in tabs" :key="t.id" class="tab" :class="{ on: t.id === tab }">
        <span class="indicator"><AppIcon :name="t.icon" /></span>
        {{ t.label }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.phone {
  --dp: calc(var(--phone-fs, 14px) / 16);
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: content-box;
  width: calc(360 * var(--dp));
  height: calc(764 * var(--dp));
  overflow: hidden;
  border: calc(9 * var(--dp)) solid var(--marco-telefono);
  border-radius: calc(50 * var(--dp));
  background: var(--md-surface);
  box-shadow: var(--sombra-telefono);
  color: var(--md-on-surface);
  font-size: calc(14 * var(--dp));
  line-height: 1.4;
  text-align: left;
  user-select: none;
}

.status {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: calc(12 * var(--dp)) calc(26 * var(--dp)) 0;
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-medio);
}

.battery {
  width: calc(20 * var(--dp));
  height: calc(10 * var(--dp));
  border-radius: calc(3 * var(--dp));
  background: currentColor;
}

.top {
  display: flex;
  align-items: center;
  min-height: calc(56 * var(--dp));
  padding: calc(8 * var(--dp)) calc(12 * var(--dp)) 0;
}

.screen {
  position: relative;
  flex: 1;
  min-height: 0;
  padding: 0 calc(12 * var(--dp));
  overflow: hidden;
}

.fab {
  position: absolute;
  right: calc(16 * var(--dp));
  bottom: calc(16 * var(--dp));
  display: grid;
  place-items: center;
  width: calc(64 * var(--dp));
  height: calc(64 * var(--dp));
  border-radius: calc(20 * var(--dp));
  background: var(--md-primary-container);
  box-shadow: var(--sombra-elevada);
  color: var(--md-on-primary-container);
}

.fab svg {
  width: calc(28 * var(--dp));
}

.tabs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: calc(10 * var(--dp)) calc(8 * var(--dp)) calc(18 * var(--dp));
  background: var(--md-surface-container);
}

.tab {
  display: grid;
  justify-items: center;
  gap: calc(4 * var(--dp));
  color: var(--md-on-surface-variant);
  font-size: calc(12 * var(--dp));
  font-weight: var(--peso-medio);
  line-height: calc(16 * var(--dp));
}

.indicator {
  display: grid;
  place-items: center;
  width: calc(56 * var(--dp));
  height: calc(32 * var(--dp));
  border-radius: var(--forma-completa);
}

.indicator svg {
  width: calc(24 * var(--dp));
}

.tab.on {
  color: var(--md-on-surface);
  font-weight: var(--peso-negrita);
}

.on .indicator {
  background: var(--md-secondary-container);
  color: var(--md-on-secondary-container);
}
</style>
