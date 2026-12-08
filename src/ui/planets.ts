import type { Planet } from '../data/planets'

/** Builds one full screen section per planet; the 3D planet sits on the opposite side of the text. */
export function renderPlanets(root: HTMLElement, planets: Planet[]) {
  root.innerHTML = planets
    .map(
      (p, i) => `
      <section class="planet ${i % 2 === 0 ? 'left' : 'right'}" data-index="${i}" id="${p.name.toLowerCase()}">
        <div class="copy">
          <small>PLANET 0${i + 1} / ${p.type.toUpperCase()}</small>
          <h2>${p.name}</h2>
          <p>${p.fact}</p>
          <dl>
            <div><dt>Diameter</dt><dd>${p.diameter}</dd></div>
            <div><dt>From the Sun</dt><dd>${p.distance}</dd></div>
            <div><dt>One rotation</dt><dd>${p.rotation}</dd></div>
            <div><dt>One year</dt><dd>${p.year}</dd></div>
          </dl>
        </div>
      </section>`,
    )
    .join('')
}

/** Calls back with the index of the planet section in the middle of the screen, or null. */
export function watchPlanets(root: HTMLElement, onChange: (index: number | null) => void) {
  let current: number | null = null
  const sections = [...root.querySelectorAll<HTMLElement>('.planet')]
  const check = () => {
    const mid = innerHeight / 2
    const hit = sections.find((s) => {
      const r = s.getBoundingClientRect()
      return r.top < mid && r.bottom > mid
    })
    const next = hit ? Number(hit.dataset.index) : null
    sections.forEach((s) => s.classList.toggle('in', s === hit))
    if (next !== current) {
      current = next
      onChange(next)
    }
  }
  addEventListener('scroll', check, { passive: true })
  check()
}
