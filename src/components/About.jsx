import { useRef, useEffect, useState } from 'react'

const codeLines = [
  { text: 'developer = "Manomay Uke"', color: '#e8eaf0' },
  { text: 'role = "AI Developer in Progress"', color: '#e8eaf0' },
  { text: '', color: '' },
  { text: 'while alive:', color: '#00f5ff' },
  { text: '    learn()', color: '#b44aff' },
  { text: '    build()', color: '#b44aff' },
  { text: '    experiment()', color: '#b44aff' },
  { text: '    improve()', color: '#b44aff' },
]

function CodeEditor() {
  const [visibleLines, setVisibleLines] = useState(0)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let i = 0
        const t = setInterval(() => {
          i++
          setVisibleLines(i)
          if (i >= codeLines.length) clearInterval(t)
        }, 200)
        observer.disconnect()
      }
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="glass-card" style={{
      padding: '1.5rem', fontFamily: 'var(--font-mono)',
      fontSize: 'clamp(0.75rem, 2vw, 0.9rem)', lineHeight: 2,
    }}>
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem' }}>
        {['#ff5f56','#ffbd2e','#27c93f'].map((c,i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
        ))}
        <span style={{ marginLeft: '0.5rem', color: '#4a5570', fontSize: '0.7rem' }}>manomay.py</span>
      </div>
      {codeLines.map((line, i) => (
        <div key={i} style={{
          display: 'flex', gap: '1.5rem', opacity: i < visibleLines ? 1 : 0,
          transition: 'opacity 0.3s ease',
          minHeight: line.text ? undefined : '1rem',
        }}>
          {line.text && (
            <>
              <span style={{ color: '#4a5570', minWidth: 20, textAlign: 'right', userSelect: 'none' }}>{i + 1}</span>
              <span style={{ color: line.color }}>{line.text}</span>
            </>
          )}
          {!line.text && <span>&nbsp;</span>}
        </div>
      ))}
      <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.5rem' }}>
        <span style={{ color: '#4a5570', minWidth: 20, textAlign: 'right', userSelect: 'none' }}>9</span>
        <span style={{ color: '#00f5ff', animation: 'blink 0.8s infinite' }}>▋</span>
      </div>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>
    </div>
  )
}

const infoCards = [
  { icon: '🎯', title: 'Mission', text: 'Build things that solve real problems using AI and modern software.' },
  { icon: '🧠', title: 'Approach', text: 'Learn by building. Every project is a lesson, every bug is a teacher.' },
  { icon: '🔬', title: 'Interests', text: 'AI, embedded systems, games, apps, and anything that challenges me to think.' },
  { icon: '🌱', title: 'Growth', text: 'From Python basics to Generative AI — always leveling up.' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">About Me</div>
          <div className="section-divider" />
          <p className="section-subtitle">who_am_i()</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }} className="about-grid">
          <div>
            <div style={{
              fontFamily: 'var(--font-main)', fontSize: 'clamp(1rem, 2vw, 1.15rem)',
              color: '#c8ccd6', lineHeight: 1.8, marginBottom: '1.5rem',
            }}>
              I'm <strong style={{ color: '#00f5ff' }}>Manomay Uke</strong>, a beginner AI Developer with a strong curiosity
              for technology and how it can solve real-world problems. I enjoy learning by building.
              Instead of only studying concepts, I like experimenting with projects, applications, games
              and AI systems. Every project teaches me something new.
            </div>

            <blockquote style={{
              borderLeft: '3px solid #00f5ff', paddingLeft: '1.25rem',
              fontFamily: 'var(--font-main)', fontStyle: 'italic',
              color: '#8892b0', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem',
            }}>
              "I don't just want to learn technology. I want to build things with it."
            </blockquote>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {infoCards.map(card => (
                <div key={card.title} className="glass-card" style={{ padding: '1.25rem' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{card.icon}</div>
                  <div style={{ fontFamily: 'var(--font-main)', fontWeight: 600, fontSize: '0.9rem', color: '#e8eaf0', marginBottom: '0.4rem' }}>{card.title}</div>
                  <div style={{ fontSize: '0.8rem', color: '#8892b0', lineHeight: 1.5 }}>{card.text}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <CodeEditor />
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {['Python', 'C', 'Java', 'SQL', 'Gen AI', 'Arduino'].map(tag => (
                <span key={tag} className="badge badge-cyan">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .about-grid{grid-template-columns:1fr !important; gap:2rem !important;}
        }
      `}</style>
    </section>
  )
}
