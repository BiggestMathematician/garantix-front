import { describe, expect, it } from 'vitest'
import { lireDateIso } from './garantie'
import { SAISIE_VIDE, validerSaisie, versSaisie, type SaisieAchat } from './saisie'

const aujourdhui = lireDateIso('2026-12-04')
const valide: SaisieAchat = {
  ...SAISIE_VIDE,
  produit: '  Casque WH-1000XM5 ',
  marque: 'Sony',
  categorie: 'Image et son',
  dateAchat: '2024-12-20',
  dureeGarantieAns: '2',
  prix: '379,90',
}

describe('validerSaisie', () => {
  it('renvoie des données propres pour une saisie valide', () => {
    expect(validerSaisie(valide, aujourdhui)).toEqual({
      ok: true,
      donnees: {
        produit: 'Casque WH-1000XM5',
        marque: 'Sony',
        categorie: 'Image et son',
        vendeur: null,
        prixCentimes: 37990,
        dateAchat: '2024-12-20',
        dureeGarantieAns: 2,
        description: '',
      },
    })
  })

  it('signale chaque champ obligatoire manquant', () => {
    const resultat = validerSaisie({ ...SAISIE_VIDE, dureeGarantieAns: '' }, aujourdhui)
    expect(resultat.ok).toBe(false)
    if (!resultat.ok) {
      expect(Object.keys(resultat.erreurs)).toEqual(['produit', 'marque', 'categorie', 'dateAchat', 'dureeGarantieAns'])
    }
  })

  it.each([
    ['un produit d’un caractère', { produit: 'A' }, 'produit'],
    ['une catégorie vide', { categorie: '   ' }, 'categorie'],
    ['une catégorie de 41 caractères', { categorie: 'x'.repeat(41) }, 'categorie'],
    ['une date dans le futur', { dateAchat: '2026-12-05' }, 'dateAchat'],
    ['une date impossible', { dateAchat: '2025-02-30' }, 'dateAchat'],
    ['une durée de 11 ans', { dureeGarantieAns: '11' }, 'dureeGarantieAns'],
    ['une durée décimale', { dureeGarantieAns: '1.5' }, 'dureeGarantieAns'],
    ['un prix à trois décimales', { prix: '3,999' }, 'prix'],
    ['un prix négatif', { prix: '-5' }, 'prix'],
  ])('refuse %s', (_, defaut, champ) => {
    const resultat = validerSaisie({ ...valide, ...defaut }, aujourdhui)
    expect(resultat.ok ? [] : Object.keys(resultat.erreurs)).toEqual([champ])
  })

  it('accepte un achat fait aujourd’hui', () => {
    expect(validerSaisie({ ...valide, dateAchat: '2026-12-04' }, aujourdhui).ok).toBe(true)
  })
})

describe('versSaisie', () => {
  it('reconstitue une saisie qui revalide à l’identique', () => {
    const resultat = validerSaisie(valide, aujourdhui)
    if (!resultat.ok) throw new Error('saisie invalide')
    const achat = { ...resultat.donnees, slug: 'casque', origine: 'utilisateur' as const }
    expect(validerSaisie(versSaisie(achat), aujourdhui)).toEqual(resultat)
  })
})
