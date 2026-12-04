import { describe, expect, it } from 'vitest'
import type { Achat } from './achat'
import type { EtatGarantie } from './garantie'
import { epinglesEnTete, lireTri, trier, trierParUrgence, type Tri } from './tri'

describe('trierParUrgence', () => {
  const ligne = (joursRestants: number) => ({
    etat: { statut: 'COUVERT', echeance: '', joursRestants, ratio: 0 } satisfies EtatGarantie,
  })

  it('met les garanties en cours d’abord, puis les expirées les plus récentes', () => {
    const tri = trierParUrgence([ligne(-300), ligne(200), ligne(-5), ligne(10)])
    expect(tri.map((l) => l.etat.joursRestants)).toEqual([10, 200, -5, -300])
  })
})

describe('epinglesEnTete', () => {
  it('remonte les épinglés sans changer l’ordre de chaque groupe', () => {
    const lignes = ['a', 'b', 'c', 'd'].map((slug) => ({ achat: { slug } }))
    expect(epinglesEnTete(lignes, new Set(['d', 'b'])).map((l) => l.achat.slug)).toEqual(['b', 'd', 'a', 'c'])
  })
})

describe('trier', () => {
  const etat: EtatGarantie = { statut: 'COUVERT', echeance: '', joursRestants: 0, ratio: 0 }
  const ligne = (produit: string, dateAchat: string, prixCentimes: number | null) => ({ achat: { produit, dateAchat, prixCentimes } as Achat, etat })
  const lignes = [ligne('Étagère', '2024-01-01', 5000), ligne('aspirateur', '2025-06-01', null), ligne('Zodiac', '2023-03-01', 90000)]
  const noms = (tri: Tri) => trier(lignes, tri).map((l) => l.achat.produit)

  it('trie par nom sans tenir compte des accents ni de la casse', () => {
    expect(noms('nom')).toEqual(['aspirateur', 'Étagère', 'Zodiac'])
  })

  it('met l’achat le plus récent en tête', () => {
    expect(noms('achat')).toEqual(['aspirateur', 'Étagère', 'Zodiac'])
  })

  it('met le prix le plus élevé en tête et les achats sans prix à la fin', () => {
    expect(noms('prix')).toEqual(['Zodiac', 'Étagère', 'aspirateur'])
  })

  it('lit un tri inconnu comme l’échéance', () => {
    expect(lireTri('n-importe')).toBe('echeance')
    expect(lireTri('prix')).toBe('prix')
  })
})
