import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { BusinessSearchParams } from './types'
import { businessKeys } from './query-keys'
import { searchBusinesses } from './api'

export function useBusinessSearch(params: BusinessSearchParams) {
  return useQuery({
    queryKey: businessKeys.search(params),
    queryFn: () => searchBusinesses(params),
    placeholderData: keepPreviousData,
  })
}
