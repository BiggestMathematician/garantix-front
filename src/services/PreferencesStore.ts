import { lirePreferences, type Preferences } from '../domain/preferences'
import { SujetPersistant } from './SujetPersistant'

/** Les préférences : la page Paramètres les modifie, l'app entière s'y abonne. */
export class PreferencesStore extends SujetPersistant<Preferences> {
  protected depuisJson(valeur: unknown): Preferences {
    return lirePreferences(valeur)
  }

  protected versJson(preferences: Preferences): Preferences {
    return preferences
  }

  modifier(changement: Partial<Preferences>): void {
    this.remplacer({ ...this.getSnapshot(), ...changement })
  }
}
