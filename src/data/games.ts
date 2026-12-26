export type Game = {
  slug: string
  name: string
  category: string
  role: string
  stack: string
  oneLine: string
  live: string
  code?: string
  shot: string
}

export const games: Game[] = [
  {
    slug: 'auto-wala',
    name: 'Auto Wala',
    category: 'Game · Browser',
    role: 'Solo · Live',
    stack: 'Canvas 2D · Vanilla JS · One file',
    oneLine:
      'A three-lane autorickshaw runner: dodge the traffic, hop the potholes, pick up passengers, and a new city every 200 m.',
    live: 'https://thegkc77-afk.github.io/auto-wala/',
    code: 'https://github.com/thegkc77-afk/auto-wala',
    shot: 'autowala',
  },
]
