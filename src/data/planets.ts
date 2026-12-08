// Planet figures from the NASA planetary fact sheet (rounded).

export interface Planet {
  name: string
  type: string
  diameter: string
  distance: string
  rotation: string
  year: string
  fact: string
  /** Colours used to paint the procedural texture, from base to detail. */
  palette: string[]
  banded: boolean
  rings?: boolean
  glow: string
}

export const planets: Planet[] = [
  {
    name: 'Mercury', type: 'Rocky planet', diameter: '4,879 km', distance: '57.9 million km',
    rotation: '58.6 days', year: '88 days', banded: false, glow: '#b9a99a',
    palette: ['#6f6a66', '#8c857f', '#a59d96', '#4f4b48'],
    fact: 'The smallest planet and the closest to the Sun. A year there is shorter than two of its own days.',
  },
  {
    name: 'Venus', type: 'Rocky planet', diameter: '12,104 km', distance: '108.2 million km',
    rotation: '243 days', year: '225 days', banded: true, glow: '#f3d28c',
    palette: ['#d9b26f', '#e8c98d', '#c99a52', '#f1dcae'],
    fact: 'The hottest planet, wrapped in thick clouds. It spins backwards, so the Sun rises in the west.',
  },
  {
    name: 'Earth', type: 'Rocky planet', diameter: '12,756 km', distance: '149.6 million km',
    rotation: '23.9 hours', year: '365.25 days', banded: false, glow: '#7fc3ff',
    palette: ['#1d4f91', '#2f6fb8', '#3f8a4a', '#e9eef2'],
    fact: 'The only place we know of with liquid water on the surface and life on it.',
  },
  {
    name: 'Mars', type: 'Rocky planet', diameter: '6,792 km', distance: '227.9 million km',
    rotation: '24.6 hours', year: '687 days', banded: false, glow: '#ff8a5c',
    palette: ['#a5452a', '#c25b35', '#8a3a24', '#d98457'],
    fact: 'Home to Olympus Mons, the tallest volcano in the solar system.',
  },
  {
    name: 'Jupiter', type: 'Gas giant', diameter: '142,984 km', distance: '778.5 million km',
    rotation: '9.9 hours', year: '11.9 years', banded: true, glow: '#f0c08e',
    palette: ['#c99b6d', '#e9d2b0', '#a8724a', '#f4e6cf'],
    fact: 'The largest planet. Its Great Red Spot is a storm wider than Earth.',
  },
  {
    name: 'Saturn', type: 'Gas giant', diameter: '120,536 km', distance: '1,432 million km',
    rotation: '10.7 hours', year: '29.4 years', banded: true, rings: true, glow: '#f2dfa8',
    palette: ['#d8bd85', '#eadbb0', '#c2a26a', '#f3e8c8'],
    fact: 'Its rings are made of ice and rock and are hundreds of thousands of kilometres wide.',
  },
  {
    name: 'Uranus', type: 'Ice giant', diameter: '51,118 km', distance: '2,867 million km',
    rotation: '17.2 hours', year: '84 years', banded: true, glow: '#9fe6ec',
    palette: ['#8fd3da', '#a9e3e8', '#7cc2ca', '#c4eef1'],
    fact: 'It rolls around the Sun on its side, tilted by almost 98 degrees.',
  },
  {
    name: 'Neptune', type: 'Ice giant', diameter: '49,528 km', distance: '4,515 million km',
    rotation: '16.1 hours', year: '164.8 years', banded: true, glow: '#6f8fff',
    palette: ['#2f4fb3', '#4166cf', '#2a3f8f', '#6f8fe8'],
    fact: 'The windiest planet, with storms faster than 2,000 km per hour.',
  },
]
