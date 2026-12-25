import Link from 'next/link'
import { LegalPage } from '@/components/legal-page'
export const metadata = {
  title: 'Advertise',
  alternates: { canonical: '/advertise' },
}

export default function Page() { return <LegalPage eyebrow="Work With Us" title="Advertise"><><section><h2>Reach connected communities</h2><p>Downunder Voices welcomes suitable advertising and sponsorship from businesses and organisations serving New Zealand, Australian and Pacific communities.</p></section><section><h2>Clear labelling</h2><p>Paid material is clearly identified and does not control our editorial decisions. Read our full <Link href="/advertising-policy">Advertising Policy</Link>.</p></section><section><h2>Enquiries</h2><p>Use our Contact page and include your organisation, audience, campaign dates and budget.</p></section></></LegalPage> }
