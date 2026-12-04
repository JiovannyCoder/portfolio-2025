<script setup lang="ts">
/**
 * Colonne vertébrale de la station.
 *  - ≥1024px : rail fixe de 96px à gauche (marque, modules 00–05 en libellés verticaux, panneau de commande).
 *  - <1024px : barre de commande fixe en bas (codes de module + réglages thème/langue en popover).
 */
const localePath = useLocalePath()
const { t, locale, setLocale } = useI18n()
const active = useActiveSection()
const colorMode = useColorMode()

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
  <!-- Rail desktop -->
  <aside class="rail" :aria-label="t('navigation.controls.rail')">
    <NuxtLink :to="localePath('/')" class="rail-mark" :aria-label="`Haritina.dev · ${t('navigation.links.home')}`">
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
        <path d="M7 0.5H25.5V19L19 25.5H0.5V7Z" fill="none" stroke="currentColor" stroke-width="1" />
        <rect x="8.5" y="8.5" width="9" height="9" fill="var(--signal)" />
      </svg>
    </NuxtLink>

    <nav class="rail-nav" aria-label="Modules">
      <NuxtLink
        v-for="item in items"
        :key="item.id"
        :to="item.to"
        class="rail-link"
        :class="{ 'is-active': active === item.id }"
        :aria-current="active === item.id ? 'location' : undefined"
        :title="item.label"
      >
        <span class="rail-code">{{ item.code }}</span>
        <span class="rail-label">{{ item.label }}</span>
      </NuxtLink>
    </nav>

    <div class="rail-ctrl chamfer chamfer-xs chamfer-hull">
      <div class="rail-ctrl-group" role="group" :aria-label="t('navigation.controls.theme')">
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
      <span class="rail-ctrl-rule" aria-hidden="true" />
      <div class="rail-ctrl-group" role="group" :aria-label="t('navigation.controls.language')">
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
  </aside>

  <!-- Barre de commande mobile -->
  <nav class="dockbar" aria-label="Modules">
    <NuxtLink
      v-for="item in items"
      :key="item.id"
      :to="item.to"
      class="dockbar-link"
      :class="{ 'is-active': active === item.id }"
      :aria-current="active === item.id ? 'location' : undefined"
      :aria-label="`${item.code} · ${item.label}`"
    >
      <span class="font-mono text-xs tabular-nums">{{ item.code }}</span>
    </NuxtLink>
    <UPopover :content="{ side: 'top', align: 'end', sideOffset: 10 }" :ui="{ content: 'rounded-none ring-0 bg-transparent shadow-none' }">
      <button type="button" class="dockbar-link dockbar-settings" :aria-label="t('navigation.controls.settings')">
        <UIcon name="lucide-sliders-horizontal" class="size-4" />
      </button>
      <template #content>
        <div class="dock-ctrl chamfer chamfer-xs chamfer-hull">
          <ClientOnly>
            <button
              v-for="theme in themes"
              :key="theme.value"
              type="button"
              class="ctrl-btn"
              :class="{ 'is-on': colorMode.value === theme.value }"
              :aria-pressed="colorMode.value === theme.value"
              :aria-label="theme.label"
              @click="colorMode.preference = theme.value"
            >
              <UIcon :name="theme.icon" class="size-4" />
            </button>
          </ClientOnly>
          <span class="rail-ctrl-rule" aria-hidden="true" />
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
      </template>
    </UPopover>
  </nav>
</template>

<style scoped>
/* ---------- Rail desktop ---------- */
.rail {
  display: none;
}
@media (min-width: 1024px) {
  .rail {
    position: fixed;
    z-index: 50;
    inset: 0 auto 0 0;
    width: 6rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 1.5rem 0 1.25rem;
    background: var(--panel);
    border-right: 1px solid var(--line-strong);
  }
}
.rail-mark {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-bottom: 1.25rem;
  color: var(--ink);
}
.rail-mark:hover { color: var(--signal-text); }
.rail-nav {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: none;
}
.rail-link {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.625rem;
  padding: 0.875rem 0;
  border-top: 1px solid var(--line);
  color: var(--ink-2);
  transition: color 180ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
.rail-link:last-child { border-bottom: 1px solid var(--line); }
.rail-link:hover { color: var(--ink); background: var(--panel-2); }
.rail-code {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
  color: var(--ink-3);
}
.rail-label {
  writing-mode: vertical-rl;
  rotate: 180deg;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
/* Repère du module courant : barre cyan sur l'arête gauche, qui glisse à l'activation */
.rail-link::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--signal);
  transform: scaleY(0);
  transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.rail-link.is-active { color: var(--ink); }
.rail-link.is-active .rail-code { color: var(--signal-text); }
.rail-link.is-active::before { transform: scaleY(1); }
.rail-link:focus-visible {
  outline: 2px solid var(--signal);
  outline-offset: -2px;
}
/* Écrans peu hauts : on garde les codes, le libellé passe en infobulle */
@media (min-width: 1024px) and (max-height: 820px) {
  .rail-label { display: none; }
  .rail-link { padding: 0.75rem 0; }
}

.rail-ctrl {
  --cut: 7px;
  --chamfer-line: var(--line-strong);
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 3px;
}
.rail-ctrl-group {
  display: grid;
  grid-template-columns: repeat(2, 2rem);
  gap: 2px;
}
.rail-ctrl-rule {
  align-self: stretch;
  height: 1px;
  margin: 5px 4px;
  background: var(--line);
}
.ctrl-btn {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  color: var(--ink-2);
  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
.ctrl-btn:hover { color: var(--ink); background: var(--panel); }
.ctrl-btn.is-on { background: var(--ink); color: var(--hull); }
.ctrl-btn:focus-visible { outline: 2px solid var(--signal); outline-offset: -2px; }

/* ---------- Barre de commande mobile ---------- */
.dockbar {
  position: fixed;
  z-index: 50;
  inset: auto 0 0 0;
  display: flex;
  height: calc(3.5rem + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--hull);
  border-top: 1px solid var(--line-strong);
}
@media (min-width: 1024px) {
  .dockbar { display: none; }
}
.dockbar-link {
  position: relative;
  flex: 1;
  display: grid;
  place-items: center;
  color: var(--ink-2);
  border-right: 1px solid var(--line);
}
.dockbar-link::before {
  content: "";
  position: absolute;
  left: 0.5rem;
  right: 0.5rem;
  top: -1px;
  height: 3px;
  background: var(--signal);
  transform: scaleX(0);
  transition: transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.dockbar-link.is-active { color: var(--signal-text); }
.dockbar-link.is-active::before { transform: scaleX(1); }
.dockbar-settings {
  flex: 0 0 3.5rem;
  border-right: 0;
  background: var(--panel);
}
.dockbar-link:focus-visible { outline: 2px solid var(--signal); outline-offset: -2px; }
.dock-ctrl {
  --cut: 7px;
  --chamfer-line: var(--line-strong);
  display: flex;
  align-items: stretch;
  gap: 2px;
  padding: 3px;
}
.dock-ctrl .rail-ctrl-rule {
  width: 1px;
  height: auto;
  margin: 4px 5px;
}

@media (prefers-reduced-motion: reduce) {
  .rail-link,
  .rail-link::before,
  .dockbar-link::before,
  .ctrl-btn {
    transition: none;
  }
}
</style>
