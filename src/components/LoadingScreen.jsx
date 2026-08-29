import { useState, useEffect } from 'react'

const steps = [
  { text: 'Initializing Manomay.exe', delay: 600 },
  { text: 'Loading AI modules', delay: 1200 },
  { text: 'Loading creativity', delay: 1800 },
  { text: 'Loading projects', delay: 2400 },
  { text: 'System ready', delay: 3000 },
]

export default function LoadingScreen({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [chars, setChars] = useState([])

  useEffect(() => {
    const timers = steps.map((step, i) =>
      setTimeout(() => setCurrentStep(i + 1), step.delay)
    )
    const progressInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progressInterval); return 100 }
        return p + 2
      })
    }, 60)
    const completeTimer = setTimeout(onComplete, 3800)
    return () => { timers.forEach(clearTimeout); clearTimeout(completeTimer); clearInterval(progressInterval) }
  }, [onComplete])

  useEffect(() => {
    const randomChars = '01アイウエオカキクケコABCDEFGH#$%@!&*'
    const interval = setInterval(() => {
      setChars(Array.from({ length: 40 }, () => ({
        char: randomChars[Math.floor(Math.random() * randomChars.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.4 + 0.1,
      })))
    }, 100)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#050810',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      zIndex: 9999, overflow: 'hidden',
      fontFamily: 'var(--font-mono)',
    }}>
      {chars.map((c, i) => (
        <span key={i} style={{
          position: 'absolute', left: `${c.x}%`, top: `${c.y}%`,
          color: '#00f5ff', opacity: c.opacity, fontSize: '0.8rem',
          pointerEvents: 'none', userSelect: 'none',
        }}>{c.char}</span>
      ))}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', width: '90%', maxWidth: 480 }}>
        <div style={{
          width: 80, height: 80, margin: '0 auto 2rem',
          border: '2px solid transparent',
          borderRadius: '50%',
          background: 'linear-gradient(#050810, #050810) padding-box, linear-gradient(135deg, #00f5ff, #b44aff) border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'spin 2s linear infinite',
          boxShadow: '0 0 30px rgba(0,245,255,0.3)',
        }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%',
            background: 'radial-gradient(circle, #00f5ff33, transparent)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem',
          }}>🤖</div>
        </div>

        <div style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 700, color: '#e8eaf0', marginBottom: '0.5rem' }}>
          MANOMAY.<span style={{ color: '#00f5ff' }}>EXE</span>
        </div>
        <div style={{ color: '#8892b0', fontSize: '0.75rem', marginBottom: '2.5rem', letterSpacing: '0.2em' }}>
          AI DEVELOPER IN PROGRESS
        </div>

        <div style={{ background: 'rgba(0,245,255,0.05)', border: '1px solid rgba(0,245,255,0.15)', borderRadius: 8, padding: '1.5rem', marginBottom: '1.5rem', textAlign: 'left' }}>
          {steps.slice(0, currentStep).map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', fontSize: '0.8rem' }}>
              <span style={{ color: '#39ff14', flexShrink: 0 }}>✓</span>
              <span style={{ color: '#8892b0' }}>{step.text}</span>
              <span style={{ color: '#00f5ff', marginLeft: 'auto' }}>OK</span>
            </div>
          ))}
          {currentStep < steps.length && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.8rem' }}>
              <span style={{ color: '#00f5ff', animation: 'blink 0.8s infinite' }}>▶</span>
              <span style={{ color: '#e8eaf0' }}>{steps[currentStep].text}<span style={{ animation: 'blink 0.8s infinite' }}>_</span></span>
            </div>
          )}
        </div>

        <div style={{ position: 'relative', height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden', marginBottom: '0.75rem' }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #00f5ff, #b44aff)',
            borderRadius: 2, transition: 'width 0.1s ease',
            boxShadow: '0 0 10px rgba(0,245,255,0.5)',
          }} />
        </div>
        <div style={{ color: '#4a5570', fontSize: '0.7rem' }}>{progress}% LOADED</div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
        @keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }
      `}</style>
    </div>
  )
}
