import { useEffect, useRef } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router'
import { classesBouton } from './components/Button/classes'
import { Coffre } from './pages/Coffre'
import { Detail } from './pages/Detail'
import { Introuvable } from './pages/Introuvable'
import { Modifier } from './pages/Modifier'
import { Tracer } from './pages/Tracer'
import { useEpingles } from './hooks/useEpingles'
import { coffre } from './services/coffre'
import { epingles } from './services/epingles'
import styles from './App.module.css'

// Date lue une fois au chargement : les statuts ne bougent pas pendant la visite.
const aujourdhui = new Date()

export default function App() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const premierRendu = useRef(true)
  const epinglees = useEpingles(epingles)
  // Seules les épingles d'achats encore présents comptent.
  const nbEpingles = coffre.lister().filter((achat) => epinglees.has(achat.slug)).length

  // Après une navigation, le focus va au contenu (ou au message marqué data-focus), comme lors d'un vrai changement de page.
  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false
      return
    }
    window.scrollTo(0, 0)
    const cible = main.current?.querySelector<HTMLElement>('[data-focus]') ?? main.current
    cible?.focus()
  }, [pathname])

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#contenu">
        Aller au contenu
      </a>
      <header className={styles.header}>
        <Link to="/" className={styles.brand}>
          Garantix
        </Link>
        <p className={styles.tagline}>Le coffre de vos garanties</p>
        <p className={styles.compteur}>
          <span className={styles.nombre}>{nbEpingles}</span> épingle{nbEpingles > 1 ? 's' : ''}
        </p>
        <Link to="/tracer" className={classesBouton('primary')}>
          Tracer une garantie
        </Link>
      </header>
      <main id="contenu" ref={main} className={styles.main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Coffre repository={coffre} epingles={epingles} aujourdhui={aujourdhui} />} />
          <Route path="/tracer" element={<Tracer repository={coffre} aujourdhui={aujourdhui} />} />
          <Route path="/achats/:slug" element={<Detail repository={coffre} epingles={epingles} aujourdhui={aujourdhui} />} />
          <Route path="/achats/:slug/modifier" element={<Modifier repository={coffre} aujourdhui={aujourdhui} />} />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <footer className={styles.footer}>
        <p>Achats fictifs de démonstration. Rien ne quitte votre navigateur.</p>
      </footer>
    </div>
  )
}
