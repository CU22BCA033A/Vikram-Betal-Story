import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { NarrationBeat } from '../data/stories'
import { soundManager } from '../audio/soundManager'
import { narrator } from '../audio/narrator'
import { useStore } from '../store/useStore'

interface NarrationOverlayProps {
  beats: NarrationBeat[]
  index: number
  onNext: () => void
  onPrev: () => void
  onFinish: () => void
  finishLabel?: string
  accent?: string
}

export function NarrationOverlay({ beats, index, onNext, onPrev, onFinish, finishLabel = 'Continue', accent }: NarrationOverlayProps) {
  const beat = beats[index]
  const isLast = index === beats.length - 1
  const voiceEnabled = useStore((s) => s.voiceEnabled)

  useEffect(() => {
    if (voiceEnabled) narrator.speak(beat.text, beat.mood)
    return () => narrator.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [beat.text, voiceEnabled])

  return (
    <div className="narration-wrap" style={accent ? ({ '--accent': accent } as React.CSSProperties) : undefined}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="narration-box"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.97 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {beat.kicker && <div className="narration-kicker">{beat.kicker}</div>}
          <div className="narration-text">{beat.text}</div>

          <div className="narration-controls">
            <div className="narration-dots">
              {beats.map((_, i) => (
                <span key={i} className={`narration-dot${i === index ? ' active' : ''}`} />
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                className="btn ghost"
                onClick={() => {
                  soundManager.chime(420)
                  onPrev()
                }}
                disabled={index === 0}
              >
                ⬅ Back
              </button>
              {isLast ? (
                <button
                  className="btn"
                  onClick={() => {
                    soundManager.chime(880)
                    onFinish()
                  }}
                >
                  {finishLabel}
                </button>
              ) : (
                <button
                  className="btn"
                  onClick={() => {
                    soundManager.chime(660)
                    onNext()
                  }}
                >
                  Next ➜
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
