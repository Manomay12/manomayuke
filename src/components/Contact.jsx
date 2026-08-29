import { useState } from 'react'

const terminalLines = [
  { prompt: '> ', text: 'USER DETECTED', color: '#8892b0' },
  { prompt: '> ', text: 'CONNECTION AVAILABLE', color: '#00f5ff' },
  { prompt: '> ', text: 'MESSAGE CHANNEL: OPEN', color: '#39ff14' },
]

const socials = [
  {
    name: 'LinkedIn',
    icon: '💼',
    handle: 'Manomay Uke',
    url: 'https://www.linkedin.com/in/manomay-uke-b881b035b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    color: '#00f5ff',
    desc: 'Professional network & AI journey',
  },
  {
    name: 'GitHub',
    icon: '⬡',
    handle: 'Manomay12',
    url: 'https://github.com/Manomay12',
    color: '#b44aff',
    desc: 'Code, projects & experiments',
  },
  {
    name: 'Instagram',
    icon: '📸',
    handle: '@manomayuke',
    url: 'https://www.instagram.com/manomayuke?igsi=bHJxeHNmM3h4aDRn',
    color: '#ff3399',
    desc: 'Behind the build moments',
  },
  {
    name: 'Email',
    icon: '✉️',
    handle: 'manomayuke@gmail.com',
    url: 'mailto:manomayuke@gmail.com',
    color: '#39ff14',
    desc: 'Direct message — always open',
  },
]

function Terminal() {
  return (
    <div style={{
      background: '#030508', border: '1px solid rgba(0,245,255,0.2)',
      borderRadius: 12, padding: '1.5rem', fontFamily: 'var(--font-mono)',
      marginBottom: '2.5rem', boxShadow: '0 0 40px rgba(0,245,255,0.06)',
    }}>
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.25rem' }}>
        {['#ff5f56', '#ffbd2e', '#27c93f'].map((c, i) => (
          <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
        ))}
        <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem', color: '#4a5570' }}>contact_module.sh</span>
      </div>
      {terminalLines.map((line, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          marginBottom: '0.5rem', fontSize: '0.85rem',
        }}>
          <span style={{ color: '#00f5ff' }}>{line.prompt}</span>
          <span style={{ color: line.color }}>{line.text}</span>
        </div>
      ))}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', marginTop: '0.25rem' }}>
        <span style={{ color: '#00f5ff' }}>{'>'}</span>
        <span style={{ color: '#4a5570', animation: 'blink 0.8s infinite' }}>_</span>
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('manomayuke@gmail.com').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Contact</div>
          <div className="section-divider" />
          <p className="section-subtitle">reach_out()</p>
        </div>

        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <Terminal />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="contact-grid">
            {socials.map(s => (
              <a
                key={s.name} href={s.url}
                target="_blank" rel="noopener noreferrer"
                className="glass-card"
                style={{
                  padding: '1.5rem', display: 'flex', alignItems: 'flex-start',
                  gap: '1rem', textDecoration: 'none', cursor: 'pointer',
                  borderLeft: `2px solid ${s.color}`,
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = `0 8px 30px ${s.color}20`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10, flexShrink: 0,
                  background: `${s.color}15`, border: `1px solid ${s.color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem',
                }}>{s.icon}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '0.95rem', color: '#e8eaf0', marginBottom: '0.2rem' }}>{s.name}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: s.color, marginBottom: '0.3rem' }}>{s.handle}</div>
                  <div style={{ fontSize: '0.78rem', color: '#4a5570' }}>{s.desc}</div>
                </div>
              </a>
            ))}
          </div>

          <div style={{
            textAlign: 'center', marginTop: '2rem',
            fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570',
          }}>
            Or copy my email:{' '}
            <button onClick={copyEmail} style={{
              background: 'none', border: '1px solid rgba(0,245,255,0.3)',
              borderRadius: 6, padding: '0.2rem 0.6rem', cursor: 'pointer',
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
              color: copied ? '#39ff14' : '#00f5ff',
              transition: 'all 0.2s',
            }}>
              {copied ? '✓ Copied!' : 'manomayuke@gmail.com'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:580px){ .contact-grid{grid-template-columns:1fr !important;} }
      `}</style>
    </section>
  )
}
