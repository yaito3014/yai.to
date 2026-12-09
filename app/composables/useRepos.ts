import type { Repo } from '#shared/types/content'
import { GITHUB_REPOS_QUERY, GITHUB_REPOS_URL, toRepos, type GitHubRepo } from '#shared/utils/github'

/**
 * Repository list. The copy baked in at build time renders first; after mount, a fresh copy fetched
 * from the GitHub API in the browser replaces it. If that fetch fails (rate limit, network), the baked
 * copy stays. A successful fetch is kept for the rest of the visit so page navigation doesn't refetch.
 */
export async function useRepos() {
  const live = useState<Repo[] | null>('repos-live', () => null)
  const refreshing = ref(false)

  // Registered before the await below: lifecycle hooks registered after an await in a composable
  // lose the component instance.
  onMounted(async () => {
    if (live.value) return
    refreshing.value = true
    try {
      const raw = await $fetch<GitHubRepo[]>(GITHUB_REPOS_URL, {
        query: GITHUB_REPOS_QUERY,
        headers: { Accept: 'application/vnd.github+json' },
        timeout: 10_000,
      })
      live.value = toRepos(raw)
    } catch {
      // Keep showing the baked copy.
    } finally {
      refreshing.value = false
    }
  })

  const { data: baked, error } = await useFetch('/api/repos', { default: () => [] })
  const repos = computed(() => live.value ?? baked.value)

  return { repos, error, refreshing }
}
