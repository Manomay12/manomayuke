import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Fun Zone', href: '#funzone' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onLogoClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 1.5rem',
        background: scrolled ? 'rgba(5,8,16,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,245,255,0.08)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <button onClick={onLogoClick} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 700,
            color: '#e8eaf0', display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <span style={{ color: '#00f5ff' }}>{'<'}</span>
            <span>MU</span>
            <span style={{ color: '#b44aff' }}>{'/>'}</span>
          </button>

          <div className="desktop-nav" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
            {navLinks.map(link => (
              <button key={link.href}
                onClick={() => handleNav(link.href)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: '#8892b0', fontSize: '0.82rem', fontFamily: 'var(--font-mono)',
                  padding: '0.5rem 0.75rem', borderRadius: 6,
                  transition: 'all 0.2s',
                  letterSpacing: '0.05em',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#00f5ff'; e.currentTarget.style.background = 'rgba(0,245,255,0.06)' }}
                onMouseLeave={e => { e.currentTarget.style.color = '#8892b0'; e.currentTarget.style.background = 'none' }}
              >
                {link.label}
              </button>
            ))}
          </div>

          <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} style={{
            display: 'none', background: 'none', border: '1px solid rgba(0,245,255,0.3)',
            borderRadius: 8, padding: '0.5rem', cursor: 'pointer', color: '#00f5ff',
          }}>
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0, zIndex: 999,
          background: 'rgba(5,8,16,0.97)', borderBottom: '1px solid rgba(0,245,255,0.1)',
          backdropFilter: 'blur(20px)', padding: '1rem',
          display: 'flex', flexDirection: 'column', gap: '0.25rem',
        }}>
          {navLinks.map(link => (
            <button key={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#8892b0', fontSize: '0.9rem', fontFamily: 'var(--font-mono)',
                padding: '0.75rem 1rem', borderRadius: 8, textAlign: 'left',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = '#00f5ff'; e.currentTarget.style.background = 'rgba(0,245,255,0.06)' }}
              onMouseLeave={e => { e.currentTarget.style.color = '#8892b0'; e.currentTarget.style.background = 'none' }}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  )
}
