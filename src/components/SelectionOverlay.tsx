import { motion } from 'motion/react'
import { useStore } from '../store/useStore'
import { TopBar } from './TopBar'

export function SelectionOverlay() {
  const restartIntro = useStore((s) => s.restartIntro)

  return (
    <>
      <TopBar onBack={restartIntro} backLabel="Return to the beginning" />

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        style={{
          position: 'absolute',
          top: '8%',
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <h2 className="glow-text" style={{ fontSize: 'clamp(1.5rem, 4vw, 2.6rem)' }}>
          Which story would you like to read? 🌟
        </h2>
        <div
          style={{
            marginTop: '0.5rem',
            fontSize: '1rem',
            fontWeight: 700,
            color: '#fff',
            textShadow: '0 2px 6px rgba(0,0,0,0.35)',
          }}
        >
          Tap a glowing portal to begin your adventure!
        </div>
      </motion.div>
    </>
  )
}
