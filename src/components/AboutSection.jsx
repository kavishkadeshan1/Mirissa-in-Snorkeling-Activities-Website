import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import FloatingBubbles from './FloatingBubbles'

function AboutSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      ref={ref}
      className="relative py-20 md:py-32 bg-cream overflow-hidden"
    >
      {/* Tropical Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0C13.5 0 0 13.5 0 30s13.5 30 30 30 30-13.5 30-30S46.5 0 30 0zm0 54c-13.3 0-24-10.7-24-24S16.7 6 30 6s24 10.7 24 24-10.7 24-24 24z' fill='%234A2C18' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-deep-brown mb-4">
            {t('about.title')}
          </h2>
          <motion.div 
            className="w-24 h-1 bg-sunset-orange mx-auto mb-4"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-xl text-sunset-orange font-medium">
            {t('about.subtitle')}
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -80, rotateY: -15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <motion.div 
              className="relative rounded-2xl overflow-hidden shadow-card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <motion.img
                src="https://images.unsplash.com/photo-1664922114319-4700c0ef74b1?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D=80"
                alt="Mirissa in Snorkeling Activities - Swimming with sea turtles"
                className="w-full h-[400px] md:h-[500px] object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/30 to-transparent" />
            </motion.div>
            
            {/* Decorative Elements */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { 
                scale: 1, 
                rotate: 0,
                y: [0, -10, 0]
              } : {}}
              transition={{ 
                scale: { duration: 0.6, delay: 0.5 },
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.2, rotate: 15 }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-sunset-orange rounded-full flex items-center justify-center shadow-lg cursor-pointer"
            >
              <span className="text-4xl">🐢</span>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              animate={isInView ? { 
                scale: 1, 
                rotate: 0,
                y: [0, 10, 0]
              } : {}}
              transition={{ 
                scale: { duration: 0.6, delay: 0.7 },
                y: { duration: 5, repeat: Infinity, delay: 1, ease: 'easeInOut' }
              }}
              whileHover={{ scale: 1.2, rotate: -15 }}
              className="absolute -bottom-6 -left-6 w-20 h-20 bg-ocean-blue rounded-full flex items-center justify-center shadow-lg cursor-pointer"
            >
              <span className="text-3xl">🐬</span>
            </motion.div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <p className="text-lg text-deep-brown/80 leading-relaxed">
              {t('about.description')}
            </p>
            <p className="text-lg text-deep-brown/80 leading-relaxed">
              {t('about.mission')}
            </p>
            
            {/* Feature List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
              {[
                'Professional Certified Guides',
                '10+ Years Experience',
                'Eco-Friendly Practices',
                'All Equipment Included'
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-2 text-deep-brown/80"
                >
                  <CheckCircle size={18} className="text-turtle-green flex-shrink-0" />
                  <span className="text-sm font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
            
            {/* CTA Button */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link to="/tours">
                <motion.button
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-3 bg-gradient-to-r from-sunset-orange to-orange-500 text-deep-brown font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <span>Explore Our Tours</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
