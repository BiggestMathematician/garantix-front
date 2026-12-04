import type { Achat } from './achat'
import { echeance, lireDateIso, type EtatGarantie } from './garantie'

/** Axe commun à toutes les lignes : du 1er janvier de la première année au 1er janvier après la dernière. */
export interface Echelle {
  debut: number
  fin: number
  annees: number[]
}

export function echelleFrise(achats: Pick<Achat, 'dateAchat' | 'dureeGarantieAns'>[], aujourdhui: Date): Echelle {
  const annee = aujourdhui.getUTCFullYear()
  const premiere = Math.min(annee, ...achats.map((a) => lireDateIso(a.dateAchat).getUTCFullYear()))
  const derniere = Math.max(annee, ...achats.map((a) => echeance(a.dateAchat, a.dureeGarantieAns).getUTCFullYear()))
  return {
    debut: Date.UTC(premiere, 0, 1),
    fin: Date.UTC(derniere + 1, 0, 1),
    annees: Array.from({ length: derniere - premiere + 1 }, (_, i) => premiere + i),
  }
}

/** Position d'une date sur l'axe, en pourcentage de 0 à 100. */
export function position(date: Date | number, echelle: Echelle): number {
  const t = typeof date === 'number' ? date : date.getTime()
  const p = ((t - echelle.debut) / (echelle.fin - echelle.debut)) * 100
  return Math.min(Math.max(p, 0), 100)
}

/** Les garanties en cours d'abord, la plus proche de l'échéance en tête ; puis les expirées, la plus récente en tête. */
export function trierParUrgence<T extends { etat: EtatGarantie }>(lignes: T[]): T[] {
  return [...lignes].sort((a, b) => {
    const finieA = a.etat.joursRestants < 0
    const finieB = b.etat.joursRestants < 0
    if (finieA !== finieB) return finieA ? 1 : -1
    return finieA ? b.etat.joursRestants - a.etat.joursRestants : a.etat.joursRestants - b.etat.joursRestants
  })
}
