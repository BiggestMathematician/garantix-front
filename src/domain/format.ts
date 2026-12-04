import { lireDateIso, type EtatGarantie } from './garantie'

const DATE_COURTE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const DATE_LONGUE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const EUROS = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

export const dateCourte = (iso: string): string => DATE_COURTE.format(lireDateIso(iso))
export const dateLongue = (date: Date): string => DATE_LONGUE.format(date)
export const prix = (centimes: number): string => EUROS.format(centimes / 100)

const jours = (n: number): string => `${n} jour${n > 1 ? 's' : ''}`

export function joursTexte(joursRestants: number): string {
  if (joursRestants < 0) return `depuis ${jours(-joursRestants)}`
  if (joursRestants === 0) return 'dernier jour'
  return `${joursRestants <= 30 ? 'plus que' : 'encore'} ${jours(joursRestants)}`
}

/** « jusqu'au 20 déc. 2026, plus que 16 jours » ou « le 12 mars 2026, depuis 267 jours ». */
export function resumeGarantie(etat: EtatGarantie): string {
  const quand = etat.joursRestants < 0 ? 'le' : 'jusqu’au'
  return `${quand} ${dateCourte(etat.echeance)}, ${joursTexte(etat.joursRestants)}`
}
