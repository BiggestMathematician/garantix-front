import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router'
import { Button } from '../components/Button/Button'
import { Field } from '../components/Field/Field'
import { cheminDeRetour, MOT_DE_PASSE_MIN, validerIdentifiants, type ErreursCompte } from '../domain/compte'
import type { ComptesRepository } from '../services/ComptesRepository'
import type { SessionStore } from '../services/SessionStore'
import styles from './FormulaireCompte.module.css'
import { Seo } from './Seo'

const TEXTES = {
  connexion: {
    seo: 'Connexion — Garantix',
    description: 'Connectez-vous pour retrouver votre coffre de garanties.',
    titre: 'Content de vous revoir',
    envoi: 'Se connecter',
    autre: 'Pas encore de coffre ? En ouvrir un',
    vers: '/inscription',
  },
  inscription: {
    seo: 'Inscription — Garantix',
    description: 'Ouvrez un coffre Garantix : vos garanties comptées au jour près.',
    titre: 'Ouvrez votre coffre',
    envoi: 'Créer mon coffre',
    autre: 'Déjà un coffre ? Se connecter',
    vers: '/connexion',
  },
} as const

type FormulaireCompteProps = {
  mode: keyof typeof TEXTES
  /** Une fois connecté, la page renvoie vers la page demandée avant la connexion, ou vers le coffre. */
  connecte: boolean | undefined
  comptes: ComptesRepository
  session: SessionStore
}

/** Connexion et inscription simulées (ADR-007) : mêmes champs, mêmes erreurs liées, focus sur la première à corriger. */
export function FormulaireCompte({ mode, connecte, comptes, session }: FormulaireCompteProps) {
  const t = TEXTES[mode]
  const inscription = mode === 'inscription'
  const [params] = useSearchParams()
  const formulaire = useRef<HTMLFormElement>(null)
  const [erreurs, setErreurs] = useState<ErreursCompte>({})
  const [refus, setRefus] = useState(false)
  const [tentative, setTentative] = useState(0)

  useEffect(() => {
    if (tentative === 0) return
    const premier = erreurs.email || refus ? 'email' : erreurs.motDePasse ? 'motDePasse' : null
    const champ = premier && formulaire.current?.elements.namedItem(premier)
    if (champ instanceof HTMLElement) champ.focus()
  }, [tentative, erreurs, refus])

  function envoyer(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault()
    const donnees = new FormData(evenement.currentTarget)
    const identifiants = { email: String(donnees.get('email') ?? ''), motDePasse: String(donnees.get('motDePasse') ?? '') }
    const trouvees = validerIdentifiants(identifiants, inscription)
    if (!trouvees.email && !trouvees.motDePasse) {
      const compte = inscription ? comptes.inscrire(identifiants) : comptes.authentifier(identifiants)
      if (compte) return session.ouvrir(compte.email)
      if (inscription) trouvees.email = 'Un coffre existe déjà avec cet email.'
    }
    setErreurs(trouvees)
    setRefus(!inscription && !trouvees.email && !trouvees.motDePasse)
    setTentative((n) => n + 1)
  }

  if (connecte) return <Navigate to={cheminDeRetour(params.get('retour'))} replace />

  return (
    <div className={styles.page}>
      <Seo titre={t.seo} description={t.description} chemin={`/${mode}`} />
      <div className={styles.side}>
        <h1 className={styles.title}>{t.titre}</h1>
        <Link to={t.vers} className={styles.autre}>
          {t.autre}
        </Link>
      </div>

      <form ref={formulaire} className={styles.form} onSubmit={envoyer} noValidate>
        {refus && (
          <p key={tentative} className={styles.refus} role="alert">
            Email ou mot de passe incorrect.
          </p>
        )}
        <Field id="email" label="Email" obligatoire erreur={erreurs.email}>
          {(c) => <input {...c} name="email" type="email" autoComplete="email" spellCheck={false} />}
        </Field>
        <Field
          id="motDePasse"
          label="Mot de passe"
          obligatoire
          {...(inscription && { aide: `${MOT_DE_PASSE_MIN} caractères au moins.` })}
          erreur={erreurs.motDePasse}
        >
          {(c) => <input {...c} name="motDePasse" type="password" autoComplete={inscription ? 'new-password' : 'current-password'} />}
        </Field>
        <p className={styles.legende}>
          <span className={styles.asterisque}>*</span> Champ obligatoire
        </p>
        <Button type="submit" className={styles.envoi}>
          {t.envoi}
        </Button>
      </form>
    </div>
  )
}
