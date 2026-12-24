import Link from 'next/link'
import { Facebook } from 'lucide-react'

import { categories } from '@/lib/news-data'

const websiteUrl = 'https://www.downundervoices.com'

const informationLinks = [
  { label: 'About', href: '/about' },
  { label: 'Downunder Originals', href: '/downunder-original' },
  { label: 'Cartoon of the Day', href: '/cartoon-of-the-day' },
  { label: 'Submit a Story', href: '/submit' },
  { label: 'Contact', href: '/contact' },
  { label: 'Latest News', href: '/latest' },
  { label: 'Donate', href: '/donate' },
  { label: 'Advertise', href: '/advertise' },
]

const legalLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Editorial Policy', href: '/editorial-policy' },
  { label: 'Advertising Policy', href: '/advertising-policy' },
  { label: 'Corrections', href: '/corrections' },
  { label: 'Copyright', href: '/copyright' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61592773408325',
    icon: Facebook,
  },
]

const qrCodeUrl =
  `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    websiteUrl,
  )}`

export function SiteFooter() {
  const footerCategories = categories
    .filter((category) => category.slug !== 'editorial-view')
    .map((category) => ({
      href: `/category/${category.slug}`,
      label: category.name,
    }))

  return (
    <footer className="mt-16 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex flex-col">
              <span className="font-serif text-2xl font-black tracking-tight">DOWNUNDER</span>
              <span className="font-serif text-2xl font-black tracking-tight text-neutral-500">VOICES</span>
              <span className="mt-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">Australia · New Zealand · World</span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-slate-300">
              Independent news, original commentary and community voices from Australia, New Zealand and the world, with clear links to original publishers where outside reporting is summarised.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} title={social.label} className="inline-flex size-10 items-center justify-center rounded-full border border-slate-700 text-slate-200 transition hover:border-neutral-800 hover:bg-neutral-900 hover:text-white">
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-neutral-400">News Sections</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {footerCategories.map((category) => (
                <li key={category.href}><Link href={category.href} className="text-slate-300 transition hover:text-white">{category.label}</Link></li>
              ))}
              <li><Link href="/category/editorial-view" className="text-slate-300 transition hover:text-white">Opinion</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-neutral-400">Information</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {informationLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-slate-300 transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>

            <h2 className="mt-8 text-sm font-black uppercase tracking-[0.16em] text-neutral-400">Legal</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="text-slate-300 transition hover:text-white">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.16em] text-neutral-400">Read on Mobile</h2>
            <div className="mt-5 rounded-xl border border-slate-700 bg-white p-4">
              <img src={qrCodeUrl} alt="QR code linking to Downunder Voices" width={190} height={190} loading="lazy" className="mx-auto h-auto w-full max-w-[190px] rounded-md" />
              <p className="mt-4 text-center text-sm font-bold text-slate-950">Scan to open Downunder Voices</p>
              <p className="mt-2 text-center text-xs leading-5 text-slate-600">Read the latest stories on your phone.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-lg border border-slate-800 bg-slate-900 p-5">
          <p className="text-xs leading-6 text-slate-400"><strong className="text-slate-200">Editorial note:</strong>{' '}Stories based on outside reporting identify their source and link readers to the original publisher. Downunder Voices originals, editorials and cartoons are clearly identified as our own work.</p>
        </div>

        <div className="mt-6 rounded-lg border border-slate-800 bg-slate-900/70 p-5">
          <h2 className="text-sm font-black uppercase tracking-[0.14em] text-neutral-400">Acknowledgement of Country</h2>
          <p className="mt-3 text-xs leading-6 text-slate-400">Downunder Voices acknowledges the Traditional Custodians of the lands and waters across Australia and recognises their continuing connection to Country, culture and community. We pay our respects to Aboriginal and Torres Strait Islander Elders past and present.</p>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Downunder Voices. All rights reserved.</p>
          <p>Editorial photos: public-domain images from <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a>.</p>
          <p>Giving Communities a Voice. Holding Power Accountable.</p>
        </div>
      </div>
    </footer>
  )
}
