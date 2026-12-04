import 'react'

declare module 'react' {
  /** Autorise les custom properties (--nom) dans l'attribut style, sans cast. */
  interface CSSProperties {
    [propriete: `--${string}`]: string | number
  }
}
