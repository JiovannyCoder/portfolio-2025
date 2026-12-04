<script setup lang="ts">
/**
 * Hublot du module 00 : cadre octogonal qui montre un projet à la fois.
 * Le rail de vignettes numérotées (tablist) pilote le hublot ; en mode `compact`,
 * des flèches précédent/suivant le remplacent. Changer de projet
 * ouvre un iris octogonal depuis le centre (fondu simple en mouvement réduit).
 */
const props = defineProps<{
  projects: Project[]
  /** Hublot réduit (hero en second plan) : pas de rail de vignettes ni de console, flèches précédent/suivant */
  compact?: boolean
}>()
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
      <span class="stencil tabular-nums">{{ t('home.hero.viewer.view') }} <span class="text-(--signal-text)">{{ pad(index + 1) }}</span> / {{ pad(total) }}</span>
    </div>

    <div class="porthole-row" :class="{ 'is-compact': compact }">
      <div
        id="porthole-panel"
        :role="compact ? 'group' : 'tabpanel'"
        :aria-labelledby="compact ? undefined : `porthole-tab-${index}`"
        :aria-label="compact ? `${pad(index + 1)} / ${pad(total)} · ${current.name}` : undefined"
        class="porthole"
        :class="{ 'is-compact': compact }"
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
                <div v-else class="grid h-full place-items-center bg-(--panel)">
                  <span class="stencil">{{ t('home.hero.viewer.noImage') }}</span>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <!-- Rail de vignettes numérotées -->
      <div
        v-if="!compact"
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

    <!-- Version compacte : légende, étude de cas, flèches précédent/suivant, jauge -->
    <div v-if="compact" class="mini-console mt-3">
      <div class="flex items-center gap-3">
        <div class="min-w-0 flex-1">
          <p class="stencil text-(--signal-text)">MOD-02/{{ pad(index + 1) }}</p>
          <p class="mt-1 flex flex-wrap items-baseline gap-x-3">
            <span class="text-lg font-semibold leading-tight" aria-live="polite">{{ current.name }}</span>
            <NuxtLink :to="localePath(`/projets/${current.slug}`)" class="inline-flex items-center gap-1 text-sm font-medium text-(--ink-2) hover:text-(--signal-text) underline-offset-4 hover:underline">
              {{ t('home.hero.viewer.caseStudy') }}
              <UIcon name="lucide-arrow-right" class="size-4" />
            </NuxtLink>
          </p>
        </div>
        <button type="button" class="step-btn chamfer chamfer-xs chamfer-hull" :aria-label="t('home.hero.viewer.prev')" @click="select(index - 1)">
          <UIcon name="lucide-arrow-left" class="size-4" />
        </button>
        <button type="button" class="step-btn chamfer chamfer-xs chamfer-hull" :aria-label="t('home.hero.viewer.next')" @click="select(index + 1)">
          <UIcon name="lucide-arrow-right" class="size-4" />
        </button>
      </div>
      <div class="gauge mt-3" aria-hidden="true">
        <span v-for="(p, i) in projects" :key="p.slug" :class="{ 'is-on': i === index }" />
      </div>
    </div>

    <!-- Console du projet actif : plaque d'identification, fiche, commandes, jauge de position -->
    <div v-else class="console chamfer chamfer-sm chamfer-hull mt-3">
      <div class="console-grid">
        <div class="id-plate" aria-hidden="true">
          <span class="stencil leading-none">MOD-02</span>
          <span class="font-stencil text-[2.25rem] leading-[0.85] text-(--ink)">{{ pad(index + 1) }}</span>
          <svg class="id-hatch" width="30" height="8" viewBox="0 0 30 8">
            <path d="M6 0h4l-6 8h-4z M16 0h4l-6 8h-4z M26 0h4l-6 8h-4z" />
          </svg>
        </div>

        <div class="min-w-0 self-center py-3 pr-4">
          <p class="text-lg sm:text-xl font-semibold leading-tight">{{ current.name }}</p>
          <ul class="mt-2 hidden sm:flex flex-wrap gap-1" :aria-label="t('projects.single.sections.architecture.stack.title')">
            <li v-for="stack in current.stacks" :key="stack" class="tag !h-5 !px-1.5">{{ stack }}</li>
          </ul>
          <!-- Mobile : stack en ligne mono et commandes sous le nom, pour garder l'action principale dans le premier écran -->
          <p class="sm:hidden mt-1.5 font-mono text-[0.6875rem] leading-relaxed text-(--ink-2)">{{ current.stacks.join(' · ') }}</p>
          <div class="sm:hidden mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <NuxtLink :to="localePath(`/projets/${current.slug}`)" class="inline-flex items-center gap-1 font-semibold text-(--ink) hover:text-(--signal-text)">
              {{ t('home.hero.viewer.caseStudy') }}
              <UIcon name="lucide-arrow-right" class="size-4" />
            </NuxtLink>
            <a v-if="current.link" :href="current.link" target="_blank" rel="noopener" class="inline-flex items-center gap-1 font-medium text-(--ink-2) hover:text-(--signal-text)">
              {{ t('home.hero.viewer.live') }}
              <UIcon name="lucide-arrow-up-right" class="size-4" />
            </a>
          </div>
        </div>

        <div class="console-actions hidden sm:flex">
          <NuxtLink :to="localePath(`/projets/${current.slug}`)" class="hatch-btn hatch-btn-secondary console-btn">
            {{ t('home.hero.viewer.caseStudy') }}
            <UIcon name="lucide-arrow-right" class="size-4" />
          </NuxtLink>
          <a
            v-if="current.link"
            :href="current.link"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 text-sm font-medium text-(--ink-2) hover:text-(--signal-text) underline-offset-4 hover:underline"
          >
            {{ t('home.hero.viewer.live') }}
            <UIcon name="lucide-arrow-up-right" class="size-4" />
          </a>
        </div>
      </div>

      <!-- Jauge : un segment par projet, le segment actif en cyan -->
      <div class="gauge" aria-hidden="true">
        <span v-for="(p, i) in projects" :key="p.slug" :class="{ 'is-on': i === index }" />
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
  .porthole-row:not(.is-compact) {
    grid-template-columns: minmax(0, 1fr) 4.75rem;
    align-items: stretch;
  }
}
.porthole.is-compact {
  --c: 32px;
  --rim: 11px;
  aspect-ratio: 16 / 10;
}
.mini-console .gauge {
  margin: 0;
  padding: 0;
}
.step-btn {
  --chamfer-line: var(--line-strong);
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
  color: var(--ink-2);
}
.step-btn:hover { --chamfer-line: var(--signal); color: var(--signal-text); }
.step-btn:focus-visible { outline: none; --chamfer-line: var(--signal); --chamfer-fill: var(--panel); }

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
  grid-auto-columns: 4.25rem;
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
  font-size: 0.6875rem;
  line-height: 1.3;
  background: var(--hull);
  color: var(--ink-2);
}
.thumb:hover .thumb-img { opacity: 0.85; filter: grayscale(0.3); }
.thumb:hover { --chamfer-line: var(--line-strong); }
.thumb.is-active { --chamfer-line: var(--signal); }
.thumb.is-active .thumb-img { opacity: 1; filter: none; }
.thumb.is-active .thumb-code { background: var(--signal-text); color: var(--signal-ink); }
.thumb:focus-visible {
  outline: none;
  --chamfer-line: var(--signal);
  --chamfer-fill: var(--panel);
}

/* ---------- Console ---------- */
.console {
  --cut: 10px;
  padding: 6px 6px 0;
}
.console-grid {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0 1rem;
}
@media (min-width: 640px) {
  .console-grid { grid-template-columns: auto minmax(0, 1fr) auto; }
}
/* Plaque d'identification : ton de plaque, coin bas-droit coupé à 45° */
.id-plate {
  --pc: 16px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.375rem;
  min-width: 4.75rem;
  padding: 0.625rem 1.25rem 1.125rem 0.75rem;
  background: var(--panel-2);
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--pc)), calc(100% - var(--pc)) 100%, 0 100%);
}
@media (min-width: 640px) {
  .id-plate {
    min-width: 5.5rem;
    padding: 0.75rem 1.5rem 1.25rem 0.875rem;
  }
}
.id-hatch {
  position: absolute;
  left: 0.875rem;
  bottom: 0.5rem;
  fill: var(--line-strong);
}
@media (min-width: 640px) {
  .console-actions {
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem 0.5rem 0.75rem 1.25rem;
    border-left: 1px solid var(--line);
  }
}
.console-btn {
  --cut: 8px;
  min-height: 2.5rem;
  padding: 0 1rem;
}
/* Jauge de position */
.gauge {
  display: flex;
  gap: 3px;
  margin: 6px -6px 0;
  padding: 0 6px 6px;
}
.gauge span {
  flex: 1;
  height: 3px;
  background: var(--line);
  transition: background-color 320ms cubic-bezier(0.16, 1, 0.3, 1);
}
.gauge span.is-on { background: var(--signal); }

@media (prefers-reduced-motion: reduce) {
  .gauge span { transition: none; }
  .iris-enter-active { transition: opacity 200ms linear; }
  .iris-enter-from { clip-path: none; opacity: 0; }
  .iris-enter-to { clip-path: none; }
  .iris-leave-active { transition: opacity 1ms linear 200ms; }
  .thumb-img { transition: none; }
}
</style>
