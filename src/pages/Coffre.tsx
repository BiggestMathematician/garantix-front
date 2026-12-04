import { Link } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { PurchaseRow } from '../components/PurchaseRow/PurchaseRow'
import { LIBELLES_CATEGORIE } from '../domain/achat'
import { dateLongue, resumeGarantie } from '../domain/format'
import { etatGarantie } from '../domain/garantie'
import { trierParUrgence } from '../domain/tri'
import type { AchatRepository } from '../services/AchatRepository'
import styles from './Coffre.module.css'

type CoffreProps = {
  repository: AchatRepository
  aujourdhui: Date
}

export function Coffre({ repository, aujourdhui }: CoffreProps) {
  const lignes = trierParUrgence(repository.lister().map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) })))
  const couverts = lignes.filter(({ etat }) => etat.statut !== 'EXPIRE').length

  return (
    <div className={styles.page}>
      <title>Garantix — le coffre de vos garanties</title>
      <meta
        name="description"
        content="Garantix tient le registre de ce que vous possédez et vous dit, au jour près, ce qui est encore couvert."
      />
      <header className={styles.intro}>
        <h1 className={styles.title}>Le coffre</h1>
        <p className={styles.lead}>
          {lignes.length} achats, dont {couverts} encore couverts au {dateLongue(aujourdhui)}.
        </p>
      </header>

      {lignes.length === 0 ? (
        <EmptyState
          titre="Le coffre est vide"
          action={
            <Link to="/tracer" className={classesBouton()}>
              Tracer une garantie
            </Link>
          }
        >
          Tracez une première garantie pour la voir apparaître ici.
        </EmptyState>
      ) : (
        <ol className={styles.list} aria-label="Achats, de l’échéance la plus proche à la plus ancienne">
          {lignes.map(({ achat, etat }) => (
            <li key={achat.slug}>
              <PurchaseRow
                titre={achat.produit}
                sousTitre={`${achat.marque} · ${LIBELLES_CATEGORIE[achat.categorie]}`}
                statut={etat.statut}
                resume={resumeGarantie(etat)}
                to={`/achats/${achat.slug}`}
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
