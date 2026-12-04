import { Link, useSearchParams } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { FilterBar } from '../components/FilterBar/FilterBar'
import { PinToggle } from '../components/PinToggle/PinToggle'
import { PurchaseRow } from '../components/PurchaseRow/PurchaseRow'
import { categoriesDistinctes } from '../domain/categories'
import { ecrireFiltres, filtrer, lireFiltres, type Filtres } from '../domain/filtres'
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
  const [params, setParams] = useSearchParams()
  const filtres = lireFiltres(params)
  // replace : taper une recherche ne remplit pas l'historique du bouton Retour.
  const changerFiltres = (f: Filtres) => setParams(ecrireFiltres(f), { replace: true })

  const achats = repository.lister()
  const toutes = epinglesEnTete(trierParUrgence(achats.map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) }))), epinglees)
  const lignes = filtrer(toutes, filtres)
  const couverts = toutes.filter(({ etat }) => etat.statut !== 'EXPIRE').length
  const nbEpingles = toutes.filter(({ achat }) => epinglees.has(achat.slug)).length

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
          {toutes.length} achats, dont {couverts} encore couverts au {dateLongue(aujourdhui)}.
          {nbEpingles > 0 && ` ${nbEpingles} épinglé${nbEpingles > 1 ? 's' : ''}.`}
        </p>
      </header>

      {toutes.length === 0 ? (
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
        <>
          <FilterBar
            filtres={filtres}
            categories={categoriesDistinctes(achats)}
            resultats={lignes.length}
            total={toutes.length}
            onChange={changerFiltres}
          />
          {lignes.length === 0 ? (
            <EmptyState titre="Aucun achat ne correspond">
              Essayez un autre mot, ou élargissez la catégorie et le statut avec « Réinitialiser ».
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
        </>
      )}
    </div>
  )
}
