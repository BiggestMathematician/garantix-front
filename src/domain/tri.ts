import type { Achat } from './achat'
import type { EtatGarantie } from './garantie'

/** Les garanties en cours d'abord, la plus proche de l'échéance en tête ; puis les expirées, la plus récente en tête. */
export function trierParUrgence<T extends { etat: EtatGarantie }>(lignes: T[]): T[] {
  return [...lignes].sort((a, b) => {
    const finieA = a.etat.joursRestants < 0
    const finieB = b.etat.joursRestants < 0
    if (finieA !== finieB) return finieA ? 1 : -1
    return finieA ? b.etat.joursRestants - a.etat.joursRestants : a.etat.joursRestants - b.etat.joursRestants
  })
}

/** Les achats épinglés remontent en tête, chaque groupe gardant son ordre. */
export function epinglesEnTete<T extends { achat: { slug: string } }>(lignes: T[], epingles: ReadonlySet<string>): T[] {
  return [...lignes.filter((l) => epingles.has(l.achat.slug)), ...lignes.filter((l) => !epingles.has(l.achat.slug))]
}

export const TRIS = ['echeance', 'nom', 'achat', 'prix'] as const
export type Tri = (typeof TRIS)[number]

export const LIBELLES_TRI: Record<Tri, string> = {
  echeance: 'Échéance la plus proche',
  nom: 'Nom, de A à Z',
  achat: 'Achat le plus récent',
  prix: 'Prix le plus élevé',
}

/** Un tri connu, ou l'échéance par défaut : une valeur venue de l'adresse n'est jamais crue sur parole. */
export const lireTri = (v: string | null): Tri => TRIS.find((t) => t === v) ?? 'echeance'

const nom = new Intl.Collator('fr', { sensitivity: 'base' })

/** Trie selon le critère choisi ; un achat sans prix passe après les autres. */
export function trier<T extends { achat: Achat; etat: EtatGarantie }>(lignes: T[], tri: Tri): T[] {
  if (tri === 'echeance') return trierParUrgence(lignes)
  return [...lignes].sort((a, b) => {
    if (tri === 'nom') return nom.compare(a.achat.produit, b.achat.produit)
    if (tri === 'achat') return b.achat.dateAchat.localeCompare(a.achat.dateAchat)
    return (b.achat.prixCentimes ?? -1) - (a.achat.prixCentimes ?? -1)
  })
}
