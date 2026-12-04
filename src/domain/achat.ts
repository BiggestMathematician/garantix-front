export type Origine = 'catalogue' | 'utilisateur'

export interface Achat {
  slug: string
  produit: string
  marque: string
  /** Texte libre, par exemple « Électroménager ». */
  categorie: string
  vendeur: string | null
  prixCentimes: number | null
  /** Date ISO AAAA-MM-JJ. */
  dateAchat: string
  dureeGarantieAns: number
  description: string
  origine: Origine
}
