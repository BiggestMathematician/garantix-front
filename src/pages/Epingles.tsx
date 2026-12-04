import { Link } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { PinToggle } from '../components/PinToggle/PinToggle'
import { PurchaseRow } from '../components/PurchaseRow/PurchaseRow'
import { resumeGarantie } from '../domain/format'
import { etatGarantie } from '../domain/garantie'
import { trierParUrgence } from '../domain/tri'
import { useEpingles } from '../hooks/useEpingles'
import type { AchatRepository } from '../services/AchatRepository'
import type { EpinglesStore } from '../services/EpinglesStore'
import styles from './Coffre.module.css'
import { Seo } from './Seo'

type EpinglesProps = {
  repository: AchatRepository
  epingles: EpinglesStore
  aujourdhui: Date
}

/** Les achats épinglés seuls, de l'échéance la plus proche à la plus ancienne. */
export function Epingles({ repository, epingles, aujourdhui }: EpinglesProps) {
  const epinglees = useEpingles(epingles)
  const lignes = trierParUrgence(
    repository
      .lister()
      .filter((achat) => epinglees.has(achat.slug))
      .map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) })),
  )

  return (
    <div className={styles.page}>
      <Seo titre="Mes épingles — Garantix" description="Les achats que vous avez épinglés dans le coffre." chemin="/epingles" indexer={false} />
      <header className={styles.intro}>
        <h1 className={styles.title}>Mes épingles</h1>
      </header>

      {lignes.length === 0 ? (
        <EmptyState
          titre="Aucune épingle"
          action={
            <Link to="/coffre" className={classesBouton()}>
              Ouvrir le coffre
            </Link>
          }
        >
          Épinglez un achat depuis le coffre pour le retrouver ici.
        </EmptyState>
      ) : (
        <ol className={styles.list} aria-label="Achats épinglés, de l’échéance la plus proche à la plus ancienne">
          {lignes.map(({ achat, etat }) => (
            <li key={achat.slug}>
              <PurchaseRow
                titre={achat.produit}
                sousTitre={`${achat.marque} · ${achat.categorie}`}
                statut={etat.statut}
                resume={resumeGarantie(etat)}
                to={`/achats/${achat.slug}`}
                actions={<PinToggle compact epingle produit={achat.produit} onBasculer={() => epingles.basculer(achat.slug)} />}
              />
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
