import type { Achat } from './achat'

/** Adresse publique de l'app ; les URL des données structurées et des liens canoniques sont absolues. */
export const URL_SITE = 'https://biggestmathematician.github.io/garantix-front'

export const urlAchat = (slug: string): string => `${URL_SITE}/achats/${slug}`

export type JsonLd = Record<string, unknown>

/** Schema.org Product : la garantie est portée par l'offre (Offer.warranty → WarrantyPromise). */
export function jsonLdAchat(achat: Achat): JsonLd {
  const offre: JsonLd = {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    warranty: {
      '@type': 'WarrantyPromise',
      durationOfWarranty: { '@type': 'QuantitativeValue', value: achat.dureeGarantieAns, unitCode: 'ANN' },
    },
  }
  if (achat.prixCentimes !== null) offre.price = (achat.prixCentimes / 100).toFixed(2)
  if (achat.vendeur) offre.seller = { '@type': 'Organization', name: achat.vendeur }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: achat.produit,
    brand: { '@type': 'Brand', name: achat.marque },
    category: achat.categorie,
    url: urlAchat(achat.slug),
    ...(achat.description && { description: achat.description }),
    offers: offre,
  }
}

/** Schema.org ItemList : la page d'accueil liste les pages produit, dans l'ordre affiché. */
export function jsonLdCoffre(achats: Achat[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Le coffre Garantix',
    numberOfItems: achats.length,
    itemListElement: achats.map((achat, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: urlAchat(achat.slug),
      name: achat.produit,
    })),
  }
}

/** JSON sûr dans une balise script : un « </script> » saisi par l'utilisateur ne peut pas fermer la balise. */
export function serialiserJsonLd(donnees: JsonLd): string {
  return JSON.stringify(donnees).replace(/</g, '\\u003c')
}
