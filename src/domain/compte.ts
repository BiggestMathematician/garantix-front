/** Compte de démonstration : sans backend, l'identifiant est l'email et le mot de passe reste en clair (ADR-007). */
export interface Utilisateur {
  email: string
  motDePasse: string
  /** Slugs des achats du catalogue qui appartiennent à ce compte. */
  achats: string[]
}

export const MOT_DE_PASSE_MIN = 8

export type Identifiants = { email: string; motDePasse: string }
export type ErreursCompte = Partial<Record<keyof Identifiants, string>>

export const normaliserEmail = (email: string): string => email.trim().toLowerCase()

const estTexte = (v: unknown): v is string => typeof v === 'string' && v !== ''
const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Valide une donnée inconnue (JSON, localStorage) ; les entrées mal formées sont ignorées. */
export function lireUtilisateurs(donnees: unknown): Utilisateur[] {
  if (!Array.isArray(donnees)) return []
  return donnees.flatMap((v: unknown) => {
    if (!estObjet(v)) return []
    const { email, motDePasse, achats } = v
    if (!estTexte(email) || !estTexte(motDePasse) || !Array.isArray(achats)) return []
    return [{ email: normaliserEmail(email), motDePasse, achats: achats.filter(estTexte) }]
  })
}

/** À l'inscription, le mot de passe doit aussi être assez long. */
export function validerIdentifiants({ email, motDePasse }: Identifiants, inscription: boolean): ErreursCompte {
  const erreurs: ErreursCompte = {}
  if (!email.trim()) erreurs.email = 'Indiquez votre email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) erreurs.email = 'Cet email n’est pas valide, par exemple nom@exemple.fr.'
  if (!motDePasse) erreurs.motDePasse = 'Indiquez votre mot de passe.'
  else if (inscription && motDePasse.length < MOT_DE_PASSE_MIN) erreurs.motDePasse = `Le mot de passe doit faire au moins ${MOT_DE_PASSE_MIN} caractères.`
  return erreurs
}

export function authentifier(utilisateurs: Utilisateur[], { email, motDePasse }: Identifiants): Utilisateur | null {
  return utilisateurs.find((u) => u.email === normaliserEmail(email) && u.motDePasse === motDePasse) ?? null
}

/** Où aller après la connexion : un chemin interne seulement, jamais une autre origine ; le coffre par défaut. */
export const cheminDeRetour = (v: string | null): string => (v?.startsWith('/') && !v.startsWith('//') ? v : '/coffre')
