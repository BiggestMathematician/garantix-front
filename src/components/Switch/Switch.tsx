import styles from './Switch.module.css'

export type SwitchProps = {
  id: string
  label: string
  description?: string
  actif: boolean
  onChange: (actif: boolean) => void
}

/** Case à cocher native au rôle switch : Espace la bascule, le libellé aussi, VoiceOver annonce « commutateur ». */
export function Switch({ id, label, description, actif, onChange }: SwitchProps) {
  const idDescription = description ? `${id}-description` : undefined
  return (
    <div className={styles.ligne}>
      <div className={styles.texte}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {description && (
          <p id={idDescription} className={styles.description}>
            {description}
          </p>
        )}
      </div>
      <input
        id={id}
        type="checkbox"
        role="switch"
        className={styles.switch}
        checked={actif}
        aria-describedby={idDescription}
        onChange={(e) => onChange(e.target.checked)}
      />
    </div>
  )
}
