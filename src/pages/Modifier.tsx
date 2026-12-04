import { useNavigate, useParams } from 'react-router'
import { categoriesDistinctes } from '../domain/categories'
import { versSaisie } from '../domain/saisie'
import type { AchatRepositoryModifiable } from '../services/AchatRepository'
import styles from './Formulaire.module.css'
import { Introuvable } from './Introuvable'
import { PurchaseForm } from './PurchaseForm'
import { Seo } from './Seo'

type ModifierProps = {
  repository: AchatRepositoryModifiable
  aujourdhui: Date
}

export function Modifier({ repository, aujourdhui }: ModifierProps) {
  const naviguer = useNavigate()
  const { slug = '' } = useParams()
  const achat = repository.trouver(slug)
  if (!achat) return <Introuvable />

  const retour = `/achats/${slug}`

  return (
    <div className={styles.page}>
      <Seo
        titre={`Modifier ${achat.produit} — Garantix`}
        description={`Modifier les informations de ${achat.produit}, ${achat.marque}.`}
        chemin={`/achats/${achat.slug}/modifier`}
        indexer={false}
      />
      <header className={styles.intro}>
        <h1 className={styles.title}>Modifier {achat.produit}</h1>
        <p className={styles.lead}>L’échéance et le statut seront recalculés à l’enregistrement.</p>
      </header>
      <PurchaseForm
        initiale={versSaisie(achat)}
        aujourdhui={aujourdhui}
        categories={categoriesDistinctes(repository.lister())}
        libelleEnvoi="Enregistrer les modifications"
        annulerVers={retour}
        onValide={(donnees) => {
          repository.modifier(slug, donnees)
          naviguer(retour, { state: { message: 'Modifications enregistrées.' } })
        }}
      />
    </div>
  )
}
