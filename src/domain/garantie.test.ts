import { describe, expect, it } from 'vitest'
import { echeance, etatGarantie, lireDateIso, statutGarantie, versIso } from './garantie'

const jour = (iso: string) => lireDateIso(iso)

describe('echeance', () => {
  it('ajoute des années civiles, même jour et même mois', () => {
    expect(versIso(echeance('2024-03-12', 2))).toBe('2026-03-12')
  })

  it('fait glisser un 29 février au 1er mars', () => {
    expect(versIso(echeance('2024-02-29', 1))).toBe('2025-03-01')
  })
})

describe('lireDateIso', () => {
  it('refuse une date qui n’existe pas', () => {
    expect(() => lireDateIso('2025-02-30')).toThrow()
  })
})

describe('statutGarantie', () => {
  it.each([
    [31, 'COUVERT'],
    [30, 'EXPIRE_BIENTOT'],
    [0, 'EXPIRE_BIENTOT'],
    [-1, 'EXPIRE'],
  ] as const)('%i jours restants → %s', (jours, statut) => {
    expect(statutGarantie(jours)).toBe(statut)
  })
})

describe('etatGarantie', () => {
  const achat = { dateAchat: '2024-12-20', dureeGarantieAns: 2 }

  it('compte les jours jusqu’à l’échéance', () => {
    expect(etatGarantie(achat, jour('2026-12-04'))).toMatchObject({
      statut: 'EXPIRE_BIENTOT',
      echeance: '2026-12-20',
      joursRestants: 16,
    })
  })

  it('vaut 0 jour le jour de l’échéance, encore couvert', () => {
    expect(etatGarantie(achat, jour('2026-12-20')).joursRestants).toBe(0)
  })

  it('devient négatif après l’échéance', () => {
    expect(etatGarantie(achat, jour('2026-12-25'))).toMatchObject({ statut: 'EXPIRE', joursRestants: -5, ratio: 0 })
  })

  it('ignore l’heure de la journée', () => {
    const soir = new Date(Date.UTC(2026, 11, 4, 23, 59))
    expect(etatGarantie(achat, soir).joursRestants).toBe(16)
  })

  it('a un ratio de 1 le jour de l’achat', () => {
    expect(etatGarantie(achat, jour('2024-12-20')).ratio).toBe(1)
  })
})
