import { useSyncExternalStore } from 'react'
import type { EpinglesStore } from '../services/EpinglesStore'

/** Abonne le composant au store : il se redessine à chaque épingle ajoutée ou retirée. */
export function useEpingles(store: EpinglesStore): ReadonlySet<string> {
  return useSyncExternalStore(store.subscribe, store.getSnapshot)
}
