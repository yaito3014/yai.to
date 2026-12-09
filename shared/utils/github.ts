import type { Repo } from '#shared/types/content'
import { formatDateJa } from '#shared/utils/date'

const GITHUB_USER = 'yaito3014'

export const GITHUB_REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos`
export const GITHUB_REPOS_QUERY = { per_page: 100, sort: 'pushed' } as const

export interface GitHubRepo {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  pushed_at: string
  archived: boolean
  fork: boolean
  topics?: string[]
}

export function toRepos(raw: GitHubRepo[]): Repo[] {
  return raw
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
      pushedAtLabel: formatDateJa(r.pushed_at),
      archived: r.archived,
      topics: r.topics ?? [],
    }))
}
