import { CATEGORIES, type Achat, type Categorie, type Origine } from './achat'
import { lireDateIso } from './garantie'

const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null
const estTexte = (v: unknown): v is string => typeof v === 'string' && v.trim() !== ''
const estEntier = (v: unknown): v is number => Number.isInteger(v)
const estCategorie = (v: unknown): v is Categorie => CATEGORIES.some((c) => c === v)

function estDateIso(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  try {
    lireDateIso(v)
    return true
  } catch {
    return false
  }
}

/** Valide une donnée inconnue (JSON, localStorage) ; null si elle n'a pas la forme d'un achat. */
export function lireAchat(v: unknown, origine: Origine): Achat | null {
  if (!estObjet(v)) return null
  const { slug, produit, marque, categorie, vendeur, prixCentimes, dateAchat, dureeGarantieAns, description } = v
  if (!estTexte(slug) || !estTexte(produit) || !estTexte(marque) || !estCategorie(categorie)) return null
  if (!estDateIso(dateAchat) || !estEntier(dureeGarantieAns) || dureeGarantieAns < 1) return null
  if (vendeur !== null && !estTexte(vendeur)) return null
  if (prixCentimes !== null && !(estEntier(prixCentimes) && prixCentimes >= 0)) return null
  if (typeof description !== 'string') return null
  return { slug, produit, marque, categorie, vendeur, prixCentimes, dateAchat, dureeGarantieAns, description, origine }
}

export function lireAchats(donnees: unknown, origine: Origine): Achat[] {
  if (!Array.isArray(donnees)) return []
  return donnees.flatMap((v) => lireAchat(v, origine) ?? [])
}
