import { describe, expect, it } from 'vitest'
import catalogue from '../data/achats.json'
import { lireAchat, lireAchats } from './lecture'

const valide = {
  slug: 'casque',
  produit: 'Casque',
  marque: 'Sony',
  categorie: 'image-son',
  vendeur: null,
  prixCentimes: null,
  dateAchat: '2024-12-20',
  dureeGarantieAns: 2,
  description: '',
}

describe('lireAchat', () => {
  it('accepte un achat complet et ajoute son origine', () => {
    expect(lireAchat(valide, 'utilisateur')).toEqual({ ...valide, origine: 'utilisateur' })
  })

  it.each([
    ['une catégorie inconnue', { categorie: 'jardin' }],
    ['une date impossible', { dateAchat: '2024-02-30' }],
    ['une durée nulle', { dureeGarantieAns: 0 }],
    ['un prix négatif', { prixCentimes: -1 }],
    ['un produit vide', { produit: '  ' }],
  ])('refuse %s', (_, defaut) => {
    expect(lireAchat({ ...valide, ...defaut }, 'utilisateur')).toBeNull()
  })

  it('refuse ce qui n’est pas un objet', () => {
    expect(lireAchat('casque', 'utilisateur')).toBeNull()
  })
})

describe('lireAchats', () => {
  it('lit les 16 achats du catalogue sans en perdre', () => {
    expect(lireAchats(catalogue, 'catalogue')).toHaveLength(16)
  })

  it('garde les achats valides et ignore les autres', () => {
    expect(lireAchats([valide, { slug: 'x' }], 'utilisateur')).toHaveLength(1)
  })

  it('renvoie une liste vide si la donnée n’est pas un tableau', () => {
    expect(lireAchats({ achats: [] }, 'utilisateur')).toEqual([])
  })
})
