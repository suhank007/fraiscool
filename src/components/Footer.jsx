import { motion } from 'framer-motion'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="py-10 px-6"
      style={{ background: '#F0F9FF', borderTop: '1px solid rgba(14,165,233,0.1)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <motion.svg
              width="32"
              height="32"
              viewBox="0 0 260 260"
              animate={{ rotate: 360 }}
              transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
            >
              <defs>
                <linearGradient id="foot-blade" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
              </defs>
              {[0, 72, 144, 216, 288].map((a, i) => (
                <g key={i} transform={`rotate(${a}, 130, 130)`}>
                  <path
                    d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
                    fill="url(#foot-blade)"
                    opacity="0.9"
                  />
                </g>
              ))}
              <circle cx="130" cy="130" r="20" fill="#0EA5E9" />
              <circle cx="130" cy="130" r="11" fill="white" opacity="0.85" />
            </motion.svg>
          </div>
          <span
            className="text-lg font-black tracking-widest"
            style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
          >
            FRAISCOOL
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm" style={{ color: '#6B9AB8', fontFamily: 'Nunito Sans, sans-serif' }}>
          {['Mentions légales', 'Confidentialité', 'Contact', 'FAQ'].map((link) => (
            <a
              key={link}
              href="#"
              className="hover:text-sky-500 transition-colors duration-200 cursor-pointer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          className="text-sm"
          style={{ color: '#94A3B8', fontFamily: 'Nunito Sans, sans-serif' }}
        >
          © {year} FraisCool. Livraison France entière.
        </p>
      </div>
    </footer>
  )
}
