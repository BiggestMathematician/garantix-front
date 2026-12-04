import { Link, useLocation, useParams } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { Rosette } from '../components/Rosette/Rosette'
import { StatusBadge } from '../components/StatusBadge/StatusBadge'
import { LIBELLES_CATEGORIE } from '../domain/achat'
import { dateCourte, prix, resumeGarantie } from '../domain/format'
import { etatGarantie } from '../domain/garantie'
import type { AchatRepository } from '../services/AchatRepository'
import { Introuvable } from './Introuvable'
import styles from './Detail.module.css'

type DetailProps = {
  repository: AchatRepository
  aujourdhui: Date
}

export function Detail({ repository, aujourdhui }: DetailProps) {
  const { slug = '' } = useParams()
  const { state } = useLocation()
  const message = typeof state === 'object' && state !== null && 'message' in state && typeof state.message === 'string' ? state.message : null
  const achat = repository.trouver(slug)
  if (!achat) return <Introuvable />

  const etat = etatGarantie(achat, aujourdhui)
  const categorie = LIBELLES_CATEGORIE[achat.categorie]

  return (
    <article className={styles.page}>
      <title>{`${achat.produit}, ${achat.marque} — Garantix`}</title>
      <meta name="description" content={`${achat.produit}, ${achat.marque} : garantie ${resumeGarantie(etat)}. ${achat.description}`.trim()} />

      <header className={styles.head}>
        <Link to="/" className={styles.back}>
          ← Le coffre
        </Link>
        <h1 className={styles.title}>{achat.produit}</h1>
        <p className={styles.meta}>
          {achat.marque} · {categorie}
        </p>
        <Link to={`/achats/${achat.slug}/modifier`} className={classesBouton('ghost')}>
          Modifier
        </Link>
      </header>

      {message && (
        <p className={styles.message} role="status" tabIndex={-1} data-focus>
          {message}
        </p>
      )}

      <div className={styles.grid}>
        <section className={styles.gauge} aria-labelledby="garantie-titre">
          <h2 id="garantie-titre" className="visually-hidden">
            La garantie
          </h2>
          <Rosette ratio={etat.ratio} annees={achat.dureeGarantieAns} statut={etat.statut} />
          <div className={styles.read}>
            <StatusBadge statut={etat.statut} />
            <p className={styles.numeral}>{Math.abs(etat.joursRestants)}</p>
            <p className={styles.label}>{etat.joursRestants >= 0 ? 'jours restants' : 'jours dépassés'}</p>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Date d’achat</dt>
              <dd>{dateCourte(achat.dateAchat)}</dd>
            </div>
            <div>
              <dt>Échéance</dt>
              <dd>{dateCourte(etat.echeance)}</dd>
            </div>
            <div>
              <dt>Garantie</dt>
              <dd>
                {achat.dureeGarantieAns} an{achat.dureeGarantieAns > 1 ? 's' : ''}
              </dd>
            </div>
          </dl>
        </section>

        <div className={styles.body}>
          {achat.description && (
            <section className={styles.section} aria-labelledby="description-titre">
              <h2 id="description-titre" className={styles.sectionTitle}>
                Description
              </h2>
              <p className={styles.prose}>{achat.description}</p>
            </section>
          )}

          <section className={styles.section} aria-labelledby="fiche-titre">
            <h2 id="fiche-titre" className={styles.sectionTitle}>
              Fiche
            </h2>
            <dl className={styles.facts}>
              <div>
                <dt>Marque</dt>
                <dd>{achat.marque}</dd>
              </div>
              <div>
                <dt>Catégorie</dt>
                <dd>{categorie}</dd>
              </div>
              <div>
                <dt>Vendeur</dt>
                <dd>{achat.vendeur ?? 'Non renseigné'}</dd>
              </div>
              <div>
                <dt>Prix</dt>
                <dd>{achat.prixCentimes === null ? 'Non renseigné' : prix(achat.prixCentimes)}</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{achat.origine === 'catalogue' ? 'Catalogue de démonstration' : 'Ajouté par vous'}</dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </article>
  )
}
