import type { Achat } from '../domain/achat'
import type { DonneesAchat } from '../domain/saisie'

/** Pattern Repository : les pages lisent et écrivent les achats sans savoir où ils vivent (JSON, localStorage). */
export interface AchatRepository {
  lister(): Achat[]
  trouver(slug: string): Achat | undefined
}

export interface AchatRepositoryModifiable extends AchatRepository {
  ajouter(donnees: DonneesAchat): Achat
  modifier(slug: string, donnees: DonneesAchat): Achat
}
