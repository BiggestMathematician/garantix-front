import type { Achat } from './achat'

export const STATUTS = ['COUVERT', 'EXPIRE_BIENTOT', 'EXPIRE'] as const
export type StatutGarantie = (typeof STATUTS)[number]

export const LIBELLES_STATUT: Record<StatutGarantie, string> = {
  COUVERT: 'Couvert',
  EXPIRE_BIENTOT: 'Expire bientôt',
  EXPIRE: 'Expiré',
}

/** Seuil métier repris de Garantix : fin de garantie dans 30 jours ou moins. */
export const SEUIL_EXPIRE_BIENTOT_JOURS = 30

const MS_PAR_JOUR = 86_400_000

export interface EtatGarantie {
  statut: StatutGarantie
  /** Date ISO AAAA-MM-JJ. */
  echeance: string
  /** Négatif si la garantie est expirée ; 0 le jour de l'échéance. */
  joursRestants: number
  /** Part de la garantie restante, de 0 à 1. */
  ratio: number
}

/** Minuit UTC du jour, en millisecondes : les heures et fuseaux ne comptent pas. */
export function jourUtc(date: Date): number {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}

export function lireDateIso(iso: string): Date {
  const [annee, mois, jour] = iso.split('-').map(Number)
  if (annee === undefined || mois === undefined || jour === undefined) throw new Error(`Date invalide : ${iso}`)
  const date = new Date(Date.UTC(annee, mois - 1, jour))
  if (date.getUTCDate() !== jour) throw new Error(`Date invalide : ${iso}`)
  return date
}

export function versIso(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/** Échéance : date d'achat + N années civiles. Un 29 février glisse au 1er mars. */
export function echeance(dateAchat: string, ans: number): Date {
  const debut = lireDateIso(dateAchat)
  return new Date(Date.UTC(debut.getUTCFullYear() + ans, debut.getUTCMonth(), debut.getUTCDate()))
}

export function statutGarantie(joursRestants: number): StatutGarantie {
  if (joursRestants < 0) return 'EXPIRE'
  if (joursRestants <= SEUIL_EXPIRE_BIENTOT_JOURS) return 'EXPIRE_BIENTOT'
  return 'COUVERT'
}

export function etatGarantie(
  achat: Pick<Achat, 'dateAchat' | 'dureeGarantieAns'>,
  aujourdhui: Date,
): EtatGarantie {
  const debut = jourUtc(lireDateIso(achat.dateAchat))
  const fin = echeance(achat.dateAchat, achat.dureeGarantieAns)
  const jour = jourUtc(aujourdhui)
  const joursRestants = Math.round((fin.getTime() - jour) / MS_PAR_JOUR)
  const total = fin.getTime() - debut
  return {
    statut: statutGarantie(joursRestants),
    echeance: versIso(fin),
    joursRestants,
    ratio: Math.min(Math.max((fin.getTime() - jour) / total, 0), 1),
  }
}
