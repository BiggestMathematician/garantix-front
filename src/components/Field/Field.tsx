import type { ReactNode } from 'react'
import styles from './Field.module.css'

/** Attributs à poser sur le contrôle pour le lier à son libellé, son aide et son erreur. */
export type ControleProps = {
  id: string
  className: string
  required: boolean
  'aria-invalid': true | undefined
  'aria-describedby': string | undefined
}

export type FieldProps = {
  id: string
  label: string
  obligatoire?: boolean
  aide?: string
  erreur?: string | undefined
  /** Le contrôle (input, select, textarea), rendu avec les attributs reçus. */
  children: (controle: ControleProps) => ReactNode
}

export function Field({ id, label, obligatoire = false, aide, erreur, children }: FieldProps) {
  const idAide = aide ? `${id}-aide` : undefined
  const idErreur = erreur ? `${id}-erreur` : undefined
  const decrit = [idErreur, idAide].filter(Boolean).join(' ') || undefined

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {obligatoire && (
          // L'astérisque est visuel ; l'attribut required annonce déjà « obligatoire » aux lecteurs d'écran.
          <span className={styles.asterisque} aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>
      {aide && (
        <p id={idAide} className={styles.aide}>
          {aide}
        </p>
      )}
      {erreur && (
        <p id={idErreur} className={styles.erreur}>
          <span className="visually-hidden">Erreur : </span>
          {erreur}
        </p>
      )}
      {children({
        id,
        className: styles.control ?? '',
        required: obligatoire,
        'aria-invalid': erreur ? true : undefined,
        'aria-describedby': decrit,
      })}
    </div>
  )
}
