import { create } from 'zustand'
import type { StoryId } from '../data/stories'

export type SceneName = 'intro' | 'selection' | 'transition' | 'story'

interface AppState {
  scene: SceneName
  activeStory: StoryId | null
  pendingStory: StoryId | null
  narrationIndex: number
  soundEnabled: boolean
  voiceEnabled: boolean
  goToSelection: () => void
  beginJourney: (storyId: StoryId) => void
  arriveAtStory: () => void
  returnToHub: () => void
  restartIntro: () => void
  setNarrationIndex: (i: number) => void
  toggleSound: () => void
  toggleVoice: () => void
}

export const useStore = create<AppState>((set) => ({
  scene: 'intro',
  activeStory: null,
  pendingStory: null,
  narrationIndex: 0,
  soundEnabled: true,
  voiceEnabled: false,

  goToSelection: () => set({ scene: 'selection', activeStory: null, narrationIndex: 0 }),

  beginJourney: (storyId) =>
    set({ scene: 'transition', pendingStory: storyId, narrationIndex: 0 }),

  arriveAtStory: () =>
    set((s) => ({ scene: 'story', activeStory: s.pendingStory, pendingStory: null, narrationIndex: 0 })),

  returnToHub: () => set({ scene: 'selection', activeStory: null, narrationIndex: 0 }),

  restartIntro: () => set({ scene: 'intro', activeStory: null, narrationIndex: 0 }),

  setNarrationIndex: (i) => set({ narrationIndex: i }),

  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  toggleVoice: () => set((s) => ({ voiceEnabled: !s.voiceEnabled })),
}))
