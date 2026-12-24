// Sports page video: always the newest match highlights, so it can never go stale.
// Reads cricket.com.au's free public YouTube feed (no API key, no cost).
const CHANNEL_ID = 'UCkBY0aHJP9BwjZLDYxAQrKg'
const MAX_AGE = 14 * 24 * 60 * 60 * 1000

export type SportsVideo = { id: string; title: string; published: string }

const FALLBACK: SportsVideo = {
  id: '6-6oZTb6zCI',
  title: 'Australia v New Zealand 2026-27 | Second Test | Day Five Highlights',
  published: '2026-12-21T08:00:00Z',
}

function decode(s: string) {
  return s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
}

const isFresh = (video: SportsVideo) => Date.now() - Date.parse(video.published) <= MAX_AGE

/** Newest highlights video from the last 14 days, or null (the page then hides the video box). */
export async function latestSportsVideo(): Promise<SportsVideo | null> {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    if (res.ok) {
      const videos = (await res.text())
        .split('<entry>')
        .slice(1)
        .map((entry) => ({
          id: entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1] ?? '',
          title: decode(entry.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
          published: entry.match(/<published>([^<]+)<\/published>/)?.[1] ?? '',
        }))
        .filter((video) => video.id && /\bhighlights\b/i.test(video.title) && isFresh(video))
        .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
      if (videos[0]) return videos[0]
    }
  } catch {
    // Fall through to the saved video.
  }
  return isFresh(FALLBACK) ? FALLBACK : null
}
