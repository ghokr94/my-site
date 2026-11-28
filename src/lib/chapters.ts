import { getCollection } from 'astro:content'

// Newest first (by chapter number, then date). Drafts are only included on the local dev preview.
export async function getChapters() {
  const chapters = await getCollection('chapters', ({ data }) => import.meta.env.DEV || !data.draft)
  // Parts of the same chapter fall back to date, so Part 2 lists above Part 1.
  return chapters.sort((a, b) => b.data.chapter - a.data.chapter || b.data.date.valueOf() - a.data.date.valueOf())
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}
