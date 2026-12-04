export type ActionRaccourci = 'rechercher' | 'tracer' | 'coffre' | 'epingler' | 'modifier' | 'aide'

export interface Raccourci {
  touche: string
  libelle: string
  action: ActionRaccourci
}

/** Touches simples, désactivables dans les Paramètres (WCAG 2.1.4, raccourcis à une seule touche). */
export const RACCOURCIS: readonly Raccourci[] = [
  { touche: '/', libelle: 'Aller à la recherche du coffre', action: 'rechercher' },
  { touche: 'n', libelle: 'Tracer une nouvelle garantie', action: 'tracer' },
  { touche: 'c', libelle: 'Revenir au coffre', action: 'coffre' },
  { touche: 'e', libelle: 'Épingler ou retirer l’achat ouvert', action: 'epingler' },
  { touche: 'm', libelle: 'Modifier l’achat ouvert', action: 'modifier' },
  { touche: '?', libelle: 'Afficher l’aide des raccourcis', action: 'aide' },
]

export type FrappeClavier = {
  key: string
  ctrlKey: boolean
  metaKey: boolean
  altKey: boolean
  /** L'élément qui a le focus, réduit à ce qui compte : on ne vole jamais une frappe destinée à un champ. */
  cible: { tagName: string; type?: string; isContentEditable: boolean } | null
}

// Une case à cocher, un radio ou un bouton ne prennent pas de texte : les raccourcis y restent actifs.
const SANS_SAISIE = new Set(['checkbox', 'radio', 'button', 'submit', 'reset'])

function saisitDuTexte(cible: NonNullable<FrappeClavier['cible']>): boolean {
  if (cible.isContentEditable || cible.tagName === 'TEXTAREA' || cible.tagName === 'SELECT') return true
  return cible.tagName === 'INPUT' && !SANS_SAISIE.has(cible.type ?? 'text')
}

export function actionPour(frappe: FrappeClavier): ActionRaccourci | null {
  if (frappe.ctrlKey || frappe.metaKey || frappe.altKey) return null
  if (frappe.cible && saisitDuTexte(frappe.cible)) return null
  return RACCOURCIS.find((r) => r.touche === frappe.key.toLowerCase())?.action ?? null
}
