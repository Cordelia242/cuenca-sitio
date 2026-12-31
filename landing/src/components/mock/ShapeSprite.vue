<script setup lang="ts">
import { shapes } from './shapes'
</script>

<!-- Defines the expressive shapes once; ShapeIcon and the decorations reference them with <use>. -->
<template>
  <svg class="sprite" aria-hidden="true">
    <symbol v-for="s in shapes" :id="s.id" :key="s.id" viewBox="0 0 100 100"><path :d="s.path" /></symbol>
  </svg>
</template>

<style scoped>
.sprite {
  position: absolute;
  width: 0;
  height: 0;
}
</style>
