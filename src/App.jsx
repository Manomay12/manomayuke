import { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Mindset from './components/Mindset'
import FunZone from './components/FunZone'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingOrb from './components/FloatingOrb'

function App() {
  const [loading, setLoading] = useState(true)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [easterEgg, setEasterEgg] = useState(0)
  const [easterEggActive, setEasterEggActive] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleLogoClick = () => {
    const next = easterEgg + 1
    setEasterEgg(next)
    if (next >= 7) {
      setEasterEggActive(true)
      setEasterEgg(0)
      setTimeout(() => setEasterEggActive(false), 4000)
    }
  }

  if (loading) return <LoadingScreen onComplete={() => setLoading(false)} />

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="animated-grid" />
      <div className="noise-overlay" />
      <div className="cursor-glow" style={{ left: cursorPos.x, top: cursorPos.y }} />
      {easterEggActive && (
        <div style={{
          position: 'fixed', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          zIndex: 9999, background: 'rgba(0,0,0,0.92)',
          border: '2px solid #00f5ff', borderRadius: 16,
          padding: '2rem 3rem', textAlign: 'center',
          fontFamily: 'var(--font-mono)', color: '#00f5ff',
          boxShadow: '0 0 60px rgba(0,245,255,0.5)',
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤖</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>DEVELOPER MODE UNLOCKED</div>
          <div style={{ fontSize: '0.75rem', marginTop: '0.5rem', color: '#b44aff' }}>
            Access Level: Root | Status: Curious Human Detected
          </div>
        </div>
      )}
      <Navbar onLogoClick={handleLogoClick} />
      <FloatingOrb />
      <main style={{ position: 'relative', zIndex: 3 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Mindset />
        <FunZone />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
