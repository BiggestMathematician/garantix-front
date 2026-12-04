import achats from '../data/achats.json'
import type { Utilisateur } from '../domain/compte'
import { CatalogueJson } from './CatalogueJson'
import { CoffreRepository } from './CoffreRepository'
import { localStorageDisponible } from './navigateur'
import { StockageLocal } from './StockageLocal'

const stockage = localStorageDisponible()
const coffres = new Map<string, CoffreRepository>()

/** Le coffre d'un compte : ses achats du catalogue, ses modifications et ses ajouts, rangés sous son email. Sans compte (pré-rendu) : tout le catalogue, sans stockage. */
export function coffrePour(compte: Utilisateur | null): CoffreRepository {
  const cle = compte?.email ?? ''
  const connu = coffres.get(cle)
  if (connu) return connu
  const siens = compte ? achats.filter((a) => compte.achats.includes(a.slug)) : achats
  const s = compte ? stockage : null
  const coffre = new CoffreRepository(
    new CatalogueJson(siens),
    new StockageLocal(s, `garantix:${cle}:modifications`, 'catalogue'),
    new StockageLocal(s, `garantix:${cle}:achats`, 'utilisateur'),
  )
  coffres.set(cle, coffre)
  return coffre
}
