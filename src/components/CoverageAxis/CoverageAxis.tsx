import styles from './CoverageAxis.module.css'

export type CoverageAxisProps = {
  /** Années de l'axe, chacune avec sa position en pourcentage. */
  annees: { annee: number; position: number }[]
  aujourdhui: number
}

/** Graduations des années, alignées sur la piste des CoverageRow. Décoratif : le texte de chaque ligne suffit. */
export function CoverageAxis({ annees, aujourdhui }: CoverageAxisProps) {
  return (
    <div className={styles.axis} aria-hidden="true">
      <div className={styles.track}>
        {annees.map(({ annee, position }, i) => (
          <span key={annee} className={`${styles.year} ${i % 2 ? styles.odd : ''}`} style={{ left: `${position}%` }}>
            {annee}
          </span>
        ))}
        <span className={styles.needle} style={{ left: `${aujourdhui}%` }} />
      </div>
    </div>
  )
}
