import { EpinglesStore } from './EpinglesStore'
import { localStorageDisponible } from './navigateur'

const stockage = localStorageDisponible()
const stores = new Map<string, EpinglesStore>()

/** Les épingles d'un compte, rangées sous son email ; sans compte (pré-rendu), un store vide qui n'écoute rien. */
export function epinglesPour(email: string | null): EpinglesStore {
  const cle = email ?? ''
  const connu = stores.get(cle)
  if (connu) return connu
  const store = email ? new EpinglesStore(stockage, `garantix:${email}:epingles`, window) : new EpinglesStore(null, 'garantix:epingles')
  stores.set(cle, store)
  return store
}
