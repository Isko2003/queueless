import type { BusinessSearchParams } from './types'

export const businessKeys = {
  all: ['businesses'] as const,
  search: (params: BusinessSearchParams) => ['businesses', 'search', params] as const,
  detail: (slug: string | undefined) => ['businesses', 'detail', slug] as const,
}
