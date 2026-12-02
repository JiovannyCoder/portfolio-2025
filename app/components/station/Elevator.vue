<script setup lang="ts">
/**
 * Ascenseur de pont : bouton « retour en haut » en bas à droite.
 * Affiche le module courant (MOD xx) et une jauge d'un segment par module,
 * remplie jusqu'au module visible. Apparaît une fois le module 00 quitté.
 */
const { t } = useI18n()
const active = useActiveSection()

const modules = ['hero', 'competences', 'projets', 'experiences', 'temoignages', 'contact']
const current = computed(() => Math.max(0, modules.indexOf(active.value ?? 'hero')))
const code = computed(() => String(current.value).padStart(2, '0'))

const visible = ref(false)
function onScroll() {
  visible.value = window.scrollY > window.innerHeight * 0.8
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  // Rend le focus au début de la page pour la navigation clavier
  document.getElementById('hero-title')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="elevator">
    <button
      v-show="visible"
      type="button"
      class="elevator chamfer chamfer-hull"
      :aria-label="`${t('navigation.controls.top')} (MOD 00)`"
      :title="t('navigation.controls.top')"
      @click="toTop"
    >
      <span class="flex items-center justify-between" aria-hidden="true">
        <UIcon name="lucide-arrow-up" class="elevator-arrow size-4" />
        <span class="stencil leading-none">MOD</span>
      </span>
      <span class="elevator-code font-stencil" aria-hidden="true">{{ code }}</span>
      <span class="elevator-gauge" aria-hidden="true">
        <span
          v-for="(m, i) in modules"
          :key="m"
          :class="{ 'is-passed': i < current, 'is-on': i === current }"
        />
      </span>
    </button>
  </Transition>
</template>

<style scoped>
.elevator {
  --cut: 12px;
  --chamfer-line: var(--line-strong);
  position: fixed;
  z-index: 40;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  width: 4.75rem;
  padding: 0.625rem 0.625rem 0.5rem;
  text-align: left;
  color: var(--ink);
  cursor: pointer;
}
@media (min-width: 1024px) {
  .elevator {
    right: 1.5rem;
    bottom: 1.5rem;
    width: 5.25rem;
  }
}
.elevator-arrow {
  color: var(--ink-2);
  transition: translate 320ms cubic-bezier(0.16, 1, 0.3, 1), color 180ms cubic-bezier(0.16, 1, 0.3, 1);
}
.elevator-code {
  font-size: 2.25rem;
  line-height: 0.85;
}
.elevator-gauge {
  display: flex;
  gap: 2px;
}
.elevator-gauge span {
  flex: 1;
  height: 3px;
  background: var(--line);
  transition: background-color 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.elevator-gauge span.is-passed { background: var(--line-strong); }
.elevator-gauge span.is-on { background: var(--signal); }

.elevator:hover {
  --chamfer-line: var(--signal);
}
.elevator:hover .elevator-arrow {
  color: var(--signal-text);
  translate: 0 -3px;
}
.elevator:focus-visible {
  outline: none;
  --chamfer-line: var(--signal);
  --chamfer-fill: var(--panel);
}

/* Arrivée : la plaque monte depuis le bord bas, comme une cabine qui arrive au pont */
.elevator-enter-active,
.elevator-leave-active {
  transition: opacity 260ms cubic-bezier(0.16, 1, 0.3, 1), translate 420ms cubic-bezier(0.16, 1, 0.3, 1);
}
.elevator-enter-from,
.elevator-leave-to {
  opacity: 0;
  translate: 0 16px;
}

@media (prefers-reduced-motion: reduce) {
  .elevator-arrow,
  .elevator-gauge span,
  .elevator-enter-active,
  .elevator-leave-active {
    transition: opacity 150ms linear;
  }
  .elevator-enter-from,
  .elevator-leave-to {
    translate: none;
  }
  .elevator:hover .elevator-arrow {
    translate: none;
  }
}
</style>
