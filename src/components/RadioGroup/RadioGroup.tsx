import styles from './RadioGroup.module.css'

export type Option<T extends string> = { valeur: T; libelle: string }

export type RadioGroupProps<T extends string> = {
  name: string
  legende: string
  options: readonly Option<T>[]
  valeur: T
  onChange: (valeur: T) => void
}

/** Boutons radio natifs dans un fieldset : les flèches passent d'une option à l'autre, la légende nomme le groupe. */
export function RadioGroup<T extends string>({ name, legende, options, valeur, onChange }: RadioGroupProps<T>) {
  return (
    <fieldset className={styles.groupe}>
      <legend className={styles.legende}>{legende}</legend>
      <div className={styles.options}>
        {options.map((option) => (
          <label key={option.valeur} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={option.valeur}
              checked={option.valeur === valeur}
              onChange={() => onChange(option.valeur)}
              className={styles.radio}
            />
            {option.libelle}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
