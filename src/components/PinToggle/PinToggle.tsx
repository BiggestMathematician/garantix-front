import styles from './PinToggle.module.css'

export type PinToggleProps = {
  epingle: boolean
  /** Nom du produit, pour que chaque bouton d'une liste ait un nom distinct. */
  produit: string
  onBasculer: () => void
  /** Icône seule (dans la liste) ou icône et texte (sur le détail). */
  compact?: boolean
}

/** Bouton bascule : aria-pressed dit s'il est épinglé ; le nom reste « Épingler … » pour ne pas changer en cours de route. */
export function PinToggle({ epingle, produit, onBasculer, compact = false }: PinToggleProps) {
  return (
    <button
      type="button"
      className={`${styles.toggle} ${compact ? styles.compact : ''}`}
      aria-pressed={epingle}
      aria-label={`Épingler ${produit}`}
      title={epingle ? 'Retirer des épingles' : 'Épingler'}
      onClick={onBasculer}
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3h6l-1 6 3 3v2h-4v6l-1 1-1-1v-6H7v-2l3-3z" />
      </svg>
      {!compact && <span>{epingle ? 'Épinglé' : 'Épingler'}</span>}
    </button>
  )
}
