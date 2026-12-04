import { Link, useSearchParams } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { FilterBar } from '../components/FilterBar/FilterBar'
import { PinToggle } from '../components/PinToggle/PinToggle'
import { PurchaseRow } from '../components/PurchaseRow/PurchaseRow'
import { ecrireFiltres, filtrer, lireFiltres, type Filtres } from '../domain/filtres'
import { resumeGarantie } from '../domain/format'
import { etatGarantie } from '../domain/garantie'
import { jsonLdCoffre } from '../domain/seo'
import { epinglesEnTete, LIBELLES_TRI, lireTri, trier, type Tri } from '../domain/tri'
import { useEpingles } from '../hooks/useEpingles'
import type { AchatRepository } from '../services/AchatRepository'
import type { EpinglesStore } from '../services/EpinglesStore'
import styles from './Coffre.module.css'
import { Seo } from './Seo'

type CoffreProps = {
  repository: AchatRepository
  epingles: EpinglesStore
  aujourdhui: Date
}

export function Coffre({ repository, epingles, aujourdhui }: CoffreProps) {
  const epinglees = useEpingles(epingles)
  const [params, setParams] = useSearchParams()
  const filtres = lireFiltres(params)
  const tri = lireTri(params.get('tri'))
  // replace : taper une recherche ne remplit pas l'historique du bouton Retour.
  const changer = (f: Filtres, t: Tri) => {
    const suivants = ecrireFiltres(f)
    if (t !== 'echeance') suivants.set('tri', t)
    setParams(suivants, { replace: true })
  }

  const achats = repository.lister()
  const toutes = epinglesEnTete(trier(achats.map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) })), tri), epinglees)
  const lignes = filtrer(toutes, filtres)
  const couverts = toutes.filter(({ etat }) => etat.statut !== 'EXPIRE').length
  const nbEpingles = toutes.filter(({ achat }) => epinglees.has(achat.slug)).length

  return (
    <div className={styles.page}>
      <Seo
        titre="Garantix — le coffre de vos garanties"
        description="Garantix tient le registre de ce que vous possédez et vous dit, au jour près, ce qui est encore couvert."
        chemin="/coffre"
        jsonLd={jsonLdCoffre(toutes.map(({ achat }) => achat))}
      />
      <header className={styles.intro}>
        <h1 className={styles.title}>Le coffre</h1>
        {toutes.length > 0 && (
          <p className={styles.lead}>
            {toutes.length} achat{toutes.length > 1 ? 's' : ''}, dont {couverts} encore couvert{couverts > 1 ? 's' : ''} aujourd’hui.
            {nbEpingles > 0 && ` ${nbEpingles} épinglé${nbEpingles > 1 ? 's' : ''}.`}
          </p>
        )}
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
            resultats={lignes.length}
            total={toutes.length}
            tri={tri}
            onChange={(f) => changer(f, tri)}
            onTri={(t) => changer(filtres, t)}
          />
          {lignes.length === 0 ? (
            <EmptyState titre="Aucun achat ne correspond">
              Essayez un autre mot ou un autre statut.
            </EmptyState>
          ) : (
            <ol className={styles.list} aria-label={`Achats : les épinglés d’abord, puis par ${LIBELLES_TRI[tri].toLowerCase()}`}>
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
