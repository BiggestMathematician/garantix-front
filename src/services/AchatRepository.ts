import type { Achat } from '../domain/achat'

/** Pattern Repository : les pages lisent les achats sans savoir d'où ils viennent (JSON, localStorage). */
export interface AchatRepository {
  lister(): Achat[]
  trouver(slug: string): Achat | undefined
}
