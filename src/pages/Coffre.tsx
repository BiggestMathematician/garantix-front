import { CoverageAxis } from '../components/CoverageAxis/CoverageAxis'
import { CoverageRow } from '../components/CoverageRow/CoverageRow'
import { EmptyState } from '../components/EmptyState/EmptyState'
import { StatusBadge } from '../components/StatusBadge/StatusBadge'
import { LIBELLES_CATEGORIE } from '../domain/achat'
import { dateLongue, resumeGarantie } from '../domain/format'
import { echelleFrise, position, trierParUrgence } from '../domain/frise'
import { echeance, etatGarantie, lireDateIso } from '../domain/garantie'
import type { AchatRepository } from '../services/AchatRepository'
import styles from './Coffre.module.css'

type CoffreProps = {
  repository: AchatRepository
  aujourdhui: Date
}

export function Coffre({ repository, aujourdhui }: CoffreProps) {
  const achats = repository.lister()
  const lignes = trierParUrgence(achats.map((achat) => ({ achat, etat: etatGarantie(achat, aujourdhui) })))
  const echelle = echelleFrise(achats, aujourdhui)
  const couverts = lignes.filter(({ etat }) => etat.statut !== 'EXPIRE').length
  const maintenant = position(aujourdhui, echelle)

  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1 className={styles.title}>Le coffre</h1>
        <p className={styles.lead}>
          {achats.length} achats, dont {couverts} encore couverts au {dateLongue(aujourdhui)}. Ce que l’aiguille touche est couvert.
        </p>
      </header>

      {achats.length === 0 ? (
        <EmptyState titre="Le coffre est vide">
          Tracez une première garantie : sa ligne apparaîtra ici, avec l’aiguille du jour.
        </EmptyState>
      ) : (
        <section className={styles.frise} aria-labelledby="frise-titre">
          <h2 id="frise-titre" className="visually-hidden">
            Achats, de la garantie la plus proche de son échéance à la plus ancienne
          </h2>
          <div className={styles.legend}>
            <StatusBadge statut="COUVERT" />
            <StatusBadge statut="EXPIRE_BIENTOT" />
            <StatusBadge statut="EXPIRE" />
            <span className={styles.today}>Aujourd’hui</span>
          </div>
          <CoverageAxis
            annees={echelle.annees.map((annee) => ({ annee, position: position(Date.UTC(annee, 0, 1), echelle) }))}
            aujourdhui={maintenant}
          />
          <ol className={styles.list}>
            {lignes.map(({ achat, etat }) => (
              <li key={achat.slug}>
                <CoverageRow
                  titre={achat.produit}
                  sousTitre={`${achat.marque} · ${LIBELLES_CATEGORIE[achat.categorie]}`}
                  statut={etat.statut}
                  resume={resumeGarantie(etat)}
                  debut={position(lireDateIso(achat.dateAchat), echelle)}
                  fin={position(echeance(achat.dateAchat, achat.dureeGarantieAns), echelle)}
                  aujourdhui={maintenant}
                  annees={echelle.annees.length}
                />
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}
