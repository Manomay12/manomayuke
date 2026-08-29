import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function AIOrb3D() {
  const meshRef = useRef()
  const ringsRef = useRef([])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5
      meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.3
    }
    ringsRef.current.forEach((r, i) => {
      if (r) r.rotation.z = t * (i % 2 === 0 ? 0.6 : -0.4) + i
    })
  })

  const rings = [1.4, 1.8, 2.2]
  const ringTilts = [0, Math.PI / 4, Math.PI / 3]

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.9, 2]} />
        <meshStandardMaterial
          color="#001a2e" emissive="#00f5ff"
          emissiveIntensity={0.6} wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial
          color="#00f5ff" transparent opacity={0.08}
          emissive="#00f5ff" emissiveIntensity={0.4}
        />
      </mesh>
      {rings.map((r, i) => {
        const pts = []
        for (let j = 0; j <= 128; j++) {
          const a = (j / 128) * Math.PI * 2
          pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r))
        }
        const geom = new THREE.BufferGeometry().setFromPoints(pts)
        return (
          <group key={i} ref={el => ringsRef.current[i] = el} rotation={[ringTilts[i], 0, 0]}>
            <line geometry={geom}>
              <lineBasicMaterial color={i % 2 === 0 ? '#00f5ff' : '#b44aff'} opacity={0.4} transparent />
            </line>
          </group>
        )
      })}
    </group>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Projects</div>
          <div className="section-divider" />
          <p className="section-subtitle">things_i_built()</p>
        </div>

        {/* FEATURED: IntelAssit AI */}
        <div className="glass-card" style={{
          padding: '2.5rem', marginBottom: '1.5rem',
          border: '1px solid rgba(0,245,255,0.3)',
          background: 'rgba(0,245,255,0.03)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: 300,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0.5,
          }} className="proj-canvas">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[3, 3, 3]} intensity={2} color="#00f5ff" />
              <pointLight position={[-3, -3, 3]} intensity={1} color="#b44aff" />
              <AIOrb3D />
            </Canvas>
          </div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '60%' }} className="proj-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-green" style={{ animation: 'pulse 2s infinite' }}>
                🔴 Currently Building
              </span>
              <span className="badge badge-cyan">Featured Project</span>
              <span className="badge badge-purple">AI</span>
            </div>

            <h3 style={{ fontFamily: 'var(--font-main)', fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, color: '#e8eaf0', marginBottom: '1rem' }}>
              IntelAssit <span style={{ color: '#00f5ff' }}>AI</span>
            </h3>

            <p style={{ color: '#8892b0', lineHeight: 1.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              An AI Assistant currently in development, focused on intelligent interaction, useful automation
              and practical AI experimentation. This is my main ongoing project where I explore what AI
              assistants can really do beyond chat.
            </p>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {['Python', 'AI', 'Automation', 'In Development'].map(t => (
                <span key={t} className="badge badge-cyan">{t}</span>
              ))}
            </div>

            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.8rem',
              color: '#4a5570', marginBottom: '1.5rem',
              background: 'rgba(0,0,0,0.3)', padding: '1rem',
              borderRadius: 8, border: '1px solid rgba(0,245,255,0.08)',
            }}>
              <span style={{ color: '#00f5ff' }}>// status: </span>
              <span style={{ color: '#39ff14' }}>actively_building</span>
              <br />
              <span style={{ color: '#00f5ff' }}>// focus: </span>
              <span style={{ color: '#e8eaf0' }}>intelligent_interaction + automation</span>
            </div>

            <a href="https://github.com/Manomay12" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'inline-flex' }}>
              View on GitHub →
            </a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="proj-bottom-grid">
          {/* Jargon Translator */}
          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="badge badge-purple">Completed</span>
              <span className="badge badge-cyan">NLP</span>
            </div>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📖</div>
            <h3 style={{ fontFamily: 'var(--font-main)', fontSize: '1.4rem', fontWeight: 700, color: '#e8eaf0', marginBottom: '0.75rem' }}>
              Jargon Translator
            </h3>
            <p style={{ color: '#8892b0', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Simplifies complex or technical jargon into easier, understandable language.
              Making knowledge more accessible — one term at a time.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {['Python', 'NLP', 'Text Processing'].map(t => (
                <span key={t} className="badge badge-purple">{t}</span>
              ))}
            </div>
            <a href="https://github.com/Manomay12/Jargon-Translator" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'inline-flex', fontSize: '0.82rem', padding: '0.6rem 1.2rem' }}>
              View Project →
            </a>
          </div>

          {/* Next Project Card */}
          <div className="glass-card" style={{
            padding: '2rem', textAlign: 'center',
            border: '1px dashed rgba(180,74,255,0.3)',
            background: 'rgba(180,74,255,0.02)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            minHeight: 280,
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'rgba(180,74,255,0.1)', border: '1px solid rgba(180,74,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', marginBottom: '1.25rem',
            }}>⚗️</div>
            <span className="badge badge-purple" style={{ marginBottom: '1rem' }}>Idea Lab</span>
            <h3 style={{ fontFamily: 'var(--font-main)', fontSize: '1.2rem', fontWeight: 700, color: '#e8eaf0', marginBottom: '0.75rem' }}>
              Next Project / Idea Lab
            </h3>
            <p style={{ color: '#4a5570', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1rem' }}>
              Something is brewing... experiments with Generative AI, embedded systems,
              and game mechanics. Stay tuned.
            </p>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#b44aff' }}>
              status: brewing...
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @media(max-width:768px){
          .proj-canvas{display:none !important;}
          .proj-content{max-width:100% !important;}
          .proj-bottom-grid{grid-template-columns:1fr !important;}
        }
      `}</style>
    </section>
  )
}
