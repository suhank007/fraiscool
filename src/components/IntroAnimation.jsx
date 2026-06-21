import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Simplified but recognizable France outline SVG path (300×255 viewBox)
const FRANCE_PATH =
  'M 90,8 L 128,5 L 170,10 L 208,26 L 248,52 L 268,88 L 270,126 L 258,158 L 238,186 L 212,212 L 186,238 L 155,248 L 118,248 L 80,230 L 45,205 L 20,175 L 15,145 L 22,118 L 32,96 L 36,74 L 44,56 L 58,40 L 72,27 L 84,16 Z'

// Paris position in the 300×255 coordinate space
const PARIS = { x: 182, y: 78 }

function FanSVG({ phase, fanRef }) {
  const blades = [0, 72, 144, 216, 288]

  return (
    <svg
      ref={fanRef}
      width="260"
      height="260"
      viewBox="0 0 260 260"
      style={{
        filter: 'drop-shadow(0 0 28px rgba(14,165,233,0.5))',
        overflow: 'visible',
      }}
    >
      <defs>
        <linearGradient id="blade1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient id="blade2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </radialGradient>
      </defs>

      {/* Fan blades — each is a teardrop shape rotated around center (130,130) */}
      {blades.map((angle, i) => (
        <g key={i} transform={`rotate(${angle}, 130, 130)`}>
          <path
            d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
            fill={i % 2 === 0 ? 'url(#blade1)' : 'url(#blade2)'}
            opacity="0.93"
          />
        </g>
      ))}

      {/* Hub */}
      <circle cx="130" cy="130" r="22" fill="url(#hubGrad)" />
      <circle cx="130" cy="130" r="13" fill="white" opacity="0.95" />
      <circle cx="130" cy="130" r="5" fill="#0369A1" />
    </svg>
  )
}

function FranceHeatmap({ phase }) {
  const isCooling = phase >= 2
  const rings = [28, 52, 76]

  return (
    <svg
      width="320"
      height="268"
      viewBox="0 0 300 255"
      style={{ filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.4))' }}
    >
      <defs>
        <radialGradient id="mapHeat" cx="60%" cy="30%" r="60%">
          <stop
            offset="0%"
            stopColor={isCooling ? '#38BDF8' : '#FF4500'}
          />
          <stop
            offset="45%"
            stopColor={isCooling ? '#0EA5E9' : '#FF8C00'}
          />
          <stop
            offset="100%"
            stopColor={isCooling ? '#7DD3FC' : '#F59E0B'}
          />
        </radialGradient>
        <filter id="mapGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" />
        </filter>
      </defs>

      {/* France outline filled with gradient */}
      <motion.path
        d={FRANCE_PATH}
        fill="url(#mapHeat)"
        stroke={isCooling ? 'rgba(56,189,248,0.6)' : 'rgba(255,69,0,0.5)'}
        strokeWidth="2"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Heat rings from Paris */}
      {rings.map((r, i) => (
        <motion.circle
          key={i}
          cx={PARIS.x}
          cy={PARIS.y}
          r={r}
          fill="none"
          stroke={
            isCooling
              ? `rgba(56,189,248,${0.5 - i * 0.12})`
              : `rgba(255,69,0,${0.55 - i * 0.12})`
          }
          strokeWidth={2.5 - i * 0.5}
          animate={{ opacity: [0, 0.9, 0], scale: [0.7, 1.15, 0.7] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.55,
            ease: 'easeOut',
          }}
          style={{ transformOrigin: `${PARIS.x}px ${PARIS.y}px` }}
        />
      ))}

      {/* Paris dot */}
      <motion.circle
        cx={PARIS.x}
        cy={PARIS.y}
        r={7}
        fill={isCooling ? '#38BDF8' : '#FF4500'}
        stroke="white"
        strokeWidth="2"
        animate={{ r: [6, 9, 6] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Paris label */}
      <text
        x={PARIS.x + 12}
        y={PARIS.y + 4}
        fill="white"
        fontSize="12"
        fontWeight="800"
        fontFamily="Rubik, sans-serif"
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
      >
        Paris
      </text>

      {/* Temperature badge */}
      <motion.g
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <rect
          x={PARIS.x - 24}
          y={PARIS.y + 14}
          width="48"
          height="22"
          rx="11"
          fill={isCooling ? '#0EA5E9' : '#EF4444'}
          opacity="0.95"
        />
        <text
          x={PARIS.x}
          y={PARIS.y + 29}
          fill="white"
          fontSize="12"
          fontWeight="800"
          fontFamily="Rubik, sans-serif"
          textAnchor="middle"
        >
          {isCooling ? '22°C' : '42°C'}
        </text>
      </motion.g>

      {/* Corsica (small) */}
      <ellipse cx="252" cy="202" rx="10" ry="14" fill="url(#mapHeat)" opacity="0.7" />
    </svg>
  )
}

export default function IntroAnimation({ onComplete }) {
  const [phase, setPhase] = useState(0)
  const fanRef = useRef(null)

  // Control CSS-based fan spin speed
  useEffect(() => {
    if (!fanRef.current) return
    const durations = { 0: '2.2s', 1: '0.45s', 2: '4s', 3: '6s' }
    fanRef.current.style.animation = `fanSpin ${durations[phase] || '2s'} linear infinite`
  }, [phase])

  // Phase timeline
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 1400),   // fan spins up → show map
      setTimeout(() => setPhase(2), 3200),   // cooling transition
      setTimeout(() => setPhase(3), 4800),   // fade out begins
      setTimeout(() => onComplete(), 5600),  // reveal main site
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #030E1B 0%, #071A2E 100%)' }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      {/* Background ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background:
            phase >= 2
              ? 'radial-gradient(ellipse at 50% 45%, rgba(14,165,233,0.18) 0%, transparent 65%)'
              : phase >= 1
              ? 'radial-gradient(ellipse at 50% 45%, rgba(249,115,22,0.18) 0%, transparent 65%)'
              : 'none',
        }}
        transition={{ duration: 1.5 }}
      />

      {/* Particle dots background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(18)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 2 === 0 ? '#38BDF8' : '#F97316',
              opacity: 0.4,
            }}
            animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.8, 1.4, 0.8] }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* France heatmap — appears behind fan in phase 1+ */}
      <AnimatePresence>
        {phase >= 1 && (
          <motion.div
            className="absolute"
            style={{ top: '50%', left: '50%', transform: 'translate(-50%, -54%)' }}
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 0.82, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <FranceHeatmap phase={phase} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fan — always visible, spins throughout */}
      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.25 }}
        animate={{ opacity: 1, scale: phase >= 3 ? 0.4 : 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <FanSVG phase={phase} fanRef={fanRef} />
      </motion.div>

      {/* Brand name + tagline */}
      <motion.div
        className="absolute z-10 text-center"
        style={{ bottom: '14%' }}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: phase >= 1 ? 1 : 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1
          className="text-5xl font-black text-white tracking-widest"
          style={{ fontFamily: 'Rubik, sans-serif', letterSpacing: '0.18em' }}
        >
          FRAISCOOL
        </h1>
        <motion.p
          className="mt-2 text-sm font-semibold tracking-[0.28em] uppercase"
          animate={{
            color: phase >= 2 ? '#38BDF8' : '#F97316',
          }}
          transition={{ duration: 1.2 }}
        >
          {phase >= 2 ? 'La fraîcheur arrive — restez au frais' : 'Paris se réchauffe...'}
        </motion.p>
      </motion.div>

      {/* Skip button */}
      <button
        onClick={onComplete}
        className="absolute top-5 right-5 text-white/40 hover:text-white/70 text-sm font-medium transition-colors duration-200 cursor-pointer z-20"
        style={{ fontFamily: 'Nunito Sans, sans-serif' }}
      >
        Passer →
      </button>
    </motion.div>
  )
}
