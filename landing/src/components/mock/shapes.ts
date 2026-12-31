// Expressive shapes of the app (`geometria-expresiva.ts`): the polar curve r(t) = R·(1 − depth + depth·cos(lobes·t)), in a 100 × 100 box.
const parameters = {
  galleta: { lobes: 9, depth: 0.06 },
  trebol: { lobes: 4, depth: 0.12 },
  estallido: { lobes: 8, depth: 0.04 },
  circulo: { lobes: 1, depth: 0 },
} as const

export type ShapeName = keyof typeof parameters

const SAMPLES = 120

function shapePath({ lobes, depth }: { lobes: number; depth: number }) {
  const points = Array.from({ length: SAMPLES }, (_, i) => {
    const t = (2 * Math.PI * i) / SAMPLES
    const r = 50 * (1 - depth + depth * Math.cos(lobes * t))
    return `${(50 + r * Math.cos(t)).toFixed(1)} ${(50 + r * Math.sin(t)).toFixed(1)}`
  })
  return `M${points.join('L')}Z`
}

export const shapes = Object.entries(parameters).map(([name, p]) => ({ id: `forma-${name}`, path: shapePath(p) }))

// Rows take turns, as in the lists of the app.
const rowShapes: readonly ShapeName[] = ['galleta', 'trebol', 'circulo']
export const rowShape = (index: number): ShapeName => rowShapes[index % rowShapes.length] ?? 'galleta'
