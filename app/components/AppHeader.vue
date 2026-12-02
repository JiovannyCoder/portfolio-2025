<script setup lang="ts">
const localePath = useLocalePath()
const { t, locale, setLocale } = useI18n()
const active = useActiveSection()

// Plan de pont : chaque lien porte le numéro de son module sur la page d'accueil.
const items = computed(() => [
  { id: 'hero', code: '00', label: t('navigation.links.home') },
  { id: 'competences', code: '01', label: t('navigation.links.skills') },
  { id: 'projets', code: '02', label: t('navigation.links.projects') },
  { id: 'experiences', code: '03', label: t('navigation.links.experiences') },
  { id: 'temoignages', code: '04', label: t('navigation.links.testimonials') },
  { id: 'contact', code: '05', label: t('navigation.links.contact') },
].map(item => ({ ...item, to: localePath(`/#${item.id}`) })))
</script>

<template>
  <UHeader
    :to="localePath('/')"
    mode="slideover"
    :ui="{
      root: 'bg-(--hull) backdrop-blur-none border-b border-(--line) h-16',
      container: 'max-w-[1320px] gap-6',
      center: 'hidden lg:flex',
      toggle: 'rounded-none',
      content: 'bg-(--hull)',
    }"
  >
    <template #title>
      <Logo />
    </template>

    <nav aria-label="Modules" class="flex items-stretch h-16">
      <NuxtLink
        v-for="item in items"
        :key="item.id"
        :to="item.to"
        class="deck-link group relative flex items-center gap-2 px-3 text-[0.9375rem] font-medium text-(--ink-2) hover:text-(--ink) transition-colors"
        :class="{ 'is-active': active === item.id }"
        :aria-current="active === item.id ? 'location' : undefined"
      >
        <span class="font-mono text-[0.6875rem] tabular-nums text-(--ink-3) group-[.is-active]:text-(--signal)">{{ item.code }}</span>
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <template #right>
      <UColorModeButton color="neutral" variant="ghost" class="rounded-none" />
      <div class="flex items-center h-8 shadow-[inset_0_0_0_1px_var(--line)]" role="group" aria-label="Langue / Language">
        <button
          v-for="code in (['fr', 'en'] as const)"
          :key="code"
          type="button"
          class="h-8 w-9 font-mono text-[0.6875rem] uppercase tracking-wider transition-colors"
          :class="locale === code ? 'bg-(--ink) text-(--hull)' : 'text-(--ink-2) hover:text-(--ink)'"
          :aria-pressed="locale === code"
          @click="setLocale(code)"
        >
          {{ code }}
        </button>
      </div>
    </template>

    <template #body>
      <nav class="flex flex-col border-t border-(--line)">
        <NuxtLink
          v-for="item in items"
          :key="item.id"
          :to="item.to"
          class="flex items-center gap-4 py-4 border-b border-(--line) text-lg font-medium"
        >
          <span class="font-mono text-xs text-(--ink-3)">{{ item.code }}</span>
          {{ item.label }}
        </NuxtLink>
      </nav>
    </template>
  </UHeader>
</template>

<style scoped>
/* Repère de position : un trait cyan sur l'arête basse du header, sous le module courant. */
.deck-link::after {
  content: "";
  position: absolute;
  left: 0.875rem;
  right: 0.875rem;
  bottom: -1px;
  height: 2px;
  background: var(--signal);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.deck-link.is-active {
  color: var(--ink);
}
.deck-link.is-active::after {
  transform: scaleX(1);
}
@media (prefers-reduced-motion: reduce) {
  .deck-link::after {
    transition: none;
  }
}
</style>
