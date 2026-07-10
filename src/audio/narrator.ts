import type { NarrationBeat } from '../data/stories'

/**
 * Reads story text aloud using the browser's built-in speech synthesis —
 * no API keys or external services required. Rate/pitch/volume are tuned per
 * narration "mood" so the voice leans calmer, more excited, or more dramatic
 * to loosely match the story's emotional beat.
 */
class Narrator {
  private enabled = false
  private voice: SpeechSynthesisVoice | null = null

  constructor() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    const pickVoice = () => {
      const voices = window.speechSynthesis.getVoices()
      if (!voices.length) return
      this.voice =
        voices.find((v) => /en-GB|en-IN|en-AU/i.test(v.lang) && /female|woman/i.test(v.name)) ??
        voices.find((v) => /en-GB|en-IN|en-AU/i.test(v.lang)) ??
        voices.find((v) => v.lang.startsWith('en')) ??
        voices[0]
    }
    pickVoice()
    window.speechSynthesis.onvoiceschanged = pickVoice
  }

  get supported() {
    return typeof window !== 'undefined' && !!window.speechSynthesis
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) this.stop()
  }

  private moodParams(mood?: NarrationBeat['mood']) {
    switch (mood) {
      case 'rising':
        return { rate: 1.02, pitch: 1.12 }
      case 'dramatic':
        return { rate: 0.88, pitch: 0.92 }
      case 'resolve':
        return { rate: 0.95, pitch: 1.05 }
      case 'calm':
      default:
        return { rate: 0.98, pitch: 1.0 }
    }
  }

  speak(text: string, mood?: NarrationBeat['mood']) {
    if (!this.enabled || !this.supported) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const { rate, pitch } = this.moodParams(mood)
    utterance.rate = rate
    utterance.pitch = pitch
    utterance.volume = 0.9
    if (this.voice) utterance.voice = this.voice
    window.speechSynthesis.speak(utterance)
  }

  stop() {
    if (this.supported) window.speechSynthesis.cancel()
  }
}

export const narrator = new Narrator()
