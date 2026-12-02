<script lang="ts" setup>
const { data: projects } = await useProjects()
const localePath = useLocalePath()
const { t } = useI18n()
const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <section id="projets" aria-labelledby="projets-title" class="scroll-mt-20">
    <StationDockBand from="01" to="02" />
    <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-24">
      <StationModuleHeading code="02" heading-id="projets-title" :title="t('projects.title')" :description="t('projects.description')" />

      <ol class="mt-14 border-t border-(--line)">
        <li
          v-for="(project, i) in projects"
          :key="project.slug"
          class="grid gap-6 lg:grid-cols-12 lg:gap-10 py-10 border-b border-(--line)"
        >
          <NuxtLink
            :to="localePath(`/projets/${project.slug}`)"
            class="manifest-frame chamfer chamfer-sm lg:col-span-5 block p-2 self-start"
            :aria-label="`${t('projects.items.actions.more')} : ${project.name}`"
          >
            <div class="relative aspect-[4/3] overflow-hidden bg-(--hull)">
              <img
                v-if="project.image"
                :src="project.image"
                :alt="project.name"
                width="720"
                height="540"
                loading="lazy"
                decoding="async"
                class="manifest-img h-full w-full object-cover object-top"
              />
              <div v-else class="grid h-full place-items-center hull-grid">
                <span class="stencil">{{ t('home.hero.viewer.noImage') }}</span>
              </div>
            </div>
          </NuxtLink>

          <div class="lg:col-span-7 flex flex-col">
            <div class="flex items-baseline gap-4">
              <span class="stencil text-(--signal) shrink-0">MOD-02/{{ pad(i + 1) }}</span>
              <h3 class="text-2xl sm:text-[1.75rem] font-semibold leading-tight tracking-[-0.01em]">
                {{ project.name }}
              </h3>
            </div>
            <p class="mt-4 measure text-(--ink-2) leading-relaxed text-pretty">{{ project.excerpt }}</p>

            <ul class="mt-5 flex flex-wrap gap-1.5" :aria-label="t('projects.single.sections.architecture.stack.title')">
              <li v-for="stack in project.stacks" :key="stack" class="tag">{{ stack }}</li>
            </ul>

            <UAccordion
              class="mt-6 border-t border-(--line)"
              type="multiple"
              :ui="{
                item: 'border-b border-(--line)',
                trigger: 'py-3.5 text-base font-semibold hover:text-(--signal)',
                trailingIcon: 'text-(--ink-3)',
                body: 'pb-4 text-(--ink-2) leading-relaxed measure',
              }"
              :items="[
                { label: t('projects.items.accordion.title.problem'), content: project.problemSolved },
                { label: t('projects.items.accordion.title.solution'), content: project.description },
              ]"
            />

            <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <NuxtLink :to="localePath(`/projets/${project.slug}`)" class="hatch-btn hatch-btn-secondary">
                {{ t('projects.items.actions.more') }}
                <UIcon name="lucide-arrow-right" class="size-4" />
              </NuxtLink>
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener"
                class="inline-flex items-center gap-1.5 text-sm font-medium text-(--ink-2) hover:text-(--signal) hover:underline"
              >
                {{ t('home.hero.viewer.live') }}
                <UIcon name="lucide-arrow-up-right" class="size-4" />
              </a>
            </div>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.manifest-frame {
  --chamfer-fill: var(--panel);
}
.manifest-frame:hover,
.manifest-frame:focus-visible {
  --chamfer-line: var(--signal);
  outline: none;
}
.manifest-img {
  transition: transform 600ms cubic-bezier(0.16, 1, 0.3, 1);
}
.manifest-frame:hover .manifest-img {
  transform: scale(1.03);
}
@media (prefers-reduced-motion: reduce) {
  .manifest-img { transition: none; }
  .manifest-frame:hover .manifest-img { transform: none; }
}
</style>
