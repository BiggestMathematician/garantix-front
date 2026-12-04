import type { Achat } from '../domain/achat'
import { lireAchats } from '../domain/lecture'
import type { AchatRepository } from './AchatRepository'

/** Source en lecture seule : le fichier achats.json du dépôt, validé une fois au chargement. */
export class CatalogueJson implements AchatRepository {
  readonly #achats: Achat[]

  constructor(donnees: unknown) {
    this.#achats = lireAchats(donnees, 'catalogue')
  }

  lister(): Achat[] {
    return [...this.#achats]
  }

  trouver(slug: string): Achat | undefined {
    return this.#achats.find((achat) => achat.slug === slug)
  }
}
