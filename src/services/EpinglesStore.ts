import type { Stockage } from './StockageLocal'

type Abonne = () => void
/** Ce que le store attend de window : écouter l'événement storage. */
type Fenetre = { addEventListener(type: 'storage', ecouteur: (evenement: { key: string | null }) => void): void }

/**
 * Pattern Observer : le store est le sujet, chaque composant qui affiche les épingles est un abonné.
 * Le compteur de l'en-tête, la liste et le détail restent synchronisés sans se passer d'état, même entre deux onglets.
 */
export class EpinglesStore {
  readonly #stockage: Stockage | null
  readonly #cle: string
  readonly #abonnes = new Set<Abonne>()
  /** Instantané immuable : React compare les références pour savoir s'il doit redessiner. */
  #slugs: ReadonlySet<string>

  constructor(stockage: Stockage | null, cle: string, fenetre?: Fenetre) {
    this.#stockage = stockage
    this.#cle = cle
    this.#slugs = this.#lire()
    // Un autre onglet a écrit dans le localStorage : on relit et on prévient les abonnés.
    fenetre?.addEventListener('storage', (evenement) => {
      if (evenement.key !== this.#cle) return
      this.#slugs = this.#lire()
      this.#notifier()
    })
  }

  /** Fonctions fléchées : React les reçoit détachées de l'instance (useSyncExternalStore). */
  subscribe = (abonne: Abonne): (() => void) => {
    this.#abonnes.add(abonne)
    return () => this.#abonnes.delete(abonne)
  }

  getSnapshot = (): ReadonlySet<string> => this.#slugs

  basculer(slug: string): void {
    const slugs = new Set(this.#slugs)
    if (!slugs.delete(slug)) slugs.add(slug)
    this.#slugs = slugs
    try {
      this.#stockage?.setItem(this.#cle, JSON.stringify([...slugs]))
    } catch {
      // Stockage refusé : l'épingle reste valable jusqu'au rechargement.
    }
    this.#notifier()
  }

  #notifier(): void {
    for (const abonne of this.#abonnes) abonne()
  }

  #lire(): ReadonlySet<string> {
    try {
      const valeur: unknown = JSON.parse(this.#stockage?.getItem(this.#cle) ?? '[]')
      return new Set(Array.isArray(valeur) ? valeur.filter((v): v is string => typeof v === 'string') : [])
    } catch {
      return new Set()
    }
  }
}
