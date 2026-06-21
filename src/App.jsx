import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import IntroAnimation from './components/IntroAnimation'
import HeroSection from './components/HeroSection'
import ProductGrid from './components/ProductGrid'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import CheckoutModal from './components/CheckoutModal'

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [orderSuccess, setOrderSuccess] = useState(false)

  const openCheckout = (product = null) => {
    setSelectedProduct(product)
    setOrderSuccess(false)
    setCheckoutOpen(true)
  }

  const closeCheckout = () => {
    setCheckoutOpen(false)
    setSelectedProduct(null)
    setOrderSuccess(false)
  }

  return (
    <div className="min-h-screen">
      {/* Intro animation — shown first, then fades out */}
      <AnimatePresence mode="wait">
        {!introComplete && (
          <IntroAnimation key="intro" onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* Main site content */}
      <AnimatePresence>
        {introComplete && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            {/* Sticky nav bar */}
            <motion.nav
              className="fixed top-4 left-4 right-4 z-40 flex items-center justify-between px-5 py-3 rounded-2xl"
              style={{
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(14,165,233,0.12)',
                boxShadow: '0 4px 24px rgba(14,165,233,0.08)',
              }}
              initial={{ y: -60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <motion.svg
                  width="26"
                  height="26"
                  viewBox="0 0 260 260"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, ease: 'linear', repeat: Infinity }}
                  style={{ filter: 'drop-shadow(0 0 6px rgba(14,165,233,0.4))' }}
                >
                  <defs>
                    <linearGradient id="nav-blade" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="100%" stopColor="#0369A1" />
                    </linearGradient>
                  </defs>
                  {[0, 72, 144, 216, 288].map((a, i) => (
                    <g key={i} transform={`rotate(${a}, 130, 130)`}>
                      <path
                        d="M 130 130 C 116 114, 106 86, 110 50 C 113 28, 147 28, 150 50 C 154 86, 144 114, 130 130 Z"
                        fill="url(#nav-blade)"
                        opacity="0.9"
                      />
                    </g>
                  ))}
                  <circle cx="130" cy="130" r="22" fill="#0EA5E9" />
                  <circle cx="130" cy="130" r="12" fill="white" opacity="0.9" />
                </motion.svg>
                <span
                  className="text-base font-black tracking-widest"
                  style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
                >
                  FRAISCOOL
                </span>
              </div>

              {/* Nav CTA */}
              <motion.button
                onClick={() => openCheckout()}
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EF4444)',
                  border: 'none',
                  fontFamily: 'Rubik, sans-serif',
                  boxShadow: '0 4px 16px rgba(249,115,22,0.25)',
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Acheter
              </motion.button>

              {/* Mobile CTA */}
              <button
                onClick={() => openCheckout()}
                className="flex sm:hidden items-center justify-center w-9 h-9 rounded-xl cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EF4444)',
                  border: 'none',
                }}
                aria-label="Acheter"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" />
                </svg>
              </button>
            </motion.nav>

            {/* Page sections */}
            <HeroSection onBuyNow={() => openCheckout()} />
            <ProductGrid onBuyNow={openCheckout} />
            <CTASection onBuyNow={() => openCheckout()} />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout modal — rendered outside main layout so it layers on top */}
      <AnimatePresence>
        {checkoutOpen && (
          <CheckoutModal
            key="checkout"
            product={selectedProduct}
            onClose={closeCheckout}
            onSubmit={() => setOrderSuccess(true)}
            orderSuccess={orderSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
