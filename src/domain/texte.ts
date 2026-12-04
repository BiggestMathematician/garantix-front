/** Forme de comparaison : sans accent, en minuscules, espaces réduits. « Électro  Ménager » → « electro menager ». */
export function normaliser(texte: string): string {
  return texte.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim()
}
