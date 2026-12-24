import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal-page'

const email = 'admin@downundervoices.com'
const mailto = `mailto:${email}?subject=${encodeURIComponent('I would like to donate to Downunder Voices')}&body=${encodeURIComponent('Hello,\n\nI would like to support Downunder Voices. Please send me the details for making a donation.\n\nThank you,\n')}`

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support independent Australian and New Zealand news and opinion. Help keep Downunder Voices free to read.',
  alternates: { canonical: '/donate' },
}

export default function DonatePage() {
  return (
    <LegalPage eyebrow="Support Us" title="Donate" updated="December 2026">
      <>
        <section>
          <h2>Help keep Downunder Voices free to read</h2>
          <p>Downunder Voices is a small, independent news and opinion site for Australia and New Zealand. If you value what we do, a donation of any size helps pay for running the website and radio.</p>
        </section>
        <section>
          <h2>How to donate</h2>
          <p>Email us and we will reply with the payment details.</p>
          <p>
            <a href={mailto} className="inline-block rounded-full bg-neutral-950 px-6 py-3 font-black text-white no-underline hover:bg-neutral-800" style={{ color: '#fff', textDecoration: 'none' }}>Email us to donate</a>
          </p>
          <p>Or write to <a href={mailto}>{email}</a>.</p>
        </section>
        <section>
          <h2>Good to know</h2>
          <p>Downunder Voices is not a registered charity, so donations are not tax deductible. Donors have no say over what we report or the opinions we publish.</p>
          <p>Please only use payment details sent to you from {email}. We will never ask for your password, card PIN or bank login.</p>
        </section>
        <section>
          <h2>Businesses</h2>
          <p>To advertise or sponsor a programme, see our <Link href="/advertise">Advertise</Link> page.</p>
        </section>
      </>
    </LegalPage>
  )
}
