import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Users, Clock, Phone, Mail, Check, ArrowRight, ArrowLeft, Sparkles, Shield, Star, Gift, Waves } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import emailjs from '@emailjs/browser'
import Seo, { siteMetadata } from '../components/Seo'

// EmailJS Configuration - You need to set these up at https://www.emailjs.com/
const EMAILJS_SERVICE_ID = 'service_d56qt9a' // Replace with your EmailJS service ID
const EMAILJS_TEMPLATE_ID_OWNER = 'template_jtxpdlv' // Template for owner notification
const EMAILJS_TEMPLATE_ID_CUSTOMER = 'template_i9pqycd' // Template for customer confirmation
const EMAILJS_PUBLIC_KEY = 'Ws66PC4mCZhOFVzTY' // Replace with your EmailJS public key

const tours = [
  { id: 'turtle', name: 'Turtle Snorkeling', price: 17, priceType: 'person', icon: '🐢', badge: 'Most Popular', badgeColor: 'from-red-500 to-orange-500' },
  { id: 'night', name: 'Night Snorkeling Adventure', price: 25, priceType: 'person', icon: '🌙', badge: 'Magical', badgeColor: 'from-purple-500 to-indigo-500' },
  { id: 'whale', name: 'Whale Snorkeling Experience', price: 350, priceType: 'group', icon: '🐋', badge: 'Premium', badgeColor: 'from-yellow-500 to-amber-500' },
  { id: 'deepsea', name: 'Deep Sea Fishing Trip', price: 150, priceType: 'person', icon: '🎣', badge: 'Adventure', badgeColor: 'from-blue-500 to-cyan-500' },
  { id: 'reef', name: 'Reef Fishing Tour', price: 100, priceType: 'person', icon: '🐠', badge: 'Relaxing', badgeColor: 'from-teal-500 to-emerald-500' },
  { id: 'scuba', name: 'Scuba Diving', price: 65, priceType: 'person', icon: '🤿', badge: 'Top Rated', badgeColor: 'from-sunset-orange to-orange-500' },
]


const bookingPhoneLink = siteMetadata.phone.replace(/\s+/g, '')

const bookingSchema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteMetadata.siteUrl}/book/#service`,
    url: `${siteMetadata.siteUrl}/book`,
    name: 'Mirissa Snorkeling Online Booking',
    description: 'Instantly reserve turtle snorkeling, whale watching, fishing charters and scuba diving with Mirissa in Snorkeling Activities.',
    provider: {
      '@type': 'LocalBusiness',
      name: siteMetadata.brand,
      telephone: siteMetadata.phone,
      email: siteMetadata.email,
      address: {
        '@type': 'PostalAddress',
        ...siteMetadata.address
      }
    },
    offers: tours.map((tour) => ({
      '@type': 'Offer',
      name: `${tour.name} in Mirissa`,
      price: `${tour.price}`,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${siteMetadata.siteUrl}/book`,
      eligibleQuantity: {
        '@type': 'QuantitativeValue',
        minValue: 1,
        maxValue: tour.priceType === 'group' ? 4 : 30
      }
    }))
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ReserveAction',
    target: `${siteMetadata.siteUrl}/book`,
    result: {
      '@type': 'Reservation',
      name: 'Mirissa Snorkeling Reservation'
    },
    potentialAction: {
      '@type': 'CommunicateAction',
      target: `tel:${bookingPhoneLink}`
    }
  }
]

function BookNow() {
  const { t } = useLanguage()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    tour: '',
    date: '',
    time: '08:00',
    guests: 2,
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Prepare email data
      const emailData = {
        // Customer details
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        // Booking details
        tour_name: selectedTour?.name,
        booking_date: formData.date,
        booking_time: formData.time,
        guests: formData.guests,
        total_price: totalPrice,
        special_requests: formData.message || 'None',
        // Owner email
        to_email: 'mirissasnokerling@gmail.com',
      }

      // Send email to owner (you)
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID_OWNER,
        emailData,
        EMAILJS_PUBLIC_KEY
      )

      // Send confirmation email to customer
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID_CUSTOMER,
        {
          ...emailData,
          to_email: formData.email,
        },
        EMAILJS_PUBLIC_KEY
      )

      setIsSubmitted(true)
    } catch (error) {
      // Email sending failed - show error to user
      alert('Sorry, there was an error sending your booking. Please try again or contact us directly.')
      console.error('Email sending failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedTour = tours.find(t => t.id === formData.tour)
  const totalPrice = selectedTour 
    ? (selectedTour.priceType === 'person' ? selectedTour.price * formData.guests : selectedTour.price)
    : 0

  const seoProps = {
    title: 'Book Mirissa Snorkeling Tours Online | Instant Confirmation from $17',
    description: '📅 Book Mirissa in Snorkeling Activities online! Turtle snorkeling $17, night snorkeling $25, whale tours $350, scuba diving $65. Instant confirmation. 24/7 WhatsApp support!',
    keywords: [
      'book mirissa snorkeling',
      'mirissa snorkeling reservation',
      'mirissa turtle snorkeling booking',
      'mirissa snorkeling prices',
      'book mirissa whale tour',
      'online booking snorkeling sri lanka',
      'reserve snorkeling mirissa',
      'mirissa tour booking',
      'snorkeling tour reservation',
      'best price snorkeling mirissa',
      'instant booking snorkeling',
      'book scuba diving mirissa'
    ],
    canonical: '/book',
    type: 'product',
    schema: bookingSchema
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-cream via-cream to-ocean-blue/10 flex items-center justify-center px-4 py-20">
        <Seo {...seoProps} />
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="relative bg-white rounded-3xl p-10 md:p-14 shadow-2xl text-center max-w-lg overflow-hidden"
        >
          {/* Confetti-like decorations */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sunset-orange via-yellow-400 to-turtle-green" />
          <motion.div
            className="absolute -top-10 -right-10 w-40 h-40 bg-turtle-green/10 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-10 -left-10 w-32 h-32 bg-sunset-orange/10 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="relative w-24 h-24 bg-gradient-to-br from-turtle-green to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl"
          >
            <Check size={48} className="text-white" strokeWidth={3} />
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-turtle-green"
              animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="font-heading text-4xl font-bold text-deep-brown mb-4">
              Booking Confirmed! 🎉
            </h2>
            <p className="text-deep-brown/70 text-lg mb-8">
              Thank you for booking with Mirissa in Snorkeling Activities! We'll send you a confirmation email within 24 hours.
            </p>
            
            <div className="bg-cream/50 rounded-2xl p-6 mb-8">
              <div className="flex items-center justify-center gap-4 text-sm text-deep-brown/70">
                <span className="flex items-center gap-1"><Mail size={16} /> Check your inbox</span>
                <span className="flex items-center gap-1"><Phone size={16} /> WhatsApp update</span>
              </div>
            </div>
            
            <a 
              href="/"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all text-lg"
            >
              <span>Back to Home</span>
              <ArrowRight size={20} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      <Seo {...seoProps} />
      {/* Hero Banner - Enhanced */}
      <section 
        className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-ocean-blue/40 to-deep-brown/70" />
        
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full"
              style={{ left: `${20 + i * 15}%`, top: '70%' }}
              animate={{ y: [0, -100, -200], opacity: [0, 0.8, 0] }}
              transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}
        </div>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <Sparkles size={18} className="text-yellow-300" />
            <span className="text-cream font-medium">Book Your Adventure Today</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-cream mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 0 30px rgba(0,0,0,0.5)' }}
          >
            {t('nav.bookNow')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/90 max-w-2xl mx-auto"
            style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
          >
            Reserve your unforgettable snorkeling experience in just 3 easy steps!
          </motion.p>
          
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            {[
              { icon: Shield, text: 'Secure Booking' },
              { icon: Star, text: '5000+ Reviews' },
              { icon: Gift, text: 'Best Price' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-cream text-sm">
                <item.icon size={16} />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-20" preserveAspectRatio="none">
            <path 
              fill="#F4E8D5" 
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Booking Form - Enhanced */}
      <section className="py-12 md:py-20 relative">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-ocean-blue/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-sunset-orange/5 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Progress Steps - Enhanced */}
            <div className="flex items-center justify-center mb-12">
              {[
                { num: 1, label: 'Select Tour' },
                { num: 2, label: 'Choose Date' },
                { num: 3, label: 'Your Details' }
              ].map((s, index) => (
                <div key={s.num} className="flex items-center">
                  <motion.div 
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.div 
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-lg shadow-lg transition-all duration-300 ${
                        step >= s.num 
                          ? 'bg-gradient-to-br from-sunset-orange to-orange-500 text-deep-brown' 
                          : 'bg-white text-deep-brown/40 border-2 border-deep-brown/10'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      animate={step === s.num ? { scale: [1, 1.1, 1] } : {}}
                      transition={{ duration: 0.5 }}
                    >
                      {step > s.num ? <Check size={24} /> : s.num}
                    </motion.div>
                    <span className={`mt-2 text-sm font-medium ${step >= s.num ? 'text-deep-brown' : 'text-deep-brown/40'}`}>
                      {s.label}
                    </span>
                  </motion.div>
                  {s.num < 3 && (
                    <div className={`w-16 md:w-28 h-1 mx-2 rounded-full transition-all duration-500 ${
                      step > s.num ? 'bg-gradient-to-r from-sunset-orange to-orange-500' : 'bg-deep-brown/10'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 50, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.98 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100"
              >
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Select Tour - Enhanced */}
                  {step === 1 && (
                    <div className="space-y-8">
                      <div className="text-center mb-8">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center gap-2 bg-ocean-blue/10 text-ocean-blue px-4 py-2 rounded-full mb-4"
                        >
                          <Waves size={18} />
                          <span className="font-medium text-sm">Step 1 of 3</span>
                        </motion.div>
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-brown">
                          Choose Your Adventure
                        </h2>
                        <p className="text-deep-brown/60 mt-2">Select the perfect tour for your Mirissa experience</p>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {tours.map((tour, index) => (
                          <motion.label
                            key={tour.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 overflow-hidden group ${
                              formData.tour === tour.id
                                ? 'border-sunset-orange bg-gradient-to-br from-sunset-orange/15 to-orange-100 shadow-xl ring-2 ring-sunset-orange/30'
                                : 'border-gray-200 hover:border-sunset-orange/50 hover:shadow-lg bg-gradient-to-br from-gray-50 to-white shadow-md'
                            }`}
                          >
                            <input
                              type="radio"
                              name="tour"
                              value={tour.id}
                              checked={formData.tour === tour.id}
                              onChange={handleChange}
                              className="sr-only"
                            />
                            
                            {/* Badge */}
                            <div className={`absolute top-3 right-3 bg-gradient-to-r ${tour.badgeColor} text-white text-[10px] font-bold py-1.5 px-3 rounded-full shadow-md`}>
                              {tour.badge}
                            </div>
                            
                            {/* Icon with background */}
                            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center mb-3 border border-gray-100">
                              <span className="text-3xl">{tour.icon}</span>
                            </div>
                            
                            {/* Content */}
                            <p className="font-bold text-deep-brown text-lg mb-1">{tour.name}</p>
                            <div className="flex items-baseline gap-1">
                              <span className="text-2xl font-black text-sunset-orange">${tour.price}</span>
                              <span className="text-deep-brown/60 text-sm font-medium">/{tour.priceType}</span>
                            </div>
                            
                            {/* Selected indicator */}
                            {formData.tour === tour.id && (
                              <motion.div 
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute bottom-3 right-3 w-7 h-7 bg-sunset-orange rounded-full flex items-center justify-center shadow-lg"
                              >
                                <Check size={16} className="text-white" />
                              </motion.div>
                            )}
                          </motion.label>
                        ))}
                      </div>

                      <div className="flex justify-end pt-6">
                        <motion.button
                          type="button"
                          onClick={nextStep}
                          disabled={!formData.tour}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          className="group bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-10 rounded-full shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-2xl transition-all flex items-center gap-3"
                        >
                          <span>Continue</span>
                          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Date & Details - Enhanced */}
                  {step === 2 && (
                    <div className="space-y-8">
                      <div className="text-center mb-8">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center gap-2 bg-ocean-blue/10 text-ocean-blue px-4 py-2 rounded-full mb-4"
                        >
                          <Calendar size={18} />
                          <span className="font-medium text-sm">Step 2 of 3</span>
                        </motion.div>
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-brown">
                          When Would You Like to Go?
                        </h2>
                        <p className="text-deep-brown/60 mt-2">Pick your preferred date and time</p>
                      </div>
                      
                      <div className="grid sm:grid-cols-2 gap-6">
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 }}
                        >
                          <label className="flex items-center gap-2 text-deep-brown font-semibold mb-3">
                            <div className="w-10 h-10 bg-ocean-blue/10 rounded-xl flex items-center justify-center">
                              <Calendar size={20} className="text-ocean-blue" />
                            </div>
                            <span>Select Date</span>
                          </label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            min={new Date().toISOString().split('T')[0]}
                            required
                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                          />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <label className="flex items-center gap-2 text-deep-brown font-semibold mb-3">
                            <div className="w-10 h-10 bg-sunset-orange/10 rounded-xl flex items-center justify-center">
                              <Clock size={20} className="text-sunset-orange" />
                            </div>
                            <span>Preferred Time</span>
                          </label>
                          <select
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg appearance-none cursor-pointer"
                          >
                            <option value="06:00">🌅 6:00 AM (Sunrise)</option>
                            <option value="08:00">☀️ 8:00 AM</option>
                            <option value="10:00">🌤️ 10:00 AM</option>
                            <option value="14:00">🌞 2:00 PM</option>
                          </select>
                        </motion.div>

                        <motion.div 
                          className="sm:col-span-2"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <label className="flex items-center gap-2 text-deep-brown font-semibold mb-3">
                            <div className="w-10 h-10 bg-turtle-green/10 rounded-xl flex items-center justify-center">
                              <Users size={20} className="text-turtle-green" />
                            </div>
                            <span>Number of Guests</span>
                          </label>
                          <div className="flex items-center gap-4">
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setFormData({...formData, guests: Math.max(1, formData.guests - 1)})}
                              className="w-14 h-14 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-2xl font-bold text-deep-brown transition-colors"
                            >
                              -
                            </motion.button>
                            <span className="text-4xl font-black text-deep-brown w-20 text-center">{formData.guests}</span>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setFormData({...formData, guests: Math.min(20, formData.guests + 1)})}
                              className="w-14 h-14 rounded-xl bg-sunset-orange/20 hover:bg-sunset-orange/30 flex items-center justify-center text-2xl font-bold text-sunset-orange transition-colors"
                            >
                              +
                            </motion.button>
                          </div>
                        </motion.div>
                      </div>

                      {/* Price Summary - Enhanced */}
                      <motion.div 
                        className="bg-gradient-to-br from-cream to-orange-50 rounded-2xl p-6 mt-8 border border-sunset-orange/20"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <h3 className="font-bold text-deep-brown mb-4 flex items-center gap-2">
                          <span className="text-xl">{selectedTour?.icon}</span>
                          Booking Summary
                        </h3>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-deep-brown/70">Tour:</span>
                            <span className="font-semibold text-deep-brown">{selectedTour?.name}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-deep-brown/70">Guests:</span>
                            <span className="font-semibold text-deep-brown">{formData.guests} {formData.guests === 1 ? 'person' : 'people'}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-deep-brown/70">Price per {selectedTour?.priceType}:</span>
                            <span className="font-semibold text-deep-brown">${selectedTour?.price}</span>
                          </div>
                          <div className="border-t-2 border-dashed border-deep-brown/20 pt-4 mt-4 flex justify-between items-center">
                            <span className="text-xl font-bold text-deep-brown">Total:</span>
                            <span className="text-4xl font-black text-sunset-orange">${totalPrice}</span>
                          </div>
                        </div>
                      </motion.div>

                      <div className="flex justify-between pt-6">
                        <motion.button
                          type="button"
                          onClick={prevStep}
                          whileHover={{ scale: 1.02, x: -5 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-2 text-deep-brown font-bold py-4 px-8 rounded-full hover:bg-deep-brown/5 transition-all"
                        >
                          <ArrowLeft size={20} />
                          <span>Back</span>
                        </motion.button>
                        <motion.button
                          type="button"
                          onClick={nextStep}
                          disabled={!formData.date}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          className="group bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-4 px-10 rounded-full shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-2xl transition-all flex items-center gap-3"
                        >
                          <span>Continue</span>
                          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </motion.button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Contact Info - Enhanced */}
                  {step === 3 && (
                    <div className="space-y-8">
                      <div className="text-center mb-8">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="inline-flex items-center gap-2 bg-turtle-green/10 text-turtle-green px-4 py-2 rounded-full mb-4"
                        >
                          <Check size={18} />
                          <span className="font-medium text-sm">Final Step</span>
                        </motion.div>
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-brown">
                          Almost There!
                        </h2>
                        <p className="text-deep-brown/60 mt-2">Enter your contact details to complete booking</p>
                      </div>
                      
                      <div className="space-y-5">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 }}
                        >
                          <label className="block text-deep-brown font-semibold mb-2">
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                            placeholder="John Doe"
                          />
                        </motion.div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                          >
                            <label className="flex items-center gap-2 text-deep-brown font-semibold mb-2">
                              <Mail size={18} className="text-ocean-blue" />
                              <span>Email</span>
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                              placeholder="john@example.com"
                            />
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                          >
                            <label className="flex items-center gap-2 text-deep-brown font-semibold mb-2">
                              <Phone size={18} className="text-turtle-green" />
                              <span>Phone / WhatsApp</span>
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              required
                              className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg"
                              placeholder="+1 234 567 8900"
                            />
                          </motion.div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <label className="block text-deep-brown font-semibold mb-2">
                            Special Requests (Optional)
                          </label>
                          <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={3}
                            className="w-full px-5 py-4 rounded-xl border-2 border-gray-100 focus:border-sunset-orange focus:outline-none transition-all bg-gray-50 focus:bg-white text-lg resize-none"
                            placeholder="Any dietary requirements, special occasions, or questions..."
                          />
                        </motion.div>
                      </div>

                      {/* Final Summary - Enhanced */}
                      <motion.div 
                        className="bg-gradient-to-br from-deep-brown to-deep-brown/90 rounded-2xl p-6 text-cream"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                          <span className="text-2xl">{selectedTour?.icon}</span>
                          Final Booking Summary
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-cream/60">Tour</span>
                            <p className="font-semibold">{selectedTour?.name}</p>
                          </div>
                          <div>
                            <span className="text-cream/60">Date</span>
                            <p className="font-semibold">{formData.date || 'Not selected'}</p>
                          </div>
                          <div>
                            <span className="text-cream/60">Time</span>
                            <p className="font-semibold">{formData.time}</p>
                          </div>
                          <div>
                            <span className="text-cream/60">Guests</span>
                            <p className="font-semibold">{formData.guests}</p>
                          </div>
                        </div>
                        <div className="border-t border-cream/20 pt-4 mt-4 flex justify-between items-center">
                          <span className="font-bold">Total Amount:</span>
                          <span className="text-3xl font-black text-sunset-orange">${totalPrice}</span>
                        </div>
                      </motion.div>

                      <div className="flex justify-between pt-6">
                        <motion.button
                          type="button"
                          onClick={prevStep}
                          whileHover={{ scale: 1.02, x: -5 }}
                          whileTap={{ scale: 0.98 }}
                          className="flex items-center gap-2 text-deep-brown font-bold py-4 px-8 rounded-full hover:bg-deep-brown/5 transition-all"
                        >
                          <ArrowLeft size={20} />
                          <span>Back</span>
                        </motion.button>
                        <motion.button
                          type="submit"
                          disabled={isSubmitting || !formData.name || !formData.email || !formData.phone}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="bg-gradient-to-r from-turtle-green to-emerald-500 text-white font-bold py-4 px-10 rounded-full shadow-xl disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-2xl transition-all flex items-center gap-3"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="spinner w-5 h-5" />
                              <span>Processing...</span>
                            </>
                          ) : (
                            <>
                              <span>Confirm Booking</span>
                              <Check size={20} />
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  )}
                </form>
              </motion.div>
            </AnimatePresence>
            
            {/* Trust Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-10 text-center text-deep-brown/50 text-sm"
            >
              <p className="flex items-center justify-center gap-2">
                <Shield size={16} />
                Your information is secure and will never be shared
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BookNow
