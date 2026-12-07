import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const LAST_UPDATED = '7 December 2026'
const EMAIL = 'info@myctechnologies.com'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MyC Technologies collects, uses and protects your personal data, and the rights you have under UK data protection law.',
  alternates: { canonical: '/privacy/' },
  openGraph: { title: 'Privacy Policy', url: '/privacy/', siteName: 'MyC Technologies', locale: 'en_GB', type: 'website' },
}

const h2: React.CSSProperties = { fontSize:'1.35rem', fontWeight:700, letterSpacing:'-0.02em', color:'var(--text)', margin:'2.5rem 0 0.875rem' }
const p:  React.CSSProperties = { fontSize:'0.975rem', color:'var(--text-muted)', lineHeight:1.8, marginBottom:'0.875rem' }
const ul: React.CSSProperties = { ...p, paddingLeft:'1.25rem', listStyle:'disc', display:'flex', flexDirection:'column', gap:'0.4rem' }
const a:  React.CSSProperties = { color:'var(--accent-light)', fontWeight:600 }

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>
      <div className="bg-grid" aria-hidden="true" />

      <div style={{ position:'relative', zIndex:0 }}>
        <Navbar />

        <main style={{ maxWidth:'780px', margin:'0 auto', padding:'3rem 1.5rem 6rem' }}>
          <div className="card-elevated" style={{ padding:'clamp(1.75rem,4vw,3rem)' }}>
            <p className="eyebrow" style={{ marginBottom:'0.875rem' }}>Legal</p>
            <h1 className="font-display" style={{ fontSize:'clamp(2rem,4vw,2.75rem)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.15, color:'var(--text)', marginBottom:'0.75rem' }}>
              Privacy Policy
            </h1>
            <p style={{ ...p, fontSize:'0.875rem' }}>Last updated: {LAST_UPDATED}</p>

            <p style={p}>
              This policy explains what personal data MyC Technologies collects when you use this website or contact us,
              how we use it, and the rights you have under UK data protection law (the UK GDPR and the Data Protection Act 2018).
            </p>

            <h2 className="font-display" style={h2}>Who we are</h2>
            <p style={p}>
              MyC Technologies is a trading name of a sole trader based in London, United Kingdom. We are the data
              controller for the personal data described in this policy. You can contact us about anything in this policy
              at <a href={`mailto:${EMAIL}`} style={a}>{EMAIL}</a>.
            </p>

            <h2 className="font-display" style={h2}>What we collect</h2>
            <p style={p}><strong style={{ color:'var(--text)' }}>When you send the contact form:</strong> your name, email address, phone number (optional), the service you are interested in (optional) and your message.</p>
            <p style={p}><strong style={{ color:'var(--text)' }}>When you email or call us:</strong> your contact details and whatever you choose to tell us.</p>
            <p style={p}><strong style={{ color:'var(--text)' }}>When you become a client:</strong> the details needed to carry out and invoice the work, such as your name, contact details, address and information about your devices, website or systems.</p>
            <p style={p}>
              We ask you not to send login details or other sensitive information through the contact form. If a job needs access
              to an account or device, we will agree a safe way to handle it with you directly.
            </p>

            <h2 className="font-display" style={h2}>Cookies and browser storage</h2>
            <p style={p}>
              This website does not use analytics, advertising or tracking cookies, and does not set any cookies. It saves
              two small items in your browser&apos;s local storage, which stay on your device and are never sent to us:
            </p>
            <ul style={ul}>
              <li>your light or dark mode choice, so the site remembers it;</li>
              <li>the times you last sent the contact form, used to limit repeated submissions.</li>
            </ul>
            <p style={p}>You can clear these at any time through your browser settings.</p>

            <h2 className="font-display" style={h2}>How we use your data and why</h2>
            <ul style={ul}>
              <li><strong style={{ color:'var(--text)' }}>To reply to your enquiry and give you a quote:</strong> because you asked us to, and so we can take steps before entering into a contract with you (or, where that does not apply, our legitimate interest in responding to people who contact us).</li>
              <li><strong style={{ color:'var(--text)' }}>To carry out work you have asked for:</strong> to perform our contract with you.</li>
              <li><strong style={{ color:'var(--text)' }}>To keep business and tax records:</strong> to meet our legal obligations.</li>
            </ul>
            <p style={p}>We do not sell your data, use it for marketing without your permission, or use it for automated decision-making.</p>

            <h2 className="font-display" style={h2}>Who we share it with</h2>
            <p style={p}>We only share your data with services we need to run the business:</p>
            <ul style={ul}>
              <li><strong style={{ color:'var(--text)' }}>EmailJS</strong>, which delivers contact form messages to our inbox.</li>
              <li><strong style={{ color:'var(--text)' }}>Our email provider</strong>, which stores the emails we send and receive.</li>
              <li><strong style={{ color:'var(--text)' }}>GitHub Pages</strong>, which hosts this website and may record technical data such as IP addresses to keep the service secure.</li>
            </ul>
            <p style={p}>
              We may also share information where the law requires it. Some of these providers may store or process data
              outside the UK. Where they do, the transfer should be covered by recognised safeguards, such as UK adequacy
              regulations or standard data protection clauses.
            </p>

            <h2 className="font-display" style={h2}>How long we keep it</h2>
            <ul style={ul}>
              <li>Enquiries that do not lead to work are deleted after 12 months.</li>
              <li>Records for clients we work with are kept for as long as UK tax law requires (currently at least 5 years after the 31 January deadline for the relevant tax return), then deleted.</li>
            </ul>

            <h2 className="font-display" style={h2}>Your rights</h2>
            <p style={p}>Under UK data protection law you have the right to:</p>
            <ul style={ul}>
              <li>ask for a copy of the personal data we hold about you;</li>
              <li>ask us to correct data that is wrong or incomplete;</li>
              <li>ask us to delete your data;</li>
              <li>ask us to restrict how we use your data, or object to us using it;</li>
              <li>ask for your data in a format you can take elsewhere.</li>
            </ul>
            <p style={p}>
              Some of these rights only apply in certain situations. To make a request, email{' '}
              <a href={`mailto:${EMAIL}`} style={a}>{EMAIL}</a>. There is no charge, and we will reply within one month.
            </p>

            <h2 className="font-display" style={h2}>Complaints</h2>
            <p style={p}>
              If you are unhappy with how we have handled your data, please contact us first so we can try to put it right.
              You also have the right to complain to the Information Commissioner&apos;s Office (ICO), the UK regulator, at{' '}
              <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" style={a}>ico.org.uk/make-a-complaint</a>{' '}
              or on 0303 123 1113.
            </p>

            <h2 className="font-display" style={h2}>Other websites</h2>
            <p style={p}>
              This site links to our Instagram and Facebook pages. Those sites have their own privacy policies, which apply
              when you visit them.
            </p>

            <h2 className="font-display" style={h2}>Changes to this policy</h2>
            <p style={{ ...p, marginBottom:0 }}>
              We may update this policy from time to time. The date at the top shows when it was last changed.
            </p>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
