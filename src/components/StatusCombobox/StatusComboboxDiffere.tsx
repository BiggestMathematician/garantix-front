import { useEffect, useRef, useState, type ComponentType } from 'react'
import { LIBELLES_STATUT } from '../../domain/garantie'
import { Field } from '../Field/Field'
import type { StatusComboboxProps } from './StatusCombobox'
import styles from './StatusCombobox.module.css'

type Charge = { Combobox: ComponentType<StatusComboboxProps>; prendreFocus: boolean; ouvrir: boolean }

/**
 * Éco-conception : Base UI pèse 45 Ko gzip, un tiers du JavaScript du coffre, pour un seul filtre.
 * On affiche d'abord un aperçu identique, et le vrai combobox n'est téléchargé que si la personne s'en approche
 * (focus clavier, clic, toucher). Les pages qui ne filtrent pas ne le chargent jamais.
 */
export function StatusComboboxDiffere(props: StatusComboboxProps) {
  const [charge, setCharge] = useState<Charge | null>(null)
  const apercu = useRef<HTMLInputElement>(null)
  // Un clic arrive avant le module : on retient qu'il faudra ouvrir la liste.
  const ouvrirDemande = useRef(false)

  function charger() {
    void import('./StatusCombobox').then((m) =>
      // Si l'aperçu avait le focus, le vrai champ le reprend : la personne ne perd pas sa place.
      setCharge({ Combobox: m.StatusCombobox, prendreFocus: document.activeElement === apercu.current, ouvrir: ouvrirDemande.current }),
    )
  }

  // Un statut déjà choisi (lien partagé) a besoin de sa croix tout de suite.
  useEffect(() => {
    if (props.valeur !== '') charger()
  }, [props.valeur])

  if (charge) {
    const { Combobox, prendreFocus, ouvrir } = charge
    return <Combobox {...props} prendreFocus={prendreFocus} ouvrir={ouvrir} />
  }

  return (
    <Field id={props.id} label="Statut">
      {(controle) => (
        <div className={styles.champ}>
          <input
            {...controle}
            ref={apercu}
            readOnly
            role="combobox"
            aria-expanded={false}
            aria-haspopup="listbox"
            placeholder="Tous les statuts"
            value={props.valeur ? LIBELLES_STATUT[props.valeur] : ''}
            onFocus={charger}
            onPointerDown={() => {
              ouvrirDemande.current = true
              charger()
            }}
          />
          <div className={styles.boutons} aria-hidden="true">
            <span className={styles.bouton}>
              <svg viewBox="0 0 24 24">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </div>
        </div>
      )}
    </Field>
  )
}
