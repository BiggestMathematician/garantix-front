import type { Achat } from './achat'
import { normaliser } from './texte'

/** Catégories présentes dans le coffre, sans doublon, dans l'ordre alphabétique ; la première écriture rencontrée est gardée. */
export function categoriesDistinctes(achats: Pick<Achat, 'categorie'>[]): string[] {
  const parCle = new Map<string, string>()
  for (const { categorie } of achats) {
    const cle = normaliser(categorie)
    if (!parCle.has(cle)) parCle.set(cle, categorie.trim())
  }
  return [...parCle.values()].sort((a, b) => a.localeCompare(b, 'fr'))
}
