import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Facebook, 
  Instagram, 
  Youtube, 
  Twitter, 
  Phone, 
  Mail, 
  MapPin,
  Send
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function Footer() {
  const { t } = useLanguage()

  const quickLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/tours', label: t('nav.tours') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/contact', label: t('nav.contact') },
    { path: '/book', label: t('nav.bookNow') },
  ]

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ]

  return (
    <footer className="bg-gradient-brown text-cream">
      {/* Wave Divider */}
      <div className="relative">
        <svg 
          className="w-full h-20 md:h-32 -mb-1" 
          viewBox="0 0 1440 120" 
          preserveAspectRatio="none"
        >
          <path 
            fill="#4A2C18" 
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>

      <div className="bg-deep-brown">
        <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden">
                  <img src="/turtle-favicon.svg" alt="Mirissa Snorkeling" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-sunset-orange">
                    Mirissa Snorkeling
                  </h3>
                  <p className="text-sm text-cream/70">Experience</p>
                </div>
              </div>
              <p className="text-cream/80 text-sm leading-relaxed">
                Discover the incredible underwater world of Sri Lanka with our 
                expert-guided snorkeling tours in beautiful Mirissa.
              </p>
              <motion.div whileHover={{ scale: 1.02 }}>
                <Link 
                  to="/book" 
                  className="inline-block bg-sunset-orange text-deep-brown font-bold py-2.5 px-6 rounded-full shadow-button transition-all duration-300 hover:shadow-lg"
                >
                  {t('nav.bookNow')}
                </Link>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-lg text-sunset-orange mb-4">
                {t('footer.quickLinks')}
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path}
                      className="text-cream/80 hover:text-sunset-orange transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading font-bold text-lg text-sunset-orange mb-4">
                {t('footer.contact')}
              </h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <MapPin size={18} className="text-sunset-orange mt-0.5 flex-shrink-0" />
                  <span className="text-cream/80 text-sm">
                    Mirissa Beach Road,<br />
                    Mirissa, Sri Lanka 81740
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={18} className="text-sunset-orange flex-shrink-0" />
                  <a 
                    href="tel:+94715264427" 
                    className="text-cream/80 hover:text-sunset-orange transition-colors text-sm"
                  >
                    +94 71 526 4427
                  </a>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={18} className="text-sunset-orange flex-shrink-0" />
                  <a 
                    href="mailto:info@mirissasnorkeling.com" 
                    className="text-cream/80 hover:text-sunset-orange transition-colors text-sm"
                  >
                    info@mirissasnorkeling.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h4 className="font-heading font-bold text-lg text-sunset-orange mb-4">
                {t('footer.newsletter')}
              </h4>
              <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <input
                    type="email"
                    placeholder={t('footer.emailPlaceholder')}
                    className="w-full bg-cream/10 border border-cream/20 rounded-full py-2.5 px-4 text-cream placeholder-cream/50 text-sm focus:outline-none focus:border-sunset-orange transition-colors"
                  />
                  <button 
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-sunset-orange text-deep-brown p-2 rounded-full hover:bg-opacity-90 transition-colors"
                  >
                    <Send size={16} />
                  </button>
                </div>
              </form>

              <div className="mt-6">
                <h5 className="font-semibold text-sm mb-3">{t('footer.followUs')}</h5>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 bg-cream/10 rounded-full flex items-center justify-center text-cream hover:bg-sunset-orange hover:text-deep-brown transition-colors duration-300"
                    >
                      <social.icon size={18} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-cream/20">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-cream/60 text-sm text-center md:text-left">
                © 2025 Mirissa Snorkeling Experience. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm text-cream/60">
                <a href="#" className="hover:text-sunset-orange transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-sunset-orange transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
