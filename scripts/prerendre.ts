// Pré-rendu (ADR-003) : une page HTML par adresse du catalogue, plus 404.html, sitemap.xml et robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import achats from '../src/data/achats.json' with { type: 'json' }

/** Même forme que le retour de rendre() dans src/entry-server.tsx, compilé à part pour Node. */
type Rendu = { tete: string; corps: string }

const BASE = '/garantix-front'
const SITE = 'https://biggestmathematician.github.io/garantix-front'
const dist = join(import.meta.dirname, '..', 'dist')
const serveur: { rendre: (url: string) => Rendu } = await import(pathToFileURL(join(import.meta.dirname, '..', 'dist-server', 'entry-server.js')).href)
const gabarit = readFileSync(join(dist, 'index.html'), 'utf8')

function ecrire(fichier: string, contenu: string): void {
  mkdirSync(dirname(join(dist, fichier)), { recursive: true })
  writeFileSync(join(dist, fichier), contenu)
}

// GitHub Pages sert /achats/pixel-9 depuis achats/pixel-9.html : pas de redirection vers une barre finale.
const pages: [chemin: string, fichier: string][] = [
  ['/', 'index.html'],
  ['/connexion', 'connexion.html'],
  ['/inscription', 'inscription.html'],
  ['/coffre', 'coffre.html'],
  ['/tracer', 'tracer.html'],
  ['/epingles', 'epingles.html'],
  ['/parametres', 'parametres.html'],
  ...achats.map((a): [string, string] => [`/achats/${a.slug}`, `achats/${a.slug}.html`]),
]

for (const [chemin, fichier] of pages) {
  const { tete, corps } = serveur.rendre(`${BASE}${chemin}`)
  ecrire(fichier, gabarit.replace('<!--tete-->', tete).replace('<!--app-->', corps))
}

// Repli pour les adresses inconnues du build (achats ajoutés par l'utilisateur) : l'app se rend dans le navigateur.
ecrire('404.html', gabarit.replace('<!--tete-->', '<title>Garantix</title>').replace('<!--app-->', ''))

const urls = pages.filter(([chemin]) => !['/connexion', '/inscription', '/tracer', '/epingles', '/parametres'].includes(chemin)).map(([chemin]) => `  <url><loc>${SITE}${chemin}</loc></url>`)
ecrire('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
ecrire('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

console.log(`Pré-rendu : ${pages.length} pages, 404.html, sitemap.xml, robots.txt`)
