import { serialiserJsonLd, URL_SITE, type JsonLd } from '../domain/seo'

type SeoProps = {
  titre: string
  description: string
  /** Chemin après la base, par exemple « /achats/pixel-9 » ; « / » pour l'accueil. */
  chemin: string
  /** false pour les pages sans intérêt pour un moteur (modification, introuvable). */
  indexer?: boolean
  jsonLd?: JsonLd
}

/**
 * Tête de page : React 19 place title, meta et link dans le head, au rendu client comme au pré-rendu.
 * Le JSON-LD reste dans le corps, ce que Google et les crawlers d'IA acceptent.
 */
export function Seo({ titre, description, chemin, indexer = true, jsonLd }: SeoProps) {
  const url = `${URL_SITE}${chemin}`
  return (
    <>
      <title>{titre}</title>
      <meta name="description" content={description} />
      {indexer ? <link rel="canonical" href={url} /> : <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={titre} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="fr_FR" />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialiserJsonLd(jsonLd) }} />}
    </>
  )
}
