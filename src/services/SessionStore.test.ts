import { describe, expect, it } from 'vitest'
import { SessionStore } from './SessionStore'
import type { Stockage } from './StockageLocal'

function fauxStockage(): Stockage {
  const valeurs = new Map<string, string>()
  return { getItem: (cle) => valeurs.get(cle) ?? null, setItem: (cle, valeur) => void valeurs.set(cle, valeur) }
}

describe('SessionStore', () => {
  it('garde la session après rechargement, puis la ferme', () => {
    const stockage = fauxStockage()
    new SessionStore(stockage, 'session').ouvrir('camille@garantix.demo')
    const session = new SessionStore(stockage, 'session')
    expect(session.getSnapshot()).toBe('camille@garantix.demo')
    session.fermer()
    expect(new SessionStore(stockage, 'session').getSnapshot()).toBeNull()
  })

  it('ignore une valeur stockée mal formée', () => {
    const stockage = fauxStockage()
    stockage.setItem('session', '{"email":1}')
    expect(new SessionStore(stockage, 'session').getSnapshot()).toBeNull()
  })
})
