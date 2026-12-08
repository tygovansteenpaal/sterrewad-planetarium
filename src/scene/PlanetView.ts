import {
  AdditiveBlending, BackSide, Color, DoubleSide, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  RingGeometry, SphereGeometry, Texture,
} from 'three'
import type { Planet } from '../data/planets'
import { paintPlanet } from './planetTexture'

/** One sphere that changes its look to the planet currently in view. */
export class PlanetView {
  readonly group = new Group()
  private readonly sphere: Mesh<SphereGeometry, MeshStandardMaterial>
  private readonly halo: Mesh<SphereGeometry, MeshBasicMaterial>
  private readonly rings: Mesh<RingGeometry, MeshBasicMaterial>
  private readonly textures = new Map<string, Texture>()
  private targetX = 0
  private targetScale = 0
  private pending?: Planet
  private readonly planets: Planet[]

  constructor(planets: Planet[]) {
    this.planets = planets
    this.sphere = new Mesh(new SphereGeometry(10, 96, 64), new MeshStandardMaterial({ roughness: 0.9, metalness: 0 }))
    this.halo = new Mesh(
      new SphereGeometry(11.6, 64, 48),
      new MeshBasicMaterial({ transparent: true, opacity: 0.08, side: BackSide, blending: AdditiveBlending, depthWrite: false }),
    )
    this.rings = new Mesh(
      new RingGeometry(13, 22, 128),
      new MeshBasicMaterial({ color: 0xe8d8b0, transparent: true, opacity: 0.55, side: DoubleSide }),
    )
    this.rings.rotation.x = -Math.PI / 2.6
    this.group.add(this.halo, this.sphere, this.rings)
    this.group.rotation.z = 0.25
    this.group.scale.setScalar(0)
    planets.forEach((p, i) => this.textures.set(p.name, paintPlanet(p, i * 97)))
  }

  /** Show a planet on the left or right; null hides the sphere. */
  show(index: number | null) {
    if (index === null) {
      this.pending = undefined
      this.targetScale = 0
      return
    }
    this.pending = this.planets[index]
    this.targetX = innerWidth < 760 ? 0 : index % 2 === 0 ? 17 : -17
    this.targetScale = 0
  }

  update(dt: number) {
    const s = this.group.scale.x
    // Swap the look once the old planet has shrunk away, then grow back.
    if (this.pending && s < 0.05) {
      const p = this.pending
      this.sphere.material.map = this.textures.get(p.name)!
      this.sphere.material.needsUpdate = true
      this.halo.material.color = new Color(p.glow)
      this.rings.visible = !!p.rings
      this.group.position.x = this.targetX
      // On phones the planet sits above the text instead of beside it.
      this.group.position.y = innerWidth < 760 ? 16 : 0
      this.targetScale = 1
      this.pending = undefined
    }
    const k = 1 - Math.pow(0.002, dt)
    this.group.scale.setScalar(s + (this.targetScale - s) * k)
    this.sphere.rotation.y += dt * 0.15
  }
}
