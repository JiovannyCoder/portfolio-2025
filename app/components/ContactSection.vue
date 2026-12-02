<script setup lang="ts">
import { object, string } from "yup"

const { t } = useI18n()

const schema = computed(() => {
  return object({
    name: string()
      .trim()
      .min(3, t('contact.form.name.validation.min', { min: 3 }))
      .required(t('contact.form.name.validation.required')),

    email: string()
      .email(t('contact.form.email.validation.email'))
      .required(t('contact.form.email.validation.required')),

    service: string()
      .required(t('contact.form.service.validation.required')),

    description: string()
      .trim()
      .min(3, t('contact.form.description.validation.min', { min: 3 }))
      .required(t('contact.form.description.validation.required'))
  })
})

const initialState = {
  name: undefined,
  email: undefined,
  service: undefined,
  description: undefined
}
const state = reactive({ ...initialState })

const serviceOptions = computed(() => [
  { label: t('contact.form.service.options.simple_websites'), value: t('contact.form.service.options.simple_websites', 1, { locale: 'fr' }) },
  { label: t('contact.form.service.options.e_commerce'), value: t('contact.form.service.options.e_commerce', 1, { locale: 'fr' }) },
  { label: t('contact.form.service.options.custom_websites'), value: t('contact.form.service.options.custom_websites', 1, { locale: 'fr' }) },
  { label: t('contact.form.service.options.dashboards'), value: t('contact.form.service.options.dashboards', 1, { locale: 'fr' }) },
])

const channels = computed(() => [
  { label: t('contact.channels.phone'), value: '+261 38 28 622 45', href: 'tel:+261382862245', icon: 'lucide-phone' },
  { label: t('contact.channels.email'), value: 'haritinamg@gmail.com', href: 'mailto:haritinamg@gmail.com', icon: 'lucide-mail' },
  { label: t('contact.channels.linkedin'), value: 'haritina-jiovanny-razafy', href: 'https://www.linkedin.com/in/haritina-jiovanny-razafy', icon: 'ri-linkedin-line', external: true },
])

const toast = useToast()

async function onSubmit() {
  execute()
}

const { execute, pending } = useFetch("/api/contact", {
  method: "POST",
  body: state,
  watch: false,
  immediate: false,
  onResponse({ response }) {
    if (response.status === 204) {
      toast.add({
        title: t('contact.alerts.success.title'),
        description: t('contact.alerts.success.description'),
        color: "success"
      })
      // reset form
      Object.assign(state, initialState)
    }
  }
})

const field = {
  label: 'font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-(--ink-2) font-normal',
  error: 'text-sm',
}
const input = {
  base: 'rounded-none bg-(--hull) ring-(--line) focus-visible:ring-2 focus-visible:ring-(--signal)',
}
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="scroll-mt-20">
    <StationDockBand from="04" to="05" />
    <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pb-24">
      <div class="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div class="lg:col-span-5">
          <div class="flex items-end gap-4">
            <span class="module-code shrink-0 self-end pr-4 border-r border-(--line)" aria-hidden="true">
              <span class="stencil block leading-none mb-1">MOD</span>
              <span class="block font-stencil text-[3.25rem] leading-[0.8] text-(--ink-3)">05</span>
            </span>
            <h2 id="contact-title" class="text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-balance">
              <span v-for="(line, i) in $t('contact.title').split(/\s+—\s+/)" :key="i" class="block">{{ line }}</span>
            </h2>
          </div>
          <p class="mt-6 measure text-(--ink-2) leading-relaxed text-pretty">{{ $t('contact.description') }}</p>

          <ul class="mt-10 border-t border-(--line)">
            <li v-for="channel in channels" :key="channel.href" class="border-b border-(--line)">
              <a
                :href="channel.href"
                :target="channel.external ? '_blank' : undefined"
                :rel="channel.external ? 'noopener' : undefined"
                class="channel group grid grid-cols-[1fr_auto] items-center gap-3 py-4"
              >
                <span class="min-w-0">
                  <span class="block stencil">{{ channel.label }}</span>
                  <span class="block truncate font-medium group-hover:text-(--signal)">{{ channel.value }}</span>
                </span>
                <UIcon :name="channel.icon" class="size-5 text-(--ink-3) group-hover:text-(--signal)" />
              </a>
            </li>
          </ul>
        </div>

        <div class="lg:col-span-7">
          <div class="chamfer" style="--cut: 22px">
            <UForm :schema="schema" :state="state" class="grid gap-5 sm:grid-cols-2 px-5 py-8 sm:p-8" @submit="onSubmit">
              <UFormField :label="$t('contact.form.name.label')" name="name" size="xl" :ui="field">
                <UInput v-model="state.name" autocomplete="name" class="w-full" :ui="input" />
              </UFormField>

              <UFormField :label="$t('contact.form.email.label')" name="email" size="xl" :ui="field">
                <UInput v-model="state.email" type="email" autocomplete="email" class="w-full" :ui="input" />
              </UFormField>

              <UFormField :label="$t('contact.form.service.label')" name="service" size="xl" class="sm:col-span-2" :ui="field">
                <USelect v-model="state.service" :items="serviceOptions" :placeholder="$t('contact.form.service.placeholder')" class="w-full" :ui="{ base: input.base, content: 'rounded-none' }" />
              </UFormField>

              <UFormField :label="$t('contact.form.description.label')" name="description" size="xl" class="sm:col-span-2" :ui="field">
                <UTextarea v-model="state.description" :rows="5" class="w-full" :ui="input" />
              </UFormField>

              <div class="sm:col-span-2">
                <button type="submit" class="hatch-btn hatch-btn-primary w-full sm:w-auto justify-center disabled:opacity-60" :disabled="pending" :aria-busy="pending">
                  <UIcon :name="pending ? 'lucide-loader-circle' : 'lucide-send'" class="size-4" :class="{ 'animate-spin': pending }" />
                  {{ $t('contact.form.actions.send.label') }}
                </button>
              </div>
            </UForm>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
