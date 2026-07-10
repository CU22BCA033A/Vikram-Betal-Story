import { lazy, type ComponentType } from 'react'
import type { EnvironmentId, StoryId } from '../../data/stories'

export interface KitSceneProps {
  storyId: StoryId
}

const loaders: Record<EnvironmentId, () => Promise<{ default: ComponentType<KitSceneProps> }>> = {
  'royal-court': () => import('./RoyalCourtScene').then((m) => ({ default: m.RoyalCourtScene })),
  forest: () => import('./EnchantedForestScene').then((m) => ({ default: m.EnchantedForestScene })),
  garden: () => import('./MagicGardenScene').then((m) => ({ default: m.MagicGardenScene })),
  temple: () => import('./TempleShrineScene').then((m) => ({ default: m.TempleShrineScene })),
  desert: () => import('./DesertKingdomScene').then((m) => ({ default: m.DesertKingdomScene })),
  treasury: () => import('./TreasuryVaultScene').then((m) => ({ default: m.TreasuryVaultScene })),
  river: () => import('./RiverVillageScene').then((m) => ({ default: m.RiverVillageScene })),
  mountain: () => import('./MountainPathScene').then((m) => ({ default: m.MountainPathScene })),
  'night-spirits': () => import('./NightSpiritsScene').then((m) => ({ default: m.NightSpiritsScene })),
  'yogi-cave': () => import('./YogiCaveScene').then((m) => ({ default: m.YogiCaveScene })),
}

export const KIT_SCENES: Record<EnvironmentId, ComponentType<KitSceneProps>> = Object.fromEntries(
  (Object.keys(loaders) as EnvironmentId[]).map((id) => [id, lazy(loaders[id])]),
) as unknown as Record<EnvironmentId, ComponentType<KitSceneProps>>

/** Kicks off the dynamic import as soon as a portal is hovered/selected, so the
 * module cache is warm by the time the cinematic transition finishes. */
export function preloadKit(env: EnvironmentId) {
  loaders[env]().catch(() => {})
}
