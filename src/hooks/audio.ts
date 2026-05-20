class AudioEngine {
  private ctx: AudioContext | null = null
  private oscs: OscillatorNode[] = []
  private filter: BiquadFilterNode | null = null
  private mainGain: GainNode | null = null
  private delayNode: DelayNode | null = null
  private delayGain: GainNode | null = null
  private lfo: OscillatorNode | null = null
  private isMuted: boolean = true
  private chimeTimeout: any = null

  init() {
    if (this.ctx) return
    const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext
    if (!AudioContextClass) return
    this.ctx = new AudioContextClass()
  }

  toggleAmbient(force?: boolean) {
    this.init()
    if (!this.ctx) return

    const nextMuted = force !== undefined ? !force : !this.isMuted
    this.isMuted = nextMuted

    if (this.isMuted) {
      this.stopAmbient()
    } else {
      this.startAmbient()
    }
    return !this.isMuted
  }

  private startAmbient() {
    if (!this.ctx) return
    if (this.ctx.state === 'suspended') {
      this.ctx.resume()
    }

    try {
      this.stopAmbient()

      // 1. Create elegant Lowpass Filter with gentle cutoff for absolute clarity and airiness
      this.filter = this.ctx.createBiquadFilter()
      this.filter.type = 'lowpass'
      this.filter.frequency.value = 850 // Higher cutoff so we hear the warm mid-harmonics
      this.filter.Q.value = 1.0 // Very smooth, natural roll-off

      // 2. Wide Spacious Stereo-Echo Delay Network
      this.delayNode = this.ctx.createDelay(2.0)
      this.delayGain = this.ctx.createGain()
      
      // Delay time of 1.0s for massive acoustic space
      this.delayNode.delayTime.value = 1.0
      // Feedback gain of 0.45 for elegant repeating decays
      this.delayGain.gain.value = 0.45

      // Main Gain Node
      this.mainGain = this.ctx.createGain()
      this.mainGain.gain.setValueAtTime(0, this.ctx.currentTime)
      this.mainGain.gain.linearRampToValueAtTime(0.035, this.ctx.currentTime + 3.0) // Extremely quiet luxury whisper

      // 3. Luxurious C-major 9th Ambient Chord Voicing (Comfortable warm mid-range)
      // C3 (130.81 Hz)
      // G3 (196.00 Hz)
      // E4 (329.63 Hz)
      // B4 (493.88 Hz)
      // D5 (587.33 Hz)
      const chordFrequencies = [130.81, 196.00, 329.63, 493.88, 587.33]
      const oscGains = [0.05, 0.04, 0.03, 0.03, 0.02]

      this.oscs = []
      chordFrequencies.forEach((freq, idx) => {
        if (!this.ctx || !this.filter) return
        const osc = this.ctx.createOscillator()
        const oscGain = this.ctx.createGain()

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
        
        // Detune slightly for lush chorusing/ensemble effect (+/- 5 cents)
        osc.detune.setValueAtTime((Math.random() - 0.5) * 10, this.ctx.currentTime)

        // Set static volume for individual notes in chord
        oscGain.gain.setValueAtTime(oscGains[idx], this.ctx.currentTime)

        // Route: Osc -> individual Gain -> main Filter
        osc.connect(oscGain)
        oscGain.connect(this.filter)

        osc.start()
        this.oscs.push(osc)
      })

      // 4. Slow Breathing LFO (sweeps filter cutoff organically)
      this.lfo = this.ctx.createOscillator()
      this.lfo.type = 'sine'
      this.lfo.frequency.value = 0.03 // Slowly breathes every 33 seconds
      
      const lfoGain = this.ctx.createGain()
      lfoGain.gain.value = 150 // Modulates between 700Hz and 1000Hz

      this.lfo.connect(lfoGain)
      lfoGain.connect(this.filter.frequency)
      this.lfo.start()

      // 5. Connect spacious Feedback Delay Loop
      this.filter.connect(this.mainGain)
      
      this.filter.connect(this.delayNode)
      this.delayNode.connect(this.delayGain)
      this.delayGain.connect(this.delayNode) // Loop feedback back
      this.delayGain.connect(this.mainGain) // Send delay outputs to main gain

      this.mainGain.connect(this.ctx.destination)

      // 6. Start Generative Crystalline Bell Chimes Loop
      this.triggerNextChime()
    } catch (e) {
      console.warn("Failed to start procedural audio drone", e)
    }
  }

  private triggerNextChime() {
    if (this.isMuted || !this.ctx || !this.filter) return

    // Schedule next chime in 4 to 8 seconds
    const delay = 4000 + Math.random() * 4000
    this.chimeTimeout = setTimeout(() => {
      this.playGenerativeChime()
      this.triggerNextChime()
    }, delay)
  }

  private playGenerativeChime() {
    if (!this.ctx || !this.filter || this.isMuted) return

    try {
      // Luxury Pentatonic Bell Scale: C5, E5, G5, A5, C6, E6
      const scale = [523.25, 659.25, 783.99, 880.00, 1046.50, 1318.51]
      const freq = scale[Math.floor(Math.random() * scale.length)]
      const now = this.ctx.currentTime

      // Main chime oscillator (sine)
      const chimeOsc = this.ctx.createOscillator()
      const chimeGain = this.ctx.createGain()
      chimeOsc.type = 'sine'
      chimeOsc.frequency.setValueAtTime(freq, now)

      // Crystalline overtone harmonic oscillator (sine) to model real physical metal/crystal bar bells
      const harmonicOsc = this.ctx.createOscillator()
      const harmonicGain = this.ctx.createGain()
      harmonicOsc.type = 'sine'
      harmonicOsc.frequency.setValueAtTime(freq * 1.5, now) // Perfect fifth harmonic

      // Gain envelopes
      chimeGain.gain.setValueAtTime(0, now)
      chimeGain.gain.linearRampToValueAtTime(0.006, now + 0.05) // Soft strike attack
      chimeGain.gain.exponentialRampToValueAtTime(0.00001, now + 4.5) // Elegant slow decay

      harmonicGain.gain.setValueAtTime(0, now)
      harmonicGain.gain.linearRampToValueAtTime(0.002, now + 0.03) // Fast strike attack
      harmonicGain.gain.exponentialRampToValueAtTime(0.00001, now + 2.0) // Quicker harmonic decay (damped)

      // Connect and start
      chimeOsc.connect(chimeGain)
      chimeGain.connect(this.filter) // Feed into filter & delay loop for gorgeous spatial tails!

      harmonicOsc.connect(harmonicGain)
      harmonicGain.connect(this.filter)

      chimeOsc.start(now)
      harmonicOsc.start(now)

      chimeOsc.stop(now + 5.0)
      harmonicOsc.stop(now + 5.0)
    } catch (e) {}
  }

  private stopAmbient() {
    try {
      if (this.chimeTimeout) {
        clearTimeout(this.chimeTimeout)
        this.chimeTimeout = null
      }

      this.oscs.forEach((osc) => {
        try {
          osc.stop()
          osc.disconnect()
        } catch (e) {}
      })
      this.oscs = []

      if (this.lfo) {
        this.lfo.stop()
        this.lfo.disconnect()
        this.lfo = null
      }
      if (this.mainGain) {
        this.mainGain.disconnect()
        this.mainGain = null
      }
      if (this.filter) {
        this.filter.disconnect()
        this.filter = null
      }
      if (this.delayNode) {
        this.delayNode.disconnect()
        this.delayNode = null
      }
      if (this.delayGain) {
        this.delayGain.disconnect()
        this.delayGain = null
      }
    } catch (e) {}
  }

  playClick() {
    this.init()
    if (!this.ctx || this.isMuted) return
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    try {
      // High-end, organic crystal click/drop
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      // Quick glassy tone sweep from 1500Hz down to 800Hz
      osc.frequency.setValueAtTime(1500, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.01)

      gain.gain.setValueAtTime(0.002, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.01)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + 0.012)
    } catch (e) {}
  }

  playSnap() {
    this.init()
    if (!this.ctx || this.isMuted) return
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }

    try {
      // Tactile warm wood/leather button snap
      const osc = this.ctx.createOscillator()
      const filter = this.ctx.createBiquadFilter()
      const gain = this.ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(350, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(70, this.ctx.currentTime + 0.025)

      filter.type = 'lowpass'
      filter.frequency.value = 400

      gain.gain.setValueAtTime(0.003, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.025)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + 0.03)
    } catch (e) {}
  }

  getMuteState() {
    return this.isMuted
  }
}

export const audio = new AudioEngine()
