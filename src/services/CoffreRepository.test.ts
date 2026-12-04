import { beforeEach, describe, expect, it } from 'vitest'
import type { DonneesAchat } from '../domain/saisie'
import { CatalogueJson } from './CatalogueJson'
import { CoffreRepository } from './CoffreRepository'
import { StockageLocal, type Stockage } from './StockageLocal'

const donnees: DonneesAchat = {
  produit: 'Pixel 9',
  marque: 'Google',
  categorie: 'Téléphonie',
  vendeur: null,
  prixCentimes: null,
  dateAchat: '2024-12-28',
  dureeGarantieAns: 2,
  description: '',
}

function fauxStockage(): Stockage & { valeurs: Map<string, string> } {
  const valeurs = new Map<string, string>()
  return { valeurs, getItem: (cle) => valeurs.get(cle) ?? null, setItem: (cle, valeur) => void valeurs.set(cle, valeur) }
}

function coffre(stockage: Stockage) {
  return new CoffreRepository(
    new CatalogueJson([{ ...donnees, slug: 'pixel-9' }]),
    new StockageLocal(stockage, 'modifications', 'catalogue'),
    new StockageLocal(stockage, 'ajouts', 'utilisateur'),
  )
}

describe('CoffreRepository', () => {
  let stockage: ReturnType<typeof fauxStockage>
  beforeEach(() => {
    stockage = fauxStockage()
  })

  it('ajoute un achat avec un slug libre, retrouvé après rechargement', () => {
    const achat = coffre(stockage).ajouter(donnees)
    expect(achat).toMatchObject({ slug: 'pixel-9-2', origine: 'utilisateur' })
    expect(coffre(stockage).trouver('pixel-9-2')?.produit).toBe('Pixel 9')
  })

  it('modifie un achat du catalogue sans réécrire le catalogue', () => {
    coffre(stockage).modifier('pixel-9', { ...donnees, vendeur: 'Fnac' })
    const recharge = coffre(stockage)
    expect(recharge.trouver('pixel-9')).toMatchObject({ vendeur: 'Fnac', origine: 'catalogue' })
    expect(recharge.lister()).toHaveLength(1)
    expect(stockage.valeurs.has('ajouts')).toBe(false)
  })

  it('modifie un achat ajouté à sa place', () => {
    const c = coffre(stockage)
    const { slug } = c.ajouter(donnees)
    c.modifier(slug, { ...donnees, marque: 'Alphabet' })
    expect(coffre(stockage).lister().filter((a) => a.origine === 'utilisateur')).toMatchObject([{ slug, marque: 'Alphabet' }])
  })

  it('refuse de modifier un achat inconnu', () => {
    expect(() => coffre(stockage).modifier('inconnu', donnees)).toThrow()
  })

  it('ignore un localStorage corrompu', () => {
    stockage.setItem('ajouts', '{pas du json')
    expect(coffre(stockage).lister()).toHaveLength(1)
  })

  it('reste utilisable si le navigateur refuse l’écriture', () => {
    const plein: Stockage = { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError') } }
    const c = coffre(plein)
    c.ajouter(donnees)
    expect(c.lister()).toHaveLength(2)
  })
})
