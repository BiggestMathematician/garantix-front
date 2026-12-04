import { describe, expect, it } from 'vitest'
import { joursTexte, prix, resumeGarantie } from './format'

describe('joursTexte', () => {
  it.each([
    [279, 'encore 279 jours'],
    [16, 'plus que 16 jours'],
    [1, 'plus que 1 jour'],
    [0, 'dernier jour'],
    [-1, 'depuis 1 jour'],
  ])('%i → %s', (n, texte) => {
    expect(joursTexte(n)).toBe(texte)
  })
})

describe('resumeGarantie', () => {
  it('dit « le » pour une garantie expirée', () => {
    expect(resumeGarantie({ statut: 'EXPIRE', echeance: '2026-03-12', joursRestants: -267, ratio: 0 })).toBe(
      'le 12 mars 2026, depuis 267 jours',
    )
  })
})

describe('prix', () => {
  it('formate des centimes en euros', () => {
    expect(prix(37900).replace(/\s/g, ' ')).toBe('379,00 €')
  })
})
