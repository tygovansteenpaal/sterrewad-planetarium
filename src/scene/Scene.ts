import { AmbientLight, Clock, DirectionalLight, PerspectiveCamera, Scene as ThreeScene, WebGLRenderer } from 'three'
import type { Planet } from '../data/planets'
import { PlanetView } from './PlanetView'
import { Starfield } from './Starfield'

/** Background scene: warp starfield plus the planet that is in view. */
export class Scene {
  readonly stars = new Starfield()
  readonly planet: PlanetView
  private readonly renderer: WebGLRenderer
  private readonly camera = new PerspectiveCamera(60, 1, 0.1, 1000)
  private readonly scene = new ThreeScene()
  private readonly clock = new Clock()
  private mouseX = 0
  private mouseY = 0

  constructor(canvas: HTMLCanvasElement, planets: Planet[]) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.camera.position.z = 40

    const sun = new DirectionalLight(0xffffff, 3.2)
    sun.position.set(-30, 20, 30)
    this.scene.add(new AmbientLight(0xffffff, 0.18), sun, this.stars.points)

    this.planet = new PlanetView(planets)
    this.scene.add(this.planet.group)

    addEventListener('resize', () => this.resize())
    addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX / innerWidth - 0.5
      this.mouseY = e.clientY / innerHeight - 0.5
    })
    this.resize()
    this.renderer.setAnimationLoop(() => this.frame())
  }

  private resize() {
    this.renderer.setSize(innerWidth, innerHeight, false)
    this.camera.aspect = innerWidth / innerHeight
    // Pull back on narrow screens so the planet fits.
    this.camera.position.z = innerWidth < 760 ? 80 : innerWidth < 1200 ? 60 : 48
    this.camera.updateProjectionMatrix()
  }

  private frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05)
    this.camera.position.x += (this.mouseX * 6 - this.camera.position.x) * 0.04
    this.camera.position.y += (-this.mouseY * 4 - this.camera.position.y) * 0.04
    this.camera.lookAt(0, 0, 0)
    this.stars.update(dt)
    this.planet.update(dt)
    this.renderer.render(this.scene, this.camera)
  }
}
