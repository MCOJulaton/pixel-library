import type { Book } from '../types/content'
import { lastLanternChapters } from './lastLantern'

export const books: Book[] = [
  {
    id: 'the-last-lantern',
    title: 'The Last Lantern',
    author: 'Mira Halden',
    genre: 'Fantasy',
    tags: ['New', 'Popular', 'Most Interactive'],
    description:
      'The city of Asterfall has lost almost all of its lights. Every night another lantern mysteriously goes dark. A young messenger named Elias receives a final delivery — one small lantern — and must reach the abandoned tower before midnight.',
    coverIcon: 'lantern',
    estimatedReadingTime: '3 hrs',
    interactionLevel: 4,
    status: 'available',
    featured: true,
    chapters: lastLanternChapters,
  },
  {
    id: 'the-clockmakers-daughter',
    title: "The Clockmaker's Daughter",
    author: 'Corwin Ashvale',
    genre: 'Mystery',
    tags: ['New', 'Short Reads'],
    description:
      "A girl discovers that her father's clocks are counting down to something — and that the whole town has quietly agreed never to speak of what happens when they reach zero.",
    coverIcon: 'clock',
    estimatedReadingTime: '2 hrs',
    interactionLevel: 3,
    status: 'coming-soon',
    featured: true,
    chapters: [],
  },
  {
    id: 'beyond-the-forest-gate',
    title: 'Beyond the Forest Gate',
    author: 'Thess Rowan',
    genre: 'Adventure',
    tags: ['Long Reads', 'Most Interactive'],
    description:
      'A traveler enters a forest that changes whenever someone tells a lie — and must find a way out before the forest decides which version of the truth to keep.',
    coverIcon: 'gate',
    estimatedReadingTime: '4 hrs',
    interactionLevel: 5,
    status: 'coming-soon',
    featured: true,
    chapters: [],
  },
]

export function getBookById(id: string | undefined): Book | undefined {
  return books.find((book) => book.id === id)
}
