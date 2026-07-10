import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { soundManager } from '../audio/soundManager'
import { narrator } from '../audio/narrator'
import { useStore } from '../store/useStore'

interface RiddleOverlayProps {
  question: string
  answer: string
  resolution: string
  onReturn: () => void
  accent?: string
  label?: string
  revealLabel?: string
  returnLabel?: string
}

export function RiddleOverlay({
  question,
  answer,
  resolution,
  onReturn,
  accent,
  label = "Betal's Riddle",
  revealLabel = 'Let Vikram Answer',
  returnLabel = 'Back to the Banyan Tree',
}: RiddleOverlayProps) {
  const [revealed, setRevealed] = useState(false)
  const voiceEnabled = useStore((s) => s.voiceEnabled)

  useEffect(() => {
    if (voiceEnabled) narrator.speak(question, 'dramatic')
    return () => narrator.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question, voiceEnabled])

  useEffect(() => {
    if (revealed && voiceEnabled) narrator.speak(`${answer}. ${resolution}`, 'resolve')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed, voiceEnabled])

  return (
    <div className="riddle-wrap" style={accent ? ({ '--accent': accent } as React.CSSProperties) : undefined}>
      <motion.div
        className="riddle-box"
        initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="riddle-label">{label}</div>
        <div className="riddle-question">{question}</div>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div key="ask" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="riddle-actions">
                <button
                  className="btn"
                  onClick={() => {
                    soundManager.chime(880)
                    setRevealed(true)
                  }}
                >
                  {revealLabel} 🪄
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="answer" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="riddle-answer">
                <strong style={{ color: 'var(--berry)' }}>{answer}</strong>
                <br />
                <br />
                {resolution}
              </div>
              <div className="riddle-actions">
                <button
                  className="btn"
                  onClick={() => {
                    soundManager.chime(500)
                    onReturn()
                  }}
                >
                  {returnLabel} 🌳
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
