import { describe, expect, it } from 'vitest'
import type { Achat } from './achat'
import { jsonLdAchat, jsonLdCoffre, serialiserJsonLd } from './seo'

const achat: Achat = {
  slug: 'lave-linge-bosch-serie-6',
  produit: 'Lave-linge Série 6',
  marque: 'Bosch',
  categorie: 'Électroménager',
  vendeur: 'Darty',
  prixCentimes: 64900,
  dateAchat: '2024-03-12',
  dureeGarantieAns: 2,
  description: 'Lave-linge hublot 9 kg.',
  origine: 'catalogue',
}

describe('jsonLdAchat', () => {
  it('décrit un Product avec une offre qui porte la garantie', () => {
    expect(jsonLdAchat(achat)).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Lave-linge Série 6',
      brand: { '@type': 'Brand', name: 'Bosch' },
      category: 'Électroménager',
      url: 'https://biggestmathematician.github.io/garantix-front/achats/lave-linge-bosch-serie-6',
      description: 'Lave-linge hublot 9 kg.',
      offers: {
        '@type': 'Offer',
        price: '649.00',
        priceCurrency: 'EUR',
        seller: { '@type': 'Organization', name: 'Darty' },
        warranty: {
          '@type': 'WarrantyPromise',
          durationOfWarranty: { '@type': 'QuantitativeValue', value: 2, unitCode: 'ANN' },
        },
      },
    })
  })

  it('omet prix, vendeur et description inconnus au lieu d’écrire null', () => {
    const ld = jsonLdAchat({ ...achat, prixCentimes: null, vendeur: null, description: '' })
    expect(ld).not.toHaveProperty('description')
    expect(ld.offers).not.toHaveProperty('price')
    expect(ld.offers).not.toHaveProperty('seller')
  })
})

describe('jsonLdCoffre', () => {
  it('numérote les achats à partir de 1', () => {
    expect(jsonLdCoffre([achat]).itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, url: expect.stringContaining('/achats/lave-linge'), name: 'Lave-linge Série 6' },
    ])
  })
})

describe('serialiserJsonLd', () => {
  it('neutralise une balise fermante saisie par l’utilisateur', () => {
    const json = serialiserJsonLd({ name: '</script><script>alert(1)</script>' })
    expect(json).not.toContain('</script>')
    expect(JSON.parse(json)).toEqual({ name: '</script><script>alert(1)</script>' })
  })
})
