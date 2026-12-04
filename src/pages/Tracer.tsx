import { useNavigate } from 'react-router'
import { categoriesDistinctes } from '../domain/categories'
import { SAISIE_VIDE } from '../domain/saisie'
import type { AchatRepositoryModifiable } from '../services/AchatRepository'
import styles from './Formulaire.module.css'
import { PurchaseForm } from './PurchaseForm'
import { Seo } from './Seo'

type TracerProps = {
  repository: AchatRepositoryModifiable
  aujourdhui: Date
}

export function Tracer({ repository, aujourdhui }: TracerProps) {
  const naviguer = useNavigate()

  return (
    <div className={styles.page}>
      <Seo
        titre="Tracer une garantie — Garantix"
        description="Ajoutez un achat au coffre : Garantix calcule son échéance et vous dit, au jour près, s’il est encore couvert."
        chemin="/tracer"
      />
      <header className={styles.intro}>
        <h1 className={styles.title}>Tracer une garantie</h1>
        <p className={styles.lead}>Un achat, une date, une durée : Garantix calcule le reste.</p>
      </header>
      <PurchaseForm
        initiale={SAISIE_VIDE}
        aujourdhui={aujourdhui}
        categories={categoriesDistinctes(repository.lister())}
        libelleEnvoi="Tracer la garantie"
        annulerVers="/coffre"
        onValide={(donnees) => {
          const achat = repository.ajouter(donnees)
          naviguer(`/achats/${achat.slug}`, { state: { message: 'Garantie tracée. Elle est maintenant dans le coffre.' } })
        }}
      />
    </div>
  )
}
