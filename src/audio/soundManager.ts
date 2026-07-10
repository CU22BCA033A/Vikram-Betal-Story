/**
 * Procedural ambient audio + SFX engine built entirely on the Web Audio API.
 * No external audio files are required — every drone, chime, and whoosh is synthesized.
 */

type DroneHandle = {
  stop: (fadeSec?: number) => void
}

class SoundManager {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private enabled = true
  private currentDrone: DroneHandle | null = null

  private ensureCtx() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      this.ctx = new Ctx()
      this.master = this.ctx.createGain()
      this.master.gain.value = this.enabled ? 0.5 : 0
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') this.ctx.resume()
    return this.ctx
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime)
      this.master.gain.linearRampToValueAtTime(enabled ? 0.5 : 0, this.ctx.currentTime + 0.3)
    }
  }

  /** A short magical chime — used for hover / select UI feedback. */
  chime(freq = 660) {
    if (!this.enabled) return
    const ctx = this.ensureCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq
    gain.gain.value = 0
    osc.connect(gain)
    gain.connect(this.master!)
    const t = ctx.currentTime
    gain.gain.linearRampToValueAtTime(0.25, t + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.9)
    osc.start(t)
    osc.stop(t + 1)
  }

  /** A rising whoosh — used when the camera launches into a journey transition. */
  whoosh(durationSec = 2.5) {
    if (!this.enabled) return
    const ctx = this.ensureCtx()
    const bufferSize = ctx.sampleRate * durationSec
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1

    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 0.7
    const gain = ctx.createGain()
    gain.gain.value = 0

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(this.master!)

    const t = ctx.currentTime
    filter.frequency.setValueAtTime(150, t)
    filter.frequency.exponentialRampToValueAtTime(4000, t + durationSec * 0.7)
    filter.frequency.exponentialRampToValueAtTime(300, t + durationSec)
    gain.gain.linearRampToValueAtTime(0.35, t + durationSec * 0.15)
    gain.gain.linearRampToValueAtTime(0.0001, t + durationSec)
    noise.start(t)
    noise.stop(t + durationSec)
  }

  /**
   * Starts a looping ambient drone tuned to a theme. Stops any previous drone.
   * theme controls base frequency + filter character for distinct moods per world.
   */
  playDrone(theme: 'mystic' | 'palace' | 'forest' | 'garden' | 'temple' | 'desert' | 'treasury') {
    if (!this.enabled) {
      return
    }
    const ctx = this.ensureCtx()
    this.currentDrone?.stop(0.6)

    const presets: Record<string, { base: number; detune: number; filter: number; type: OscillatorType }> = {
      mystic: { base: 55, detune: 6, filter: 500, type: 'sine' },
      palace: { base: 73.4, detune: 4, filter: 700, type: 'triangle' },
      forest: { base: 65.4, detune: 10, filter: 350, type: 'sine' },
      garden: { base: 98, detune: 3, filter: 1200, type: 'sine' },
      temple: { base: 49, detune: 8, filter: 300, type: 'sawtooth' },
      desert: { base: 87.3, detune: 2, filter: 900, type: 'triangle' },
      treasury: { base: 110, detune: 5, filter: 1500, type: 'sine' },
    }
    const p = presets[theme] ?? presets.mystic

    const gain = ctx.createGain()
    gain.gain.value = 0
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = p.filter

    const oscA = ctx.createOscillator()
    oscA.type = p.type
    oscA.frequency.value = p.base
    const oscB = ctx.createOscillator()
    oscB.type = p.type
    oscB.frequency.value = p.base * 1.5
    oscB.detune.value = p.detune

    const lfo = ctx.createOscillator()
    lfo.frequency.value = 0.08
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = p.filter * 0.4
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)

    oscA.connect(filter)
    oscB.connect(filter)
    filter.connect(gain)
    gain.connect(this.master!)

    const t = ctx.currentTime
    gain.gain.linearRampToValueAtTime(0.18, t + 1.5)

    oscA.start(t)
    oscB.start(t)
    lfo.start(t)

    this.currentDrone = {
      stop: (fadeSec = 1) => {
        const now = ctx.currentTime
        gain.gain.cancelScheduledValues(now)
        gain.gain.setValueAtTime(gain.gain.value, now)
        gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec)
        oscA.stop(now + fadeSec + 0.1)
        oscB.stop(now + fadeSec + 0.1)
        lfo.stop(now + fadeSec + 0.1)
      },
    }
  }

  stopDrone(fadeSec = 1) {
    this.currentDrone?.stop(fadeSec)
    this.currentDrone = null
  }
}

export const soundManager = new SoundManager()
