/** Géométrie guilloché reprise de Garantix : des anneaux en pétales, chacun déphasé ; c'est le déphasage qui tresse le motif. */

const PAS = 160

function petale(rayon: number, petales: number, phase: number, amplitude: number): string {
  let d = ''
  for (let i = 0; i <= PAS; i++) {
    const angle = (i / PAS) * Math.PI * 2
    const r = rayon * (1 - amplitude + amplitude * Math.cos(petales * angle + phase))
    d += `${i === 0 ? 'M' : 'L'}${(Math.cos(angle) * r).toFixed(2)} ${(Math.sin(angle) * r).toFixed(2)}`
  }
  return `${d}Z`
}

/** Tracés SVG de `anneaux` anneaux concentriques, du plus grand au plus petit. */
export function anneauxRosette(anneaux: number, petales: number): string[] {
  return Array.from({ length: anneaux }, (_, i) =>
    petale(100 - i * 5.6, petales, (i * Math.PI) / (petales * 1.5), 0.07 + i * 0.004),
  )
}
