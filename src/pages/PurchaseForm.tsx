import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Button } from '../components/Button/Button'
import { classesBouton } from '../components/Button/classes'
import { Field } from '../components/Field/Field'
import { versIso } from '../domain/garantie'
import { CHAMPS, validerSaisie, type DonneesAchat, type Erreurs, type SaisieAchat } from '../domain/saisie'
import styles from './PurchaseForm.module.css'

type PurchaseFormProps = {
  initiale: SaisieAchat
  aujourdhui: Date
  libelleEnvoi: string
  annulerVers: string
  /** Catégories déjà présentes, proposées en suggestions : la saisie reste libre. */
  categories: string[]
  onValide: (donnees: DonneesAchat) => void
}

/** Formulaire partagé par « Tracer une garantie » (EX-05) et « Modifier » (EX-08). */
export function PurchaseForm({ initiale, aujourdhui, libelleEnvoi, annulerVers, categories, onValide }: PurchaseFormProps) {
  const formulaire = useRef<HTMLFormElement>(null)
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [tentative, setTentative] = useState(0)

  // Après un envoi refusé, le focus va au premier champ en erreur, une fois son message affiché.
  useEffect(() => {
    const premier = CHAMPS.find((champ) => erreurs[champ])
    const champ = premier && formulaire.current?.elements.namedItem(premier)
    if (champ instanceof HTMLElement) champ.focus()
  }, [tentative, erreurs])

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault()
    const donnees = new FormData(evenement.currentTarget)
    const saisie: SaisieAchat = { ...initiale }
    for (const champ of CHAMPS) saisie[champ] = String(donnees.get(champ) ?? '')

    const resultat = validerSaisie(saisie, aujourdhui)
    if (resultat.ok) return onValide(resultat.donnees)
    setErreurs(resultat.erreurs)
    setTentative((n) => n + 1)
  }

  return (
    <form ref={formulaire} className={styles.form} onSubmit={envoyer} noValidate>
      <div className={styles.grid}>
        <Field id="produit" label="Produit" obligatoire erreur={erreurs.produit}>
          {(c) => <input {...c} name="produit" defaultValue={initiale.produit} autoComplete="off" />}
        </Field>
        <Field id="marque" label="Marque" obligatoire erreur={erreurs.marque}>
          {(c) => <input {...c} name="marque" defaultValue={initiale.marque} autoComplete="off" />}
        </Field>
        <Field id="categorie" label="Catégorie" obligatoire aide="Par exemple Électroménager, Jardin, Musique." erreur={erreurs.categorie}>
          {(c) => (
            <>
              <input {...c} name="categorie" list="categories-connues" defaultValue={initiale.categorie} autoComplete="off" />
              <datalist id="categories-connues">
                {categories.map((categorie) => (
                  <option key={categorie} value={categorie} />
                ))}
              </datalist>
            </>
          )}
        </Field>
        <Field id="dateAchat" label="Date d’achat" obligatoire erreur={erreurs.dateAchat}>
          {(c) => <input {...c} name="dateAchat" type="date" max={versIso(aujourdhui)} defaultValue={initiale.dateAchat} />}
        </Field>
        <Field id="dureeGarantieAns" label="Durée de garantie" obligatoire aide="En années, de 1 à 10." erreur={erreurs.dureeGarantieAns}>
          {(c) => (
            <input {...c} name="dureeGarantieAns" type="number" min={1} max={10} step={1} inputMode="numeric" defaultValue={initiale.dureeGarantieAns} />
          )}
        </Field>
        <Field id="prix" label="Prix" aide="En euros, par exemple 379,90." erreur={erreurs.prix}>
          {(c) => <input {...c} name="prix" inputMode="decimal" defaultValue={initiale.prix} autoComplete="off" />}
        </Field>
        <Field id="vendeur" label="Vendeur" erreur={erreurs.vendeur}>
          {(c) => <input {...c} name="vendeur" defaultValue={initiale.vendeur} autoComplete="off" />}
        </Field>
        <div className={styles.large}>
          <Field id="description" label="Description" aide="Ce qui vous aidera à retrouver l’achat : usage, extension de garantie…" erreur={erreurs.description}>
            {(c) => <textarea {...c} name="description" rows={4} defaultValue={initiale.description} />}
          </Field>
        </div>
      </div>
      <p className={styles.legende}>
        <span className={styles.asterisque}>*</span> Champ obligatoire
      </p>
      <div className={styles.actions}>
        <Button type="submit">{libelleEnvoi}</Button>
        <Link to={annulerVers} className={classesBouton('ghost')}>
          Annuler
        </Link>
      </div>
    </form>
  )
}
