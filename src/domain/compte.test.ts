import { describe, expect, it } from 'vitest'
import { authentifier, cheminDeRetour, lireUtilisateurs, validerIdentifiants } from './compte'

describe('lireUtilisateurs', () => {
  it('garde les comptes bien formés et normalise l’email', () => {
    const lus = lireUtilisateurs([{ email: ' Camille@Garantix.demo ', motDePasse: 'garantix', achats: ['pixel-9', 3] }, { email: 'x' }, null])
    expect(lus).toEqual([{ email: 'camille@garantix.demo', motDePasse: 'garantix', achats: ['pixel-9'] }])
  })

  it('rend une liste vide pour une donnée inattendue', () => {
    expect(lireUtilisateurs('{}')).toEqual([])
  })
})

describe('validerIdentifiants', () => {
  it('exige un email valide et un mot de passe', () => {
    expect(validerIdentifiants({ email: '', motDePasse: '' }, false)).toEqual({ email: 'Indiquez votre email.', motDePasse: 'Indiquez votre mot de passe.' })
    expect(validerIdentifiants({ email: 'camille@', motDePasse: 'x' }, false).email).toMatch(/pas valide/)
  })

  it('exige huit caractères à l’inscription seulement', () => {
    expect(validerIdentifiants({ email: 'a@b.fr', motDePasse: 'court' }, false)).toEqual({})
    expect(validerIdentifiants({ email: 'a@b.fr', motDePasse: 'court' }, true).motDePasse).toMatch(/au moins 8/)
  })
})

describe('authentifier', () => {
  const comptes = [{ email: 'camille@garantix.demo', motDePasse: 'garantix', achats: [] }]

  it('reconnaît un compte sans tenir compte de la casse de l’email', () => {
    expect(authentifier(comptes, { email: 'Camille@garantix.demo ', motDePasse: 'garantix' })?.email).toBe('camille@garantix.demo')
  })

  it('refuse un mauvais mot de passe', () => {
    expect(authentifier(comptes, { email: 'camille@garantix.demo', motDePasse: 'Garantix' })).toBeNull()
  })
})

describe('cheminDeRetour', () => {
  it('ramène à la page demandée, sinon au coffre', () => {
    expect(cheminDeRetour('/achats/pixel-9')).toBe('/achats/pixel-9')
    expect(cheminDeRetour(null)).toBe('/coffre')
  })

  it('refuse une autre origine', () => {
    expect(cheminDeRetour('//exemple.fr')).toBe('/coffre')
    expect(cheminDeRetour('https://exemple.fr')).toBe('/coffre')
  })
})
