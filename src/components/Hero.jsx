import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import FloatingBubbles from './FloatingBubbles'
import { useLanguage } from '../context/LanguageContext'

const heroImages = [
  {
    url: 'https://img.freepik.com/free-photo/turtles-swimming-ocean_23-2150537271.jpg?semt=ais_hybrid&w=740&q=80',
    title: 'Turtle Snorkeling',
    price: '$17',
    desc: 'Swim with gentle giants',
    position: 'center center',
    alt: 'Sea turtles swimming in ocean during Mirissa snorkeling tour'
  },
  {
    url: 'https://galvestonseaventures.com/wp-content/uploads/2025/02/Shane-Sep-stoked.jpg',
    title: 'Fishing Tour',
    price: '$150',
    desc: 'Traditional experience',
    position: 'center center',
    alt: 'Deep sea fishing experience in Mirissa Sri Lanka'
  },
  {
    url: 'https://www.shoreexcursionsgroup.com/img/tour/SPMOWHALE-2.jpg',
    title: 'Whale Watching',
    price: '$350/group',
    desc: 'Majestic encounters',
    position: 'center center',
    alt: 'Whale watching tour in Mirissa - majestic whale encounter'
  },
  {
    url: 'https://images.unsplash.com/photo-1682687981630-cefe9cd73072?q=80&w=2071&auto=format&fit=crop',
    title: 'Night Snorkeling',
    price: '$25',
    desc: 'Magical bioluminescence',
    position: 'center center',
    alt: 'Night snorkeling adventure with bioluminescent creatures in Mirissa'
  }
]

function Hero() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleImageClick = index => setCurrentIndex(index)

  return (
    <section className="relative h-screen w-full overflow-hidden bg-deep-brown">
      
      {/* Background Images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ 
            duration: 1.2, 
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImages[currentIndex].url}')`,
            backgroundPosition: heroImages[currentIndex].position,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />
        </motion.div>
      </AnimatePresence>

      <FloatingBubbles />

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center pb-20 md:pb-36 lg:pb-48">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1, 
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: 0.3 
          }}
          className="flex flex-col items-center gap-3 md:gap-5 max-w-4xl mx-auto 
                     mt-[-60px] md:mt-10 lg:mt-24"
        >

          {/* Logo - mobile only */}
<div className="hero-logo-wrapper block md:hidden">
  <motion.div
    className="hero-logo float-animation"
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ 
      duration: 0.8, 
      type: 'spring',
      stiffness: 200,
      damping: 15
    }}
  >
    <img 
      src="/turtle-favicon.svg"
      alt="Mirissa Snorkeling Logo"
      className="w-full h-full object-contain"
    />
  </motion.div>
</div>


          <h1 className="leading-none tracking-wide">

  <motion.span 
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="block text-white text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
    style={{ 
      fontFamily: "'Bebas Neue', sans-serif",
      textShadow: '0 0 15px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,0.9)',
      letterSpacing: '0.08em',
    }}>
    MIRISSA
  </motion.span>

  <motion.span 
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="block text-white text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
    style={{ 
      fontFamily: "'Bebas Neue', sans-serif",
      textShadow: '0 0 15px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,0.9)',
      letterSpacing: '0.08em',
    }}>
    IN SNORKELING
  </motion.span>

  <motion.span 
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
    className="block text-sunset-orange text-5xl md:text-6xl lg:text-7xl xl:text-8xl mt-1"
    style={{ 
      fontFamily: "'Bebas Neue', sans-serif",
      textShadow: '0 0 15px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,0.9)',
      letterSpacing: '0.08em',
    }}>
    ACTIVITIES
  </motion.span>

</h1>


          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-body text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl px-4 font-medium mt-6"
            style={{ textShadow: '0 0 40px black', letterSpacing: '0.02em'}}>
            {t('hero.subtitle')}
          </motion.p>

          {/* CTA BUTTON with EXTRA spacing below */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mt-6 md:mt-8 mb-10 md:mb-20 lg:mb-28"
          >
            <Link to="/book">
              <motion.button
                whileHover={{ 
                  scale: 1.1, 
                  boxShadow: '0 0 60px rgba(255,154,50,0.8)',
                  y: -5
                }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 10px 40px rgba(255,154,50,0.4)',
                    '0 10px 60px rgba(255,154,50,0.7)',
                    '0 10px 40px rgba(255,154,50,0.4)'
                  ]
                }}
                transition={{
                  boxShadow: {
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }
                }}
                className="relative overflow-hidden bg-gradient-to-r from-sunset-orange via-orange-400 to-sunset-orange 
                           text-deep-brown font-black text-lg md:text-xl py-4 px-12 md:py-5 md:px-16 
                           rounded-full shadow-2xl ripple"
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  letterSpacing: '0.15em',
                }}
              >
                <span className="relative z-10">BOOK A TOUR</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    repeatDelay: 1,
                    ease: 'easeInOut'
                  }}
                />
              </motion.button>
            </Link>
          </motion.div>

        </motion.div>
      </div>

      {/* Bottom Navigation / Thumbnails */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-0 left-0 right-0 z-20 pb-4 md:pb-6 px-3 md:px-4"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-4 gap-2 md:gap-3 max-w-5xl mx-auto">
            {heroImages.map((img, index) => (
              <motion.button
                key={index}
                onClick={() => handleImageClick(index)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.6 + index * 0.1 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.03,
                  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
                }}
                whileTap={{ scale: 0.97 }}
                className={`group relative h-20 md:h-28 lg:h-32 rounded-xl overflow-hidden transition-all duration-500 ${
                  index === currentIndex 
                    ? 'ring-3 ring-sunset-orange shadow-xl shadow-orange-500/30'
                    : 'ring-2 ring-white/20 opacity-80 hover:opacity-100 hover:ring-white/50'
                }`}
              >
                <img src={img.url} alt={img.alt}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-115" />

                <div className={`absolute inset-0 transition-all duration-500 ${
                  index === currentIndex 
                    ? 'bg-gradient-to-t from-black/80 via-black/40 to-transparent'
                    : 'bg-gradient-to-t from-black/70 via-black/30 to-black/20 group-hover:from-black/60'
                }`} />

                <motion.div 
                  className={`absolute top-1.5 right-1.5 md:top-2 md:right-2 px-2 py-0.5 md:px-3 md:py-1 
                              rounded-full text-[10px] md:text-xs font-bold ${
                    index === currentIndex 
                      ? 'bg-sunset-orange text-deep-brown'
                      : 'bg-white/90 text-deep-brown'
                  }`}
                  whileHover={{ scale: 1.1 }}
                >
                  {img.price}
                </motion.div>

                {index === currentIndex && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute top-1.5 left-1.5 md:top-2 md:left-2 w-2 h-2 md:w-3 md:h-3 bg-sunset-orange rounded-full"
                    animate={{ 
                      scale: [1, 1.4, 1],
                      opacity: [1, 0.7, 1]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                <div className="absolute bottom-0 left-0 right-0 p-2 md:p-3">
                  <motion.p 
                    className={`text-xs md:text-sm font-bold text-white leading-tight ${
                      index === currentIndex ? 'text-sunset-orange' : ''
                    }`}
                  >
                    {img.title}
                  </motion.p>
                  <p className="text-[8px] md:text-[10px] text-white/70 mt-0.5 hidden md:block">
                    {img.desc}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
