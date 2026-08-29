const skillGroups = [
  {
    status: 'BUILDING',
    color: '#00f5ff',
    icon: '⚙️',
    desc: 'Actively using in projects',
    skills: [
      { name: 'Python', icon: '🐍', desc: 'Main language for AI & scripting' },
      { name: 'C', icon: '⚡', desc: 'Low-level programming & logic' },
      { name: 'Java', icon: '☕', desc: 'OOP concepts & applications' },
    ],
  },
  {
    status: 'LEARNING',
    color: '#b44aff',
    icon: '📚',
    desc: 'Currently studying & experimenting',
    skills: [
      { name: 'SQL', icon: '🗄️', desc: 'Databases & data querying' },
      { name: 'Generative AI', icon: '🤖', desc: 'LLMs, prompts & AI APIs' },
      { name: 'AI / ML', icon: '🧠', desc: 'Machine learning fundamentals' },
    ],
  },
  {
    status: 'EXPLORING',
    color: '#39ff14',
    icon: '🔭',
    desc: 'Curious and diving in',
    skills: [
      { name: 'Arduino', icon: '🔌', desc: 'Embedded systems & hardware' },
      { name: 'React', icon: '⚛️', desc: 'This portfolio! Web dev basics' },
      { name: 'Game Dev', icon: '🎮', desc: 'Logic meets creativity' },
    ],
  },
]

function SkillCard({ skill, color }) {
  return (
    <div className="glass-card" style={{
      padding: '1.25rem', display: 'flex', alignItems: 'flex-start',
      gap: '1rem', cursor: 'default',
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 10, flexShrink: 0,
        background: `${color}18`, border: `1px solid ${color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.3rem',
      }}>{skill.icon}</div>
      <div>
        <div style={{ fontFamily: 'var(--font-main)', fontWeight: 600, fontSize: '0.95rem', color: '#e8eaf0', marginBottom: '0.25rem' }}>{skill.name}</div>
        <div style={{ fontSize: '0.78rem', color: '#8892b0', lineHeight: 1.4 }}>{skill.desc}</div>
      </div>
    </div>
  )
}

function GroupCard({ group }) {
  const colorClass = group.color === '#00f5ff' ? 'badge-cyan' : group.color === '#b44aff' ? 'badge-purple' : 'badge-green'
  return (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.5rem' }}>{group.icon}</span>
        <span className={`badge ${colorClass}`}>{group.status}</span>
      </div>
      <div style={{ fontSize: '0.8rem', color: '#4a5570', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem' }}>{group.desc}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {group.skills.map(s => <SkillCard key={s.name} skill={s} color={group.color} />)}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'rgba(8,13,26,0.4)' }}>
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Skills & Stack</div>
          <div className="section-divider" />
          <p className="section-subtitle">skill_levels.json — honest, no fake percentages</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="skills-grid">
          {skillGroups.map(g => <GroupCard key={g.status} group={g} />)}
        </div>

        <div className="glass-card" style={{
          marginTop: '2rem', padding: '1.5rem 2rem',
          display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570' }}>// Tools & Ecosystem:</span>
          {['VS Code', 'GitHub', 'Google Colab', 'Arduino IDE', 'Microsoft AI'].map(t => (
            <span key={t} className="badge badge-cyan">{t}</span>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:900px){ .skills-grid{grid-template-columns:1fr 1fr !important;} }
        @media(max-width:580px){ .skills-grid{grid-template-columns:1fr !important;} }
      `}</style>
    </section>
  )
}
