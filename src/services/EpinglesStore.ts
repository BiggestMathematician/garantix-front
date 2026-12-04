import { SujetPersistant } from './SujetPersistant'

/** Les épingles (EX-04) : le résumé du coffre, la liste et le détail s'y abonnent. */
export class EpinglesStore extends SujetPersistant<ReadonlySet<string>> {
  protected depuisJson(valeur: unknown): ReadonlySet<string> {
    return new Set(Array.isArray(valeur) ? valeur.filter((v): v is string => typeof v === 'string') : [])
  }

  protected versJson(slugs: ReadonlySet<string>): string[] {
    return [...slugs]
  }

  basculer(slug: string): void {
    const slugs = new Set(this.getSnapshot())
    if (!slugs.delete(slug)) slugs.add(slug)
    this.remplacer(slugs)
  }
}
