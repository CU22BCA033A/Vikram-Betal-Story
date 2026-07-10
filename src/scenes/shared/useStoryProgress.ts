import { useStore } from '../../store/useStore'
import { getStory, type StoryId } from '../../data/stories'

/**
 * Lets a 3D story scene (rendered inside the persistent Canvas) react to the
 * same narration progress as the HTML overlay (rendered outside the Canvas),
 * without prop drilling across the Canvas boundary — both sides read the
 * shared zustand store.
 */
export function useStoryProgress(storyId: StoryId) {
  const narrationIndex = useStore((s) => s.narrationIndex)
  const story = getStory(storyId)
  const total = story.narration.length
  const showRiddle = narrationIndex >= total
  const clampedIndex = Math.min(narrationIndex, total - 1)
  const progress = total > 1 ? clampedIndex / (total - 1) : 1
  const mood = story.narration[clampedIndex]?.mood ?? 'calm'

  return { story, narrationIndex: clampedIndex, showRiddle, progress, mood }
}
