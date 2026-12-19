const MAX_QUERY_LENGTH = 32

export function normalizeSearchQuery(query: unknown): string | null {
  if (typeof query !== 'string') {
    return null
  }

  const normalizedQuery = query.trim()

  if (!normalizedQuery || normalizedQuery.length > MAX_QUERY_LENGTH) {
    return null
  }

  return normalizedQuery
}
