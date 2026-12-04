import { describe, expect, it } from 'vitest'
import type { Achat } from './achat'
import { AUCUN_FILTRE, ecrireFiltres, filtreActif, filtrer, lireFiltres } from './filtres'
import type { EtatGarantie, StatutGarantie } from './garantie'

function ligne(produit: string, marque: string, categorie: string, vendeur: string | null, statut: StatutGarantie) {
  const achat: Achat = {
    slug: produit,
    produit,
    marque,
    categorie,
    vendeur,
    prixCentimes: null,
    dateAchat: '2024-01-01',
    dureeGarantieAns: 2,
    description: '',
    origine: 'catalogue',
  }
  const etat: EtatGarantie = { statut, echeance: '2026-01-01', joursRestants: 0, ratio: 0 }
  return { achat, etat }
}

const lignes = [
  ligne('Réfrigérateur combiné', 'Liebherr', 'Électroménager', 'Darty', 'COUVERT'),
  ligne('Lave-linge Série 6', 'Bosch', 'Électroménager', 'Darty', 'EXPIRE'),
  ligne('Perceuse GSR 18V', 'Bosch Professional', 'Maison', 'Leroy Merlin', 'COUVERT'),
  ligne('Enceinte Era 100', 'Sonos', 'Image et son', null, 'EXPIRE_BIENTOT'),
]
const produits = (f: Partial<typeof AUCUN_FILTRE>) => filtrer(lignes, { ...AUCUN_FILTRE, ...f }).map((l) => l.achat.produit)

describe('filtrer', () => {
  it('rend tout sans filtre', () => {
    expect(produits({})).toHaveLength(4)
  })

  it('cherche dans le produit, la marque et le vendeur, sans accent ni casse', () => {
    expect(produits({ recherche: 'refrigerateur' })).toEqual(['Réfrigérateur combiné'])
    expect(produits({ recherche: 'BOSCH' })).toEqual(['Lave-linge Série 6', 'Perceuse GSR 18V'])
    expect(produits({ recherche: 'leroy' })).toEqual(['Perceuse GSR 18V'])
  })

  it('exige chaque mot de la recherche', () => {
    expect(produits({ recherche: 'bosch darty' })).toEqual(['Lave-linge Série 6'])
  })

  it('filtre par catégorie quelle que soit son écriture', () => {
    expect(produits({ categorie: 'electromenager' })).toEqual(['Réfrigérateur combiné', 'Lave-linge Série 6'])
  })

  it('combine catégorie, statut et recherche', () => {
    expect(produits({ categorie: 'Électroménager', statut: 'COUVERT' })).toEqual(['Réfrigérateur combiné'])
    expect(produits({ categorie: 'Maison', statut: 'EXPIRE' })).toEqual([])
  })
})

describe('filtres dans l’adresse', () => {
  it('fait l’aller-retour sans perte', () => {
    const f = { recherche: 'bosch', categorie: 'Maison', statut: 'COUVERT' as const }
    expect(lireFiltres(ecrireFiltres(f))).toEqual(f)
  })

  it('ignore un statut inconnu', () => {
    expect(lireFiltres(new URLSearchParams('statut=PERIME')).statut).toBe('')
  })

  it('sait si un filtre est actif', () => {
    expect(filtreActif(AUCUN_FILTRE)).toBe(false)
    expect(filtreActif({ ...AUCUN_FILTRE, recherche: '  ' })).toBe(false)
    expect(filtreActif({ ...AUCUN_FILTRE, statut: 'EXPIRE' })).toBe(true)
  })
})
