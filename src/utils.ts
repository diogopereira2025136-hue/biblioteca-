import type { Era } from './types'

export function coverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`
}

// "/works/OL82563W" -> "OL82563W"
export function workId(key: string): string {
  return key.replace('/works/', '')
}

export function matchesEra(year: number | undefined, era: Era): boolean {
  if (era === 'todas') return true
  if (year === undefined) return false
  if (era === 'antes-1900') return year < 1900
  if (era === '1900-1999') return year >= 1900 && year < 2000
  return year >= 2000
}
