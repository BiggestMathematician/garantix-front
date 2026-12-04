import type { Achat } from '../domain/achat'
import type { DonneesAchat } from '../domain/saisie'
import { slugifier, slugUnique } from '../domain/slug'
import type { AchatRepository, AchatRepositoryModifiable } from './AchatRepository'
import type { StockageLocal } from './StockageLocal'

/**
 * Le coffre réunit trois sources derrière une seule interface :
 * le catalogue JSON (lecture seule), ses modifications locales (EX-08) et les achats ajoutés (EX-05).
 */
export class CoffreRepository implements AchatRepositoryModifiable {
  readonly #catalogue: AchatRepository
  readonly #modifications: StockageLocal
  readonly #ajouts: StockageLocal

  constructor(catalogue: AchatRepository, modifications: StockageLocal, ajouts: StockageLocal) {
    this.#catalogue = catalogue
    this.#modifications = modifications
    this.#ajouts = ajouts
  }

  lister(): Achat[] {
    const modifies = new Map(this.#modifications.lister().map((a) => [a.slug, a]))
    const catalogue = this.#catalogue.lister().map((a) => modifies.get(a.slug) ?? a)
    return [...catalogue, ...this.#ajouts.lister()]
  }

  trouver(slug: string): Achat | undefined {
    return this.lister().find((a) => a.slug === slug)
  }

  ajouter(donnees: DonneesAchat): Achat {
    const pris = new Set(this.lister().map((a) => a.slug))
    const achat: Achat = { ...donnees, slug: slugUnique(slugifier(donnees.produit), pris), origine: 'utilisateur' }
    this.#ajouts.enregistrer(achat)
    return achat
  }

  /** Le slug ne change pas : l'adresse partagée d'un achat reste valable après modification. */
  modifier(slug: string, donnees: DonneesAchat): Achat {
    const actuel = this.trouver(slug)
    if (!actuel) throw new Error(`Achat introuvable : ${slug}`)
    const achat: Achat = { ...donnees, slug, origine: actuel.origine }
    const cible = actuel.origine === 'catalogue' ? this.#modifications : this.#ajouts
    cible.enregistrer(achat)
    return achat
  }
}
