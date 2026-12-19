import { describe, it, expect } from 'vitest'
import { normalizeSearchQuery } from '../server/utils/search-query'

describe('normalizeSearchQuery', () => {
  it('rechaza valores ausentes', () => {
    expect(normalizeSearchQuery(undefined)).toBeNull()
    expect(normalizeSearchQuery(null)).toBeNull()
  })

  it('rechaza valores que no son strings', () => {
    expect(normalizeSearchQuery(123)).toBeNull()
    expect(normalizeSearchQuery(['paracetamol'])).toBeNull()
    expect(normalizeSearchQuery({ q: 'paracetamol' })).toBeNull()
  })

  it('rechaza cadenas vacías o con espacios', () => {
    expect(normalizeSearchQuery('')).toBeNull()
    expect(normalizeSearchQuery('   ')).toBeNull()
  })

  it('recorta espacios exteriores', () => {
    expect(normalizeSearchQuery('  paracetamol  ')).toBe('paracetamol')
  })

  it('acepta consultas de hasta 32 caracteres', () => {
    expect(normalizeSearchQuery('a'.repeat(32))).toBe('a'.repeat(32))
  })

  it('rechaza consultas de más de 32 caracteres', () => {
    expect(normalizeSearchQuery('a'.repeat(33))).toBeNull()
  })

  it('acepta tildes, espacios y guiones', () => {
    expect(normalizeSearchQuery('ácido fólico')).toBe('ácido fólico')
    expect(normalizeSearchQuery('paracetamol-500')).toBe('paracetamol-500')
  })
})
