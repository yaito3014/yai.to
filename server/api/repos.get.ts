import type { Repo } from '#shared/types/content'
import { GITHUB_REPOS_QUERY, GITHUB_REPOS_URL, toRepos, type GitHubRepo } from '#shared/utils/github'

export default defineEventHandler(async (event): Promise<Repo[]> => {
  const { githubToken } = useRuntimeConfig(event)
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'yai.to',
  }
  if (githubToken) headers.Authorization = `Bearer ${githubToken}`

  const raw = await $fetch<GitHubRepo[]>(GITHUB_REPOS_URL, { query: GITHUB_REPOS_QUERY, headers })
  return toRepos(raw)
})
