import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Users, MapPin, Leaf } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

function WhyChooseUs() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: Shield,
      title: t('whyUs.safety'),
      description: t('whyUs.safetyDesc'),
      color: 'bg-turtle-green',
    },
    {
      icon: Users,
      title: t('whyUs.guides'),
      description: t('whyUs.guidesDesc'),
      color: 'bg-ocean-blue',
    },
    {
      icon: MapPin,
      title: t('whyUs.spots'),
      description: t('whyUs.spotsDesc'),
      color: 'bg-sunset-orange',
    },
    {
      icon: Leaf,
      title: t('whyUs.eco'),
      description: t('whyUs.ecoDesc'),
      color: 'bg-turtle-green',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      },
    },
  }

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-cream relative overflow-hidden"
    >
      {/* Decorative Background with Animation */}
      <motion.div 
        className="absolute top-0 right-0 w-96 h-96 bg-ocean-blue/5 rounded-full -translate-y-1/2 translate-x-1/2"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-64 h-64 bg-sunset-orange/5 rounded-full translate-y-1/2 -translate-x-1/2"
        animate={{ 
          scale: [1, 1.15, 1],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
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
            {t('whyUs.title')}
          </h2>
          <motion.div 
            className="w-24 h-1 bg-sunset-orange mx-auto mb-4"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <p className="text-xl text-deep-brown/70">
            {t('whyUs.subtitle')}
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                boxShadow: '0 25px 50px -12px rgba(74, 44, 24, 0.25)'
              }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative bg-white rounded-2xl p-8 shadow-lg transition-all duration-500 text-center group overflow-hidden"
            >
              {/* Gradient border effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-sunset-orange/20 via-transparent to-ocean-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
              />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.15 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`relative w-20 h-20 ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-500`}
              >
                <feature.icon size={36} className="text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="relative font-heading text-xl font-bold text-deep-brown mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="relative text-deep-brown/70 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Turtle Animation */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={isInView ? { x: 0, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex justify-center mt-16"
        >
          <motion.div
            animate={{ 
              x: [0, 20, 0],
              y: [0, -10, 0],
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl"
          >
            🐢
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseUs
