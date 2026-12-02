/**
 * Liste des projets dans la langue courante, partagée par toutes les sections
 * (clé fixe : un seul appel à /api/projects, rechargé au changement de langue).
 */
export function useProjects() {
  const { locale } = useI18n()
  return useFetch<Project[]>('/api/projects', {
    key: 'projects',
    query: { lang: locale },
    default: () => [],
  })
}
