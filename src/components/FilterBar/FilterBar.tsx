import type { ChangeEvent } from 'react'
import { AUCUN_FILTRE, filtreActif, lireStatut, type Filtres } from '../../domain/filtres'
import { LIBELLES_STATUT, STATUTS } from '../../domain/garantie'
import { Button } from '../Button/Button'
import { Field } from '../Field/Field'
import styles from './FilterBar.module.css'

export type FilterBarProps = {
  filtres: Filtres
  categories: string[]
  resultats: number
  total: number
  onChange: (filtres: Filtres) => void
}

/** Recherche, catégorie et statut, combinables ; le nombre de résultats est annoncé aux lecteurs d'écran. */
export function FilterBar({ filtres, categories, resultats, total, onChange }: FilterBarProps) {
  const actif = filtreActif(filtres)
  const changer = (cle: 'recherche' | 'categorie') => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    onChange({ ...filtres, [cle]: e.target.value })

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
              <input {...c} type="search" value={filtres.recherche} onChange={changer('recherche')} placeholder="Produit, marque, vendeur" autoComplete="off" />
            )}
          </Field>
        </div>
        <Field id="filtre-categorie" label="Catégorie">
          {(c) => (
            <select {...c} value={filtres.categorie} onChange={changer('categorie')}>
              <option value="">Toutes</option>
              {categories.map((categorie) => (
                <option key={categorie} value={categorie}>
                  {categorie}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id="filtre-statut" label="Statut">
          {(c) => (
            <select {...c} value={filtres.statut} onChange={(e) => onChange({ ...filtres, statut: lireStatut(e.target.value) })}>
              <option value="">Tous</option>
              {STATUTS.map((statut) => (
                <option key={statut} value={statut}>
                  {LIBELLES_STATUT[statut]}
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
        {actif && (
          <Button variant="ghost" onClick={reinitialiser}>
            Réinitialiser
          </Button>
        )}
      </div>
    </form>
  )
}
