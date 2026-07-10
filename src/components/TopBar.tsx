import { useStore } from '../store/useStore'
import { soundManager } from '../audio/soundManager'
import { narrator } from '../audio/narrator'

interface TopBarProps {
  onBack?: () => void
  backLabel?: string
}

export function TopBar({ onBack, backLabel = 'Back' }: TopBarProps) {
  const soundEnabled = useStore((s) => s.soundEnabled)
  const toggleSound = useStore((s) => s.toggleSound)
  const voiceEnabled = useStore((s) => s.voiceEnabled)
  const toggleVoice = useStore((s) => s.toggleVoice)

  return (
    <div className="topbar">
      <div>
        {onBack && (
          <button
            className="icon-btn"
            onClick={() => {
              soundManager.chime(420)
              narrator.stop()
              onBack()
            }}
            title={backLabel}
            aria-label={backLabel}
          >
            ←
          </button>
        )}
      </div>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        {narrator.supported && (
          <button
            className="icon-btn"
            onClick={() => {
              soundManager.chime(600)
              toggleVoice()
              narrator.setEnabled(!voiceEnabled)
            }}
            title={voiceEnabled ? 'Turn off story narration' : 'Read story aloud'}
            aria-label={voiceEnabled ? 'Turn off story narration' : 'Read story aloud'}
          >
            {voiceEnabled ? '🗣️' : '💬'}
          </button>
        )}
        <button
          className="icon-btn"
          onClick={() => {
            toggleSound()
            soundManager.setEnabled(!soundEnabled)
          }}
          title={soundEnabled ? 'Mute' : 'Unmute'}
          aria-label={soundEnabled ? 'Mute' : 'Unmute'}
        >
          {soundEnabled ? '🔊' : '🔈'}
        </button>
      </div>
    </div>
  )
}
