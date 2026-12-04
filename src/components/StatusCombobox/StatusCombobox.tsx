import { Combobox } from '@base-ui/react/combobox'
import { LIBELLES_STATUT, STATUTS, type StatutGarantie } from '../../domain/garantie'
import { Field } from '../Field/Field'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './StatusCombobox.module.css'

export type StatusComboboxProps = {
  id: string
  /** '' : tous les statuts. */
  valeur: StatutGarantie | ''
  onChange: (valeur: StatutGarantie | '') => void
  /** Chargé à la demande : reprend le focus de l'aperçu et s'ouvre si on l'a touché. */
  prendreFocus?: boolean
  ouvrir?: boolean
}

/**
 * Combobox du statut, sur le modèle de celui de shadcn/ui (version Base UI) : même primitive accessible
 * (rôle combobox, flèches, Entrée, Échap, saisie pour filtrer), mais habillée avec nos tokens au lieu de Tailwind.
 */
export function StatusCombobox({ id, valeur, onChange, prendreFocus = false, ouvrir = false }: StatusComboboxProps) {
  return (
    <Combobox.Root
      items={STATUTS}
      value={valeur || null}
      onValueChange={(statut: StatutGarantie | null) => onChange(statut ?? '')}
      itemToStringLabel={(statut: StatutGarantie) => LIBELLES_STATUT[statut]}
      autoHighlight
      defaultOpen={ouvrir}
    >
      <Field id={id} label="Statut">
        {(controle) => (
          <div className={styles.champ}>
            <Combobox.Input {...controle} placeholder="Tous les statuts" autoFocus={prendreFocus} />
            <div className={styles.boutons}>
              {valeur && (
                <Combobox.Clear className={styles.bouton} aria-label="Afficher tous les statuts">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </Combobox.Clear>
              )}
              <Combobox.Trigger className={styles.bouton} aria-label="Ouvrir la liste des statuts">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </Combobox.Trigger>
            </div>
          </div>
        )}
      </Field>
      <Combobox.Portal>
        <Combobox.Positioner className={styles.positioner} sideOffset={4}>
          <Combobox.Popup className={styles.popup}>
            <Combobox.Empty className={styles.vide}>Aucun statut ne correspond.</Combobox.Empty>
            <Combobox.List>
              {(statut: StatutGarantie) => (
                <Combobox.Item key={statut} value={statut} className={styles.option}>
                  <StatusBadge statut={statut} />
                  <Combobox.ItemIndicator className={styles.coche}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  )
}
