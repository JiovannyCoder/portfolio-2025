<script setup lang="ts">
/**
 * Anneau d'amarrage entre deux modules : un collier (double trait de structure)
 * traverse la jointure, avec au centre la plaque biseautée AMARRAGE xx → yy.
 */
defineProps<{
  from: string
  to: string
}>()
const { t } = useI18n()
</script>

<template>
  <div class="dock" aria-hidden="true">
    <div class="dock-collar" />
    <div class="dock-plate chamfer chamfer-sm chamfer-hull stencil">
      {{ t('station.dock') }} {{ from }}<span class="text-(--signal)"> → </span>{{ to }}
    </div>
  </div>
</template>

<style scoped>
.dock {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 6.5rem;
}
/* Collier : deux traits parallèles + attaches régulières, pleine largeur */
.dock-collar {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 9px;
  translate: 0 -50%;
  border-block: 1px solid var(--line-strong);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='7'%3E%3Cpath d='M0 0V7' stroke='%239aa4b2' stroke-width='1'/%3E%3C/svg%3E");
  background-repeat: repeat-x;
  background-position: center;
}
:global(.dark) .dock-collar {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='7'%3E%3Cpath d='M0 0V7' stroke='%2344546a' stroke-width='1'/%3E%3C/svg%3E");
}
.dock-plate {
  --chamfer-line: var(--line-strong);
  position: relative;
  padding: 0.5rem 1.25rem;
  color: var(--ink-2);
}
</style>
