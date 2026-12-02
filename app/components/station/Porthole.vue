<script setup lang="ts">
/**
 * Hublot du module 00 : cadre octogonal qui montre un projet à la fois.
 * Le rail de vignettes numérotées (tablist) pilote le hublot ; changer de projet
 * ouvre un iris octogonal depuis le centre (fondu simple en mouvement réduit).
 */
const props = defineProps<{ projects: Project[] }>()
const { t } = useI18n()
const localePath = useLocalePath()

const index = ref(0)
const current = computed(() => props.projects[index.value])
const total = computed(() => props.projects.length)
const pad = (n: number) => String(n).padStart(2, '0')

watch(() => props.projects, () => {
  if (index.value >= props.projects.length) index.value = 0
})

const tabs = ref<HTMLButtonElement[]>([])
function select(i: number, focus = false) {
  const n = props.projects.length
  if (!n) return
  index.value = (i + n) % n
  if (focus) nextTick(() => tabs.value[index.value]?.focus())
}
function onKey(e: KeyboardEvent) {
  const map: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
  if (e.key in map) {
    e.preventDefault()
    select(index.value + map[e.key]!, true)
  }
  else if (e.key === 'Home') { e.preventDefault(); select(0, true) }
  else if (e.key === 'End') { e.preventDefault(); select(props.projects.length - 1, true) }
}
</script>

<template>
  <div v-if="current" class="porthole-unit">
    <!-- Marquages du cadre -->
    <div class="flex items-center justify-between mb-3" aria-hidden="true">
      <span class="stencil">MOD-02 · {{ t('home.hero.viewer.label') }}</span>
      <span class="stencil tabular-nums">{{ t('home.hero.viewer.view') }} <span class="text-(--signal)">{{ pad(index + 1) }}</span> / {{ pad(total) }}</span>
    </div>

    <div class="porthole-row">
      <div
        id="porthole-panel"
        role="tabpanel"
        :aria-labelledby="`porthole-tab-${index}`"
        class="porthole"
      >
        <span class="rim2" aria-hidden="true" />
        <span class="tick tick-t" aria-hidden="true" />
        <span class="tick tick-b" aria-hidden="true" />
        <span class="tick tick-l" aria-hidden="true" />
        <span class="tick tick-r" aria-hidden="true" />
        <span v-for="n in 4" :key="n" class="fastener" :class="`fastener-${n}`" aria-hidden="true" />

        <div class="porthole-window">
          <div class="porthole-glass">
            <Transition name="iris">
              <div :key="current.slug" class="absolute inset-0">
                <img
                  v-if="current.image"
                  :src="current.image"
                  :alt="current.name"
                  width="1200"
                  height="900"
                  decoding="async"
                  class="h-full w-full object-cover object-top"
                >
                <div v-else class="grid h-full place-items-center hull-grid">
                  <span class="stencil">{{ t('home.hero.viewer.noImage') }}</span>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <!-- Rail de vignettes numérotées -->
      <div
        role="tablist"
        aria-orientation="vertical"
        :aria-label="t('home.hero.viewer.label')"
        class="rail"
        @keydown="onKey"
      >
        <button
          v-for="(project, i) in projects"
          :id="`porthole-tab-${i}`"
          :key="project.slug"
          ref="tabs"
          type="button"
          role="tab"
          :aria-selected="i === index"
          :aria-label="`${pad(i + 1)} · ${project.name}`"
          aria-controls="porthole-panel"
          :tabindex="i === index ? 0 : -1"
          class="thumb chamfer chamfer-xs"
          :class="{ 'is-active': i === index }"
          @click="select(i)"
        >
          <span class="thumb-img">
            <img v-if="project.image" :src="project.image" alt="" width="240" height="180" decoding="async" class="h-full w-full object-cover object-top">
          </span>
          <span class="thumb-code">{{ pad(i + 1) }}</span>
        </button>
      </div>
    </div>

    <!-- Lèvre basse : légende complète du projet actif -->
    <div class="chamfer chamfer-sm chamfer-hull mt-3 px-4 py-3 sm:px-5">
      <div class="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
        <span class="stencil text-(--signal)">MOD-02/{{ pad(index + 1) }}</span>
        <p class="text-lg font-semibold leading-tight">{{ current.name }}</p>
      </div>
      <div class="mt-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p class="font-mono text-[0.6875rem] leading-relaxed text-(--ink-2)">
          {{ current.stacks.join(' · ') }}
        </p>
        <div class="flex items-center gap-5">
          <a
            v-if="current.link"
            :href="current.link"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-(--ink-2) hover:text-(--signal) underline-offset-4 hover:underline"
          >
            {{ t('home.hero.viewer.live') }}
            <UIcon name="lucide-arrow-up-right" class="size-4" />
          </a>
          <NuxtLink
            :to="localePath(`/projets/${current.slug}`)"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-(--ink) hover:text-(--signal) underline-offset-4 hover:underline"
          >
            {{ t('home.hero.viewer.caseStudy') }}
            <UIcon name="lucide-arrow-right" class="size-4" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.porthole-row {
  display: grid;
  gap: 0.75rem;
}
@media (min-width: 640px) {
  .porthole-row {
    grid-template-columns: minmax(0, 1fr) 4.75rem;
    align-items: stretch;
  }
}

.porthole {
  --c: 44px;
  --rim: 14px;
  position: relative;
  aspect-ratio: 4 / 3;
  background: var(--line-strong);
  clip-path: polygon(var(--c) 0, calc(100% - var(--c)) 0, 100% var(--c), 100% calc(100% - var(--c)), calc(100% - var(--c)) 100%, var(--c) 100%, 0 calc(100% - var(--c)), 0 var(--c));
}
/* Anneau du hublot (fond panneau, trait 1px conservé sur les diagonales) */
.porthole::before {
  --ci: calc(var(--c) - 0.586px);
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--panel);
  clip-path: polygon(var(--ci) 0, calc(100% - var(--ci)) 0, 100% var(--ci), 100% calc(100% - var(--ci)), calc(100% - var(--ci)) 100%, var(--ci) 100%, 0 calc(100% - var(--ci)), 0 var(--ci));
}
/* Second anneau, en retrait de 5px : trait 1px (couche) + remplissage (::before) */
.rim2 {
  --ca: calc(var(--c) - 5px * 0.414);
  position: absolute;
  inset: 5px;
  background: var(--line);
  clip-path: polygon(var(--ca) 0, calc(100% - var(--ca)) 0, 100% var(--ca), 100% calc(100% - var(--ca)), calc(100% - var(--ca)) 100%, var(--ca) 100%, 0 calc(100% - var(--ca)), 0 var(--ca));
}
.rim2::before {
  --cb: calc(var(--ca) - 0.586px);
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--panel);
  clip-path: polygon(var(--cb) 0, calc(100% - var(--cb)) 0, 100% var(--cb), 100% calc(100% - var(--cb)), calc(100% - var(--cb)) 100%, var(--cb) 100%, 0 calc(100% - var(--cb)), 0 var(--cb));
}
.porthole-window {
  --cw: calc(var(--c) - var(--rim) * 0.414);
  position: absolute;
  z-index: 1;
  inset: var(--rim);
  background: var(--line-strong);
  clip-path: polygon(var(--cw) 0, calc(100% - var(--cw)) 0, 100% var(--cw), 100% calc(100% - var(--cw)), calc(100% - var(--cw)) 100%, var(--cw) 100%, 0 calc(100% - var(--cw)), 0 var(--cw));
}
.porthole-glass {
  --cg: calc(var(--cw) - 0.586px);
  position: absolute;
  inset: 1px;
  overflow: hidden;
  background: var(--hull);
  clip-path: polygon(var(--cg) 0, calc(100% - var(--cg)) 0, 100% var(--cg), 100% calc(100% - var(--cg)), calc(100% - var(--cg)) 100%, var(--cg) 100%, 0 calc(100% - var(--cg)), 0 var(--cg));
}
/* Repères au milieu de chaque arête, attaches sur l'anneau */
.tick {
  position: absolute;
  z-index: 2;
  background: var(--line-strong);
}
.tick-t, .tick-b { left: 50%; width: 1px; height: var(--rim); }
.tick-t { top: 0; }
.tick-b { bottom: 0; }
.tick-l, .tick-r { top: 50%; height: 1px; width: var(--rim); }
.tick-l { left: 0; }
.tick-r { right: 0; }
.fastener {
  position: absolute;
  z-index: 2;
  width: 4px;
  height: 4px;
  background: var(--line-strong);
}
.fastener-1 { top: 5px; left: 25%; }
.fastener-2 { top: 5px; right: 25%; }
.fastener-3 { bottom: 5px; left: 25%; }
.fastener-4 { bottom: 5px; right: 25%; }

/* Iris : le nouveau projet s'ouvre depuis le centre en octogone, l'ancien reste dessous. */
.iris-enter-active {
  z-index: 1;
  transition: clip-path 620ms cubic-bezier(0.16, 1, 0.3, 1);
}
.iris-enter-from {
  clip-path: polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%, 50% 50%);
}
.iris-enter-to {
  clip-path: polygon(20% -40%, 80% -40%, 140% 20%, 140% 80%, 80% 140%, 20% 140%, -40% 80%, -40% 20%);
}
.iris-leave-active {
  transition: opacity 1ms linear 620ms;
}
.iris-leave-to {
  opacity: 0;
}

/* Rail : colonne verticale sur desktop, rangée défilante sur mobile */
.rail {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 4.75rem;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  scroll-snap-type: x mandatory;
}
.rail::-webkit-scrollbar { display: none; }
@media (min-width: 640px) {
  .rail {
    grid-auto-flow: row;
    grid-auto-columns: auto;
    grid-template-rows: repeat(6, minmax(0, 1fr));
    overflow: visible;
  }
}
.thumb {
  --chamfer-fill: var(--hull);
  scroll-snap-align: start;
  position: relative;
  display: block;
  padding: 3px;
  aspect-ratio: 4 / 3;
  min-height: 0;
}
@media (min-width: 640px) {
  .thumb { aspect-ratio: auto; }
}
.thumb-img {
  display: block;
  height: 100%;
  overflow: hidden;
  background: var(--panel);
  opacity: 0.55;
  filter: grayscale(1);
  transition: opacity 220ms cubic-bezier(0.16, 1, 0.3, 1), filter 220ms cubic-bezier(0.16, 1, 0.3, 1);
}
.thumb-code {
  position: absolute;
  left: 3px;
  bottom: 3px;
  padding: 2px 5px;
  font-family: var(--font-mono);
  font-size: 0.625rem;
  line-height: 1.3;
  background: var(--hull);
  color: var(--ink-2);
}
.thumb:hover .thumb-img { opacity: 0.85; filter: grayscale(0.3); }
.thumb:hover { --chamfer-line: var(--line-strong); }
.thumb.is-active { --chamfer-line: var(--signal); }
.thumb.is-active .thumb-img { opacity: 1; filter: none; }
.thumb.is-active .thumb-code { background: var(--signal); color: var(--signal-ink); }
.thumb:focus-visible {
  outline: none;
  --chamfer-line: var(--signal);
  --chamfer-fill: var(--panel);
}

@media (prefers-reduced-motion: reduce) {
  .iris-enter-active { transition: opacity 200ms linear; }
  .iris-enter-from { clip-path: none; opacity: 0; }
  .iris-enter-to { clip-path: none; }
  .iris-leave-active { transition: opacity 1ms linear 200ms; }
  .thumb-img { transition: none; }
}
</style>
