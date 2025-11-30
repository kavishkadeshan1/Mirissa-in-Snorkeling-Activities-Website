import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Users, Clock, Phone, Mail, Check } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const tours = [
  { id: 'turtle', name: 'Turtle Snorkeling Tour', price: 45 },
  { id: 'coral', name: 'Coral Reef Exploration', price: 55 },
  { id: 'family', name: 'Kids & Family Snorkeling', price: 35 },
  { id: 'private', name: 'Private Snorkeling Charter', price: 150 },
  { id: 'sunrise', name: 'Sunrise Snorkeling', price: 50 },
  { id: 'combo', name: 'Dolphin & Snorkeling Combo', price: 75 },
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
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const selectedTour = tours.find(t => t.id === formData.tour)
  const totalPrice = selectedTour ? selectedTour.price * formData.guests : 0

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-card text-center max-w-md"
        >
          <div className="w-20 h-20 bg-turtle-green rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-deep-brown mb-4">
            Booking Request Received!
          </h2>
          <p className="text-deep-brown/70 mb-6">
            Thank you for your booking request. We'll get back to you within 24 hours to confirm your adventure!
          </p>
          <a 
            href="/"
            className="inline-block bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button hover:shadow-lg transition-all"
          >
            Back to Home
          </a>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Banner */}
      <section 
        className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/50 via-ocean-blue/40 to-deep-brown/60" />
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-6xl font-bold text-cream text-shadow-lg mb-4"
          >
            {t('nav.bookNow')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-cream/90 text-shadow"
          >
            Reserve your snorkeling adventure today!
          </motion.p>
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

      {/* Booking Form */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    step >= s 
                      ? 'bg-sunset-orange text-deep-brown' 
                      : 'bg-deep-brown/20 text-deep-brown/50'
                  }`}>
                    {s}
                  </div>
                  {s < 3 && (
                    <div className={`w-16 md:w-24 h-1 mx-2 ${
                      step > s ? 'bg-sunset-orange' : 'bg-deep-brown/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-card"
            >
              <form onSubmit={handleSubmit}>
                {/* Step 1: Select Tour */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-brown mb-6">
                      Select Your Tour
                    </h2>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      {tours.map((tour) => (
                        <label
                          key={tour.id}
                          className={`relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formData.tour === tour.id
                              ? 'border-sunset-orange bg-sunset-orange/10'
                              : 'border-deep-brown/20 hover:border-sunset-orange/50'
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
                          <div className="flex-grow">
                            <p className="font-semibold text-deep-brown">{tour.name}</p>
                            <p className="text-sunset-orange font-bold">${tour.price}/person</p>
                          </div>
                          {formData.tour === tour.id && (
                            <div className="w-6 h-6 bg-sunset-orange rounded-full flex items-center justify-center">
                              <Check size={16} className="text-white" />
                            </div>
                          )}
                        </label>
                      ))}
                    </div>

                    <div className="flex justify-end pt-6">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.tour}
                        className="bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                      >
                        Next Step
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-brown mb-6">
                      Select Date & Details
                    </h2>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="flex items-center space-x-2 text-deep-brown font-semibold mb-2">
                          <Calendar size={18} />
                          <span>Select Date</span>
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={new Date().toISOString().split('T')[0]}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="flex items-center space-x-2 text-deep-brown font-semibold mb-2">
                          <Clock size={18} />
                          <span>Preferred Time</span>
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                        >
                          <option value="06:00">6:00 AM (Sunrise)</option>
                          <option value="08:00">8:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="14:00">2:00 PM</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="flex items-center space-x-2 text-deep-brown font-semibold mb-2">
                          <Users size={18} />
                          <span>Number of Guests</span>
                        </label>
                        <input
                          type="number"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          min={1}
                          max={20}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Price Summary */}
                    <div className="bg-cream rounded-xl p-6 mt-6">
                      <div className="flex justify-between items-center">
                        <span className="text-deep-brown/70">Tour:</span>
                        <span className="font-semibold text-deep-brown">{selectedTour?.name}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-deep-brown/70">Guests:</span>
                        <span className="font-semibold text-deep-brown">{formData.guests}</span>
                      </div>
                      <div className="border-t border-deep-brown/20 mt-4 pt-4 flex justify-between items-center">
                        <span className="text-lg font-bold text-deep-brown">Total:</span>
                        <span className="text-2xl font-bold text-sunset-orange">${totalPrice}</span>
                      </div>
                    </div>

                    <div className="flex justify-between pt-6">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-deep-brown font-bold py-3 px-8 rounded-full hover:bg-deep-brown/10 transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!formData.date}
                        className="bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all"
                      >
                        Next Step
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Info */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-deep-brown mb-6">
                      Your Contact Information
                    </h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-deep-brown font-semibold mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="flex items-center space-x-2 text-deep-brown font-semibold mb-2">
                            <Mail size={18} />
                            <span>Email</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                            placeholder="john@example.com"
                          />
                        </div>

                        <div>
                          <label className="flex items-center space-x-2 text-deep-brown font-semibold mb-2">
                            <Phone size={18} />
                            <span>Phone / WhatsApp</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors"
                            placeholder="+1 234 567 8900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-deep-brown font-semibold mb-2">
                          Special Requests (Optional)
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors resize-none"
                          placeholder="Any special requirements or questions..."
                        />
                      </div>
                    </div>

                    {/* Final Summary */}
                    <div className="bg-cream rounded-xl p-6">
                      <h3 className="font-bold text-deep-brown mb-4">Booking Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-deep-brown/70">Tour:</span>
                          <span className="font-medium">{selectedTour?.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-deep-brown/70">Date:</span>
                          <span className="font-medium">{formData.date}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-deep-brown/70">Time:</span>
                          <span className="font-medium">{formData.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-deep-brown/70">Guests:</span>
                          <span className="font-medium">{formData.guests}</span>
                        </div>
                        <div className="border-t border-deep-brown/20 pt-2 mt-2 flex justify-between">
                          <span className="font-bold text-deep-brown">Total:</span>
                          <span className="font-bold text-sunset-orange text-lg">${totalPrice}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-6">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-deep-brown font-bold py-3 px-8 rounded-full hover:bg-deep-brown/10 transition-all"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting || !formData.name || !formData.email || !formData.phone}
                        className="bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all flex items-center space-x-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="spinner w-5 h-5" />
                            <span>Processing...</span>
                          </>
                        ) : (
                          <span>Confirm Booking</span>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BookNow
