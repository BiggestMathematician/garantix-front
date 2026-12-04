import { SujetPersistant } from './SujetPersistant'

/** La session (pattern Observer) : l'email du compte connecté, ou null. L'en-tête et les pages protégées s'y abonnent. */
export class SessionStore extends SujetPersistant<string | null> {
  protected depuisJson(valeur: unknown): string | null {
    return typeof valeur === 'string' && valeur !== '' ? valeur : null
  }

  protected versJson(email: string | null): string | null {
    return email
  }

  ouvrir(email: string): void {
    this.remplacer(email)
  }

  fermer(): void {
    this.remplacer(null)
  }
}
