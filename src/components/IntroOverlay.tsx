import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useStore } from '../store/useStore'
import { INTRO_NARRATION } from '../data/stories'
import { NarrationOverlay } from './NarrationOverlay'
import { TopBar } from './TopBar'
import { soundManager } from '../audio/soundManager'

export function IntroOverlay() {
  const narrationIndex = useStore((s) => s.narrationIndex)
  const setNarrationIndex = useStore((s) => s.setNarrationIndex)
  const goToSelection = useStore((s) => s.goToSelection)
  const soundEnabled = useStore((s) => s.soundEnabled)

  useEffect(() => {
    if (soundEnabled) soundManager.playDrone('mystic')
    return () => soundManager.stopDrone()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isLast = narrationIndex === INTRO_NARRATION.length - 1

  return (
    <>
      <TopBar />

      <AnimatePresence>
        {narrationIndex === 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              top: '10%',
              left: 0,
              right: 0,
              textAlign: 'center',
              zIndex: 10,
            }}
          >
            <motion.h1
              className="glow-text"
              style={{ fontSize: 'clamp(2.6rem, 8vw, 5.5rem)' }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              Vikram &amp; Betal 🦇👑
            </motion.h1>
            <div
              style={{
                marginTop: '0.6rem',
                letterSpacing: '0.12em',
                fontSize: '1rem',
                fontWeight: 800,
                color: '#fff',
                textShadow: '0 2px 6px rgba(0,0,0,0.35)',
                textTransform: 'uppercase',
              }}
            >
              A Magical Storytelling Adventure
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <NarrationOverlay
        beats={INTRO_NARRATION}
        index={narrationIndex}
        onNext={() => setNarrationIndex(Math.min(narrationIndex + 1, INTRO_NARRATION.length - 1))}
        onPrev={() => setNarrationIndex(Math.max(narrationIndex - 1, 0))}
        onFinish={goToSelection}
        finishLabel={isLast ? 'Pick a Story! 📖' : 'Next ➜'}
      />
    </>
  )
}
