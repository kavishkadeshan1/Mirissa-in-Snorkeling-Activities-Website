import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import { MessageCircle, Clock, MapPin, Phone, Mail, Sparkles, Shield, Star } from 'lucide-react'
import ContactSection from '../components/ContactSection'
import FAQ from '../components/FAQ'
import Seo, { siteMetadata } from '../components/Seo'

function Contact() {
  const { t } = useLanguage()

  const quickInfo = [
    { icon: Phone, label: 'Call Us', value: '+94 77 241 8219', color: 'from-green-500 to-emerald-500', href: 'tel:+94772418219' },
    { icon: Mail, label: 'Email', value: 'mirissasnokerling@gmail.com', color: 'from-ocean-blue to-blue-500', href: 'mailto:mirissasnokerling@gmail.com' },
    { icon: Clock, label: 'Hours', value: '24 Hours Open', color: 'from-sunset-orange to-orange-500', href: null },
    { icon: MapPin, label: 'Location', value: 'Thalaramba Beach', color: 'from-purple-500 to-pink-500', href: 'https://share.google/T6Z8c1Im2DG7Gwq8h' },
  ]

  const trustBadges = [
    { icon: Shield, text: 'Secure Messaging' },
    { icon: Clock, text: 'Quick Response' },
    { icon: Star, text: '5-Star Support' },
  ]

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${siteMetadata.siteUrl}/contact/#contact`,
    url: `${siteMetadata.siteUrl}/contact`,
    name: 'Contact Mirissa in Snorkeling Activities',
    description: 'Chat on WhatsApp, email or call Mirissa in Snorkeling Activities to plan turtle snorkeling, whale tours or private charters in Sri Lanka.',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteMetadata.phone,
        contactType: 'customer service',
        areaServed: 'LK',
        availableLanguage: ['English', 'Sinhala'],
        email: siteMetadata.email
      }
    ],
    publisher: {
      '@type': 'Organization',
      name: siteMetadata.brand
    }
  }

  return (
    <div>
      <Seo
        title="Contact Mirissa in Snorkeling Activities | WhatsApp +94 77 241 8219"
        description="📱 Contact Mirissa in Snorkeling Activities 24/7! WhatsApp: +94 77 241 8219. Book turtle snorkeling, whale trips, night snorkeling & fishing charters. Quick response guaranteed!"
        keywords={[
          'contact mirissa in snorkeling activities',
          'mirissa snorkeling whatsapp',
          'mirissa snorkeling phone number',
          'mirissa snorkeling email',
          'book mirissa snorkeling',
          'mirissa snorkeling booking',
          'mirissa tour booking whatsapp',
          'snorkeling reservation mirissa',
          'thalaramba beach contact'
        ]}
        canonical="/contact"
        schema={contactSchema}
      />
      {/* Hero Banner - Enhanced */}
      <section 
        className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1655365035095-c18c42ca1d04?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/60 via-ocean-blue/40 to-deep-brown/70" />
        
        {/* Animated floating elements */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/30"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              y: [0, -20, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.7,
            }}
            style={{
              left: `${15 + i * 18}%`,
              top: `${35 + Math.random() * 30}%`,
            }}
          />
        ))}
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
          >
            <MessageCircle size={18} className="text-sunset-orange" />
            <span className="text-cream font-medium">We'd Love to Hear From You</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-cream mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.05em', textShadow: '0 0 30px rgba(0,0,0,0.5)' }}
          >
            {t('contact.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-cream/90 max-w-2xl mx-auto mb-8"
            style={{ textShadow: '0 0 20px rgba(0,0,0,0.5)' }}
          >
            {t('contact.subtitle')}
          </motion.p>
          
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon
              return (
                <div 
                  key={index}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                >
                  <Icon size={16} className="text-sunset-orange" />
                  <span className="text-cream text-sm">{badge.text}</span>
                </div>
              )
            })}
          </motion.div>
        </div>
        
        {/* Wave Divider */}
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

      {/* Quick Info Cards */}
      <section className="py-10 bg-cream relative -mt-1">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto -mt-20 relative z-20">
            {quickInfo.map((info, index) => {
              const Icon = info.icon
              const CardWrapper = info.href ? 'a' : 'div'
              const cardProps = info.href ? { 
                href: info.href, 
                target: info.href.startsWith('https') ? '_blank' : undefined,
                rel: info.href.startsWith('https') ? 'noopener noreferrer' : undefined
              } : {}
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <CardWrapper
                    {...cardProps}
                    className={`block bg-white rounded-2xl p-5 shadow-xl text-center border border-gray-100 h-full ${info.href ? 'cursor-pointer hover:shadow-2xl transition-shadow' : ''}`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${info.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                      <Icon size={24} className="text-white" />
                    </div>
                    <p className="text-deep-brown/60 text-sm mb-1">{info.label}</p>
                    <p className="font-bold text-deep-brown text-xs break-all">{info.value}</p>
                  </CardWrapper>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <ContactSection />
      <FAQ />
    </div>
  )
}

export default Contact
