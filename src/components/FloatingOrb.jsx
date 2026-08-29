import { useEffect, useRef } from 'react'

export default function FloatingOrb() {
  const orbRef = useRef()

  useEffect(() => {
    let angle = 0
    let frame
    const animate = () => {
      angle += 0.008
      if (orbRef.current) {
        const x = 92 + Math.sin(angle * 1.3) * 4
        const y = 20 + Math.cos(angle) * 8
        orbRef.current.style.right = `${100 - x}%`
        orbRef.current.style.top = `${y}%`
      }
      frame = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      ref={orbRef}
      style={{
        position: 'fixed', zIndex: 4, pointerEvents: 'none',
        width: 80, height: 80, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(180,74,255,0.6) 0%, rgba(0,245,255,0.2) 60%, transparent 100%)',
        filter: 'blur(8px)',
        transition: 'right 0.1s, top 0.1s',
        boxShadow: '0 0 40px rgba(180,74,255,0.4)',
      }}
    >
      <div style={{
        width: '100%', height: '100%', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,245,255,0.8) 0%, transparent 60%)',
        animation: 'orbPulse 3s ease-in-out infinite',
      }} />
      <style>{`
        @keyframes orbPulse {
          0%,100%{opacity:0.6;transform:scale(1)}
          50%{opacity:1;transform:scale(1.2)}
        }
      `}</style>
    </div>
  )
}
