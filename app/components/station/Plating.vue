<script setup lang="ts">
/**
 * Placage de coque : plaques superposées à marches de 45°, hachures et tracé parallèle.
 * Dessin vectoriel plat, couleurs prises dans les tokens (le mode sombre suit).
 *  - variant "hero-top"    : grappe de plaques accrochée en haut à droite du module 00,
 *                            contenue dans la marge haute (56px) : jamais sous du texte
 *  - variant "dock"        : demi-bande d'amarrage (miroir via `flip`)
 */
defineProps<{
  variant: 'hero-top' | 'dock'
  flip?: boolean
}>()
</script>

<template>
  <svg
    v-if="variant === 'hero-top'"
    class="plating"
    viewBox="0 0 720 56"
    preserveAspectRatio="xMaxYMin meet"
    aria-hidden="true"
    focusable="false"
  >
    <path class="p2" d="M24 0H720V36H520L500 56H176L156 36H60Z" />
    <path class="p1" d="M300 0H720V16H316Z" />
    <path class="trace" d="M8 0L52 44H150" />
    <g class="hatch-ink">
      <path d="M262 39h6l-14 14h-6z" />
      <path d="M273 39h6l-14 14h-6z" />
      <path d="M284 39h6l-14 14h-6z" />
    </g>
    <g class="hatch-hull">
      <path d="M600 19h5l-13 13h-5z" />
      <path d="M610 19h5l-13 13h-5z" />
    </g>
  </svg>

  <svg
    v-else
    class="plating"
    :class="{ 'is-flipped': flip }"
    viewBox="0 0 640 40"
    preserveAspectRatio="xMaxYMid slice"
    aria-hidden="true"
    focusable="false"
  >
    <path class="trace" d="M0 2.5H566L603.5 40" />
    <path class="p2" d="M0 10H560L590 40H0Z" />
    <path class="p1" d="M0 26H380L394 40H0Z" />
    <g class="hatch-hull">
      <path d="M470 16h6l-18 18h-6z" />
      <path d="M481 16h6l-18 18h-6z" />
      <path d="M492 16h6l-18 18h-6z" />
    </g>
  </svg>
</template>

<style scoped>
.plating {
  display: block;
  width: 100%;
  height: 100%;
}
.plating.is-flipped {
  transform: scaleX(-1);
}
.p1 { fill: var(--panel); }
.p2 { fill: var(--panel-2); }
.trace {
  fill: none;
  stroke: var(--line-strong);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.hatch-ink { fill: var(--line-strong); }
.hatch-hull { fill: var(--hull); }
</style>
