export const THEMES = ['systeme', 'clair', 'sombre'] as const
export type Theme = (typeof THEMES)[number]

/**
 * Réglages d'affichage et de clavier, choisis par la personne.
 * La charte graphique est l'affichage par défaut ; le contraste renforcé est une option (mécanisme admis par le RGAA, critère 3.2).
 */
export interface Preferences {
  theme: Theme
  contrasteRenforce: boolean
  raccourcis: boolean
}

export const PREFERENCES_PAR_DEFAUT: Preferences = { theme: 'systeme', contrasteRenforce: false, raccourcis: true }

const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Chaque réglage invalide ou absent reprend sa valeur par défaut, sans effacer les autres. */
export function lirePreferences(valeur: unknown): Preferences {
  if (!estObjet(valeur)) return PREFERENCES_PAR_DEFAUT
  const { theme, contrasteRenforce, raccourcis } = valeur
  return {
    theme: THEMES.find((t) => t === theme) ?? PREFERENCES_PAR_DEFAUT.theme,
    contrasteRenforce: typeof contrasteRenforce === 'boolean' ? contrasteRenforce : PREFERENCES_PAR_DEFAUT.contrasteRenforce,
    raccourcis: typeof raccourcis === 'boolean' ? raccourcis : PREFERENCES_PAR_DEFAUT.raccourcis,
  }
}

/** Traduit les préférences en attributs de <html>, que tokens.css lit (data-theme, data-contraste). */
export function appliquerPreferences(p: Preferences, racine: { dataset: DOMStringMap }): void {
  if (p.theme === 'systeme') delete racine.dataset.theme
  else racine.dataset.theme = p.theme
  if (p.contrasteRenforce) racine.dataset.contraste = 'renforce'
  else delete racine.dataset.contraste
}
