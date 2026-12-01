import type { Story } from '@/lib/news-data'

/**
 * Downunder Voices' own work (editorials, originals, cartoons, bylined
 * pieces) versus short summaries of other outlets' reporting.
 *
 * AdSense (Aug 2026) rejected the site for "low value content". Summary pages
 * stay on the site for readers, but are hidden from Google (noindex + left out
 * of the sitemaps) so the site is judged on its original work.
 * Same rule as the "Downunder Voices Original" badge on story cards.
 */
export function isOriginalStory(story: Pick<Story, 'author' | 'sourceName' | 'sourceUrl' | 'category'>) {
  const source = `${story.sourceName ?? ''} ${story.sourceUrl ?? ''}`.toLowerCase()
  return (
    Boolean(story.author?.trim()) ||
    story.category === 'editorial-view' ||
    source.includes('downunder voices') ||
    source.includes('downundervoices.com') ||
    !story.sourceUrl
  )
}

/** Words of real text a story needs before we ask Google to list it. */
export const MIN_INDEXABLE_WORDS = 120

function wordCount(text: string | undefined) {
  return (text ?? '').trim().split(/\s+/).filter(Boolean).length
}

/**
 * Should Google list this story page? It must be our own work AND have a
 * real body. Near-empty pages (a headline plus one line) are flagged by
 * Google as "Soft 404" and count as low-value content for AdSense, so they
 * stay readable on the site but are hidden from Google and the sitemaps.
 */
export function isIndexableStory(
  story: Pick<Story, 'author' | 'sourceName' | 'sourceUrl' | 'category' | 'summary' | 'communityAngle'>,
) {
  return (
    isOriginalStory(story) &&
    wordCount(story.summary) + wordCount(story.communityAngle) >= MIN_INDEXABLE_WORDS
  )
}
