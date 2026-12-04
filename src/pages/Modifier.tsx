import { useNavigate, useParams } from 'react-router'
import { categoriesDistinctes } from '../domain/categories'
import { versSaisie } from '../domain/saisie'
import type { AchatRepositoryModifiable } from '../services/AchatRepository'
import styles from './Formulaire.module.css'
import { Introuvable } from './Introuvable'
import { PurchaseForm } from './PurchaseForm'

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
      <title>{`Modifier ${achat.produit} — Garantix`}</title>
      <meta name="description" content={`Modifier les informations de ${achat.produit}, ${achat.marque}.`} />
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
