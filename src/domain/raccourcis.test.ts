import { describe, expect, it } from 'vitest'
import { actionPour, type FrappeClavier } from './raccourcis'

const frappe = (key: string, autre: Partial<FrappeClavier> = {}): FrappeClavier => ({
  key,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
  cible: { tagName: 'BODY', isContentEditable: false },
  ...autre,
})

describe('actionPour', () => {
  it.each([
    ['/', 'rechercher'],
    ['n', 'tracer'],
    ['N', 'tracer'],
    ['c', 'coffre'],
    ['e', 'epingler'],
    ['m', 'modifier'],
    ['?', 'aide'],
  ])('« %s » déclenche %s', (key, action) => {
    expect(actionPour(frappe(key))).toBe(action)
  })

  it('ignore une touche sans raccourci', () => {
    expect(actionPour(frappe('x'))).toBeNull()
  })

  it('laisse passer les combinaisons du navigateur et du système', () => {
    expect(actionPour(frappe('n', { metaKey: true }))).toBeNull()
    expect(actionPour(frappe('c', { ctrlKey: true }))).toBeNull()
    expect(actionPour(frappe('e', { altKey: true }))).toBeNull()
  })

  it('ne vole jamais une frappe destinée à un champ', () => {
    expect(actionPour(frappe('n', { cible: { tagName: 'INPUT', isContentEditable: false } }))).toBeNull()
    expect(actionPour(frappe('m', { cible: { tagName: 'TEXTAREA', isContentEditable: false } }))).toBeNull()
    expect(actionPour(frappe('e', { cible: { tagName: 'DIV', isContentEditable: true } }))).toBeNull()
  })

  it('reste actif sur une case à cocher ou un radio, qui ne prennent pas de texte', () => {
    expect(actionPour(frappe('c', { cible: { tagName: 'INPUT', type: 'checkbox', isContentEditable: false } }))).toBe('coffre')
    expect(actionPour(frappe('c', { cible: { tagName: 'INPUT', type: 'radio', isContentEditable: false } }))).toBe('coffre')
    expect(actionPour(frappe('c', { cible: { tagName: 'INPUT', type: 'search', isContentEditable: false } }))).toBeNull()
  })
})
