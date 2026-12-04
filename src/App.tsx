import { Coffre } from './pages/Coffre'
import { coffre } from './services/coffre'
import styles from './App.module.css'

// Date lue une fois au chargement : la frise ne bouge pas pendant la visite.
const aujourdhui = new Date()

export default function App() {
  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#contenu">
        Aller au contenu
      </a>
      <header className={styles.header}>
        <p className={styles.brand}>Garantix</p>
        <p className={styles.tagline}>Le coffre de vos garanties</p>
      </header>
      <main id="contenu" className={styles.main} tabIndex={-1}>
        <Coffre repository={coffre} aujourdhui={aujourdhui} />
      </main>
      <footer className={styles.footer}>
        <p>Achats fictifs de démonstration. Rien ne quitte votre navigateur.</p>
      </footer>
    </div>
  )
}
