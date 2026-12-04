import type { Achat } from './achat'

/** « Électroménager », « electromenager » et « ÉLECTROMÉNAGER  » désignent la même catégorie. */
export function cleCategorie(categorie: string): string {
  return categorie
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim()
    .toLowerCase()
}

/** Catégories présentes dans le coffre, sans doublon, dans l'ordre alphabétique ; la première écriture rencontrée est gardée. */
export function categoriesDistinctes(achats: Pick<Achat, 'categorie'>[]): string[] {
  const parCle = new Map<string, string>()
  for (const { categorie } of achats) {
    const cle = cleCategorie(categorie)
    if (!parCle.has(cle)) parCle.set(cle, categorie.trim())
  }
  return [...parCle.values()].sort((a, b) => a.localeCompare(b, 'fr'))
}
