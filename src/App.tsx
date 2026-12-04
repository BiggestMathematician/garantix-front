import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router'
import { classesBouton } from './components/Button/classes'
import { ShortcutsDialog } from './components/ShortcutsDialog/ShortcutsDialog'
import { actionPour } from './domain/raccourcis'
import { usePreferences } from './hooks/usePreferences'
import { useSession } from './hooks/useSession'
import { Accueil } from './pages/Accueil'
import { Coffre } from './pages/Coffre'
import { Detail } from './pages/Detail'
import { Epingles } from './pages/Epingles'
import { FormulaireCompte } from './pages/FormulaireCompte'
import { Introuvable } from './pages/Introuvable'
import { Modifier } from './pages/Modifier'
import { Parametres } from './pages/Parametres'
import { Tracer } from './pages/Tracer'
import { coffrePour } from './services/coffre'
import { comptes, session } from './services/comptes'
import { epinglesPour } from './services/epingles'
import { preferences } from './services/preferences'
import styles from './App.module.css'

// Date lue une fois au chargement : les statuts ne bougent pas pendant la visite.
const aujourdhui = new Date()

/** Clique l'élément marqué data-raccourci sur la page affichée, s'il existe. */
function cliquer(raccourci: string): void {
  document.querySelector<HTMLElement>(`[data-raccourci="${raccourci}"]`)?.click()
}

/** Sans session, renvoie vers la connexion, qui ramènera ici ; session inconnue (pré-rendu) : le contenu est rendu pour les robots. */
function Protege({ connecte, children }: { connecte: boolean | undefined; children: ReactNode }) {
  const { pathname, search } = useLocation()
  if (connecte === false) return <Navigate to={`/connexion?retour=${encodeURIComponent(pathname + search)}`} replace />
  return children
}

export default function App() {
  const { pathname } = useLocation()
  const naviguer = useNavigate()
  const { raccourcis } = usePreferences(preferences)
  const email = useSession(session)
  const compte = email === undefined ? undefined : email === null ? null : (comptes.trouver(email) ?? null)
  const connecte = compte === undefined ? undefined : compte !== null
  const coffre = coffrePour(compte ?? null)
  const epingles = epinglesPour(compte?.email ?? null)
  const proteger = (page: ReactNode) => <Protege connecte={connecte}>{page}</Protege>
  const main = useRef<HTMLElement>(null)
  const premierRendu = useRef(true)
  const [annonce, setAnnonce] = useState('')
  const [aideOuverte, setAideOuverte] = useState(false)

  // Après une navigation : focus au contenu (ou au message marqué data-focus) et annonce du titre aux lecteurs d'écran.
  useEffect(() => {
    if (premierRendu.current) {
      premierRendu.current = false
      return
    }
    window.scrollTo(0, 0)
    const cible = main.current?.querySelector<HTMLElement>('[data-focus]') ?? main.current
    cible?.focus()
    setAnnonce(document.title)
  }, [pathname])

  useEffect(() => {
    if (!raccourcis) return
    function surTouche(e: KeyboardEvent) {
      const t = e.target
      const cible = t instanceof HTMLElement ? { tagName: t.tagName, type: t instanceof HTMLInputElement ? t.type : '', isContentEditable: t.isContentEditable } : null
      const action = actionPour({ key: e.key, ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: e.altKey, cible })
      if (!action || document.querySelector('dialog[open]')) return
      e.preventDefault()
      if (action === 'rechercher') document.getElementById('filtre-recherche')?.focus()
      if (action === 'tracer') naviguer('/tracer')
      if (action === 'coffre') naviguer('/coffre')
      if (action === 'epingler') cliquer('epingler')
      if (action === 'modifier') cliquer('modifier')
      if (action === 'aide') setAideOuverte(true)
    }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [raccourcis, naviguer])

  return (
    <div className={styles.shell}>
      <a className={styles.skip} href="#contenu">
        Aller au contenu
      </a>
      <header className={styles.header}>
        <Link to={connecte ? '/coffre' : '/'} className={styles.brand}>
          Garantix
        </Link>
        <nav aria-label="Principale" className={styles.nav}>
          {connecte && (
            <NavLink to="/epingles" className={styles.icone ?? ''} aria-label="Mes épingles" title="Mes épingles">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 3h6l-1 6 3 3v2h-4v6l-1 1-1-1v-6H7v-2l3-3z" />
              </svg>
            </NavLink>
          )}
          <NavLink to="/parametres" className={styles.icone ?? ''} aria-label="Paramètres" title="Paramètres">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </NavLink>
          {connecte ? (
            <Link to="/tracer" className={classesBouton('primary')} aria-keyshortcuts={raccourcis ? 'n' : undefined}>
              Tracer une garantie
            </Link>
          ) : (
            <Link to="/connexion" className={classesBouton('ghost')}>
              Se connecter
            </Link>
          )}
        </nav>
      </header>
      <main id="contenu" ref={main} className={styles.main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Accueil connecte={connecte} />} />
          <Route path="/connexion" element={<FormulaireCompte mode="connexion" connecte={connecte} comptes={comptes} session={session} />} />
          <Route path="/inscription" element={<FormulaireCompte mode="inscription" connecte={connecte} comptes={comptes} session={session} />} />
          <Route path="/coffre" element={proteger(<Coffre repository={coffre} epingles={epingles} aujourdhui={aujourdhui} />)} />
          <Route path="/epingles" element={proteger(<Epingles repository={coffre} epingles={epingles} aujourdhui={aujourdhui} />)} />
          <Route path="/tracer" element={proteger(<Tracer repository={coffre} aujourdhui={aujourdhui} />)} />
          <Route path="/achats/:slug" element={proteger(<Detail repository={coffre} epingles={epingles} aujourdhui={aujourdhui} raccourcis={raccourcis} />)} />
          <Route path="/achats/:slug/modifier" element={proteger(<Modifier repository={coffre} aujourdhui={aujourdhui} />)} />
          <Route
            path="/parametres"
            element={
              <Parametres
                preferences={preferences}
                email={compte?.email}
                onDeconnecter={() => {
                  naviguer('/')
                  session.fermer()
                }}
              />
            }
          />
          <Route path="*" element={<Introuvable />} />
        </Routes>
      </main>
      <p className="visually-hidden" aria-live="polite">
        {annonce}
      </p>
      <ShortcutsDialog ouvert={aideOuverte} actifs={raccourcis} onFermer={() => setAideOuverte(false)} />
    </div>
  )
}
