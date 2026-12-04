import type { Achat } from './achat'
import { jourUtc, lireDateIso } from './garantie'

/** Ce qu'un achat contient, hors identité (slug) et provenance (origine). */
export type DonneesAchat = Omit<Achat, 'slug' | 'origine'>

export const CHAMPS = ['produit', 'marque', 'categorie', 'dateAchat', 'dureeGarantieAns', 'vendeur', 'prix', 'description'] as const
export type Champ = (typeof CHAMPS)[number]

/** Valeurs brutes du formulaire, telles que saisies. */
export type SaisieAchat = Record<Champ, string>
export type Erreurs = Partial<Record<Champ, string>>

export type ResultatSaisie = { ok: true; donnees: DonneesAchat } | { ok: false; erreurs: Erreurs }

const PRIX = /^\d+(\.\d{1,2})?$/

function lirePrix(brut: string): number | null | undefined {
  const texte = brut.replace(/\s/g, '').replace(',', '.')
  if (texte === '') return null
  return PRIX.test(texte) ? Math.round(Number(texte) * 100) : undefined
}

function lireDate(brut: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(brut)) return undefined
  try {
    return lireDateIso(brut)
  } catch {
    return undefined
  }
}

/** Règles d'EX-05 (PRD). Renvoie les données prêtes à enregistrer, ou un message par champ fautif. */
export function validerSaisie(saisie: SaisieAchat, aujourdhui: Date): ResultatSaisie {
  const erreurs: Erreurs = {}
  const produit = saisie.produit.trim()
  const marque = saisie.marque.trim()
  const vendeur = saisie.vendeur.trim()
  const description = saisie.description.trim()
  const categorie = saisie.categorie.trim()
  const date = lireDate(saisie.dateAchat)
  const duree = /^\d+$/.test(saisie.dureeGarantieAns.trim()) ? Number(saisie.dureeGarantieAns) : NaN
  const prixCentimes = lirePrix(saisie.prix)

  if (produit === '') erreurs.produit = 'Indiquez le nom du produit.'
  else if (produit.length < 2 || produit.length > 80) erreurs.produit = 'Le nom du produit doit faire entre 2 et 80 caractères.'
  if (marque === '') erreurs.marque = 'Indiquez la marque.'
  else if (marque.length > 40) erreurs.marque = 'La marque doit faire 40 caractères au plus.'
  if (categorie === '') erreurs.categorie = 'Indiquez une catégorie, par exemple Électroménager.'
  else if (categorie.length > 40) erreurs.categorie = 'La catégorie doit faire 40 caractères au plus.'
  if (!date) erreurs.dateAchat = 'Indiquez une date d’achat valide.'
  else if (jourUtc(date) > jourUtc(aujourdhui)) erreurs.dateAchat = 'La date d’achat ne peut pas être dans le futur.'
  if (!(duree >= 1 && duree <= 10)) erreurs.dureeGarantieAns = 'La durée doit être un nombre entier d’années, de 1 à 10.'
  if (vendeur.length > 60) erreurs.vendeur = 'Le vendeur doit faire 60 caractères au plus.'
  if (prixCentimes === undefined) erreurs.prix = 'Le prix doit être un nombre positif, avec deux décimales au plus, par exemple 379,90.'
  if (description.length > 500) erreurs.description = 'La description doit faire 500 caractères au plus.'

  if (Object.keys(erreurs).length > 0 || prixCentimes === undefined) return { ok: false, erreurs }
  return {
    ok: true,
    donnees: {
      produit,
      marque,
      categorie,
      vendeur: vendeur || null,
      prixCentimes,
      dateAchat: saisie.dateAchat,
      dureeGarantieAns: duree,
      description,
    },
  }
}

/** Saisie préremplie à partir d'un achat existant (EX-08). */
export function versSaisie(achat: Achat): SaisieAchat {
  return {
    produit: achat.produit,
    marque: achat.marque,
    categorie: achat.categorie,
    dateAchat: achat.dateAchat,
    dureeGarantieAns: String(achat.dureeGarantieAns),
    vendeur: achat.vendeur ?? '',
    prix: achat.prixCentimes === null ? '' : (achat.prixCentimes / 100).toFixed(2).replace('.', ','),
    description: achat.description,
  }
}

export const SAISIE_VIDE: SaisieAchat = {
  produit: '',
  marque: '',
  categorie: '',
  dateAchat: '',
  dureeGarantieAns: '2',
  vendeur: '',
  prix: '',
  description: '',
}
