import { describe, expect, it, vi } from 'vitest'
import { EpinglesStore } from './EpinglesStore'
import type { Stockage } from './StockageLocal'

function fauxStockage(initial?: string): Stockage {
  const valeurs = new Map<string, string>(initial ? [['epingles', initial]] : [])
  return { getItem: (cle) => valeurs.get(cle) ?? null, setItem: (cle, valeur) => void valeurs.set(cle, valeur) }
}

function fausseFenetre() {
  let ecouteur: ((evenement: { key: string | null }) => void) | undefined
  return {
    addEventListener: (_: 'storage', fn: (evenement: { key: string | null }) => void) => void (ecouteur = fn),
    emettre: (key: string) => ecouteur?.({ key }),
  }
}

describe('EpinglesStore', () => {
  it('épingle puis désépingle, et garde les épingles après rechargement', () => {
    const stockage = fauxStockage()
    const store = new EpinglesStore(stockage, 'epingles')
    store.basculer('pixel-9')
    expect(new EpinglesStore(stockage, 'epingles').getSnapshot()).toEqual(new Set(['pixel-9']))
    store.basculer('pixel-9')
    expect(new EpinglesStore(stockage, 'epingles').getSnapshot().size).toBe(0)
  })

  it('prévient ses abonnés à chaque changement, plus après désabonnement', () => {
    const store = new EpinglesStore(fauxStockage(), 'epingles')
    const abonne = vi.fn()
    const seDesabonner = store.subscribe(abonne)
    store.basculer('a')
    seDesabonner()
    store.basculer('b')
    expect(abonne).toHaveBeenCalledTimes(1)
  })

  it('garde le même instantané tant que rien ne change', () => {
    const store = new EpinglesStore(fauxStockage(), 'epingles')
    const avant = store.getSnapshot()
    expect(store.getSnapshot()).toBe(avant)
    store.basculer('a')
    expect(store.getSnapshot()).not.toBe(avant)
  })

  it('ignore un stockage corrompu ou de mauvaise forme', () => {
    expect(new EpinglesStore(fauxStockage('{oups'), 'epingles').getSnapshot().size).toBe(0)
    expect(new EpinglesStore(fauxStockage('["a", 3, null]'), 'epingles').getSnapshot()).toEqual(new Set(['a']))
  })

  it('suit les épingles changées dans un autre onglet', () => {
    const stockage = fauxStockage()
    const fenetre = fausseFenetre()
    const store = new EpinglesStore(stockage, 'epingles', fenetre)
    const abonne = vi.fn()
    store.subscribe(abonne)
    stockage.setItem('epingles', '["velo"]')
    fenetre.emettre('autre-cle')
    expect(abonne).not.toHaveBeenCalled()
    fenetre.emettre('epingles')
    expect(store.getSnapshot()).toEqual(new Set(['velo']))
    expect(abonne).toHaveBeenCalledTimes(1)
  })
})
