import { authentifier, lireUtilisateurs, normaliserEmail, type Identifiants, type Utilisateur } from '../domain/compte'
import type { Stockage } from './StockageLocal'

/** Pattern Repository : les comptes du JSON de démonstration, plus ceux créés à l'inscription et gardés dans le localStorage. */
export class ComptesRepository {
  readonly #demo: Utilisateur[]
  readonly #stockage: Stockage | null
  readonly #cle: string
  #inscrits: Utilisateur[]

  constructor(donnees: unknown, stockage: Stockage | null, cle: string) {
    this.#demo = lireUtilisateurs(donnees)
    this.#stockage = stockage
    this.#cle = cle
    this.#inscrits = this.#lire()
  }

  trouver(email: string): Utilisateur | undefined {
    return this.#tous().find((u) => u.email === normaliserEmail(email))
  }

  authentifier(identifiants: Identifiants): Utilisateur | null {
    return authentifier(this.#tous(), identifiants)
  }

  /** Un compte neuf démarre avec un coffre vide ; null si l'email est déjà pris. */
  inscrire({ email, motDePasse }: Identifiants): Utilisateur | null {
    if (this.trouver(email)) return null
    const compte: Utilisateur = { email: normaliserEmail(email), motDePasse, achats: [] }
    this.#inscrits = [...this.#inscrits, compte]
    try {
      this.#stockage?.setItem(this.#cle, JSON.stringify(this.#inscrits))
    } catch {
      // Stockage refusé : le compte vit jusqu'au rechargement.
    }
    return compte
  }

  #tous(): Utilisateur[] {
    return [...this.#demo, ...this.#inscrits]
  }

  #lire(): Utilisateur[] {
    try {
      return lireUtilisateurs(JSON.parse(this.#stockage?.getItem(this.#cle) ?? '[]'))
    } catch {
      return []
    }
  }
}
