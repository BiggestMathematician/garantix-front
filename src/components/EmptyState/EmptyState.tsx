import type { ReactNode } from 'react'
import styles from './EmptyState.module.css'

export type EmptyStateProps = {
  titre: string
  children: ReactNode
  action?: ReactNode
}

export function EmptyState({ titre, children, action }: EmptyStateProps) {
  return (
    <section className={styles.empty}>
      <h2 className={styles.title}>{titre}</h2>
      <p>{children}</p>
      {action}
    </section>
  )
}
