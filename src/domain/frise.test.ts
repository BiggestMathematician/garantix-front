import { describe, expect, it } from 'vitest'
import { echelleFrise, position, trierParUrgence } from './frise'
import { lireDateIso, type EtatGarantie } from './garantie'

const aujourdhui = lireDateIso('2026-12-04')

describe('echelleFrise', () => {
  it('va de la première année d’achat à l’année suivant la dernière échéance', () => {
    const e = echelleFrise([{ dateAchat: '2023-05-20', dureeGarantieAns: 5 }], aujourdhui)
    expect(e.annees).toEqual([2023, 2024, 2025, 2026, 2027, 2028])
    expect(new Date(e.fin).toISOString().slice(0, 10)).toBe('2029-01-01')
  })

  it('contient toujours l’année en cours, même sans achat', () => {
    expect(echelleFrise([], aujourdhui).annees).toEqual([2026])
  })
})

describe('position', () => {
  const e = echelleFrise([{ dateAchat: '2024-01-01', dureeGarantieAns: 1 }], lireDateIso('2025-06-01'))

  it('place le début à 0 % et la fin à 100 %', () => {
    expect(position(e.debut, e)).toBe(0)
    expect(position(e.fin, e)).toBe(100)
  })

  it('borne les dates hors de l’axe', () => {
    expect(position(lireDateIso('2000-01-01'), e)).toBe(0)
  })
})

describe('trierParUrgence', () => {
  const ligne = (joursRestants: number) => ({
    etat: { statut: 'COUVERT', echeance: '', joursRestants, ratio: 0 } satisfies EtatGarantie,
  })

  it('met les garanties en cours d’abord, puis les expirées les plus récentes', () => {
    const tri = trierParUrgence([ligne(-300), ligne(200), ligne(-5), ligne(10)])
    expect(tri.map((l) => l.etat.joursRestants)).toEqual([10, 200, -5, -300])
  })
})
