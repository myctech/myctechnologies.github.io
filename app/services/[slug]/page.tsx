/* /#contact links are plain <a> so the browser scrolls to the section (next/link does not). */
/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { services, processSteps } from '@/lib/data'
import { servicePages } from '@/lib/servicePages'

const SITE_URL = 'https://myctechnologies.com'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return servicePages.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = servicePages.find(p => p.slug === slug)
  if (!page) return {}
  const path = `/services/${page.slug}/`
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    alternates: { canonical: path },
    openGraph: { title: page.seoTitle, description: page.metaDescription, url: path, siteName: 'MyC Technologies', locale: 'en_GB', type: 'website' },
    twitter: { card: 'summary_large_image', title: page.seoTitle, description: page.metaDescription },
  }
}

const chipClass: Record<string, string> = {
  blue: 'icon-chip', cyan: 'icon-chip icon-chip-cyan', emerald: 'icon-chip icon-chip-emerald',
  amber: 'icon-chip icon-chip-amber', violet: 'icon-chip icon-chip-violet',
}

const h2: React.CSSProperties = { fontSize:'clamp(1.35rem,2.5vw,1.75rem)', fontWeight:700, letterSpacing:'-0.02em', color:'var(--text)', marginBottom:'1.25rem' }
const li: React.CSSProperties = { display:'flex', alignItems:'flex-start', gap:'0.75rem', fontSize:'0.95rem', color:'var(--text-muted)', lineHeight:1.65 }

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const page = servicePages.find(p => p.slug === slug)
  const service = services.find(s => s.slug === slug)
  if (!page || !service) notFound()

  const Icon = service.icon
  const related = page.related.map(r => services.find(s => s.slug === r)).filter(s => s !== undefined)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        serviceType: service.title,
        description: page.metaDescription,
        url: `${SITE_URL}/services/${page.slug}/`,
        areaServed: { '@type': 'City', name: 'London' },
        provider: { '@type': 'LocalBusiness', name: 'MyC Technologies', url: SITE_URL },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/#services` },
          { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_URL}/services/${page.slug}/` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-orbs" aria-hidden="true">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>
      <div className="bg-grid" aria-hidden="true" />

      <div style={{ position:'relative', zIndex:0 }}>
        <Navbar />

        <main style={{ maxWidth:'1200px', margin:'0 auto', padding:'3rem 1.5rem 6rem' }}>
          <Link href="/#services" className="footer-link" style={{ display:'inline-flex', alignItems:'center', gap:'0.5rem', fontSize:'0.875rem', fontWeight:500, marginBottom:'2.5rem' }}>
            <ArrowLeft style={{width:'1rem',height:'1rem'}}/> All services
          </Link>

          {/* Hero */}
          <div style={{ maxWidth:'760px', marginBottom:'3.5rem' }}>
            <div style={{ display:'flex', alignItems:'center', gap:'0.875rem', marginBottom:'1.25rem' }}>
              <span className={chipClass[service.color]} style={{ width:'3rem', height:'3rem' }}><Icon style={{width:'1.25rem',height:'1.25rem'}}/></span>
              <p className="eyebrow">{service.title} · London</p>
            </div>
            <h1 className="font-display" style={{ fontSize:'clamp(2rem,4.5vw,3.25rem)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.1, color:'var(--text)', marginBottom:'1.25rem' }}>
              {page.headline}
            </h1>
            <p style={{ fontSize:'1.075rem', color:'var(--text-muted)', lineHeight:1.75, marginBottom:'2rem' }}>{page.intro}</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:'0.75rem' }}>
              <a href="/#contact" className="btn-primary">Ask about {service.title.toLowerCase()} <ArrowRight style={{width:'1rem',height:'1rem'}}/></a>
              <a href="tel:+447514679634" className="btn-secondary">Call +44 7514 679634</a>
            </div>
          </div>

          {/* Who it's for / What's included */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'1.25rem', marginBottom:'1.25rem' }} className="svc-grid">
            <section className="card-elevated" style={{ padding:'clamp(1.5rem,4vw,2.25rem)' }}>
              <h2 className="font-display" style={h2}>Is this for you?</h2>
              <ul style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {page.forYouIf.map(item => (
                  <li key={item} style={li}><ChevronRight style={{ width:'1.1rem', height:'1.1rem', color:'var(--accent-light)', flexShrink:0, marginTop:'0.2rem' }}/>{item}</li>
                ))}
              </ul>
            </section>
            <section className="card-elevated" style={{ padding:'clamp(1.5rem,4vw,2.25rem)' }}>
              <h2 className="font-display" style={h2}>What&apos;s included</h2>
              <ul style={{ display:'flex', flexDirection:'column', gap:'0.75rem' }}>
                {page.included.map(item => (
                  <li key={item} style={li}><CheckCircle2 style={{ width:'1.1rem', height:'1.1rem', color:'var(--emerald)', flexShrink:0, marginTop:'0.2rem' }}/>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* How it works */}
          <section className="card-elevated" style={{ padding:'clamp(1.5rem,4vw,2.25rem)', marginBottom:'1.25rem' }}>
            <h2 className="font-display" style={h2}>How it works</h2>
            <ol style={{ display:'grid', gridTemplateColumns:'1fr', gap:'1rem' }} className="svc-steps">
              {processSteps.map(step => (
                <li key={step.number} style={{ display:'flex', gap:'0.875rem', alignItems:'flex-start' }}>
                  <span className="step-number">{step.number}</span>
                  <div>
                    <h3 style={{ fontSize:'1rem', fontWeight:600, color:'var(--text)', marginBottom:'0.3rem' }}>{step.title}</h3>
                    <p style={{ fontSize:'0.875rem', color:'var(--text-muted)', lineHeight:1.65 }}>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQs */}
          <section className="card-elevated" style={{ padding:'clamp(1.5rem,4vw,2.25rem)', marginBottom:'3.5rem' }}>
            <h2 className="font-display" style={h2}>Common questions</h2>
            <div style={{ display:'flex', flexDirection:'column' }}>
              {page.faqs.map((f, i) => (
                <details key={f.q} className="svc-faq" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related */}
          <section style={{ marginBottom:'3.5rem' }}>
            <h2 className="font-display" style={h2}>Related services</h2>
            <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:'1rem' }} className="svc-related">
              {related.map(r => {
                const RIcon = r.icon
                return (
                  <Link key={r.slug} href={`/services/${r.slug}/`} className="card" style={{ padding:'1.25rem 1.375rem', display:'flex', alignItems:'center', gap:'0.875rem', textDecoration:'none' }}>
                    <span className={chipClass[r.color]}><RIcon style={{width:'1rem',height:'1rem'}}/></span>
                    <span style={{ fontWeight:600, color:'var(--text)', flex:1 }}>{r.title}</span>
                    <ChevronRight style={{ width:'1rem', height:'1rem', color:'var(--text-muted)' }}/>
                  </Link>
                )
              })}
            </div>
          </section>

          {/* CTA */}
          <div className="cta-section" style={{ padding:'clamp(2rem,4vw,3rem)', textAlign:'center' }}>
            <p className="eyebrow" style={{ marginBottom:'1rem' }}>Free first conversation</p>
            <h2 className="font-display" style={{ fontSize:'clamp(1.5rem,3vw,2.25rem)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.2, color:'var(--text)', marginBottom:'0.875rem' }}>
              Tell us what&apos;s going on.
            </h2>
            <p style={{ fontSize:'1rem', color:'var(--text-muted)', maxWidth:'480px', margin:'0 auto 1.75rem' }}>
              No obligation and no jargon. We aim to reply within one business day.
            </p>
            <a href="/#contact" className="btn-primary">Get in touch <ArrowRight style={{width:'1rem',height:'1rem'}}/></a>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}
