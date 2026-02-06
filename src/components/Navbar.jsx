import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import LanguageToggle from './LanguageToggle'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/tours', label: t('nav.tours') },
    { path: '/gallery', label: t('nav.gallery') },
    { path: '/contact', label: t('nav.contact') },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-gradient-to-r from-deep-brown via-deep-brown/98 to-deep-brown backdrop-blur-lg shadow-2xl py-2' 
            : 'bg-gradient-to-r from-deep-brown via-deep-brown/95 to-deep-brown py-3'
        }`}
      >
        {/* Decorative gold accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600"></div>
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Brand Name */}
            <Link to="/" className="flex items-center space-x-4 group">
              <motion.div 
                whileHover={{ scale: 1.08, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className={`${scrolled ? 'w-12 h-12' : 'w-14 h-14'} md:w-16 md:h-16 rounded-full flex items-center justify-center overflow-hidden ring-2 ring-yellow-500/50 shadow-lg transition-all duration-300`}
              >
                <img 
                  src="/turtle-favicon.svg" 
                  alt="Mirissa Snorkeling" 
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <div className="hidden sm:block">
                <motion.div 
                  className="font-heading font-bold text-lg md:text-xl leading-tight"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    textShadow: '0 0 30px rgba(255, 215, 0, 0.3)'
                  }}
                >
                  Mirissa in Snorkeling
                </motion.div>
                <p 
                  className="text-xs md:text-sm font-medium tracking-widest"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  ACTIVITIES
                </p>
              </div>
              {/* Mobile Brand Name */}
              <div className="block sm:hidden">
                <motion.div 
                  className="font-heading font-bold text-sm leading-tight"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 50%, #FFD700 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  Mirissa in Snorkeling
                </motion.div>
                <p 
                  className="text-[10px] font-medium tracking-wider"
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  ACTIVITIES
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 group"
                >
                  <span className={`relative z-10 font-body font-semibold text-sm tracking-wide transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-yellow-400'
                      : 'text-cream/90 group-hover:text-yellow-400'
                  }`}>
                    {link.label.toUpperCase()}
                  </span>
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="absolute inset-0 bg-yellow-400/0 group-hover:bg-yellow-400/10 rounded-lg transition-all duration-300"></span>
                </Link>
              ))}
            </div>

            {/* Right side - Language & CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <LanguageToggle />
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(255, 215, 0, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="relative overflow-hidden bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-deep-brown font-bold py-2.5 px-7 rounded-full shadow-lg transition-all duration-300 border-2 border-yellow-300/50"
                >
                  <span className="relative z-10">{t('nav.bookNow').toUpperCase()}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-cream p-2 hover:text-yellow-400 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ 
                type: 'spring', 
                stiffness: 300, 
                damping: 30
              }}
              className="fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-deep-brown to-deep-brown/95 z-50 lg:hidden shadow-2xl"
            >
              {/* Gold accent on mobile menu */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-400"></div>
              
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <span 
                      className="font-heading text-xl font-bold"
                      style={{ 
                        background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}
                    >
                      Mirissa in Snorkeling
                    </span>
                    <p className="text-yellow-400/80 text-xs tracking-widest">ACTIVITIES</p>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="text-cream hover:text-yellow-400 transition-colors">
                    <X size={28} />
                  </button>
                </div>
                
                <div className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        to={link.path}
                        className={`block py-3 px-4 rounded-xl font-body font-semibold transition-all duration-300 ${
                          location.pathname === link.path
                            ? 'bg-gradient-to-r from-yellow-500 to-yellow-400 text-deep-brown shadow-lg'
                            : 'text-cream hover:bg-yellow-400/10 hover:text-yellow-400'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-yellow-400/20">
                  <LanguageToggle />
                  <Link to="/book" className="block mt-6">
                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 text-deep-brown font-bold py-3.5 px-6 rounded-full shadow-lg border-2 border-yellow-300/50"
                    >
                      {t('nav.bookNow')}
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navbar */}
      <div className="h-20 md:h-24"></div>
    </>
  )
}

export default Navbar
