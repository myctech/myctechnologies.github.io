'use client'
/* Section links are plain <a> on purpose: next/link does not scroll to the #hash when
   navigating from another page (e.g. /portfolio/x/ -> /#services). */
/* eslint-disable @next/next/no-html-link-for-pages */
import { useEffect, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X, Sun, Moon } from 'lucide-react'

const navLinks = [
  { label:'Services',  href:'/#services'  },
  { label:'Process',   href:'/#process'   },
  { label:'About',     href:'/#about'     },
  { label:'Portfolio', href:'/#portfolio' },
  { label:'Contact',   href:'/#contact'   },
]

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // The theme class on <html> is set by an inline script in app/layout.tsx before first paint;
  // read it from there so the toggle icon always matches.
  const light = useSyncExternalStore(subscribeToTheme, () => document.documentElement.classList.contains('light'), () => false)

  function toggleTheme() {
    const next = !light
    document.documentElement.classList.toggle('light', next)
    localStorage.setItem('myc-theme', next ? 'light' : 'dark')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Mobile menu: close on Escape or when the screen widens to the desktop layout.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    const mq = window.matchMedia('(min-width: 1024px)')
    const onWide = () => { if (mq.matches) setOpen(false) }
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onWide)
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onWide) }
  }, [open])

  const pill: React.CSSProperties = {
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    width:'2.5rem', height:'2.5rem', borderRadius:'50%',
    border:'1px solid var(--border)', background:'var(--bg-card)',
    color:'var(--text-muted)', cursor:'pointer',
  }

  return (
    <header style={{ position:'sticky', top:0, zIndex:50, padding:'1rem 1.5rem' }}>
      <div className="nav-shell" style={{
        maxWidth:'1200px', margin:'0 auto',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0.625rem 1rem 0.625rem 1.25rem', gap:'1rem',
        boxShadow: scrolled
          ? '0 16px 48px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.07)'
          : '0 8px 32px rgba(0,0,0,0.25),inset 0 1px 0 rgba(255,255,255,0.05)',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display:'flex', alignItems:'center', textDecoration:'none' }}>
          <Image src="/logohori.png"      alt="MyC Technologies" width={1156} height={287} className="h-8 w-auto logo-white" priority />
          <Image src="/logohoriblack.png" alt="MyC Technologies" width={1156} height={287} className="h-8 w-auto logo-black" priority />
        </Link>

        {/* Desktop nav */}
        <nav style={{ display:'none', alignItems:'center', gap:'0.25rem' }} className="desk-nav">
          {navLinks.map(l => (
            <a key={l.href} href={l.href}
              style={{ padding:'0.5rem 1rem', borderRadius:'999px', fontSize:'0.875rem', fontWeight:500, color:'var(--text-muted)', textDecoration:'none', transition:'color 0.2s,background 0.2s' }}
              onMouseEnter={e=>{ const el=e.target as HTMLElement; el.style.color='var(--text)'; el.style.background='var(--accent-dim)'; }}
              onMouseLeave={e=>{ const el=e.target as HTMLElement; el.style.color='var(--text-muted)'; el.style.background='transparent'; }}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div style={{ display:'flex', alignItems:'center', gap:'0.625rem' }}>
          <button onClick={toggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} style={pill}>
            {light
              ? <Moon style={{width:'1.125rem',height:'1.125rem'}}/>
              : <Sun  style={{width:'1.125rem',height:'1.125rem'}}/>}
          </button>
          <a href="/#contact" className="btn-primary hide-mobile" style={{ padding:'0.625rem 1.25rem', fontSize:'0.875rem' }}>Get a Quote</a>
          <button onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" style={pill} className="show-mobile">
            {open ? <X style={{width:'1.125rem',height:'1.125rem'}}/> : <Menu style={{width:'1.125rem',height:'1.125rem'}}/>}
          </button>
        </div>
      </div>

      {/* Mobile menu: overlays the page below the navbar instead of pushing content down */}
      {open && (
        <>
          <div className="mobile-nav-backdrop show-mobile" onClick={() => setOpen(false)} aria-hidden="true" />
          <nav id="mobile-menu" aria-label="Main" className="mobile-nav-panel show-mobile">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="mobile-nav-link">
                {l.label}
              </a>
            ))}
            <a href="/#contact" onClick={() => setOpen(false)} className="btn-primary" style={{ marginTop:'0.75rem', width:'100%' }}>Get a Quote</a>
          </nav>
        </>
      )}
    </header>
  )
}
