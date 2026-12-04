import { EpinglesStore } from './EpinglesStore'
import { localStorageDisponible } from './navigateur'

// Au pré-rendu (Node), window n'existe pas : le store démarre vide et n'écoute rien.
export const epingles = new EpinglesStore(localStorageDisponible(), 'garantix:epingles', typeof window === 'undefined' ? undefined : window)
