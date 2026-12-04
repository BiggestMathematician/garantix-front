import { useEffect, useRef } from 'react'
import { RACCOURCIS } from '../../domain/raccourcis'
import { Button } from '../Button/Button'
import styles from './ShortcutsDialog.module.css'

export type ShortcutsDialogProps = {
  ouvert: boolean
  /** Raccourcis désactivés dans les Paramètres : la liste reste lisible, avec un avertissement. */
  actifs: boolean
  onFermer: () => void
}

/**
 * <dialog> natif ouvert en modale : le navigateur piège le focus, Échap ferme,
 * et le focus revient à l'élément qui l'a ouvert. Aucune bibliothèque nécessaire.
 */
export function ShortcutsDialog({ ouvert, actifs, onFermer }: ShortcutsDialogProps) {
  const dialogue = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = dialogue.current
    if (ouvert && !d?.open) d?.showModal()
    if (!ouvert && d?.open) d.close()
  }, [ouvert])

  return (
    <dialog ref={dialogue} className={styles.dialogue} aria-labelledby="raccourcis-titre" onClose={onFermer}>
      <h2 id="raccourcis-titre" className={styles.titre}>
        Raccourcis clavier
      </h2>
      {!actifs && <p className={styles.note}>Les raccourcis sont désactivés. Vous pouvez les réactiver dans les Paramètres.</p>}
      <dl className={styles.liste}>
        {RACCOURCIS.map((r) => (
          <div key={r.touche}>
            <dt>
              <kbd className={styles.touche}>{r.touche}</kbd>
            </dt>
            <dd>{r.libelle}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>Ils sont ignorés pendant la saisie dans un champ.</p>
      <Button variant="ghost" onClick={onFermer}>
        Fermer
      </Button>
    </dialog>
  )
}
