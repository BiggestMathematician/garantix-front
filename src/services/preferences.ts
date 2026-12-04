import { appliquerPreferences } from '../domain/preferences'
import { localStorageDisponible } from './navigateur'
import { PreferencesStore } from './PreferencesStore'

export const preferences = new PreferencesStore(
  localStorageDisponible(),
  'garantix:preferences',
  typeof window === 'undefined' ? undefined : window,
)

// Dans le navigateur, <html> suit les préférences : tokens.css change de palette sans que React redessine quoi que ce soit.
if (typeof document !== 'undefined') {
  const appliquer = () => appliquerPreferences(preferences.getSnapshot(), document.documentElement)
  appliquer()
  preferences.subscribe(appliquer)
}
