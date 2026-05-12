import { useEffect, useState } from 'react'

export default function App() {
  const [timestamp, setTimestamp] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const now = new Date()
    setTimestamp(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC')
    requestAnimationFrame(() => setVisible(true))
  }, [])

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body {
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0f0f11 0%, #1a1a2e 50%, #16213e 100%);
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
          color: #e8eaf6;
        }
        .container {
          text-align: center;
          padding: 2rem;
          opacity: 0;
          transform: translateY(16px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .container.visible {
          opacity: 1;
          transform: translateY(0);
        }
        h1 {
          font-size: clamp(2.5rem, 8vw, 6rem);
          font-weight: 700;
          letter-spacing: -0.02em;
          background: linear-gradient(90deg, #a78bfa, #60a5fa, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
        }
        .subtitle {
          margin-top: 1rem;
          font-size: clamp(0.9rem, 2vw, 1.1rem);
          color: #94a3b8;
          letter-spacing: 0.04em;
        }
        .timestamp {
          display: block;
          margin-top: 2rem;
          font-family: 'Courier New', Courier, monospace;
          font-size: 0.75rem;
          color: #475569;
          letter-spacing: 0.08em;
        }
      `}</style>
      <div className={`container${visible ? ' visible' : ''}`}>
        <h1>Hello World</h1>
        <p className="subtitle">A minimalist starting point.</p>
        {timestamp && <span className="timestamp">{timestamp}</span>}
      </div>
    </>
  )
}
