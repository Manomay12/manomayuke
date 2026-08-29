const phases = [
  {
    label: 'LEARNING',
    color: '#00f5ff',
    icon: '📚',
    text: 'Discovered AI and started learning Python, C, and Java fundamentals.',
  },
  {
    label: 'BUILDING',
    color: '#b44aff',
    icon: '⚙️',
    text: 'Built first projects: Jargon Translator, and started IntelAssit AI development.',
  },
  {
    label: 'EXPERIMENTING',
    color: '#39ff14',
    icon: '🔬',
    text: 'Exploring SQL, Generative AI, and Arduino. LaunchEd Global Microsoft AI program.',
  },
  {
    label: 'IMPROVING',
    color: '#ff3399',
    icon: '🚀',
    text: 'Iterating, refining, building more ambitious projects. The journey continues...',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section" style={{ background: 'rgba(8,13,26,0.4)' }}>
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Experience</div>
          <div className="section-divider" />
          <p className="section-subtitle">journey.log</p>
        </div>

        {/* LaunchEd Global */}
        <div className="glass-card" style={{
          padding: '2rem', marginBottom: '3rem',
          borderLeft: '3px solid #00f5ff',
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              width: 60, height: 60, borderRadius: 12, flexShrink: 0,
              background: 'linear-gradient(135deg, rgba(0,245,255,0.2), rgba(180,74,255,0.2))',
              border: '1px solid rgba(0,245,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.8rem',
            }}>🎓</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-main)', fontSize: '1.25rem', fontWeight: 700, color: '#e8eaf0' }}>
                  LaunchEd Global
                </h3>
                <span className="badge badge-cyan">Microsoft Learning Ecosystem</span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: '#00f5ff', marginBottom: '0.75rem' }}>
                Artificial Intelligence Program
              </div>
              <p style={{ color: '#8892b0', lineHeight: 1.7, fontSize: '0.9rem', maxWidth: 640 }}>
                Completed an Artificial Intelligence program under the LaunchEd Global initiative, operating
                within the Microsoft learning ecosystem. Gained foundational knowledge in AI concepts and
                how technology can be applied to solve real-world challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570', marginBottom: '1.5rem' }}>
            // My Development Journey
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', position: 'relative' }} className="timeline-grid">
            <div style={{
              position: 'absolute', top: '2rem', left: '12.5%', right: '12.5%',
              height: 2, background: 'linear-gradient(90deg, #00f5ff, #b44aff, #39ff14, #ff3399)',
              zIndex: 0,
            }} className="timeline-line" />
            {phases.map((phase, i) => (
              <div key={phase.label} style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%', margin: '0 auto 1.25rem',
                  background: `${phase.color}20`, border: `2px solid ${phase.color}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem', boxShadow: `0 0 20px ${phase.color}40`,
                  background: 'var(--bg-primary)',
                }}>{phase.icon}</div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700,
                  color: phase.color, letterSpacing: '0.1em', marginBottom: '0.75rem',
                }}>{phase.label}</div>
                <div className="glass-card" style={{ padding: '1rem', fontSize: '0.8rem', color: '#8892b0', lineHeight: 1.5, textAlign: 'left' }}>
                  {phase.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .timeline-grid{grid-template-columns:1fr !important; gap:1.5rem !important;}
          .timeline-line{display:none;}
        }
        @media(max-width:900px){
          .timeline-grid{grid-template-columns:1fr 1fr !important;}
          .timeline-line{display:none;}
        }
      `}</style>
    </section>
  )
}
