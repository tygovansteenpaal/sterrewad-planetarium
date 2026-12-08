import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, PointsMaterial } from 'three'

const COUNT = 2400
const DEPTH = 600

/** Points that fly towards the camera; the speed follows how fast the visitor scrolls. */
export class Starfield {
  readonly points: Points
  private readonly positions: Float32Array
  speed = 0.4

  constructor() {
    this.positions = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) this.reset(i, Math.random() * -DEPTH)

    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(this.positions, 3))
    const material = new PointsMaterial({ color: 0xffffff, size: 0.9, sizeAttenuation: true, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false })
    this.points = new Points(geometry, material)
  }

  private reset(i: number, z = -DEPTH) {
    // Spread in a wide tube so the centre stays readable.
    const angle = Math.random() * Math.PI * 2
    const radius = 30 + Math.random() * 260
    this.positions[i * 3] = Math.cos(angle) * radius
    this.positions[i * 3 + 1] = Math.sin(angle) * radius
    this.positions[i * 3 + 2] = z
  }

  update(dt: number) {
    const step = this.speed * dt * 60
    for (let i = 0; i < COUNT; i++) {
      this.positions[i * 3 + 2] += step
      if (this.positions[i * 3 + 2] > 20) this.reset(i)
    }
    this.points.geometry.attributes.position.needsUpdate = true
  }
}
