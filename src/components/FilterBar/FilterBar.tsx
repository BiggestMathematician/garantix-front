import { AUCUN_FILTRE, filtreActif, type Filtres } from '../../domain/filtres'
import { LIBELLES_TRI, lireTri, TRIS, type Tri } from '../../domain/tri'
import { Button } from '../Button/Button'
import { Field } from '../Field/Field'
import { StatusComboboxDiffere } from '../StatusCombobox/StatusComboboxDiffere'
import styles from './FilterBar.module.css'

export type FilterBarProps = {
  filtres: Filtres
  resultats: number
  total: number
  tri: Tri
  onChange: (filtres: Filtres) => void
  onTri: (tri: Tri) => void
}

/** Recherche et statut, combinables, puis le tri ; le nombre de résultats est annoncé aux lecteurs d'écran. */
export function FilterBar({ filtres, resultats, total, tri, onChange, onTri }: FilterBarProps) {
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
        <Field id="tri" label="Trier par">
          {(c) => (
            <select {...c} value={tri} onChange={(e) => onTri(lireTri(e.target.value))}>
              {TRIS.map((t) => (
                <option key={t} value={t}>
                  {LIBELLES_TRI[t]}
                </option>
              ))}
            </select>
          )}
        </Field>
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
