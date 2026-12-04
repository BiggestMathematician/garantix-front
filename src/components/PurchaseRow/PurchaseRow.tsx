import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { StatutGarantie } from '../../domain/garantie'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './PurchaseRow.module.css'

export type PurchaseRowProps = {
  titre: string
  sousTitre: string
  statut: StatutGarantie
  /** « jusqu'au 9 déc. 2026, plus que 5 jours ». */
  resume: string
  to: string
  /** Commandes posées au-dessus du lien étiré, par exemple le bouton d'épingle. */
  actions?: ReactNode
}

/** Une ligne du coffre, cliquable sur toute sa surface ; le lien ne porte que le nom du produit. */
export function PurchaseRow({ titre, sousTitre, statut, resume, to, actions }: PurchaseRowProps) {
  return (
    <article className={styles.row}>
      <div className={styles.ident}>
        <h2 className={styles.title}>
          <Link to={to} className={styles.link}>
            {titre}
          </Link>
        </h2>
        <p className={styles.meta}>{sousTitre}</p>
      </div>
      <div className={styles.status}>
        <StatusBadge statut={statut} detail={resume} />
        {actions && <div className={styles.actions}>{actions}</div>}
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </div>
    </article>
  )
}
