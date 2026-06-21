import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function HeatWave() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="none"
      viewBox="0 0 1440 400"
      style={{ opacity: 0.06 }}
    >
      <defs>
        <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>
      {[...Array(5)].map((_, i) => (
        <motion.path
          key={i}
          d={`M 0 ${180 + i * 30} C 360 ${120 + i * 20}, 720 ${240 + i * 20}, 1080 ${160 + i * 25} S 1440 ${200 + i * 20}, 1440 ${180 + i * 30}`}
          fill="none"
          stroke="url(#wave-grad)"
          strokeWidth="2"
          animate={{
            d: [
              `M 0 ${180 + i * 30} C 360 ${120 + i * 20}, 720 ${240 + i * 20}, 1080 ${160 + i * 25} S 1440 ${200 + i * 20}, 1440 ${180 + i * 30}`,
              `M 0 ${200 + i * 25} C 360 ${150 + i * 15}, 720 ${200 + i * 25}, 1080 ${180 + i * 20} S 1440 ${160 + i * 25}, 1440 ${200 + i * 25}`,
            ],
          }}
          transition={{
            duration: 4 + i * 0.8,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        />
      ))}
    </svg>
  )
}

export default function CTASection({ onBuyNow }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        background: 'linear-gradient(135deg, #071A2E 0%, #0C4A6E 50%, #0369A1 100%)',
      }}
    >
      {/* Background wave decoration */}
      <HeatWave />

      {/* Subtle glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(56,189,248,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
        {/* Urgency badge */}
        <motion.div
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full mb-8"
          style={{
            background: 'rgba(249,115,22,0.15)',
            border: '1px solid rgba(249,115,22,0.4)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          whileAnimate={{ opacity: [0.8, 1, 0.8] }}
        >
          <motion.span
            className="w-2 h-2 rounded-full bg-orange-400 inline-block"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <span
            className="text-sm font-bold"
            style={{ color: '#FDBA74', fontFamily: 'Nunito Sans, sans-serif' }}
          >
            Canicule attendue dès ce weekend en Île-de-France
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
          style={{ fontFamily: 'Rubik, sans-serif' }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          N'attendez pas la canicule.
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #38BDF8, #BAE6FD)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Commandez votre ventilateur
          </span>{' '}
          aujourd'hui.
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl mb-12 max-w-2xl mx-auto"
          style={{ color: 'rgba(186,230,253,0.85)', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.7 }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Quand la canicule frappe, le confort devient une nécessité. Un click suffit — livraison en 24h,
          paiement à la livraison, satisfaction garantie.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <motion.button
            onClick={onBuyNow}
            className="inline-flex items-center justify-center gap-2.5 px-10 py-5 rounded-full text-lg font-black text-white cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #F97316, #EF4444)',
              boxShadow: '0 12px 40px rgba(249,115,22,0.4)',
              border: 'none',
              fontFamily: 'Rubik, sans-serif',
            }}
            whileHover={{ scale: 1.04, boxShadow: '0 16px 50px rgba(249,115,22,0.5)' }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            Commander maintenant
          </motion.button>

          <motion.a
            href="#products"
            className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full text-lg font-bold cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.25)',
              color: 'white',
              fontFamily: 'Rubik, sans-serif',
              textDecoration: 'none',
              backdropFilter: 'blur(8px)',
            }}
            whileHover={{
              background: 'rgba(255,255,255,0.18)',
              borderColor: 'rgba(255,255,255,0.4)',
              scale: 1.02,
            }}
            whileTap={{ scale: 0.97 }}
          >
            Voir les modèles
          </motion.a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          className="flex flex-wrap gap-x-8 gap-y-3 justify-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            { icon: '⚡', text: 'Livraison 24-48h partout en France' },
            { icon: '✓', text: 'Paiement à la livraison disponible' },
            { icon: '↩', text: 'Retours gratuits 30 jours' },
          ].map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-2 text-sm font-semibold"
              style={{ color: 'rgba(186,230,253,0.75)', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              <span style={{ fontSize: '16px' }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" style={{ display: 'block' }}>
          <path d="M0,60 C360,10 720,50 1080,20 L1440,40 L1440,60 Z" fill="#F0F9FF" />
        </svg>
      </div>
    </section>
  )
}
