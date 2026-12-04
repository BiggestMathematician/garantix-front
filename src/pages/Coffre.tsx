import { Link } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { PinToggle } from '../components/PinToggle/PinToggle'
import { PurchaseRow } from '../components/PurchaseRow/PurchaseRow'
import { dateLongue, resumeGarantie } from '../domain/format'
import { etatGarantie } from '../domain/garantie'
import { epinglesEnTete, trierParUrgence } from '../domain/tri'
import { useEpingles } from '../hooks/useEpingles'
import type { AchatRepository } from '../services/AchatRepository'
import type { EpinglesStore } from '../services/EpinglesStore'
import styles from './Coffre.module.css'

type CoffreProps = {
  repository: AchatRepository
  epingles: EpinglesStore
  aujourdhui: Date
}

export function Coffre({ repository, epingles, aujourdhui }: CoffreProps) {
  const epinglees = useEpingles(epingles)
  const lignes = epinglesEnTete(
    trierParUrgence(repository.lister().map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) }))),
    epinglees,
  )
  const couverts = lignes.filter(({ etat }) => etat.statut !== 'EXPIRE').length
  const nbEpingles = lignes.filter(({ achat }) => epinglees.has(achat.slug)).length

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
          {nbEpingles > 0 && ` ${nbEpingles} épinglé${nbEpingles > 1 ? 's' : ''}.`}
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
        <ol className={styles.list} aria-label="Achats : les épinglés d’abord, puis de l’échéance la plus proche à la plus ancienne">
          {lignes.map(({ achat, etat }) => (
            <li key={achat.slug}>
              <PurchaseRow
                titre={achat.produit}
                sousTitre={`${achat.marque} · ${achat.categorie}`}
                statut={etat.statut}
                resume={resumeGarantie(etat)}
                to={`/achats/${achat.slug}`}
                actions={
                  <PinToggle compact epingle={epinglees.has(achat.slug)} produit={achat.produit} onBasculer={() => epingles.basculer(achat.slug)} />
                }
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
