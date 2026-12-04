import utilisateurs from '../data/utilisateurs.json'
import { ComptesRepository } from './ComptesRepository'
import { localStorageDisponible } from './navigateur'
import { SessionStore } from './SessionStore'

const stockage = localStorageDisponible()

export const comptes = new ComptesRepository(utilisateurs, stockage, 'garantix:comptes')

// Au pré-rendu (Node), window n'existe pas : la session démarre vide et n'écoute rien.
export const session = new SessionStore(stockage, 'garantix:session', typeof window === 'undefined' ? undefined : window)
