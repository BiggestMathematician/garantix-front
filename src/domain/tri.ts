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
