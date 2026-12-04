import type { Achat } from './achat'
import type { EtatGarantie, StatutGarantie } from './garantie'
import { normaliser } from './texte'

export interface Filtres {
  recherche: string
  /** Catégorie telle qu'affichée ; '' pour toutes. */
  categorie: string
  /** '' pour tous les statuts. */
  statut: StatutGarantie | ''
}

export const AUCUN_FILTRE: Filtres = { recherche: '', categorie: '', statut: '' }

const STATUTS: readonly StatutGarantie[] = ['COUVERT', 'EXPIRE_BIENTOT', 'EXPIRE']
const estStatut = (v: string | null): v is StatutGarantie => STATUTS.some((s) => s === v)

export const filtreActif = (f: Filtres): boolean => f.recherche.trim() !== '' || f.categorie !== '' || f.statut !== ''

/**
 * Les trois filtres se combinent (ET). La recherche porte sur le produit, la marque et le vendeur ;
 * chaque mot doit s'y trouver, sans tenir compte des accents ni de la casse.
 */
export function filtrer<T extends { achat: Achat; etat: EtatGarantie }>(lignes: T[], f: Filtres): T[] {
  const mots = normaliser(f.recherche).split(' ').filter(Boolean)
  const categorie = normaliser(f.categorie)
  return lignes.filter(({ achat, etat }) => {
    if (f.statut && etat.statut !== f.statut) return false
    if (categorie && normaliser(achat.categorie) !== categorie) return false
    const texte = normaliser([achat.produit, achat.marque, achat.vendeur ?? ''].join(' '))
    return mots.every((mot) => texte.includes(mot))
  })
}

/** Les filtres vivent dans l'adresse (?q=&categorie=&statut=) : partageables et gardés au retour du détail. */
export function lireFiltres(params: URLSearchParams): Filtres {
  const statut = params.get('statut')
  return { recherche: params.get('q') ?? '', categorie: params.get('categorie') ?? '', statut: estStatut(statut) ? statut : '' }
}

export function ecrireFiltres(f: Filtres): URLSearchParams {
  const params = new URLSearchParams()
  if (f.recherche) params.set('q', f.recherche)
  if (f.categorie) params.set('categorie', f.categorie)
  if (f.statut) params.set('statut', f.statut)
  return params
}
