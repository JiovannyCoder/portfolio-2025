<script setup lang="ts">
/**
 * En-tête de module : numéro de module au pochoir sur la ligne du titre.
 * Par défaut la description se place à droite (alignée sur le haut du bloc titre) ;
 * `stacked` la place sous le titre, pour les modules en colonne (contact).
 */
defineProps<{
  code: string
  title?: string
  description?: string
  headingId?: string
  stacked?: boolean
}>()
</script>

<template>
  <div :class="stacked ? 'flex flex-col gap-6' : 'grid gap-6 lg:grid-cols-12 lg:gap-8 items-start'">
    <div class="flex items-center gap-4" :class="{ 'lg:col-span-6': !stacked }">
      <span class="module-code shrink-0" aria-hidden="true">
        <span class="stencil block leading-none mb-1">MOD</span>
        <span class="block font-stencil text-[3.25rem] leading-[0.8] text-(--ink-3)">{{ code }}</span>
      </span>
      <h2 :id="headingId" class="text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-balance">
        <slot name="title">{{ title }}</slot>
      </h2>
    </div>
    <p
      v-if="description"
      class="measure text-(--ink-2) text-base leading-relaxed text-pretty"
      :class="{ 'lg:col-span-6 lg:pt-[1.1rem]': !stacked }"
    >
      {{ description }}
    </p>
  </div>
</template>

<style scoped>
.module-code {
  padding-right: 1rem;
  border-right: 1px solid var(--line);
}
</style>
