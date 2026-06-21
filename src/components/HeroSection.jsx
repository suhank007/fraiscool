import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

// Decorative fan SVG for hero background
function DecorativeFan({ size = 480, opacity = 0.07 }) {
  const blades = [0, 72, 144, 216, 288]
  return (
    <svg width={size} height={size} viewBox="0 0 260 260" style={{ opacity }}>
      <defs>
        <linearGradient id="deco-blade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      {blades.map((angle, i) => (
        <g key={i} transform={`rotate(${angle}, 130, 130)`}>
          <path
            d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
            fill="url(#deco-blade)"
          />
        </g>
      ))}
      <circle cx="130" cy="130" r="22" fill="#0EA5E9" />
      <circle cx="130" cy="130" r="12" fill="white" opacity="0.6" />
    </svg>
  )
}

// Animated spinning fan for hero right side
function HeroFan() {
  return (
    <motion.div
      className="animate-float fan-drop-shadow"
      animate={{ rotate: 360 }}
      transition={{ rotate: { duration: 8, ease: 'linear', repeat: Infinity } }}
    >
      <svg width="320" height="320" viewBox="0 0 260 260">
        <defs>
          <linearGradient id="hero-blade1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="hero-blade2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0369A1" />
          </linearGradient>
          <radialGradient id="hero-hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </radialGradient>
        </defs>
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <g key={i} transform={`rotate(${angle}, 130, 130)`}>
            <path
              d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
              fill={i % 2 === 0 ? 'url(#hero-blade1)' : 'url(#hero-blade2)'}
              opacity="0.95"
            />
          </g>
        ))}
        <circle cx="130" cy="130" r="24" fill="url(#hero-hub)" />
        <circle cx="130" cy="130" r="14" fill="white" opacity="0.92" />
        <circle cx="130" cy="130" r="6" fill="#0369A1" />
      </svg>
    </motion.div>
  )
}

// Heat badge — pulsing orange warning
function HeatBadge() {
  return (
    <motion.div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold"
      style={{
        background: 'rgba(249,115,22,0.12)',
        border: '1px solid rgba(249,115,22,0.35)',
        color: '#EA580C',
        fontFamily: 'Nunito Sans, sans-serif',
      }}
      animate={{ opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <motion.span
        className="w-2 h-2 rounded-full bg-orange-500 inline-block"
        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      Alerte Canicule — France 🌡️
    </motion.div>
  )
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroSection({ onBuyNow, onSeeFans }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const fanY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(155deg, #F0F9FF 0%, #E0F2FE 40%, #F0F9FF 100%)',
      }}
    >
      {/* Decorative background fan — top right */}
      <div className="absolute -top-24 -right-24 pointer-events-none select-none hidden md:block">
        <DecorativeFan size={560} opacity={0.06} />
      </div>

      {/* Decorative background fan — bottom left */}
      <div className="absolute -bottom-32 -left-32 pointer-events-none select-none hidden lg:block">
        <DecorativeFan size={400} opacity={0.04} />
      </div>

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(14,165,233,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
          {/* Left — text content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ y: textY }}
          >
            <motion.div variants={itemVariants} className="mb-6">
              <HeatBadge />
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
              style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
            >
              Paris se{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EF4444)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                réchauffe.
              </span>
              <br />
              Restez{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #0EA5E9, #38BDF8)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                au frais.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0"
              style={{ color: '#1E4F6B', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              La canicule arrive avant les vacances — ne soyez pas pris au
              dépourvu. Nos ventilateurs premium sont livrés en 24-48h partout en
              France. Paiement à la livraison disponible.
            </motion.p>

            {/* Trust badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
            >
              {[
                { icon: '⚡', label: 'Livraison 24-48h' },
                { icon: '✓', label: 'Paiement à la livraison' },
                { icon: '★', label: '4.9/5 — 1 200+ avis' },
              ].map((b) => (
                <div
                  key={b.label}
                  className="flex items-center gap-2 text-sm font-semibold"
                  style={{ color: '#0C4A6E', fontFamily: 'Nunito Sans, sans-serif' }}
                >
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
                    style={{ background: 'rgba(14,165,233,0.12)', color: '#0EA5E9' }}
                  >
                    {b.icon}
                  </span>
                  {b.label}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
                  color: 'white',
                  fontFamily: 'Rubik, sans-serif',
                  boxShadow: '0 8px 32px rgba(14,165,233,0.35)',
                  textDecoration: 'none',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(14,165,233,0.45)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12l4 4 4-4" />
                </svg>
                Voir les ventilateurs
              </motion.a>

              <motion.button
                onClick={onBuyNow}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EF4444)',
                  color: 'white',
                  fontFamily: 'Rubik, sans-serif',
                  boxShadow: '0 8px 32px rgba(249,115,22,0.3)',
                  border: 'none',
                }}
                whileHover={{ scale: 1.03, boxShadow: '0 12px 40px rgba(249,115,22,0.4)' }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Acheter maintenant
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right — animated fan */}
          <motion.div
            className="flex-1 flex items-center justify-center"
            initial={{ opacity: 0, x: 60, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: fanY }}
          >
            <div className="relative">
              {/* Glow ring behind fan */}
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(14,165,233,0.2) 0%, transparent 70%)',
                  transform: 'scale(1.4)',
                }}
              />
              {/* Outer ring decoration */}
              <motion.div
                className="absolute inset-0 rounded-full border-2"
                style={{ borderColor: 'rgba(14,165,233,0.15)', transform: 'scale(1.15)' }}
                animate={{ rotate: -360 }}
                transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border"
                style={{
                  borderColor: 'rgba(56,189,248,0.12)',
                  transform: 'scale(1.3)',
                  borderStyle: 'dashed',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
              />
              <HeroFan />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: 'rgba(12,74,110,0.4)', fontFamily: 'Nunito Sans, sans-serif' }}
          >
            Découvrir
          </p>
          <motion.div
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1.5"
            style={{ borderColor: 'rgba(14,165,233,0.3)' }}
          >
            <motion.div
              className="w-1 h-2 rounded-full"
              style={{ background: '#0EA5E9' }}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
