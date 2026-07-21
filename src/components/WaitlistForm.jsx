import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import useSubmitForm from '../hooks/useSubmitForm.js'

function SlideToSubmit({ onSubmit, disabled, isLoading }) {
  const containerRef = useRef(null)
  const [trackWidth, setTrackWidth] = useState(0)
  const handleWidth = 48
  const x = useMotionValue(0)

  const dragRange = Math.max(0, trackWidth - handleWidth - 8)

  const textOpacity = useTransform(x, [0, dragRange / 2], [1, 0])
  const progressWidth = useTransform(x, [0, dragRange], [0, dragRange + handleWidth])

  useEffect(() => {
    if (containerRef.current) {
      setTrackWidth(containerRef.current.offsetWidth)
    }
    const handleResize = () => {
      if (containerRef.current) {
        setTrackWidth(containerRef.current.offsetWidth)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Reset handle position if disabled or loading changes
  useEffect(() => {
    if (disabled || isLoading) {
      x.set(0)
    }
  }, [disabled, isLoading, x])

  const handleDragEnd = () => {
    if (disabled || isLoading) return
    if (x.get() >= dragRange * 0.9) {
      x.set(dragRange)
      onSubmit()
    } else {
      motion.animate(x, 0, { type: 'spring', stiffness: 300, damping: 22 })
    }
  }

  return (
    <div
      ref={containerRef}
      className={`slide-submit-container ${disabled || isLoading ? 'disabled' : ''}`}
      style={{
        position: 'relative',
        width: '100%',
        height: '56px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '28px',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          left: 4,
          height: '48px',
          width: progressWidth,
          background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.2) 100%)',
          borderRadius: '24px',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        style={{
          position: 'absolute',
          width: '100%',
          textAlign: 'center',
          fontSize: '0.875rem',
          fontWeight: '500',
          color: 'rgba(255, 255, 255, 0.5)',
          pointerEvents: 'none',
          opacity: textOpacity,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
        }}
      >
        {isLoading ? 'Joining...' : 'slide to join waitlist →'}
      </motion.div>

      {!(disabled || isLoading) ? (
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: dragRange }}
          dragElastic={0}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          style={{ x }}
          className="slide-submit-handle"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        />
      ) : (
        <div
          className="slide-submit-handle"
          style={{
            opacity: 0.5,
            cursor: 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isLoading && <span className="spinner" style={{ borderTopColor: '#000000', width: 14, height: 14 }} />}
        </div>
      )}
    </div>
  )
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

const usageOptions = [
  { value: '', label: 'Select an option' },
  { value: 'Daily', label: 'Daily' },
  { value: 'A few times a week', label: 'A few times a week' },
  { value: 'Occasionally', label: 'Occasionally' },
  { value: 'Rarely', label: 'Rarely' },
  { value: 'Never', label: 'Never' },
]

const preferenceOptions = [
  { value: '', label: 'Select an option' },
  { value: 'Herbal / Natural', label: 'Herbal / Natural' },
  {
    value: 'Chemical / Scientifically Formulated',
    label: 'Chemical / Scientifically Formulated',
  },
  { value: 'Affordable / Budget Friendly', label: 'Affordable / Budget Friendly' },
]

export default function WaitlistForm({ onSuccess }) {
  const { submit, isLoading, error } = useSubmitForm()

  const [form, setForm] = useState({
    fullName: '',
    location: '',
    usage: '',
    preference: '',
    whatsapp: '',
    email: '',
  })
  const [phoneError, setPhoneError] = useState('')

  const validatePhone = (value) => {
    if (!value) {
      setPhoneError('WhatsApp number is required')
      return false
    }
    const cleanPhone = value.replace(/\D/g, '')
    const isPhoneValid = /^(?:0|91)?[6789]\d{9}$/.test(cleanPhone)
    if (!isPhoneValid) {
      setPhoneError('Please enter a valid 10-digit mobile number')
      return false
    }
    setPhoneError('')
    return true
  }

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const cleanPhone = form.whatsapp.replace(/\D/g, '')
  const isPhoneValid = /^(?:0|91)?[6789]\d{9}$/.test(cleanPhone)

  const isValid =
    form.fullName.trim() &&
    form.location.trim() &&
    form.usage &&
    form.preference &&
    isPhoneValid

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isValid || isLoading) return

    const success = await submit({
      fullName: form.fullName.trim(),
      location: form.location.trim(),
      usage: form.usage,
      preference: form.preference,
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim(),
    })

    if (success) {
      onSuccess()
    }
  }

  return (
    <motion.div
      className="waitlist-container"
      variants={staggerContainer}
      initial="initial"
      animate="animate"
    >
      <motion.h2 className="waitlist-heading" variants={fadeUp}>
        Be The First To Know
      </motion.h2>

      <motion.p className="waitlist-subheading" variants={fadeUp}>
        Help us build better products for India by sharing your preferences.
      </motion.p>

      <motion.form
        className="waitlist-form"
        onSubmit={handleSubmit}
        noValidate
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Full Name */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            className="form-input"
            type="text"
            placeholder="Your full name"
            required
            value={form.fullName}
            onChange={update('fullName')}
            autoComplete="name"
          />
        </motion.div>

        {/* Location */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="location">Location</label>
          <input
            id="location"
            className="form-input"
            type="text"
            placeholder="City, State"
            required
            value={form.location}
            onChange={update('location')}
            autoComplete="address-level2"
          />
        </motion.div>

        {/* Cosmetic Usage Frequency */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="usage">
            How often do you use cosmetic/skincare products?
          </label>
          <div className="select-wrapper">
            <select
              id="usage"
              className="form-select"
              required
              value={form.usage}
              onChange={update('usage')}
            >
              {usageOptions.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={!opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Purchase Preference */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="preference">
            What do you prefer when buying cosmetic products?
          </label>
          <div className="select-wrapper">
            <select
              id="preference"
              className="form-select"
              required
              value={form.preference}
              onChange={update('preference')}
            >
              {preferenceOptions.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={!opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* WhatsApp */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="whatsapp">
            WhatsApp Number
          </label>
          <input
            id="whatsapp"
            className="form-input"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            required
            value={form.whatsapp}
            onChange={(e) => {
              update('whatsapp')(e)
              if (phoneError) validatePhone(e.target.value)
            }}
            onBlur={(e) => validatePhone(e.target.value)}
            autoComplete="tel"
          />
          {phoneError && (
            <div className="error-message" style={{ marginTop: '0.5rem', textAlign: 'left', borderColor: 'rgba(255, 100, 100, 0.3)', color: '#ffb3b3' }}>
              {phoneError}
            </div>
          )}
        </motion.div>

        {/* Email */}
        <motion.div className="form-field" variants={fadeUp}>
          <label htmlFor="email">
            Email Address <span className="optional-tag">(optional)</span>
          </label>
          <input
            id="email"
            className="form-input"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update('email')}
            autoComplete="email"
          />
        </motion.div>

        {/* Error */}
        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {error}
          </motion.div>
        )}

        {/* Submit Button */}
        <motion.div variants={fadeUp}>
          <motion.button
            type="submit"
            className="submit-text-btn"
            disabled={!isValid || isLoading}
            whileHover={!isLoading ? { x: 8 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {isLoading ? 'slaying...' : 'I am Ready to Slay ✨'} <span>➔</span>
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  )
}
