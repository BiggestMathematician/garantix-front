import { Link } from 'react-router'
import { classesBouton } from '../components/Button/classes'
import { Rosette } from '../components/Rosette/Rosette'
import styles from './Accueil.module.css'
import { Seo } from './Seo'

const POINTS = [
  { titre: 'Une garantie a une date de péremption.', texte: 'Garantix la compte à votre place, au jour près.' },
  { titre: 'Un achat, une ligne.', texte: 'Une date d’achat, une durée : le statut se déduit.' },
  { titre: 'Épinglez ce qui compte.', texte: 'Les achats à surveiller restent en tête du coffre.' },
]

type AccueilProps = {
  /** undefined au pré-rendu : la page montre l'entrée des visiteurs. */
  connecte: boolean | undefined
}

export function Accueil({ connecte }: AccueilProps) {
  return (
    <div className={styles.page}>
      <Seo
        titre="Garantix — vos garanties ne dorment plus dans un tiroir"
        description="Garantix tient le registre de ce que vous possédez et vous dit, au jour près, ce qui est encore couvert."
        chemin="/"
      />
      <section className={styles.hero} aria-labelledby="accueil-titre">
        <div className={styles.texte}>
          <h1 id="accueil-titre" className={styles.title}>
            Vos garanties ne dorment plus dans un tiroir.
          </h1>
          <p className={styles.lead}>Garantix tient le registre de ce que vous possédez et vous dit ce qui est encore couvert.</p>
          <div className={styles.actions}>
            {connecte ? (
              <Link to="/coffre" className={classesBouton()}>
                Ouvrir mon coffre
              </Link>
            ) : (
              <>
                <Link to="/inscription" className={classesBouton()}>
                  Ouvrir un coffre
                </Link>
                <Link to="/connexion" className={classesBouton('ghost')}>
                  J’ai déjà un compte
                </Link>
              </>
            )}
          </div>
        </div>
        <div className={styles.rosette}>
          <Rosette ratio={0.7} annees={5} statut="COUVERT" />
        </div>
      </section>

      <ol className={styles.points} aria-label="Ce que fait Garantix">
        {POINTS.map((p, i) => (
          <li key={p.titre} className={styles.point}>
            <span className={styles.index} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h2 className={styles.pointTitre}>{p.titre}</h2>
            <p className={styles.pointTexte}>{p.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
