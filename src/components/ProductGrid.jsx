import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { products } from '../data/products'
import ProductCard from './ProductCard'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

export default function ProductGrid({ onBuyNow }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="products"
      ref={ref}
      className="py-20 md:py-28"
      style={{ background: 'linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0F9FF 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Urgency strip */}
          <motion.div
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-6"
            style={{
              background: 'rgba(249,115,22,0.08)',
              border: '1px solid rgba(249,115,22,0.25)',
            }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F97316" strokeWidth="2.5">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <span
              className="text-sm font-bold"
              style={{ color: '#EA580C', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              Canicule imminente — Commandez avant la rupture de stock
            </span>
          </motion.div>

          <h2
            className="text-4xl md:text-5xl font-black mb-4"
            style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
          >
            Choisissez votre{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #0EA5E9, #38BDF8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              ventilateur
            </span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#4A7896', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.7 }}
          >
            Du compact pour le bureau au tour premium pour toute la famille — trouvez le modèle
            parfait pour cet été.
          </p>
        </motion.div>

        {/* Product grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onBuyNow={onBuyNow} />
          ))}
        </motion.div>

        {/* Bottom social proof strip */}
        <motion.div
          className="mt-16 flex flex-wrap gap-8 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          {[
            { stat: '12 000+', label: 'clients satisfaits' },
            { stat: '4.9/5', label: 'note moyenne' },
            { stat: '24h', label: 'livraison express' },
            { stat: '100%', label: 'sécurisé' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="text-2xl font-black"
                style={{ fontFamily: 'Rubik, sans-serif', color: '#0EA5E9' }}
              >
                {item.stat}
              </p>
              <p
                className="text-sm"
                style={{ color: '#6B9AB8', fontFamily: 'Nunito Sans, sans-serif' }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
