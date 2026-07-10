import { useStore } from '../store/useStore'
import { getStory, type StoryId } from '../data/stories'
import { NarrationOverlay } from './NarrationOverlay'
import { RiddleOverlay } from './RiddleOverlay'
import { TopBar } from './TopBar'

export function StoryOverlay({ storyId }: { storyId: StoryId }) {
  const story = getStory(storyId)
  const narrationIndex = useStore((s) => s.narrationIndex)
  const setNarrationIndex = useStore((s) => s.setNarrationIndex)
  const returnToHub = useStore((s) => s.returnToHub)

  const showRiddle = narrationIndex >= story.narration.length

  return (
    <>
      <TopBar onBack={returnToHub} backLabel="Back to the Banyan Tree" />
      {!showRiddle ? (
        <NarrationOverlay
          beats={story.narration}
          index={narrationIndex}
          onNext={() => setNarrationIndex(Math.min(narrationIndex + 1, story.narration.length))}
          onPrev={() => setNarrationIndex(Math.max(narrationIndex - 1, 0))}
          onFinish={() => setNarrationIndex(story.narration.length)}
          finishLabel={story.riddle.finishLabel ?? "Hear Betal's Riddle"}
          accent={story.color}
        />
      ) : (
        <RiddleOverlay
          question={story.riddle.question}
          answer={story.riddle.answer}
          resolution={story.riddle.resolution}
          onReturn={returnToHub}
          accent={story.color}
          label={story.riddle.label}
          revealLabel={story.riddle.revealLabel}
          returnLabel={story.riddle.returnLabel}
        />
      )}
    </>
  )
}
