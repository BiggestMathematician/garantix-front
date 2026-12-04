import { describe, expect, it } from 'vitest'
import { categoriesDistinctes } from './categories'
import { normaliser } from './texte'

describe('normaliser', () => {
  it('ignore accents, casse et espaces en trop', () => {
    expect(normaliser('  ÉLECTRO   MÉNAGER ')).toBe('electro menager')
  })
})

describe('categoriesDistinctes', () => {
  it('dédoublonne en gardant la première écriture, puis trie', () => {
    const achats = [{ categorie: 'Maison' }, { categorie: 'Électroménager' }, { categorie: 'electromenager' }, { categorie: 'Audio' }]
    expect(categoriesDistinctes(achats)).toEqual(['Audio', 'Électroménager', 'Maison'])
  })
})
