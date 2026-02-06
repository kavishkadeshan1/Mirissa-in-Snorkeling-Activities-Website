import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function ContactSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Create WhatsApp message with all form details
    const whatsappMessage = `*New Contact Form Message*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Message:*%0A${formData.message}`
    
    // Open WhatsApp with the message
    window.open(`https://wa.me/94772418219?text=${whatsappMessage}`, '_blank')
    
    // Show success message
    setSubmitStatus('success')
    setFormData({ name: '', email: '', message: '' })
    setIsSubmitting(false)
    
    setTimeout(() => setSubmitStatus(null), 5000)
  }

  const contactInfo = [
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+94 77 241 8219',
      href: 'tel:+94772418219',
    },
    {
      icon: Mail,
      label: t('contact.emailLabel'),
      value: 'mirissasnokerling@gmail.com',
      href: 'mailto:mirissasnokerling@gmail.com',
    },
    {
      icon: MapPin,
      label: t('contact.address'),
      value: 'Mirissa Beach Road, Mirissa, Sri Lanka 81740',
      href: 'https://maps.google.com/?q=Mirissa,Sri+Lanka',
    },
  ]

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-ocean-blue to-ocean-blue-light relative overflow-hidden"
    >


      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4 text-shadow">
            {t('contact.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto mb-4" />
          <p className="text-xl text-cream/90">
            {t('contact.subtitle')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-cream rounded-2xl p-8 md:p-10 shadow-card"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-deep-brown font-semibold mb-2"
                >
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors bg-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label 
                  htmlFor="email" 
                  className="block text-deep-brown font-semibold mb-2"
                >
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors bg-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label 
                  htmlFor="message" 
                  className="block text-deep-brown font-semibold mb-2"
                >
                  {t('contact.message')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border-2 border-deep-brown/20 focus:border-sunset-orange focus:outline-none transition-colors bg-white resize-none"
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-sunset-orange text-deep-brown font-bold py-4 rounded-xl shadow-button hover:shadow-lg transition-all disabled:opacity-70 flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <div className="spinner w-6 h-6" />
                ) : (
                  <>
                    <span>{t('contact.send')}</span>
                    <Send size={20} />
                  </>
                )}
              </motion.button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-turtle-green/20 text-turtle-green p-4 rounded-xl text-center font-medium"
                >
                  ✓ Message sent successfully! We'll get back to you soon.
                </motion.div>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.href}
                  target={info.icon === MapPin ? '_blank' : undefined}
                  rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                  whileHover={{ x: 10 }}
                  className="flex items-start space-x-4 bg-cream/10 backdrop-blur-sm rounded-xl p-4 hover:bg-cream/20 transition-colors group"
                >
                  <div className="w-12 h-12 bg-sunset-orange rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <info.icon size={24} className="text-deep-brown" />
                  </div>
                  <div>
                    <p className="text-cream/70 text-sm">{info.label}</p>
                    <p className="text-cream font-semibold">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/94772418219?text=Hi!%20I'm%20interested%20in%20Mirissa%20Snorkeling%20Experience.%20I'd%20like%20to%20book%20a%20tour."
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center space-x-3 bg-[#25D366] text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all w-full mt-6"
            >
              <MessageCircle size={24} />
              <span>{t('contact.whatsapp')}</span>
            </motion.a>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-card h-[300px] mt-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1984.2065539146085!2d80.480329690375!3d5.9376582520721515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae13fe23759664d%3A0x2a363213450d942f!2sMirissa%20Snorkeling%20Experience!5e0!3m2!1sen!2slk!4v1764602062643!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mirissa in Snorkeling Activities Location"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 320" className="w-full h-24 md:h-32" preserveAspectRatio="none">
          <path 
            fill="#F4E8D5" 
            fillOpacity="1" 
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,213.3C1248,203,1344,213,1392,218.7L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  )
}

export default ContactSection
