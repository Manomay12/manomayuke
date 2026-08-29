export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer style={{
      background: 'rgba(3,5,8,0.95)',
      borderTop: '1px solid rgba(0,245,255,0.08)',
      padding: '3rem 1.5rem',
      position: 'relative', zIndex: 3,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          fontFamily: 'var(--font-main)', fontSize: '1.5rem', fontWeight: 700,
          marginBottom: '0.5rem',
        }}>
          <span style={{ color: '#00f5ff' }}>{'<'}</span>
          <span style={{ color: '#e8eaf0' }}>MU</span>
          <span style={{ color: '#b44aff' }}>{'/>'}</span>
        </div>

        <div style={{
          fontFamily: 'var(--font-main)', fontWeight: 600,
          color: '#8892b0', marginBottom: '0.25rem', fontSize: '0.9rem',
        }}>
          Designed & built by{' '}
          <span style={{
            background: 'linear-gradient(135deg, #00f5ff, #b44aff)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>Manomay Uke</span>
        </div>

        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
          color: '#4a5570', marginBottom: '0.5rem',
        }}>
          AI Developer in Progress 🤖
        </div>

        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
          color: '#00f5ff', opacity: 0.6, marginBottom: '1.5rem',
          letterSpacing: '0.05em',
        }}>
          while(alive) {'{ learn(); build(); improve(); }'}
        </div>

        <div style={{
          display: 'flex', justifyContent: 'center', gap: '1.5rem',
          marginBottom: '1.5rem', flexWrap: 'wrap',
        }}>
          {[
            { href: '#hero', label: 'Home' },
            { href: '#about', label: 'About' },
            { href: '#skills', label: 'Skills' },
            { href: '#projects', label: 'Projects' },
            { href: '#contact', label: 'Contact' },
          ].map(link => (
            <a key={link.href} href={link.href}
              onClick={e => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }) }}
              style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
                color: '#4a5570', textDecoration: 'none',
                transition: 'color 0.2s', letterSpacing: '0.05em',
              }}
              onMouseEnter={e => e.target.style.color = '#00f5ff'}
              onMouseLeave={e => e.target.style.color = '#4a5570'}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div style={{
          width: 60, height: 1, background: 'linear-gradient(90deg, transparent, #00f5ff44, transparent)',
          margin: '0 auto 1rem',
        }} />

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#2a3050' }}>
          © {year} Manomay Uke — Built with React, Three.js & ☕
        </div>
      </div>
    </footer>
  )
}
