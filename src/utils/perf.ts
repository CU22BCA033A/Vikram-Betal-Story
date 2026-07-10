/** Rough heuristic for scaling render cost (dpr, shadows, post-fx) on weaker devices. */
export function isLowPowerDevice(): boolean {
  if (typeof window === 'undefined') return false
  const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false
  const fewCores = (navigator.hardwareConcurrency ?? 8) <= 4
  const smallScreen = window.innerWidth < 700
  return (coarsePointer && smallScreen) || fewCores
}
