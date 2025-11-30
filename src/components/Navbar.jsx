import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-deep-brown/95 backdrop-blur-md shadow-lg py-2' 
            : 'bg-deep-brown py-4'
        }`}
      >
        {/* Orange accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-sunset-orange"></div>
        
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center overflow-hidden"
              >
                <img 
                  src="/turtle-favicon.svg" 
                  alt="Mirissa Snorkeling" 
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative font-body font-semibold text-sm tracking-wide transition-colors duration-300 ${
                    location.pathname === link.path
                      ? 'text-sunset-orange'
                      : 'text-cream hover:text-sunset-orange'
                  }`}
                >
                  {link.label.toUpperCase()}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-sunset-orange"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Right side - Language & CTA */}
            <div className="hidden lg:flex items-center space-x-6">
              <LanguageToggle />
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-sunset-orange text-deep-brown font-bold py-2.5 px-6 rounded-full shadow-button transition-all duration-300 hover:shadow-lg"
                >
                  {t('nav.bookNow').toUpperCase()}
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-cream p-2"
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
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-80 bg-deep-brown z-50 lg:hidden shadow-2xl"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-cream font-heading text-xl">Menu</span>
                  <button onClick={() => setIsOpen(false)} className="text-cream">
                    <X size={28} />
                  </button>
                </div>
                
                <div className="space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`block py-3 px-4 rounded-lg font-body font-semibold transition-colors duration-300 ${
                        location.pathname === link.path
                          ? 'bg-sunset-orange text-deep-brown'
                          : 'text-cream hover:bg-cream/10'
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-cream/20">
                  <LanguageToggle />
                  <Link to="/book" className="block mt-6">
                    <button className="w-full bg-sunset-orange text-deep-brown font-bold py-3 px-6 rounded-full shadow-button">
                      {t('nav.bookNow')}
                    </button>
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
