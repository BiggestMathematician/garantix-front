import type { Achat, Origine } from '../domain/achat'
import { lireAchats } from '../domain/lecture'

/** Le sous-ensemble de Storage utilisé ; un faux en mémoire suffit dans les tests. */
export type Stockage = Pick<Storage, 'getItem' | 'setItem'>

/**
 * Une liste d'achats gardée dans le localStorage sous une clé.
 * Lue et validée une fois, puis tenue en mémoire : si le navigateur refuse l'écriture, l'app reste utilisable pour la visite.
 */
export class StockageLocal {
  readonly #stockage: Stockage | null
  readonly #cle: string
  #achats: Achat[]

  constructor(stockage: Stockage | null, cle: string, origine: Origine) {
    this.#stockage = stockage
    this.#cle = cle
    this.#achats = lireAchats(this.#lireJson(), origine)
  }

  lister(): Achat[] {
    return [...this.#achats]
  }

  enregistrer(achat: Achat): void {
    const autres = this.#achats.filter((a) => a.slug !== achat.slug)
    this.#achats = [...autres, achat]
    try {
      this.#stockage?.setItem(this.#cle, JSON.stringify(this.#achats))
    } catch {
      // Quota atteint ou stockage bloqué : l'achat reste en mémoire jusqu'au rechargement.
    }
  }

  #lireJson(): unknown {
    try {
      return JSON.parse(this.#stockage?.getItem(this.#cle) ?? '[]')
    } catch {
      return []
    }
  }
}
