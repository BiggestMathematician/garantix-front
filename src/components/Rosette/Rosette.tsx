import { useMemo } from 'react'
import type { StatutGarantie } from '../../domain/garantie'
import { anneauxRosette } from './geometrie'
import styles from './Rosette.module.css'

const ANNEAUX = 12
const CIRCONFERENCE = 2 * Math.PI * 110

export type RosetteProps = {
  /** Part de la garantie restante, de 0 à 1. */
  ratio: number
  annees: number
  statut: StatutGarantie
}

/** Jauge guilloché : les pétales comptent les années, l'encre s'efface à mesure que le temps passe. Décorative. */
export function Rosette({ ratio, annees, statut }: RosetteProps) {
  const petales = 5 + 2 * Math.min(annees, 6)
  const anneaux = useMemo(() => anneauxRosette(ANNEAUX, petales), [petales])
  const restant = Math.min(Math.max(ratio, 0), 1)
  const allumes = Math.round(ANNEAUX * restant)

  return (
    <svg className={styles.rosette} data-statut={statut} viewBox="-120 -120 240 240" aria-hidden="true">
      {anneaux.map((d, i) => (
        <path key={i} d={d} className={i < allumes ? styles.lit : styles.unlit} />
      ))}
      <circle r="110" className={styles.track} />
      <circle
        r="110"
        className={styles.progress}
        strokeDasharray={`${(CIRCONFERENCE * restant).toFixed(1)} ${CIRCONFERENCE.toFixed(1)}`}
        transform="rotate(-90)"
      />
    </svg>
  )
}
