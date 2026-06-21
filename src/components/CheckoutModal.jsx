import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    label: 'Paiement à la livraison',
    desc: 'Payez en espèces à réception',
    recommended: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    id: 'card',
    label: 'Carte bancaire',
    desc: 'Visa, Mastercard, CB',
    recommended: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
  {
    id: 'paypal',
    label: 'PayPal',
    desc: 'Paiement sécurisé PayPal',
    recommended: false,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
  },
]

function SuccessState({ onClose }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center py-12 px-6 text-center"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Animated checkmark */}
      <motion.div
        className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
        style={{ background: 'linear-gradient(135deg, #0EA5E9, #38BDF8)' }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1, type: 'spring', stiffness: 200 }}
      >
        <motion.svg
          width="44"
          height="44"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        >
          <motion.polyline
            points="20 6 9 17 4 12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          />
        </motion.svg>
      </motion.div>

      {/* Confetti dots */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: ['#0EA5E9', '#38BDF8', '#F97316', '#34D399', '#A78BFA'][i % 5],
              left: `${10 + i * 8}%`,
              top: '20%',
            }}
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: 200, opacity: 0, x: (i % 2 === 0 ? 1 : -1) * 30 }}
            transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: 'easeOut' }}
          />
        ))}
      </div>

      <motion.h3
        className="text-3xl font-black mb-3"
        style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        Commande confirmée !
      </motion.h3>

      <motion.p
        className="text-lg font-semibold mb-2"
        style={{ color: '#0EA5E9', fontFamily: 'Nunito Sans, sans-serif' }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        Votre commande a été placée avec succès.
      </motion.p>

      <motion.p
        className="text-base mb-8 max-w-xs"
        style={{ color: '#4A7896', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.6 }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        Nous vous contacterons très prochainement pour confirmer la livraison. Restez au frais !
      </motion.p>

      {/* Delivery info box */}
      <motion.div
        className="w-full max-w-xs p-4 rounded-2xl mb-8"
        style={{
          background: 'rgba(14,165,233,0.07)',
          border: '1px solid rgba(14,165,233,0.15)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
          <div className="text-left">
            <p className="text-xs font-bold" style={{ color: '#0C4A6E', fontFamily: 'Rubik, sans-serif' }}>
              Livraison estimée
            </p>
            <p className="text-xs" style={{ color: '#4A7896', fontFamily: 'Nunito Sans, sans-serif' }}>
              24 à 48 heures ouvrées
            </p>
          </div>
        </div>
      </motion.div>

      <motion.button
        onClick={onClose}
        className="px-8 py-3.5 rounded-full text-sm font-bold text-white cursor-pointer"
        style={{
          background: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
          boxShadow: '0 6px 24px rgba(14,165,233,0.3)',
          border: 'none',
          fontFamily: 'Rubik, sans-serif',
        }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        Fermer
      </motion.button>
    </motion.div>
  )
}

export default function CheckoutModal({ product, onClose, onSubmit, orderSuccess }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    payment: 'cod',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.fullName.trim()) newErrors.fullName = 'Nom requis'
    if (!form.phone.trim() || !/^[0-9+\s]{8,}$/.test(form.phone))
      newErrors.phone = 'Numéro invalide'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = 'Email invalide'
    if (!form.address.trim()) newErrors.address = 'Adresse requise'
    if (!form.city.trim()) newErrors.city = 'Ville requise'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 900)) // simulate API
    setSubmitting(false)
    onSubmit()
  }

  const inputStyle = (field) => ({
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: `1.5px solid ${errors[field] ? '#EF4444' : 'rgba(14,165,233,0.2)'}`,
    background: 'rgba(240,249,255,0.8)',
    color: '#0C4A6E',
    fontSize: '15px',
    fontFamily: 'Nunito Sans, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
  })

  const labelStyle = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '700',
    marginBottom: '6px',
    color: '#1E4F6B',
    fontFamily: 'Rubik, sans-serif',
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(3,14,27,0.65)', backdropFilter: 'blur(6px)' }}
      />

      {/* Modal */}
      <motion.div
        className="relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{
          background: 'white',
          boxShadow: '0 32px 80px rgba(3,14,27,0.35)',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '60%', opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Handle bar (mobile) */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(14,165,233,0.2)' }} />
        </div>

        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4 sticky top-0 z-10"
          style={{
            background: 'white',
            borderBottom: '1px solid rgba(14,165,233,0.08)',
          }}
        >
          <div>
            <h2
              className="text-xl font-black"
              style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
            >
              {orderSuccess ? 'Commande confirmée' : 'Passer la commande'}
            </h2>
            {product && !orderSuccess && (
              <p
                className="text-sm mt-0.5"
                style={{ color: '#0EA5E9', fontFamily: 'Nunito Sans, sans-serif' }}
              >
                {product.name} — €{product.price.toFixed(2)}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-200"
            style={{ background: 'rgba(14,165,233,0.08)' }}
            aria-label="Fermer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0C4A6E" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <AnimatePresence mode="wait">
          {orderSuccess ? (
            <SuccessState key="success" onClose={onClose} />
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="px-6 py-5 flex flex-col gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Full name */}
              <div>
                <label style={labelStyle}>Nom complet *</label>
                <input
                  type="text"
                  placeholder="Marie Dupont"
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  style={inputStyle('fullName')}
                  autoComplete="name"
                />
                {errors.fullName && (
                  <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.fullName}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>Téléphone *</label>
                <input
                  type="tel"
                  placeholder="+33 6 12 34 56 78"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  style={inputStyle('phone')}
                  autoComplete="tel"
                />
                {errors.phone && (
                  <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.phone}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>Adresse email *</label>
                <input
                  type="email"
                  placeholder="marie@example.com"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  style={inputStyle('email')}
                  autoComplete="email"
                />
                {errors.email && (
                  <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.email}</p>
                )}
              </div>

              {/* Delivery address */}
              <div>
                <label style={labelStyle}>Adresse de livraison *</label>
                <input
                  type="text"
                  placeholder="12 rue de la Paix, Apt. 3B"
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  style={inputStyle('address')}
                  autoComplete="street-address"
                />
                {errors.address && (
                  <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.address}</p>
                )}
              </div>

              {/* City */}
              <div>
                <label style={labelStyle}>Ville *</label>
                <input
                  type="text"
                  placeholder="Paris"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  style={inputStyle('city')}
                  autoComplete="address-level2"
                />
                {errors.city && (
                  <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.city}</p>
                )}
              </div>

              {/* Payment method */}
              <div>
                <label style={labelStyle}>Mode de paiement *</label>
                <div className="flex flex-col gap-2.5 mt-1">
                  {PAYMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt.id}
                      className="flex items-center gap-3 p-3.5 rounded-2xl cursor-pointer transition-all duration-200"
                      style={{
                        border: `2px solid ${form.payment === opt.id ? '#0EA5E9' : 'rgba(14,165,233,0.15)'}`,
                        background: form.payment === opt.id ? 'rgba(14,165,233,0.06)' : 'rgba(240,249,255,0.5)',
                      }}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.id}
                        checked={form.payment === opt.id}
                        onChange={() => update('payment', opt.id)}
                        className="sr-only"
                      />
                      {/* Custom radio dot */}
                      <div
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
                        style={{
                          borderColor: form.payment === opt.id ? '#0EA5E9' : 'rgba(14,165,233,0.3)',
                        }}
                      >
                        {form.payment === opt.id && (
                          <motion.div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: '#0EA5E9' }}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.2 }}
                          />
                        )}
                      </div>
                      <span style={{ color: '#0EA5E9' }}>{opt.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-sm font-bold"
                            style={{ fontFamily: 'Rubik, sans-serif', color: '#0C4A6E' }}
                          >
                            {opt.label}
                          </span>
                          {opt.recommended && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-bold"
                              style={{
                                background: 'rgba(5,150,105,0.1)',
                                color: '#059669',
                                fontFamily: 'Nunito Sans, sans-serif',
                              }}
                            >
                              Recommandé
                            </span>
                          )}
                        </div>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: '#6B9AB8', fontFamily: 'Nunito Sans, sans-serif' }}
                        >
                          {opt.desc}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Security note */}
              <div
                className="flex items-center gap-2.5 px-4 py-3 rounded-2xl"
                style={{ background: 'rgba(14,165,233,0.05)', border: '1px solid rgba(14,165,233,0.1)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p
                  className="text-xs"
                  style={{ color: '#4A7896', fontFamily: 'Nunito Sans, sans-serif', lineHeight: 1.5 }}
                >
                  Commande sécurisée. Livraison sous 24-48h en France. Aucun frais caché.
                </p>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl text-base font-black text-white flex items-center justify-center gap-2 cursor-pointer mt-1"
                style={{
                  background: submitting
                    ? 'rgba(14,165,233,0.5)'
                    : 'linear-gradient(135deg, #F97316 0%, #EF4444 100%)',
                  boxShadow: submitting ? 'none' : '0 8px 32px rgba(249,115,22,0.32)',
                  border: 'none',
                  fontFamily: 'Rubik, sans-serif',
                }}
                whileHover={submitting ? {} : { scale: 1.02 }}
                whileTap={submitting ? {} : { scale: 0.97 }}
              >
                {submitting ? (
                  <>
                    <motion.div
                      className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Confirmer la commande
                  </>
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
