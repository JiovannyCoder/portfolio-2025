<template>
  <UApp>
    <AppRail />
    <div class="station-body">
      <UMain>
        <slot />
      </UMain>
      <AppFooter />
    </div>
  </UApp>
</template>

<style scoped>
/* Le contenu se décale de la largeur du rail (desktop) ou dégage la barre de commande (mobile). */
.station-body {
  padding-bottom: calc(3.5rem + env(safe-area-inset-bottom));
}
@media (min-width: 1024px) {
  .station-body {
    padding-bottom: 0;
    padding-left: 6rem;
  }
}
</style>
