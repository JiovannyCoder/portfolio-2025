<script setup lang="ts">
const experienceFiles = import.meta.glob('~/data/experiences/*.json', { eager: true })
const testimonialFiles = import.meta.glob('~/data/testimonials/*.json', { eager: true })

const localePath = useLocalePath()
const { t, locale } = useI18n()
const { data: projects } = await useProjects()

useSectionSpy(['hero', 'competences', 'projets', 'experiences', 'temoignages', 'contact'])

// L'accroche est découpée en phrases : une ligne par phrase, point final en repère cyan.
const taglineParts = computed(() =>
  t('home.hero.title')
    .split(/(?<=\.)\s+/)
    .map(sentence => sentence.replace(/\.$/, '')),
)

const heroNotes = computed(() => [
  { k: t('home.hero.plate.name'), v: 'Haritina Jiovanny' },
  { k: t('home.hero.plate.stack'), v: 'Laravel · Vue · Nuxt' },
  { k: t('home.hero.plate.base'), v: 'Madagascar' },
])

const skills = computed(() => ['backend', 'frontend', 'design', 'architecture', 'database', 'tools'].map(key => ({
  key,
  title: t(`home.skills.items.${key}.title`),
  description: t(`home.skills.items.${key}.description`),
})))

function pick<T>(files: Record<string, unknown>, folder: string): T[] {
  const entry = Object.entries(files).find(([path]) => path.endsWith(`/data/${folder}/${locale.value}.json`))
  return ((entry?.[1] as { default?: T[] })?.default) ?? []
}

const experiences = computed(() =>
  pick<Experience>(experienceFiles, 'experiences').map(experience => ({
    ...experience,
    // Une date sans fin chiffrée (« En cours », « Aujourd'hui », « Present »…) = poste actuel.
    ongoing: !/\d{2}\/\d{4}\s*$/.test(experience.date),
  })),
)
const testimonials = computed(() => pick<Testimonial>(testimonialFiles, 'testimonials'))

// Toujours deux lettres : initiales du prénom et du nom, ou deux premières lettres d'un nom seul.
const initials = (name: string) => {
  const parts = name.trim().split(/\s+/)
  return (parts.length > 1 ? parts[0]![0]! + parts[1]![0]! : parts[0]!.slice(0, 2)).toUpperCase()
}
const pad = (n: number) => String(n).padStart(2, '0')

useSeoMeta({
  title: 'Haritina Jiovanny | Développeur Full-Stack Laravel & Nuxt Expert',
  ogTitle: 'Haritina Jiovanny | Développeur Full-Stack Laravel & Nuxt Expert',
  description: 'Développeur Full-Stack spécialisé Laravel, Nuxt.js et Vue.js à Madagascar. Expert en architecture DDD et SaaS haute performance. Découvrez mes projets et expertises.',
  ogDescription: 'Expert Laravel & Nuxt.js. Focus sur l’architecture logicielle (DDD), le développement d’applications web modernes et les solutions scalables.',
  keywords: 'Haritina Jiovanny, Développeur Full-Stack, Laravel, Nuxt.js, Vue.js, Architecture DDD, Développeur Web Madagascar, Freelance Laravel, Expert PHP, Génie Logiciel, SaaS, Développement API',
  ogImage: '/og-image.png',
  twitterCard: 'summary_large_image',
  ogType: 'website',
  ogLocale: 'fr_FR',
  author: 'Haritina Jiovanny',
})
</script>

<template>
  <div>
    <!-- MOD-00 · Accueil : accroche monumentale annotée + hublot compact -->
    <section id="hero" aria-labelledby="hero-title" class="relative isolate">
      <div class="hero-plating-top" aria-hidden="true">
        <StationPlating variant="hero-top" />
      </div>
      <div class="hero-frame mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
          <Logo />
          <span class="stencil">MOD-00 · {{ t('home.hero.plate.roleValue') }}</span>
        </div>

        <!-- Accroche : une phrase par ligne, chaque ligne annotée d'une donnée -->
        <div class="tagline">
          <h1 id="hero-title" class="tagline-lines">
            <span v-for="(part, i) in taglineParts" :key="i" class="tagline-line">{{ part }}<span class="text-(--signal)">.</span></span>
          </h1>
          <dl class="tagline-notes">
            <div v-for="note in heroNotes" :key="note.k" class="tagline-note">
              <span class="tagline-lead" aria-hidden="true" />
              <div>
                <dt class="stencil">{{ note.k }}</dt>
                <dd class="mt-0.5 font-semibold">{{ note.v }}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div class="hero-foot">
          <div class="min-w-0">
            <p class="measure text-lg text-(--ink-2) leading-relaxed text-pretty">
              {{ t('home.hero.description') }}
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              <NuxtLink :to="localePath('/#contact')" class="hatch-btn hatch-btn-primary">
                {{ t('home.hero.links.contact') }}
                <UIcon name="lucide-arrow-down-right" class="size-4" />
              </NuxtLink>
              <NuxtLink :to="localePath('/projets')" class="hatch-btn hatch-btn-secondary">
                {{ t('home.hero.links.projects') }}
                <UIcon name="lucide-arrow-right" class="size-4" />
              </NuxtLink>
            </div>
          </div>
          <div class="hero-porthole min-w-0">
            <StationPorthole :projects="projects ?? []" compact />
          </div>
        </div>
      </div>
    </section>

    <!-- MOD-01 · Compétences -->
    <section id="competences" aria-labelledby="competences-title" class="scroll-mt-20">
      <StationDockBand from="00" to="01" />
      <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-24">
        <StationModuleHeading code="01" heading-id="competences-title" :title="t('home.skills.title')" :description="t('home.skills.description')" />

        <div class="chamfer hud mt-14" style="--cut: 22px">
          <div class="marker-bar stencil px-6 py-3 sm:px-8" aria-hidden="true">
            <span>MOD-01</span>
            <span>{{ t('home.skills.marker') }} <span class="text-(--ink)">{{ pad(skills.length) }}</span></span>
          </div>
          <dl class="spec-table">
            <div v-for="skill in skills" :key="skill.key" class="spec-row grid gap-2 md:grid-cols-12 md:gap-8 px-6 py-5 sm:px-8">
              <dt class="md:col-span-4 text-lg font-semibold leading-snug">{{ skill.title }}</dt>
              <dd class="md:col-span-8 measure text-(--ink-2) leading-relaxed text-pretty">{{ skill.description }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- MOD-02 · Projets -->
    <SectionsProjectSections />

    <!-- MOD-03 · Parcours : journal de bord -->
    <section id="experiences" aria-labelledby="experiences-title" class="scroll-mt-20 bg-(--panel) border-y border-(--line)">
      <StationDockBand from="02" to="03" />
      <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-24">
        <StationModuleHeading code="03" heading-id="experiences-title" :title="t('home.experiences.title')" :description="t('home.experiences.description')" />

        <ol class="logbook mt-14">
          <li
            v-for="(experience, i) in experiences"
            :key="experience.id"
            class="log-entry grid gap-3 md:grid-cols-12 md:gap-8 py-8"
          >
            <div class="md:col-span-3 flex md:flex-col gap-x-4 gap-y-2 flex-wrap pl-8 md:pl-0">
              <span class="log-node" :class="{ 'is-ongoing': experience.ongoing }" aria-hidden="true" />
              <span class="stencil text-(--ink-2)">LOG-{{ pad(experiences.length - i) }}</span>
              <span class="font-mono text-xs tabular-nums inline-flex items-center gap-2" :class="experience.ongoing ? 'text-(--signal-text)' : 'text-(--ink)'">
                <span v-if="experience.ongoing" class="size-1.5 bg-(--signal)" aria-hidden="true" />{{ experience.date }}
              </span>
            </div>
            <div class="md:col-span-9 pl-8 md:pl-0">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 class="text-xl font-semibold leading-tight">{{ experience.position }}</h3>
                <span class="tag">{{ experience.contract }}</span>
              </div>
              <p v-if="experience.company" class="mt-1 text-(--ink-2) font-medium">{{ experience.company }}</p>
              <p class="mt-3 measure text-(--ink-2) leading-relaxed whitespace-pre-line text-pretty">{{ experience.project }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- MOD-04 · Témoignages : transmissions reçues -->
    <section id="temoignages" aria-labelledby="temoignages-title" class="scroll-mt-20">
      <StationDockBand from="03" to="04" />
      <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-24">
        <StationModuleHeading code="04" heading-id="temoignages-title" :title="t('home.testimonials.title')" :description="t('home.testimonials.description')" />

        <ul class="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <li
            v-for="(testimonial, i) in testimonials"
            :key="testimonial.id"
            class="chamfer chamfer-hull hud"
            :class="{ 'xl:col-span-2': i === 0 }"
          >
            <figure class="flex h-full flex-col p-6 sm:p-7">
              <UIcon name="ri-double-quotes-l" class="size-5 text-(--signal)" aria-hidden="true" />
              <blockquote class="mt-4 mb-6 leading-relaxed text-pretty" :class="i === 0 ? 'text-xl xl:text-2xl font-medium leading-snug' : 'text-base'">
                {{ testimonial.content }}
              </blockquote>
              <figcaption class="mt-auto min-h-[4.75rem] pt-4 border-t border-(--line) flex items-start gap-3">
                <span class="chamfer chamfer-xs grid size-10 shrink-0 place-items-center font-mono text-xs text-(--ink)" aria-hidden="true">
                  {{ initials(testimonial.name) }}
                </span>
                <span class="min-w-0">
                  <span class="block font-semibold leading-tight">{{ testimonial.name }}</span>
                  <span class="block text-sm text-(--ink-2) leading-snug">{{ testimonial.role }} · {{ testimonial.company }}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>

    <!-- MOD-05 · Contact -->
    <ContactSection />
  </div>
</template>

<style scoped>
/* Placage du module 00 : grappe en haut à droite, sous le header */
.hero-plating-top {
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  width: min(52vw, 720px);
  height: 56px; /* tient dans la marge haute du hero (lg:pt-16) : rien ne passe dessous */
}
@media (max-width: 1023px) {
  .hero-plating-top { display: none; }
}

/* ---------- Module 00 : accroche annotée ---------- */
.hero-frame {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding-top: 1.5rem;
  padding-bottom: 2.5rem;
}
@media (min-width: 1024px) {
  .hero-frame {
    min-height: 100svh;
    padding-top: 4rem; /* sous le placage du haut (56px) : rien ne passe dessous */
    padding-bottom: 3rem;
  }
}
.tagline-lines {
  font-size: clamp(2.5rem, 9vw, 3.5rem);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.035em;
}
.tagline-line { display: block; }
.tagline-notes {
  margin-top: 1.5rem;
  border-top: 1px solid var(--line);
}
.tagline-note {
  border-bottom: 1px solid var(--line);
  padding: 0.625rem 0;
}
.tagline-note > div {
  display: grid;
  grid-template-columns: 5.5rem 1fr;
  align-items: baseline;
}
.tagline-note dd { margin-top: 0; }
.tagline-lead { display: none; }
@media (min-width: 1024px) {
  /* Lignes d'accroche et annotations partagent les mêmes rangées (subgrid) */
  .tagline {
    display: grid;
    grid-template-columns: auto minmax(3rem, 1fr) auto;
    grid-template-rows: repeat(3, auto);
    column-gap: 1.25rem;
    margin-top: auto;
  }
  .tagline-lines {
    grid-column: 1;
    grid-row: 1 / 4;
    display: grid;
    grid-template-rows: subgrid;
    /* Taille relative au conteneur : la ligne la plus longue + son annotation tiennent toujours */
    font-size: min(6.1cqi, 7rem);
    line-height: 0.92;
    letter-spacing: -0.045em;
    white-space: nowrap;
  }
  @container (min-width: 1100px) {
    .tagline-lines { font-size: min(7.3cqi, 7rem); }
  }
  .tagline-notes {
    grid-column: 2 / 4;
    grid-row: 1 / 4;
    display: grid;
    grid-template-rows: subgrid;
    grid-template-columns: subgrid;
    margin-top: 0;
    border-top: 0;
  }
  .tagline-note {
    grid-column: 1 / 3;
    display: grid;
    grid-template-columns: subgrid;
    align-items: center;
    padding: 0;
    border-bottom: 0;
  }
  .tagline-note > div { display: block; white-space: nowrap; }
  .tagline-note dd { margin-top: 0.125rem; }
  .tagline-lead {
    display: block;
    position: relative;
    height: 1px;
    background: var(--line-strong);
  }
  .tagline-lead::before {
    content: "";
    position: absolute;
    left: 0;
    top: -3px;
    width: 7px;
    height: 7px;
    background: var(--line-strong);
  }
}
.hero-foot {
  display: grid;
  gap: 2rem;
}
@media (min-width: 1024px) {
  .hero-foot {
    grid-template-columns: minmax(0, 1fr) minmax(0, 27rem);
    align-items: end;
    gap: 3rem;
  }
}

/* Tableau de spécifications : une ligne par système, traits 1px */
.spec-row + .spec-row {
  border-top: 1px solid var(--line);
}

/* Journal de bord : rail vertical 1px, nœuds carrés */
.logbook {
  position: relative;
  border-top: 1px solid var(--line);
}
.log-entry {
  position: relative;
  border-bottom: 1px solid var(--line);
}
.log-entry > div:first-child { position: relative; }
.log-node {
  position: absolute;
  left: 0;
  top: 0.2rem;
  width: 9px;
  height: 9px;
  background: var(--hull);
  box-shadow: inset 0 0 0 1px var(--line-strong);
}
.log-node.is-ongoing {
  background: var(--signal);
  box-shadow: none;
}
@media (min-width: 768px) {
  .log-node { display: none; }
}
</style>
