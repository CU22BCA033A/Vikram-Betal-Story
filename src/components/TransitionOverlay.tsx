import { motion } from 'motion/react'
import { useStore } from '../store/useStore'
import { getStory } from '../data/stories'

export function TransitionOverlay() {
  const pendingStory = useStore((s) => s.pendingStory)
  if (!pendingStory) return null
  const story = getStory(pendingStory)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingBottom: '3rem',
        zIndex: 10,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ letterSpacing: '0.3em', fontSize: '0.75rem', textTransform: 'uppercase', opacity: 0.75, color: 'var(--gold)' }}>
          journeying toward
        </div>
        <div className="display-font glow-text" style={{ fontSize: 'clamp(1.6rem, 5vw, 2.8rem)', marginTop: '0.3rem' }}>
          {story.title}
        </div>
      </div>
    </motion.div>
  )
}
