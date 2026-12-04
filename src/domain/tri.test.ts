import { describe, expect, it } from 'vitest'
import type { EtatGarantie } from './garantie'
import { epinglesEnTete, trierParUrgence } from './tri'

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
