import { AUCUN_FILTRE, filtreActif, type Filtres } from '../../domain/filtres'
import { Button } from '../Button/Button'
import { Field } from '../Field/Field'
import { StatusComboboxDiffere } from '../StatusCombobox/StatusComboboxDiffere'
import styles from './FilterBar.module.css'

export type FilterBarProps = {
  filtres: Filtres
  resultats: number
  total: number
  onChange: (filtres: Filtres) => void
}

/** Recherche et statut, combinables ; le nombre de résultats est annoncé aux lecteurs d'écran. */
export function FilterBar({ filtres, resultats, total, onChange }: FilterBarProps) {
  const actif = filtreActif(filtres)
  // Un seul effaceur à la fois : quand un statut est choisi, la croix du combobox suffit.
  const reinitialisable = actif && filtres.statut === ''

  // Le bouton disparaît une fois les filtres vidés : le focus repart sur la recherche au lieu de se perdre.
  function reinitialiser() {
    onChange(AUCUN_FILTRE)
    document.getElementById('filtre-recherche')?.focus()
  }

  return (
    <form role="search" aria-label="Filtrer le coffre" className={styles.barre} onSubmit={(e) => e.preventDefault()}>
      <div className={styles.champs}>
        <div className={styles.recherche}>
          <Field id="filtre-recherche" label="Rechercher">
            {(c) => (
              <input
                {...c}
                type="search"
                value={filtres.recherche}
                onChange={(e) => onChange({ ...filtres, recherche: e.target.value })}
                placeholder="Produit, marque, catégorie…"
                autoComplete="off"
              />
            )}
          </Field>
        </div>
        <div>
          <StatusComboboxDiffere id="filtre-statut" valeur={filtres.statut} onChange={(statut) => onChange({ ...filtres, statut })} />
        </div>
      </div>
      <div className={styles.pied}>
        <p className={styles.compte} aria-live="polite" aria-atomic="true">
          {actif && `${resultats} achat${resultats > 1 ? 's' : ''} sur ${total}`}
        </p>
        {reinitialisable && (
          <Button variant="ghost" onClick={reinitialiser}>
            Réinitialiser
          </Button>
        )}
      </div>
    </form>
  )
}
