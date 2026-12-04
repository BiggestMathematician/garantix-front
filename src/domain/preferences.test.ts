import { describe, expect, it } from 'vitest'
import { appliquerPreferences, lirePreferences, PREFERENCES_PAR_DEFAUT } from './preferences'

describe('lirePreferences', () => {
  it('rend les valeurs par défaut pour une donnée absente ou invalide', () => {
    expect(lirePreferences(null)).toEqual(PREFERENCES_PAR_DEFAUT)
    expect(lirePreferences('sombre')).toEqual(PREFERENCES_PAR_DEFAUT)
  })

  it('garde les réglages valides et remplace seulement les autres', () => {
    expect(lirePreferences({ theme: 'sombre', contrasteRenforce: 'oui', raccourcis: false })).toEqual({
      theme: 'sombre',
      contrasteRenforce: false,
      raccourcis: false,
    })
  })

  it('refuse un thème inconnu', () => {
    expect(lirePreferences({ theme: 'fluo' }).theme).toBe('systeme')
  })
})

describe('appliquerPreferences', () => {
  it('pose puis retire les attributs lus par tokens.css', () => {
    const racine = { dataset: {} as DOMStringMap }
    appliquerPreferences({ theme: 'clair', contrasteRenforce: true, raccourcis: true }, racine)
    expect(racine.dataset).toEqual({ theme: 'clair', contraste: 'renforce' })
    appliquerPreferences(PREFERENCES_PAR_DEFAUT, racine)
    expect(racine.dataset).toEqual({})
  })
})
