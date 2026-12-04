import { useSyncExternalStore } from 'react'
import type { Preferences } from '../domain/preferences'
import type { PreferencesStore } from '../services/PreferencesStore'

/** Abonne le composant aux préférences ; au pré-rendu, ce sont les valeurs par défaut. */
export function usePreferences(store: PreferencesStore): Preferences {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
}
