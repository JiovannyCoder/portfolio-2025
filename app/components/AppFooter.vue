<template>
  <footer class="border-t border-(--line) bg-(--panel)">
    <div class="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex items-center gap-4">
        <Logo />
        <span class="hidden sm:block h-4 w-px bg-(--line-strong)" aria-hidden="true" />
        <p class="text-sm text-(--ink-2)">{{ $t('footer.title') }}</p>
      </div>
      <div class="flex items-center gap-5">
        <p class="stencil">© {{ new Date().getFullYear() }}</p>
        <a href="mailto:haritinamg@gmail.com" class="text-(--ink-2) hover:text-(--signal)" aria-label="Email">
          <UIcon name="ri-mail-line" class="size-5" />
        </a>
        <a href="https://www.linkedin.com/in/haritina-jiovanny-razafy" target="_blank" rel="noopener" class="text-(--ink-2) hover:text-(--signal)" aria-label="LinkedIn">
          <UIcon name="ri-linkedin-line" class="size-5" />
        </a>
      </div>
    </div>
  </footer>
</template>
