import { useSyncExternalStore } from 'react'
import type { SessionStore } from '../services/SessionStore'

/** L'email connecté, null sans session ; undefined au pré-rendu, où la session est inconnue et le contenu rendu pour les robots. */
export function useSession(store: SessionStore): string | null | undefined {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, () => undefined)
}
