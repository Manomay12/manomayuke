import { useState, useEffect, useRef, useCallback } from 'react'

const GRID_COLS = 8
const GRID_ROWS = 6
const GAME_DURATION = 30

function NeuralNode({ active, onClick, index }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', paddingTop: '100%', position: 'relative',
        background: active
          ? 'radial-gradient(circle, #00f5ff, #b44aff)'
          : 'rgba(0,245,255,0.05)',
        border: active ? '2px solid #00f5ff' : '1px solid rgba(0,245,255,0.12)',
        borderRadius: 8, cursor: 'pointer', transition: 'all 0.12s ease',
        boxShadow: active ? '0 0 24px rgba(0,245,255,0.8), 0 0 48px rgba(180,74,255,0.4)' : 'none',
        transform: active ? 'scale(1.08)' : 'scale(1)',
        animation: active ? 'nodeGlow 0.3s ease' : 'none',
      }}
    />
  )
}

export default function FunZone() {
  const [gameState, setGameState] = useState('idle') // idle | playing | ended
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(() => parseInt(localStorage.getItem('neural_best') || '0'))
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [activeNode, setActiveNode] = useState(null)
  const timerRef = useRef(null)
  const nodeTimerRef = useRef(null)

  const spawnNode = useCallback(() => {
    const idx = Math.floor(Math.random() * GRID_COLS * GRID_ROWS)
    setActiveNode(idx)
    nodeTimerRef.current = setTimeout(() => setActiveNode(null), 800)
  }, [])

  const startGame = () => {
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setActiveNode(null)
    setGameState('playing')
  }

  useEffect(() => {
    if (gameState !== 'playing') return
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          clearTimeout(nodeTimerRef.current)
          setActiveNode(null)
          setGameState('ended')
          return 0
        }
        return t - 1
      })
    }, 1000)
    const nodeInterval = setInterval(spawnNode, 700)
    return () => {
      clearInterval(timerRef.current)
      clearInterval(nodeInterval)
      clearTimeout(nodeTimerRef.current)
    }
  }, [gameState, spawnNode])

  useEffect(() => {
    if (gameState === 'ended' && score > bestScore) {
      setBestScore(score)
      localStorage.setItem('neural_best', String(score))
    }
  }, [gameState, score, bestScore])

  const handleNodeClick = (idx) => {
    if (gameState !== 'playing' || activeNode !== idx) return
    setScore(s => s + 1)
    setActiveNode(null)
    clearTimeout(nodeTimerRef.current)
  }

  const getEndMessage = () => {
    if (score < 8) return { msg: 'AI systems need more training!', emoji: '🤖', color: '#8892b0' }
    if (score < 18) return { msg: 'Nice reflexes, human!', emoji: '⚡', color: '#00f5ff' }
    return { msg: 'Neural network level: Activated!', emoji: '🧠', color: '#39ff14' }
  }

  const timerPct = (timeLeft / GAME_DURATION) * 100
  const timerColor = timeLeft > 15 ? '#00f5ff' : timeLeft > 7 ? '#ffbd2e' : '#ff3399'

  return (
    <section id="funzone" className="section" style={{ background: 'rgba(8,13,26,0.4)' }}>
      <div className="container">
        <div style={{ marginBottom: '3.5rem' }}>
          <div className="section-title">Fun Zone</div>
          <div className="section-divider" />
          <p className="section-subtitle">games_are_technology()</p>
        </div>

        <div className="glass-card" style={{ padding: '2rem', maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-main)', fontSize: '1.4rem', fontWeight: 700, color: '#e8eaf0', marginBottom: '0.25rem' }}>
              🧠 AI Neural Reflex
            </h3>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#4a5570' }}>
              Click the glowing node before it vanishes • 30 seconds
            </p>
          </div>

          {/* HUD */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.6rem', fontWeight: 700, color: '#00f5ff' }}>{score}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#4a5570', letterSpacing: '0.1em' }}>SCORE</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.6rem', fontWeight: 700, color: '#b44aff' }}>{bestScore}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#4a5570', letterSpacing: '0.1em' }}>BEST</div>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.6rem', fontWeight: 700, color: timerColor }}>{timeLeft}s</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#4a5570', letterSpacing: '0.1em' }}>TIME</div>
            </div>
          </div>

          {/* Timer bar */}
          <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden', marginBottom: '1.25rem' }}>
            <div style={{
              height: '100%', width: `${timerPct}%`,
              background: `linear-gradient(90deg, ${timerColor}, ${timerColor}88)`,
              transition: 'width 1s linear, background 0.5s',
              borderRadius: 2,
            }} />
          </div>

          {/* Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
            gap: 6, marginBottom: '1.5rem',
          }}>
            {Array.from({ length: GRID_COLS * GRID_ROWS }).map((_, i) => (
              <NeuralNode
                key={i} index={i}
                active={activeNode === i && gameState === 'playing'}
                onClick={() => handleNodeClick(i)}
              />
            ))}
          </div>

          {/* Controls & messages */}
          {gameState === 'idle' && (
            <div style={{ textAlign: 'center' }}>
              <button className="btn-primary" onClick={startGame} style={{ margin: '0 auto' }}>
                ⚡ Start Game
              </button>
            </div>
          )}

          {gameState === 'playing' && (
            <div style={{ textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570' }}>
              Click the glowing node!
            </div>
          )}

          {gameState === 'ended' && (() => {
            const { msg, emoji, color } = getEndMessage()
            return (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{emoji}</div>
                <div style={{ fontFamily: 'var(--font-main)', fontSize: '1.1rem', fontWeight: 700, color, marginBottom: '0.25rem' }}>
                  {msg}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#4a5570', marginBottom: '1.5rem' }}>
                  Final Score: {score} | Best: {bestScore}
                </div>
                <button className="btn-primary" onClick={startGame}>
                  🔄 Try Again
                </button>
              </div>
            )
          })()}
        </div>
      </div>

      <style>{`
        @keyframes nodeGlow {
          0%{box-shadow:0 0 0 rgba(0,245,255,0)}
          100%{box-shadow:0 0 24px rgba(0,245,255,0.8),0 0 48px rgba(180,74,255,0.4)}
        }
      `}</style>
    </section>
  )
}
