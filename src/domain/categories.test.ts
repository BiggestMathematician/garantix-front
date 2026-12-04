import { describe, expect, it } from 'vitest'
import { categoriesDistinctes, cleCategorie } from './categories'

describe('cleCategorie', () => {
  it('ignore accents, casse et espaces autour', () => {
    expect(cleCategorie('  ÉLECTROMÉNAGER ')).toBe(cleCategorie('electromenager'))
  })
})

describe('categoriesDistinctes', () => {
  it('dédoublonne en gardant la première écriture, puis trie', () => {
    const achats = [{ categorie: 'Maison' }, { categorie: 'Électroménager' }, { categorie: 'electromenager' }, { categorie: 'Audio' }]
    expect(categoriesDistinctes(achats)).toEqual(['Audio', 'Électroménager', 'Maison'])
  })
})
