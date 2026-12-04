import type { ReactNode } from 'react'
import { LIBELLES_STATUT, type StatutGarantie } from '../../domain/garantie'
import styles from './StatusBadge.module.css'

export type StatusBadgeProps = {
  statut: StatutGarantie
  /** Précision écrite après le libellé, par exemple « encore 279 j ». */
  detail?: ReactNode
}

const TONS: Record<StatutGarantie, string | undefined> = {
  COUVERT: styles.couvert,
  EXPIRE_BIENTOT: styles.bientot,
  EXPIRE: styles.expire,
}

export function StatusBadge({ statut, detail }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${TONS[statut] ?? ''}`}>
      <span className={styles.swatch} aria-hidden="true" />
      <span>
        {LIBELLES_STATUT[statut]}
        {detail && <span className={styles.detail}>, {detail}</span>}
      </span>
    </span>
  )
}
