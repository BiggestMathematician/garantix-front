import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

export type Rendu = { tete: string; corps: string }

// React 19 écrit d'abord les balises de tête (title, meta, link), puis le corps de la page.
const TETE = /^(?:<title>[^<]*<\/title>|<meta [^>]*\/>|<link [^>]*\/>)*/

/** Rend une adresse en HTML statique, pour les robots et les crawlers d'IA qui n'exécutent pas JavaScript. */
export function rendre(url: string): Rendu {
  const html = renderToString(
    <StaticRouter location={url} basename={import.meta.env.BASE_URL}>
      <App />
    </StaticRouter>,
  )
  const tete = TETE.exec(html)?.[0] ?? ''
  return { tete: tete.replace(/<(title|meta|link) /g, '<$1 data-prerendu ').replace('<title>', '<title data-prerendu>'), corps: html.slice(tete.length) }
}
