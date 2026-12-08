import { CanvasTexture, SRGBColorSpace } from 'three'
import type { Planet } from '../data/planets'

/** Seeded random so every planet looks the same on every visit. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

/** Paints an equirectangular texture: soft bands for giants, craters and patches for rocky planets. */
export function paintPlanet(planet: Planet, seed: number): CanvasTexture {
  const w = 1024
  const h = 512
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')!
  const rand = random(seed + 1)
  const [base, ...details] = planet.palette

  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  if (planet.banded) {
    for (let y = 0; y < h; ) {
      const band = 6 + rand() * 38
      ctx.fillStyle = details[Math.floor(rand() * details.length)]
      ctx.globalAlpha = 0.35 + rand() * 0.5
      ctx.fillRect(0, y, w, band)
      y += band
    }
    ctx.globalAlpha = 0.25
    ctx.filter = 'blur(6px)'
    ctx.drawImage(canvas, 0, 0)
    ctx.filter = 'none'
    if (planet.name === 'Jupiter') {
      ctx.globalAlpha = 0.85
      ctx.fillStyle = '#b5523b'
      ctx.beginPath()
      ctx.ellipse(w * 0.62, h * 0.64, 46, 22, 0, 0, Math.PI * 2)
      ctx.fill()
    }
  } else {
    for (let i = 0; i < 900; i++) {
      const r = rand() * (planet.name === 'Earth' ? 70 : 26) + 2
      ctx.globalAlpha = planet.name === 'Earth' ? 0.55 : 0.18 + rand() * 0.3
      ctx.fillStyle = details[Math.floor(rand() * details.length)]
      ctx.beginPath()
      ctx.arc(rand() * w, rand() * h, r, 0, Math.PI * 2)
      ctx.fill()
    }
    if (planet.name === 'Earth' || planet.name === 'Mars') {
      ctx.globalAlpha = 0.9
      ctx.fillStyle = '#f3f6f8'
      ctx.fillRect(0, 0, w, h * 0.06)
      ctx.fillRect(0, h * 0.94, w, h * 0.06)
    }
  }

  ctx.globalAlpha = 1
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}
