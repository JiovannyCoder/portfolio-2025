<script setup lang="ts">
/**
 * Anneau d'amarrage entre deux modules : deux demi-bandes de placage (marches à 45°,
 * hachures) qui convergent vers la plaque biseautée AMARRAGE xx → yy.
 */
defineProps<{
  from: string
  to: string
}>()
const { t } = useI18n()
</script>

<template>
  <div class="dock" aria-hidden="true">
    <div class="dock-side">
      <StationPlating variant="dock" />
    </div>
    <div class="dock-plate chamfer chamfer-sm chamfer-hull stencil">
      {{ t('station.dock') }} {{ from }}<span class="text-(--signal-text)"> → </span>{{ to }}
    </div>
    <div class="dock-side">
      <StationPlating variant="dock" flip />
    </div>
  </div>
</template>

<style scoped>
.dock {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  height: 6.5rem;
  margin-bottom: clamp(2rem, 4vw, 3.5rem); /* respiration entre l'anneau et l'en-tête du module */
}
.dock-side {
  height: 40px;
}
.dock-plate {
  --chamfer-line: var(--line-strong);
  padding: 0.5rem 1.25rem;
  color: var(--ink-2);
  white-space: nowrap;
}
</style>
