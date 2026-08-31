export type Genre =
  | 'Fantasy'
  | 'Mystery'
  | 'Adventure'
  | 'Romance'
  | 'Horror'
  | 'Sci-Fi'
  | 'Historical'
  | 'Slice of Life'
  | "Children's"
  | 'Short Stories'

export type InteractiveMomentType =
  | 'combat'
  | 'puzzle'
  | 'exploration'
  | 'choice'
  | 'stealth'
  | 'memory'
  | 'dialogue'

export interface InteractiveMoment {
  id: string
  type: InteractiveMomentType
  title: string
  instructions: string
  /** The line of story text that leads into the moment. */
  prompt: string
  /** The story text that plays once the moment is completed. */
  completionText: string
  /** Flavor options for 'choice' moments. Purely cosmetic unless a book chooses to branch on them. */
  options?: string[]
}

export interface Section {
  id: string
  paragraphs: string[]
  interactiveMoment?: InteractiveMoment
}

export interface Chapter {
  id: string
  number: number
  title: string
  summary: string
  sections: Section[]
}

export type CoverIcon = 'lantern' | 'clock' | 'gate'

export interface Book {
  id: string
  title: string
  author: string
  genre: Genre
  tags: string[]
  description: string
  coverIcon: CoverIcon
  estimatedReadingTime: string
  interactionLevel: 1 | 2 | 3 | 4 | 5
  status: 'available' | 'coming-soon'
  featured: boolean
  chapters: Chapter[]
}
