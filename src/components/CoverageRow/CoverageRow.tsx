import type { ReactNode } from 'react'
import type { StatutGarantie } from '../../domain/garantie'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './CoverageRow.module.css'

export type CoverageRowProps = {
  titre: string
  sousTitre: string
  statut: StatutGarantie
  /** Équivalent texte de la barre : « jusqu'au 20 déc. 2026, plus que 16 jours ». */
  resume: string
  /** Positions en pourcentage sur l'axe commun. */
  debut: number
  fin: number
  aujourdhui: number
  /** Nombre d'années de l'axe, pour les graduations. */
  annees: number
  href?: string
  actions?: ReactNode
}

export function CoverageRow({ titre, sousTitre, statut, resume, debut, fin, aujourdhui, annees, href, actions }: CoverageRowProps) {
  return (
    <article className={styles.row} data-statut={statut}>
      <h2 className={styles.title}>{href ? <a href={href}>{titre}</a> : titre}</h2>
      <p className={styles.meta}>{sousTitre}</p>
      <div className={styles.track} style={{ '--annees': annees }} aria-hidden="true">
        <span className={styles.bar} style={{ left: `${debut}%`, width: `${fin - debut}%` }} />
        <span className={styles.needle} style={{ left: `${aujourdhui}%` }} />
      </div>
      <div className={styles.state}>
        <StatusBadge statut={statut} detail={resume} />
        {actions}
      </div>
    </article>
  )
}
