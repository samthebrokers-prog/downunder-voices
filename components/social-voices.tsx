import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SOCIAL_POSTS, embedUrl, youtubeId } from '@/lib/social-posts'
import { LiteVideo } from '@/components/lite-video'
import { latestPoliticalVideos } from '@/lib/social-feed'

// Public Facebook posts and YouTube videos about the NZ Government. Hidden when empty.
// Newest NZ political videos from the news outlets' feeds (refreshed every 24 hours) come first;
// the hand-picked posts follow on the See all page and fill in if the feeds are empty.
export async function SocialVoices({ limit, showLink = true }: { limit?: number; showLink?: boolean }) {
  const fresh = await latestPoliticalVideos()
  const all = [...fresh, ...SOCIAL_POSTS.filter(p => !fresh.some(f => f.url === p.url))].filter(p => embedUrl(p))
  const posts = limit ? all.slice(0, limit) : all
  if (!posts.length) return null
  return (
    <section className="mt-12 rounded-xl border border-slate-300 bg-white p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-neutral-900">From Facebook &amp; YouTube</p>
          <h2 className="mt-1 font-serif text-3xl font-black text-slate-950">Voices on the Government</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">The latest videos on New Zealand politics from RNZ, 1News, the Herald, Stuff and other outlets, updated every day, plus public posts from across the parties. Views are the speakers&apos; own, not Downunder Voices&apos;.</p>
        </div>
        {showLink && <Link href="/from-facebook" className="inline-flex items-center gap-1 text-sm font-black text-neutral-900 hover:underline">See all <ArrowRight className="size-4"/></Link>}
      </div>
      <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {posts.map(p => (
          <article key={p.url} className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className={`relative w-full overflow-hidden rounded-lg bg-neutral-950 ${p.platform === 'youtube' && !p.url.includes('/shorts/') ? 'aspect-video' : 'h-[500px]'}`}>
              {p.platform === 'youtube' && youtubeId(p.url) ? (
                <LiteVideo src={embedUrl(p, 360)!} videoId={youtubeId(p.url)!} title={p.note ?? 'YouTube video'}/>
              ) : (
              <iframe src={embedUrl(p, 360)!} title={p.note ?? (p.platform === 'youtube' ? 'YouTube video' : 'Facebook post')} className="absolute inset-0 h-full w-full" style={{ border: 'none' }} loading="lazy" scrolling="no" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>
              )}
            </div>
            {p.note && <p className="line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-700">{p.note}</p>}
            <a href={p.url} target="_blank" rel="noopener noreferrer nofollow" className="mt-auto text-xs font-bold text-slate-500 hover:underline">View on {p.platform === 'youtube' ? 'YouTube' : 'Facebook'} · added {p.added}</a>
          </article>
        ))}
      </div>
    </section>
  )
}
