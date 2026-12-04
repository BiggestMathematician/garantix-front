import { describe, expect, it } from 'vitest'
import { ComptesRepository } from './ComptesRepository'
import type { Stockage } from './StockageLocal'

function fauxStockage(): Stockage {
  const valeurs = new Map<string, string>()
  return { getItem: (cle) => valeurs.get(cle) ?? null, setItem: (cle, valeur) => void valeurs.set(cle, valeur) }
}

const demo = [{ email: 'camille@garantix.demo', motDePasse: 'garantix', achats: ['pixel-9'] }]

describe('ComptesRepository', () => {
  it('connecte un compte de démonstration', () => {
    const comptes = new ComptesRepository(demo, fauxStockage(), 'comptes')
    expect(comptes.authentifier({ email: 'camille@garantix.demo', motDePasse: 'garantix' })?.achats).toEqual(['pixel-9'])
  })

  it('inscrit un compte au coffre vide, retrouvé après rechargement', () => {
    const stockage = fauxStockage()
    expect(new ComptesRepository(demo, stockage, 'comptes').inscrire({ email: 'Lou@exemple.fr', motDePasse: 'motdepasse' })).toEqual({
      email: 'lou@exemple.fr',
      motDePasse: 'motdepasse',
      achats: [],
    })
    expect(new ComptesRepository(demo, stockage, 'comptes').authentifier({ email: 'lou@exemple.fr', motDePasse: 'motdepasse' })).not.toBeNull()
  })

  it('refuse un email déjà pris', () => {
    const comptes = new ComptesRepository(demo, fauxStockage(), 'comptes')
    expect(comptes.inscrire({ email: 'CAMILLE@garantix.demo', motDePasse: 'autrechose' })).toBeNull()
  })
})
