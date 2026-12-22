import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal-page'

// Stripe Payment Link for Downunder Voices donations (https://donate.stripe.com/... or https://buy.stripe.com/...).
// Must be filled in before this page goes live.
const DONATE_URL = ''

export const metadata: Metadata = {
  title: 'Donate | Downunder Voices',
  description: 'Support independent Australian and New Zealand news, opinion and radio with a donation to Downunder Voices.',
}

export default function DonatePage() {
  return (
    <LegalPage eyebrow="Support Us" title="Donate to Downunder Voices" updated="December 2026">
      <section>
        <h2>Help keep independent news free</h2>
        <p>
          Downunder Voices is an independent news, opinion and radio service for Australia and New Zealand. It is free to
          read and listen to. If you value it, a donation of any size helps with the cost of running the website and radio.
        </p>
        {DONATE_URL && (
          <p className="mt-6">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-md bg-neutral-900 px-8 py-4 text-lg font-bold text-white hover:bg-neutral-700"
            >
              Donate now
            </a>
          </p>
        )}
        <p className="mt-4 text-sm">Payments are handled securely by Stripe. We never see your full card number.</p>
      </section>
      <section>
        <h2>Before you donate</h2>
        <p>
          Downunder Voices is not a registered charity, so donations are not tax deductible. Donors have no say over what we
          report or the opinions we publish.
        </p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>
          Please get in touch through our <Link href="/contact">Contact page</Link>.
        </p>
      </section>
    </LegalPage>
  )
}
