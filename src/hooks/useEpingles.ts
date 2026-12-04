import { useSyncExternalStore } from 'react'
import type { EpinglesStore } from '../services/EpinglesStore'

/** Abonne le composant au store : il se redessine à chaque épingle ajoutée ou retirée. Au pré-rendu, l'instantané est vide. */
export function useEpingles(store: EpinglesStore): ReadonlySet<string> {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot)
}
