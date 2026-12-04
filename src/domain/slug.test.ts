import { describe, expect, it } from 'vitest'
import { slugifier, slugUnique } from './slug'

describe('slugifier', () => {
  it.each([
    ['Réfrigérateur combiné', 'refrigerateur-combine'],
    ['  Casque WH-1000XM5 ', 'casque-wh-1000xm5'],
    ['Expresso De’Longhi', 'expresso-de-longhi'],
    ['!!!', 'achat'],
  ])('%s → %s', (texte, slug) => {
    expect(slugifier(texte)).toBe(slug)
  })
})

describe('slugUnique', () => {
  it('ajoute un suffixe tant que le slug est pris', () => {
    expect(slugUnique('pixel-9', new Set(['pixel-9', 'pixel-9-2']))).toBe('pixel-9-3')
  })

  it('garde le slug s’il est libre', () => {
    expect(slugUnique('pixel-9', new Set())).toBe('pixel-9')
  })
})
