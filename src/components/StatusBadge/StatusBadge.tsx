import type { ReactNode } from 'react'
import { LIBELLES_STATUT, type StatutGarantie } from '../../domain/garantie'
import styles from './StatusBadge.module.css'

export type StatusBadgeProps = {
  statut: StatutGarantie
  /** Précision écrite après le libellé, par exemple « encore 279 jours ». */
  detail?: ReactNode
}

const TONS: Record<StatutGarantie, string | undefined> = {
  COUVERT: styles.couvert,
  EXPIRE_BIENTOT: styles.bientot,
  EXPIRE: styles.expire,
}

/** Tracés des icônes Lucide (licence ISC) square-check, square-arrow-right-exit et square-exclamation-point. */
const ICONES: Record<StatutGarantie, ReactNode> = {
  COUVERT: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  EXPIRE_BIENTOT: (
    <>
      <path d="M11 12h10" />
      <path d="m17 16 4-4-4-4" />
      <path d="M21 6.33V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1.33" />
    </>
  ),
  EXPIRE: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </>
  ),
}

/** Le statut se lit trois fois : par la forme de l'icône, par la couleur, et surtout par le texte. */
export function StatusBadge({ statut, detail }: StatusBadgeProps) {
  return (
    <span className={`${styles.badge} ${TONS[statut] ?? ''}`}>
      <svg className={styles.icone} viewBox="0 0 24 24" aria-hidden="true">
        {ICONES[statut]}
      </svg>
      <span>
        <span className={styles.libelle}>{LIBELLES_STATUT[statut]}</span>
        {detail && <span className={styles.detail}>, {detail}</span>}
      </span>
    </span>
  )
}
