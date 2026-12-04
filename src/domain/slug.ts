/** « Réfrigérateur combiné » → « refrigerateur-combine ». */
export function slugifier(texte: string): string {
  const slug = texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '')
  return slug || 'achat'
}

/** Ajoute -2, -3… tant que le slug est déjà pris. */
export function slugUnique(base: string, pris: ReadonlySet<string>): string {
  let slug = base
  for (let n = 2; pris.has(slug); n++) slug = `${base}-${n}`
  return slug
}
