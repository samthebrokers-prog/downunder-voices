import type { MetadataRoute } from 'next'
import { categories } from '@/lib/news-data'
import { getIndexableSitemapStories } from '@/lib/story-service'

const base = 'https://www.downundervoices.com'

export const revalidate = 900

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getIndexableSitemapStories()

  return [
    {
      url: base,
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${base}/nz-election-live`,
      changeFrequency: 'hourly',
      priority: 0.95,
    },
    {
      url: `${base}/latest`,
      changeFrequency: 'hourly',
      priority: 0.9,
    },
    ...categories.map((category) => ({
      url: `${base}/category/${category.slug}`,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    ...stories.map((story) => ({
      url: `${base}/story/${encodeURIComponent(story.slug ?? story.id)}`,
      ...(Number.isNaN(Date.parse(story.publishedAt ?? story.date)) ? {} : { lastModified: new Date(story.publishedAt ?? story.date) }),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
    ...[
      'about',
      'contact',
      'submit',
      'editorial-policy',
      'corrections',
      'donate',
      'advertise',
      'advertising-policy',
      'privacy',
      'radio',
      'cartoon-of-the-day',
      'downunder-original',
      'downunder-original/wordle-puzzles-trends-au-nz',
      'sponsor',
    ].map((path) => ({
      url: `${base}/${path}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),
  ]
}
