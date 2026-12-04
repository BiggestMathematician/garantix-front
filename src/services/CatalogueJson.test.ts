import { describe, expect, it } from 'vitest'
import { CatalogueJson } from './CatalogueJson'

const donnees = [
  {
    slug: 'casque',
    produit: 'Casque',
    marque: 'Sony',
    categorie: 'Image et son',
    vendeur: null,
    prixCentimes: null,
    dateAchat: '2024-12-20',
    dureeGarantieAns: 2,
    description: '',
  },
]

describe('CatalogueJson', () => {
  it('liste les achats valides avec leur origine', () => {
    expect(new CatalogueJson(donnees).lister()).toMatchObject([{ slug: 'casque', origine: 'catalogue' }])
  })

  it('trouve un achat par son slug', () => {
    expect(new CatalogueJson(donnees).trouver('casque')?.produit).toBe('Casque')
    expect(new CatalogueJson(donnees).trouver('inconnu')).toBeUndefined()
  })

  it('ne laisse pas modifier sa liste interne', () => {
    const catalogue = new CatalogueJson(donnees)
    catalogue.lister().pop()
    expect(catalogue.lister()).toHaveLength(1)
  })
})
