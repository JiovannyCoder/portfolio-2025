/** Module actuellement visible sur la page d'accueil (indicateur de position du header). */
export const useActiveSection = () => useState<string | null>('active-section', () => null)

/**
 * Observe les sections d'ancre et met à jour le module actif.
 * Une section devient active quand elle franchit la bande située à ~35 % du haut de l'écran.
 */
export function useSectionSpy(ids: string[]) {
  const active = useActiveSection()
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) active.value = entry.target.id
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    active.value = null
  })
}
