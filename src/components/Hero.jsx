import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function NeuralCore() {
  const groupRef = useRef()
  const nodeRefs = useRef([])
  const particlesRef = useRef()
  const [hovered, setHovered] = useState(false)

  const nodes = [
    [0, 0, 0], [1.8, 0.6, 0.3], [-1.8, 0.6, -0.3],
    [0.9, 1.8, 0.6], [-0.9, 1.8, -0.6], [1.2, -1.5, 0.4],
    [-1.2, -1.5, -0.4], [0, -2, 0.8], [2.2, -0.5, -0.8],
    [-2.2, -0.5, 0.8], [0, 2.4, 0], [1.5, 1.2, -1],
    [-1.5, 1.2, 1],
  ]

  const connections = [
    [0,1],[0,2],[0,3],[0,4],[0,5],[0,6],
    [1,3],[1,8],[2,4],[2,9],[3,10],[4,10],
    [5,6],[5,7],[6,7],[1,11],[2,12],[11,10],[12,10],
    [8,5],[9,6],[3,11],[4,12],
  ]

  const particles = new Float32Array(900)
  for (let i = 0; i < 300; i++) {
    const angle = Math.random() * Math.PI * 2
    const radius = 2.5 + Math.random() * 2.5
    particles[i * 3] = Math.cos(angle) * radius
    particles[i * 3 + 1] = (Math.random() - 0.5) * 5
    particles[i * 3 + 2] = Math.sin(angle) * radius
  }

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.25
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.12
    }
    nodeRefs.current.forEach((node, i) => {
      if (node) {
        const pulse = Math.sin(t * 2 + i * 0.7) * 0.12 + 1
        node.scale.setScalar(pulse * (hovered ? 1.3 : 1))
      }
    })
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.1
    }
  })

  const linePoints = connections.map(([a, b]) => {
    const pts = [new THREE.Vector3(...nodes[a]), new THREE.Vector3(...nodes[b])]
    return pts
  })

  return (
    <group ref={groupRef}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos} ref={el => nodeRefs.current[i] = el}>
          <sphereGeometry args={[i === 0 ? 0.22 : 0.12, 16, 16]} />
          <meshStandardMaterial
            color={i === 0 ? '#00f5ff' : i % 3 === 0 ? '#b44aff' : '#00c8d4'}
            emissive={i === 0 ? '#00f5ff' : i % 3 === 0 ? '#b44aff' : '#00c8d4'}
            emissiveIntensity={hovered ? 2.5 : 1.5}
            transparent opacity={0.9}
          />
        </mesh>
      ))}

      {linePoints.map((pts, i) => {
        const geom = new THREE.BufferGeometry().setFromPoints(pts)
        return (
          <line key={i} geometry={geom}>
            <lineBasicMaterial
              color={i % 2 === 0 ? '#00f5ff' : '#b44aff'}
              opacity={0.35} transparent
            />
          </line>
        )
      })}

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00f5ff" size={0.025}
          transparent opacity={0.5}
          sizeAttenuation
        />
      </points>

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <MeshDistortMaterial
          color="#001a2e" emissive="#00f5ff"
          emissiveIntensity={0.3} distort={0.4}
          speed={2} transparent opacity={0.6}
        />
      </mesh>
    </group>
  )
}

function Ring({ radius, speed, color, tilt }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * speed
      ref.current.rotation.z = state.clock.elapsedTime * speed * 0.3
    }
  })
  const pts = []
  for (let i = 0; i <= 128; i++) {
    const a = (i / 128) * Math.PI * 2
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius))
  }
  const geom = new THREE.BufferGeometry().setFromPoints(pts)
  return (
    <group ref={ref} rotation={[tilt, 0, 0]}>
      <line geometry={geom}>
        <lineBasicMaterial color={color} opacity={0.25} transparent />
      </line>
    </group>
  )
}

const roles = [
  'AI Developer in Progress',
  'Builder & Experimenter',
  'Problem Solver',
  'Python Developer',
  'Curious Human',
]

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const role = roles[roleIdx]
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
        return () => clearTimeout(t)
      } else {
        setRoleIdx((roleIdx + 1) % roles.length)
        setTyping(true)
      }
    }
  }, [displayed, typing, roleIdx])

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      position: 'relative', overflow: 'hidden', paddingTop: 64,
    }}>
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(0,245,255,0.05) 0%, transparent 70%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '3rem', alignItems: 'center', minHeight: 'calc(100vh - 64px)',
          padding: '3rem 0',
        }} className="hero-grid">

          <div className="hero-text">
            <div className="badge badge-cyan" style={{ marginBottom: '1.5rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00f5ff', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              Available for Learning & Collaboration
            </div>

            <h1 style={{
              fontFamily: 'var(--font-main)', fontWeight: 700,
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              lineHeight: 1.1, marginBottom: '0.5rem',
              color: '#e8eaf0',
            }}>
              Hi, I'm{' '}
              <span style={{
                background: 'linear-gradient(135deg, #00f5ff, #b44aff)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>Manomay Uke</span>
            </h1>

            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 'clamp(1rem, 2.5vw, 1.35rem)',
              color: '#8892b0', marginBottom: '1.5rem', minHeight: '1.8rem',
              display: 'flex', alignItems: 'center', gap: '0.25rem',
            }}>
              <span style={{ color: '#00f5ff' }}>{'>'}</span>
              <span style={{ color: '#e8eaf0' }}>{displayed}</span>
              <span style={{ color: '#00f5ff', animation: 'blink 0.8s infinite' }}>|</span>
            </div>

            <blockquote style={{
              borderLeft: '3px solid #b44aff', paddingLeft: '1rem',
              color: '#8892b0', fontStyle: 'italic', fontSize: '0.95rem',
              marginBottom: '2.5rem', lineHeight: 1.6,
            }}>
              "I don't just want to learn technology. I want to build things with it."
            </blockquote>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={scrollToAbout}>
                🚀 Explore My Work
              </button>
              <a href="https://github.com/Manomay12" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                ⬡ View GitHub
              </a>
            </div>

            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              {[
                { num: '2', label: 'Projects Built' },
                { num: '3', label: 'Languages' },
                { num: '∞', label: 'Curiosity' },
              ].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-main)', fontSize: '1.8rem', fontWeight: 700, color: '#00f5ff' }}>{s.num}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: '#4a5570', letterSpacing: '0.1em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-canvas" style={{ height: 500, position: 'relative' }}>
            <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
              <ambientLight intensity={0.3} />
              <pointLight position={[5, 5, 5]} intensity={1.5} color="#00f5ff" />
              <pointLight position={[-5, -5, -5]} intensity={0.8} color="#b44aff" />
              <pointLight position={[0, 5, -5]} intensity={0.5} color="#ffffff" />
              <NeuralCore />
              <Ring radius={3.5} speed={0.4} color="#00f5ff" tilt={0.4} />
              <Ring radius={4.2} speed={-0.3} color="#b44aff" tilt={1.2} />
              <Ring radius={5} speed={0.2} color="#00f5ff" tilt={0.8} />
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
            </Canvas>
            <div style={{
              position: 'absolute', bottom: '1rem', left: '50%', transform: 'translateX(-50%)',
              fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#4a5570',
              letterSpacing: '0.1em', whiteSpace: 'nowrap',
            }}>
              INTERACTIVE — DRAG TO ROTATE
            </div>
          </div>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        animation: 'float 2s ease-in-out infinite', zIndex: 2,
      }}>
        <div style={{ width: 1, height: 60, background: 'linear-gradient(to bottom, transparent, #00f5ff)' }} />
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes float { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(10px)} }
        @media(max-width:768px){
          .hero-grid{grid-template-columns:1fr !important; padding:1.5rem 0 !important;}
          .hero-canvas{height:350px !important; order:-1;}
          .hero-text{text-align:center;}
          .hero-text blockquote{text-align:left;}
          .hero-text > div:last-child{justify-content:center;}
        }
      `}</style>
    </section>
  )
}
