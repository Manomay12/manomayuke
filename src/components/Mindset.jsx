const cards = [
  {
    icon: '🏗️',
    title: 'Learn by Building',
    color: '#00f5ff',
    desc: 'Theory is great. But I learn fastest when I\'m actually building something — even if it breaks the first time.',
    code: 'learn() { build() }',
  },
  {
    icon: '🔧',
    title: 'Solve Problems',
    color: '#b44aff',
    desc: 'Technology is most powerful when it solves a real problem for a real person. That\'s the goal.',
    code: 'if problem: solve()',
  },
  {
    icon: '🎮',
    title: 'Games Are Technology',
    color: '#39ff14',
    desc: 'Games are sophisticated software — AI, physics, UX, optimization. Building games teaches you everything.',
    code: 'game.run() → learn++',
  },
  {
    icon: '🧪',
    title: 'Keep Experimenting',
    color: '#ff3399',
    desc: 'Experiments fail. That\'s the point. Every failed experiment is data — and data is valuable.',
    code: 'experiment() → data',
  },
]

export default function Mindset() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Mindset</div>
          <div className="section-divider" />
          <p className="section-subtitle">how_i_think()</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }} className="mindset-grid">
          {cards.map(card => (
            <div key={card.title} className="glass-card" style={{
              padding: '2rem', borderTop: `2px solid ${card.color}`,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -40, right: -40, width: 120, height: 120,
                borderRadius: '50%', background: `${card.color}08`,
                pointerEvents: 'none',
              }} />
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{card.icon}</div>
              <h3 style={{
                fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '1.15rem',
                color: '#e8eaf0', marginBottom: '0.75rem',
              }}>{card.title}</h3>
              <p style={{ color: '#8892b0', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                {card.desc}
              </p>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: card.color,
                background: `${card.color}0d`, padding: '0.5rem 0.75rem', borderRadius: 6,
                border: `1px solid ${card.color}25`, display: 'inline-block',
              }}>
                {card.code}
              </div>
            </div>
          ))}
        </div>

        {/* Quote Banner */}
        <div className="glass-card" style={{
          marginTop: '2rem', padding: '2.5rem',
          textAlign: 'center', border: '1px solid rgba(0,245,255,0.2)',
          background: 'linear-gradient(135deg, rgba(0,245,255,0.04), rgba(180,74,255,0.04))',
        }}>
          <div style={{
            fontFamily: 'var(--font-main)', fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
            fontWeight: 600, color: '#e8eaf0', fontStyle: 'italic', lineHeight: 1.5,
            marginBottom: '1rem',
          }}>
            "I don't just want to learn technology.<br />I want to{' '}
            <span style={{
              background: 'linear-gradient(135deg, #00f5ff, #b44aff)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>build things</span> with it."
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570' }}>
            — Manomay Uke
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:640px){ .mindset-grid{grid-template-columns:1fr !important;} }
      `}</style>
    </section>
  )
}
