<script setup lang="ts">
const localePath = useLocalePath()
const { t, locale, setLocale } = useI18n()
const active = useActiveSection()
const colorMode = useColorMode()

// Plan de pont : chaque lien porte le numéro de son module sur la page d'accueil.
const items = computed(() => [
  { id: 'hero', code: '00', label: t('navigation.links.home') },
  { id: 'competences', code: '01', label: t('navigation.links.skills') },
  { id: 'projets', code: '02', label: t('navigation.links.projects') },
  { id: 'experiences', code: '03', label: t('navigation.links.experiences') },
  { id: 'temoignages', code: '04', label: t('navigation.links.testimonials') },
  { id: 'contact', code: '05', label: t('navigation.links.contact') },
].map(item => ({ ...item, to: localePath(`/#${item.id}`) })))

const themes = computed(() => [
  { value: 'light', icon: 'lucide-sun', label: t('navigation.controls.light') },
  { value: 'dark', icon: 'lucide-moon', label: t('navigation.controls.dark') },
] as const)
</script>

<template>
  <UHeader
    :to="localePath('/')"
    mode="slideover"
    :ui="{
      root: 'bg-(--hull) backdrop-blur-none border-b border-(--line) h-16',
      container: 'max-w-[1320px] gap-6',
      center: 'hidden lg:flex',
      right: 'gap-2',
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
        <span class="font-mono text-[0.6875rem] tabular-nums text-(--ink-3) group-[.is-active]:text-(--signal-text)">{{ item.code }}</span>
        <span>{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <template #right>
      <!-- Panneau de commande : thème + langue dans une même plaque biseautée -->
      <div class="ctrl chamfer chamfer-xs chamfer-hull">
        <div class="ctrl-group" role="group" :aria-label="t('navigation.controls.theme')">
          <ClientOnly>
            <button
              v-for="theme in themes"
              :key="theme.value"
              type="button"
              class="ctrl-btn"
              :class="{ 'is-on': colorMode.value === theme.value }"
              :aria-pressed="colorMode.value === theme.value"
              :aria-label="theme.label"
              :title="theme.label"
              @click="colorMode.preference = theme.value"
            >
              <UIcon :name="theme.icon" class="size-4" />
            </button>
            <template #fallback>
              <span v-for="theme in themes" :key="theme.value" class="ctrl-btn" aria-hidden="true">
                <UIcon :name="theme.icon" class="size-4" />
              </span>
            </template>
          </ClientOnly>
        </div>
        <span class="ctrl-rule" aria-hidden="true" />
        <div class="ctrl-group" role="group" :aria-label="t('navigation.controls.language')">
          <button
            v-for="code in (['fr', 'en'] as const)"
            :key="code"
            type="button"
            class="ctrl-btn font-mono text-[0.6875rem] uppercase tracking-wider"
            :class="{ 'is-on': locale === code }"
            :aria-pressed="locale === code"
            @click="setLocale(code)"
          >
            {{ code }}
          </button>
        </div>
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

    <!-- Languette de coque : plaque à bords coupés à 45° accrochée sous l'arête du header -->
    <template #bottom>
      <svg class="hull-tab" viewBox="0 0 360 9" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
        <path class="tab-fill" d="M0 0H360L351 9H9Z" />
        <path class="tab-edge" d="M0 0L9 9H351L360 0" />
        <g class="tab-hatch">
          <path d="M320 2h4l-5 5h-4z" />
          <path d="M328 2h4l-5 5h-4z" />
          <path d="M336 2h4l-5 5h-4z" />
        </g>
      </svg>
    </template>
  </UHeader>
</template>

<style scoped>
/* Repère de position : un trait cyan sur l'arête basse du header, sous le module courant. */
.deck-link::after {
  content: "";
  position: absolute;
  left: 0.75rem;
  right: 0.75rem;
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

/* Panneau de commande */
.ctrl {
  --cut: 7px;
  --chamfer-line: var(--line-strong);
  display: flex;
  align-items: stretch;
  height: 2.25rem;
  padding: 3px;
}
.ctrl-group {
  display: flex;
  gap: 2px;
}
.ctrl-rule {
  width: 1px;
  margin: 4px 5px;
  background: var(--line);
}
.ctrl-btn {
  display: grid;
  place-items: center;
  width: 2rem;
  color: var(--ink-2);
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
.ctrl-btn:hover {
  color: var(--ink);
  background: var(--panel);
}
.ctrl-btn.is-on {
  background: var(--ink);
  color: var(--hull);
}
.ctrl-btn:focus-visible {
  outline: 2px solid var(--signal);
  outline-offset: -2px;
}

/* Languette sous le header */
/* Alignée sur le bord gauche du conteneur (sous le logo), à l'écart du placage du hero à droite */
.hull-tab {
  position: absolute;
  left: max(1rem, calc((100% - 1320px) / 2 + 2rem));
  top: 100%;
  width: min(360px, 60vw);
  height: 9px;
  pointer-events: none;
}
@media (min-width: 640px) and (max-width: 1023px) {
  .hull-tab { left: 1.5rem; }
}
.tab-fill { fill: var(--panel-2); }
.tab-edge {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.tab-hatch { fill: var(--line-strong); }

@media (prefers-reduced-motion: reduce) {
  .deck-link::after,
  .ctrl-btn {
    transition: none;
  }
}
</style>
