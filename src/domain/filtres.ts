import type { Achat } from './achat'
import { STATUTS, type EtatGarantie, type StatutGarantie } from './garantie'
import { normaliser } from './texte'

export interface Filtres {
  recherche: string
  /** '' pour tous les statuts. */
  statut: StatutGarantie | ''
}

export const AUCUN_FILTRE: Filtres = { recherche: '', statut: '' }

/** Un statut connu, ou '' : une valeur venue de l'adresse ou d'un formulaire n'est jamais crue sur parole. */
export const lireStatut = (v: string | null): StatutGarantie | '' => STATUTS.find((s) => s === v) ?? ''

export const filtreActif = (f: Filtres): boolean => f.recherche.trim() !== '' || f.statut !== ''

/**
 * Recherche et statut se combinent (ET). La recherche porte sur le produit, la marque, la catégorie et le vendeur :
 * la catégorie étant du texte libre, la chercher vaut mieux qu'une liste figée. Chaque mot doit s'y trouver, sans accent ni casse.
 */
export function filtrer<T extends { achat: Achat; etat: EtatGarantie }>(lignes: T[], f: Filtres): T[] {
  const mots = normaliser(f.recherche).split(' ').filter(Boolean)
  return lignes.filter(({ achat, etat }) => {
    if (f.statut && etat.statut !== f.statut) return false
    const texte = normaliser([achat.produit, achat.marque, achat.categorie, achat.vendeur ?? ''].join(' '))
    return mots.every((mot) => texte.includes(mot))
  })
}

/** Les filtres vivent dans l'adresse (?q=&statut=) : partageables et gardés au retour du détail. */
export function lireFiltres(params: URLSearchParams): Filtres {
  return { recherche: params.get('q') ?? '', statut: lireStatut(params.get('statut')) }
}

export function ecrireFiltres(f: Filtres): URLSearchParams {
  const params = new URLSearchParams()
  if (f.recherche) params.set('q', f.recherche)
  if (f.statut) params.set('statut', f.statut)
  return params
}
