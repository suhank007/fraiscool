import { motion } from 'framer-motion'

// Fan-type SVG illustrations
function FanIllustration({ type }) {
  const svgs = {
    tower: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        <rect x="28" y="8" width="24" height="60" rx="10" fill="white" opacity="0.9" />
        {[18, 26, 34, 42, 50].map((y) => (
          <rect key={y} x="32" y={y} width="16" height="2.5" rx="1.25" fill="rgba(14,165,233,0.45)" />
        ))}
        <rect x="30" y="62" width="20" height="6" rx="3" fill="white" opacity="0.7" />
        <circle cx="40" cy="14" r="3" fill="#38BDF8" />
      </svg>
    ),
    desk: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        <circle cx="40" cy="36" r="24" fill="white" opacity="0.9" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 40, 36)`}>
            <path d="M 40 36 C 34 30, 31 20, 33 12 C 35 7, 45 7, 47 12 C 49 20, 46 30, 40 36 Z"
              fill="rgba(14,165,233,0.55)" />
          </g>
        ))}
        <circle cx="40" cy="36" r="7" fill="white" />
        <circle cx="40" cy="36" r="3.5" fill="#0EA5E9" />
        <rect x="36" y="60" width="8" height="12" rx="2" fill="white" opacity="0.7" />
      </svg>
    ),
    'tower-premium': (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        <rect x="24" y="5" width="32" height="65" rx="12" fill="white" opacity="0.9" />
        {[14, 22, 30, 38, 46, 54].map((y) => (
          <rect key={y} x="29" y={y} width="22" height="2" rx="1" fill="rgba(14,165,233,0.4)" />
        ))}
        <rect x="28" y="66" width="24" height="7" rx="3.5" fill="white" opacity="0.7" />
        {/* LED display */}
        <rect x="30" y="8" width="20" height="9" rx="3" fill="rgba(14,165,233,0.2)" />
        <circle cx="34" cy="12.5" r="1.5" fill="#38BDF8" />
        <circle cx="39" cy="12.5" r="1.5" fill="#38BDF8" opacity="0.5" />
        <circle cx="44" cy="12.5" r="1.5" fill="#38BDF8" opacity="0.3" />
      </svg>
    ),
    portable: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        <rect x="18" y="20" width="44" height="44" rx="14" fill="white" opacity="0.9" />
        {/* Mini fan inside */}
        {[0, 90, 180, 270].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 40, 42)`}>
            <path d="M 40 42 C 36 38, 35 32, 37 27 C 38 24, 42 24, 43 27 C 45 32, 44 38, 40 42 Z"
              fill="rgba(14,165,233,0.55)" />
          </g>
        ))}
        <circle cx="40" cy="42" r="6" fill="white" />
        <circle cx="40" cy="42" r="3" fill="#0EA5E9" />
        {/* Handle */}
        <rect x="34" y="10" width="12" height="12" rx="6" fill="white" opacity="0.8" />
        <rect x="38" y="14" width="4" height="8" rx="2" fill="rgba(14,165,233,0.5)" />
        {/* USB port */}
        <rect x="35" y="62" width="10" height="5" rx="2" fill="rgba(14,165,233,0.4)" />
      </svg>
    ),
    pedestal: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        {/* Fan head */}
        <circle cx="40" cy="26" r="20" fill="white" opacity="0.9" />
        {[0, 72, 144, 216, 288].map((a, i) => (
          <g key={i} transform={`rotate(${a}, 40, 26)`}>
            <path d="M 40 26 C 35 21, 33 13, 35 8 C 36 5, 44 5, 45 8 C 47 13, 45 21, 40 26 Z"
              fill="rgba(14,165,233,0.52)" />
          </g>
        ))}
        <circle cx="40" cy="26" r="6.5" fill="white" />
        <circle cx="40" cy="26" r="3.2" fill="#0EA5E9" />
        {/* Pole */}
        <rect x="38.5" y="46" width="3" height="22" rx="1.5" fill="white" opacity="0.8" />
        {/* Base */}
        <ellipse cx="40" cy="70" rx="16" ry="5" fill="white" opacity="0.7" />
      </svg>
    ),
    bladeless: (
      <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
        {/* Dyson-style oval ring */}
        <ellipse cx="40" cy="32" rx="22" ry="26" fill="none" stroke="white" strokeWidth="10" opacity="0.9" />
        <ellipse cx="40" cy="32" rx="22" ry="26" fill="none" stroke="rgba(14,165,233,0.3)" strokeWidth="3" />
        {/* Air flow lines */}
        {[-6, 0, 6].map((x) => (
          <motion.line
            key={x}
            x1={40 + x} y1="7" x2={40 + x} y2="22"
            stroke="rgba(14,165,233,0.5)" strokeWidth="1.5" strokeLinecap="round"
          />
        ))}
        {/* Base stand */}
        <rect x="33" y="58" width="14" height="5" rx="2.5" fill="white" opacity="0.8" />
        <rect x="30" y="62" width="20" height="10" rx="5" fill="white" opacity="0.7" />
        {/* LED strip */}
        <path d="M 18 34 Q 18 58 40 58 Q 62 58 62 34"
          fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    ),
  }
  return svgs[type] || svgs['desk']
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function ProductCard({ product, onBuyNow }) {
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  )

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(14,165,233,0.15)' }}
      className="relative flex flex-col rounded-3xl cursor-pointer overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.94)',
        border: '1px solid rgba(14,165,233,0.10)',
        boxShadow: '0 4px 24px rgba(14,165,233,0.07)',
        transition: 'box-shadow 0.3s ease',
      }}
    >
      {/* Badge */}
      {product.badge && (
        <div
          className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold text-white"
          style={{ background: product.badgeColor, fontFamily: 'Rubik, sans-serif' }}
        >
          {product.badge}
        </div>
      )}

      {/* Discount badge */}
      <div
        className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full text-xs font-bold"
        style={{
          background: 'rgba(239,68,68,0.1)',
          color: '#DC2626',
          border: '1px solid rgba(239,68,68,0.2)',
          fontFamily: 'Rubik, sans-serif',
        }}
      >
        -{discount}%
      </div>

      {/* Product illustration area */}
      <div
        className="flex items-center justify-center pt-8 pb-4"
        style={{
          background: 'linear-gradient(135deg, #0EA5E9 0%, #0369A1 100%)',
          minHeight: '160px',
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
        >
          <FanIllustration type={product.type} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3
          className="text-lg font-bold mb-1 leading-tight"
          style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
        >
          {product.name}
        </h3>

        <p
          className="text-sm leading-relaxed mb-4"
          style={{ color: '#4A7896', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.6 }}
        >
          {product.description}
        </p>

        {/* Features */}
        <ul className="flex flex-col gap-1.5 mb-5">
          {product.features.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 text-sm font-medium"
              style={{ color: '#1E6A90', fontFamily: 'Nunito Sans, sans-serif' }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0EA5E9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {f}
            </li>
          ))}
        </ul>

        {/* Stock status */}
        <div className="mb-4">
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              background: product.stockCritical
                ? 'rgba(239,68,68,0.08)'
                : 'rgba(5,150,105,0.08)',
              color: product.stockCritical ? '#DC2626' : '#059669',
              border: `1px solid ${product.stockCritical ? 'rgba(239,68,68,0.2)' : 'rgba(5,150,105,0.2)'}`,
              fontFamily: 'Nunito Sans, sans-serif',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: product.stockCritical ? '#DC2626' : '#059669' }}
            />
            {product.stockLabel}
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-5">
          <span
            className="text-2xl font-black"
            style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
          >
            €{product.price.toFixed(2)}
          </span>
          <span
            className="text-sm line-through"
            style={{ color: '#94A3B8', fontFamily: 'Nunito Sans, sans-serif' }}
          >
            €{product.originalPrice.toFixed(2)}
          </span>
        </div>

        {/* Buy button */}
        <motion.button
          onClick={() => onBuyNow(product)}
          className="w-full py-3.5 rounded-2xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #F97316 0%, #EF4444 100%)',
            boxShadow: '0 4px 16px rgba(249,115,22,0.28)',
            border: 'none',
            fontFamily: 'Rubik, sans-serif',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 8px 28px rgba(249,115,22,0.38)' }}
          whileTap={{ scale: 0.97 }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          Acheter maintenant
        </motion.button>
      </div>
    </motion.div>
  )
}
