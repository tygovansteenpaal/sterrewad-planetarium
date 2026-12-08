import './style.css'
import { planets } from './data/planets'
import { repo, shows } from './data/shows'
import { Scene } from './scene/Scene'
import { setupAudio } from './ui/audio'
import { renderPlanets, watchPlanets } from './ui/planets'
import { reveal } from './ui/reveal'

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T

const scene = new Scene($<HTMLCanvasElement>('sky'), planets)

const planetRoot = $('planets')
renderPlanets(planetRoot, planets)
watchPlanets(planetRoot, (i) => scene.planet.show(i))

$('show-list').innerHTML = shows
  .map((s) => `<li class="fade"><time>${s.time}</time><div><b>${s.title}</b><p>${s.about}</p></div><span>${s.length}</span></li>`)
  .join('')
$<HTMLAnchorElement>('repo').href = repo

// Warp speed follows scroll velocity, shown as a fraction of light speed for fun.
const speedLabel = $('speed')
let lastY = scrollY
let velocity = 0
setInterval(() => {
  velocity += (Math.abs(scrollY - lastY) - velocity) * 0.3
  lastY = scrollY
  scene.stars.speed = 0.4 + Math.min(velocity, 400) / 18
  speedLabel.textContent = `WARP ${(scene.stars.speed / 22.6).toFixed(2)} C`
}, 50)

// The aurora photo fades in once you leave the hero.
const aurora = $('aurora')
addEventListener('scroll', () => {
  aurora.style.opacity = String(Math.min(0.5, Math.max(0, (scrollY - innerHeight * 0.3) / innerHeight) * 0.5))
}, { passive: true })

setupAudio($<HTMLButtonElement>('sound'))
reveal('.fade')

$('start').addEventListener('click', () => planetRoot.scrollIntoView({ behavior: 'smooth' }))
