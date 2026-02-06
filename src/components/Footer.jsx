import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Instagram, 
  Phone, 
  Mail, 
  MapPin,
  Send,
  MessageCircle,
  Clock,
  ArrowRight,
  Heart
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

// TikTok Icon Component
const TikTokIcon = ({ size = 18 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

// TripAdvisor Icon Component
const TripAdvisorIcon = ({ size = 18 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.598 5.997 5.997 0 0 0 4.04-10.43L24 6.648h-4.35a13.573 13.573 0 0 0-7.644-2.353zM12 6.255c1.531 0 3.063.303 4.504.903C14.166 8.428 12 10.91 12 13.86c0-2.95-2.166-5.432-4.504-6.702A11.145 11.145 0 0 1 12 6.255zM6.003 9.79a4.047 4.047 0 1 1 0 8.093 4.047 4.047 0 0 1 0-8.093zm11.994 0a4.047 4.047 0 1 1 0 8.093 4.047 4.047 0 0 1 0-8.093zM6.003 11.74a2.097 2.097 0 1 0 0 4.194 2.097 2.097 0 0 0 0-4.194zm11.994 0a2.097 2.097 0 1 0 0 4.194 2.097 2.097 0 0 0 0-4.194z"/>
  </svg>
)

function Footer() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  const handleLinkClick = (path) => {
    navigate(path)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/tours', label: t('nav.tours') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/contact', label: t('nav.contact') },
    { path: '/book', label: t('nav.bookNow') },
  ]

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com/share/1Smy64hXfb/', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/mirissa_turtle_snorkeling_club?igsh=aHdpazRjaWtkMWtv', label: 'Instagram' },
    { icon: TikTokIcon, href: 'https://www.tiktok.com/@mirissa_blue_horiz?_r=1&_t=ZS-91rEByv78p0', label: 'TikTok' },
    { icon: MessageCircle, href: 'https://wa.me/94772418219', label: 'WhatsApp' },
    { icon: TripAdvisorIcon, href: 'https://www.tripadvisor.com/Attraction_Review-g1407334-d34047407-Reviews-Mirissa_Snorkeling_Experience-Mirissa_Southern_Province.html', label: 'TripAdvisor' },
  ]

  const contactItems = [
    { icon: MapPin, text: 'Thalaramba Beach, Mirissa, Sri Lanka', href: 'https://share.google/T6Z8c1Im2DG7Gwq8h' },
    { icon: Phone, text: '+94 77 241 8219', href: 'tel:+94772418219' },
    { icon: Mail, text: 'mirissasnokerling@gmail.com', href: 'mailto:mirissasnokerling@gmail.com' },
    { icon: Clock, text: '24 Hours Open', href: null },
  ]

  return (
    <footer className="relative text-cream overflow-hidden">
      {/* Wave Divider - Matching site style */}
      <div className="relative bg-cream">
        <svg 
          className="w-full h-20 md:h-28" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
        >
          <path 
            fill="#4A2C18" 
            d="M0,64L60,58.7C120,53,240,43,360,48C480,53,600,75,720,80C840,85,960,75,1080,64C1200,53,1320,43,1380,37.3L1440,32L1440,120L0,120Z"
          />
        </svg>
      </div>

      {/* Main Footer Content - Matching Navbar deep-brown style */}
      <div className="bg-gradient-to-b from-deep-brown via-deep-brown to-deep-brown relative">
        
        <div className="container mx-auto px-4 md:px-8 py-12 md:py-16 relative z-10">
          {/* Top Section - Brand & CTA */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12 pb-10 border-b border-cream/10">
            <Link to="/" className="flex items-center gap-4 group">
              <motion.div 
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center overflow-hidden ring-2 ring-yellow-500/50 shadow-lg"
              >
                <img src="/turtle-favicon.svg" alt="Mirissa Snorkeling" className="w-full h-full object-contain" />
              </motion.div>
              <div>
                <h3 
                  className="font-heading font-bold text-xl md:text-2xl"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Mirissa in Snorkeling
                </h3>
                <p 
                  className="text-sm font-medium tracking-widest"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ACTIVITIES
                </p>
              </div>
            </Link>
            
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link 
                to="/book" 
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-3 px-7 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                <span>Book Your Adventure</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {/* About Column */}
            <div className="space-y-4">
              <h4 
                className="font-bold text-lg"
                style={{ 
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                About Us
              </h4>
              <p className="text-cream/70 text-sm leading-relaxed">
                Discover the incredible underwater world of Sri Lanka with our 
                expert-guided snorkeling tours. Experience sea turtles, colorful 
                coral reefs, and marine life in beautiful Mirissa.
              </p>
              <div className="flex items-center gap-2 text-cream/80">
                <Heart size={16} className="text-sunset-orange fill-sunset-orange" />
                <span className="text-sm font-medium">5000+ Happy Tourists</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 
                className="font-bold text-lg"
                style={{ 
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <motion.button 
                      onClick={() => handleLinkClick(link.path)}
                      whileHover={{ x: 5 }}
                      className="text-cream/70 hover:text-sunset-orange transition-colors duration-300 text-sm flex items-center gap-2 group"
                    >
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity text-sunset-orange" />
                      {link.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 
                className="font-bold text-lg"
                style={{ 
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {t('footer.contact')}
              </h4>
              <ul className="space-y-3">
                {contactItems.map((item, index) => {
                  const Icon = item.icon
                  const Wrapper = item.href ? 'a' : 'div'
                  const wrapperProps = item.href ? { 
                    href: item.href, 
                    target: item.href.startsWith('https') ? '_blank' : undefined,
                    rel: item.href.startsWith('https') ? 'noopener noreferrer' : undefined
                  } : {}
                  
                  return (
                    <li key={index}>
                      <Wrapper 
                        {...wrapperProps}
                        className={`flex items-start gap-3 group ${item.href ? 'cursor-pointer' : ''}`}
                      >
                        <Icon size={16} className="text-sunset-orange mt-0.5 flex-shrink-0" />
                        <span className={`text-cream/70 text-sm ${item.href ? 'group-hover:text-sunset-orange transition-colors' : ''}`}>
                          {item.text}
                        </span>
                      </Wrapper>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div className="space-y-4">
              <h4 
                className="font-bold text-lg"
                style={{ 
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Stay Connected
              </h4>
              <form className="space-y-3" onSubmit={(e) => {
                e.preventDefault()
                if (email.trim()) {
                  const message = `Hi! I'd like to subscribe to Mirissa in Snorkeling Activities updates.%0A%0AMy email: ${email}`
                  window.open(`https://wa.me/94772418219?text=${message}`, '_blank')
                  setEmail('')
                }
              }}>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('footer.emailPlaceholder')}
                    required
                    className="w-full bg-cream/10 border border-cream/20 rounded-full py-2.5 px-4 text-cream placeholder-cream/50 text-sm focus:outline-none focus:border-sunset-orange transition-colors"
                  />
                  <motion.button 
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-sunset-orange text-deep-brown p-2 rounded-full hover:bg-opacity-90 transition-colors"
                  >
                    <Send size={14} />
                  </motion.button>
                </div>
              </form>

              <div className="pt-2">
                <p className="text-cream/60 text-sm mb-3">{t('footer.followUs')}</p>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center text-cream hover:bg-sunset-orange hover:text-deep-brown transition-all duration-300"
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-6 border-t border-cream/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-cream/50 text-sm">
                  © {new Date().getFullYear()} <span className="text-cream/70">MIRISSA IN SNORKELING ACTIVITIES</span>. All Rights Reserved
                </p>
                <p className="text-cream/40 text-xs mt-1">
                  Crafted with <Heart size={10} className="inline text-red-500 fill-red-500" /> by{' '}
                  <a 
                    href="https://kavishkalk.online/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sunset-orange hover:underline"
                  >
                    Kavishka.LK
                  </a>
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-cream/50">
                <a href="#" className="hover:text-sunset-orange transition-colors">Privacy Policy</a>
                <span className="w-1 h-1 bg-cream/30 rounded-full" />
                <a href="#" className="hover:text-sunset-orange transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
