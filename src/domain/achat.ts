export const CATEGORIES = [
  'electromenager',
  'informatique',
  'telephonie',
  'image-son',
  'mobilite',
  'maison',
] as const

export type Categorie = (typeof CATEGORIES)[number]

export const LIBELLES_CATEGORIE: Record<Categorie, string> = {
  electromenager: 'Électroménager',
  informatique: 'Informatique',
  telephonie: 'Téléphonie',
  'image-son': 'Image et son',
  mobilite: 'Mobilité',
  maison: 'Maison',
}

export type Origine = 'catalogue' | 'utilisateur'

export interface Achat {
  slug: string
  produit: string
  marque: string
  categorie: Categorie
  vendeur: string | null
  prixCentimes: number | null
  /** Date ISO AAAA-MM-JJ. */
  dateAchat: string
  dureeGarantieAns: number
  description: string
  origine: Origine
}
