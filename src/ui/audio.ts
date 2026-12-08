/** A soft generated drone, so the page needs no audio files. Starts only after a click. */
export function setupAudio(button: HTMLButtonElement) {
  let ctx: AudioContext | undefined
  let gain: GainNode | undefined

  button.addEventListener('click', () => {
    if (!ctx) {
      ctx = new AudioContext()
      gain = ctx.createGain()
      gain.gain.value = 0
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = 600
      ;[55, 82.5, 110, 164.8].forEach((f, i) => {
        const osc = ctx!.createOscillator()
        osc.type = i % 2 ? 'triangle' : 'sine'
        osc.frequency.value = f
        osc.detune.value = (i - 1.5) * 6
        osc.connect(filter)
        osc.start()
      })
      filter.connect(gain).connect(ctx.destination)
    }
    const on = !button.classList.contains('on')
    button.classList.toggle('on', on)
    button.setAttribute('aria-pressed', String(on))
    gain!.gain.setTargetAtTime(on ? 0.08 : 0, ctx.currentTime, 0.6)
  })
}
