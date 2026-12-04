import { describe, expect, it, vi } from 'vitest'
import { PREFERENCES_PAR_DEFAUT } from '../domain/preferences'
import { PreferencesStore } from './PreferencesStore'
import type { Stockage } from './StockageLocal'

function fauxStockage(): Stockage {
  const valeurs = new Map<string, string>()
  return { getItem: (cle) => valeurs.get(cle) ?? null, setItem: (cle, valeur) => void valeurs.set(cle, valeur) }
}

describe('PreferencesStore', () => {
  it('démarre sur les préférences par défaut', () => {
    expect(new PreferencesStore(fauxStockage(), 'prefs').getSnapshot()).toEqual(PREFERENCES_PAR_DEFAUT)
  })

  it('modifie un réglage sans toucher aux autres, le garde après rechargement et prévient', () => {
    const stockage = fauxStockage()
    const store = new PreferencesStore(stockage, 'prefs')
    const abonne = vi.fn()
    store.subscribe(abonne)
    store.modifier({ contrasteRenforce: true })
    expect(new PreferencesStore(stockage, 'prefs').getSnapshot()).toEqual({ ...PREFERENCES_PAR_DEFAUT, contrasteRenforce: true })
    expect(abonne).toHaveBeenCalledTimes(1)
  })
})
