import styles from './Button.module.css'

export type VarianteBouton = 'primary' | 'ghost'

/** Classes du bouton, aussi posées sur un lien qui doit en avoir l'air (« Tracer une garantie », « Modifier »). */
export function classesBouton(variante: VarianteBouton = 'primary', className?: string): string {
  return [styles.button, styles[variante], className].filter(Boolean).join(' ')
}
