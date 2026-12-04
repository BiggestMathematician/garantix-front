import type { Stockage } from './StockageLocal'

type Abonne = () => void
/** Ce que le sujet attend de window : écouter l'événement storage. */
export type Fenetre = { addEventListener(type: 'storage', ecouteur: (evenement: { key: string | null }) => void): void }

/**
 * Pattern Observer : le sujet garde un état, le persiste dans le localStorage et prévient ses abonnés à chaque changement,
 * y compris quand un autre onglet l'a modifié. Les sous-classes disent seulement comment lire et écrire leur état (Template Method).
 */
export abstract class SujetPersistant<Etat> {
  readonly #stockage: Stockage | null
  readonly #cle: string
  readonly #abonnes = new Set<Abonne>()
  /** Instantané immuable : React compare les références pour savoir s'il doit redessiner. */
  #etat: Etat

  constructor(stockage: Stockage | null, cle: string, fenetre?: Fenetre) {
    this.#stockage = stockage
    this.#cle = cle
    this.#etat = this.#lire()
    fenetre?.addEventListener('storage', (evenement) => {
      if (evenement.key !== this.#cle) return
      this.#etat = this.#lire()
      this.#notifier()
    })
  }

  /** Valide une donnée lue du stockage, jamais crue sur parole. */
  protected abstract depuisJson(valeur: unknown): Etat
  protected abstract versJson(etat: Etat): unknown

  /** Fonctions fléchées : React les reçoit détachées de l'instance (useSyncExternalStore). */
  subscribe = (abonne: Abonne): (() => void) => {
    this.#abonnes.add(abonne)
    return () => this.#abonnes.delete(abonne)
  }

  getSnapshot = (): Etat => this.#etat

  protected remplacer(etat: Etat): void {
    this.#etat = etat
    try {
      this.#stockage?.setItem(this.#cle, JSON.stringify(this.versJson(etat)))
    } catch {
      // Stockage refusé : l'état reste valable jusqu'au rechargement.
    }
    this.#notifier()
  }

  #notifier(): void {
    for (const abonne of this.#abonnes) abonne()
  }

  #lire(): Etat {
    try {
      return this.depuisJson(JSON.parse(this.#stockage?.getItem(this.#cle) ?? 'null'))
    } catch {
      return this.depuisJson(null)
    }
  }
}
