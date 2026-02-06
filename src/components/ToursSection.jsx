import { useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, Star, ArrowRight, Sparkles, Waves } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const tours = [
  {
    id: 1,
    title: 'Turtle Snorkeling',
    description: 'Swim alongside majestic sea turtles in their natural habitat. Our most popular tour with guaranteed turtle sightings!',
    price: 17,
    priceLabel: '/person',
    duration: '2 hours',
    groupSize: '1-30 people',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1591025207163-942350e47db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Sea turtle swimming in crystal clear waters during Mirissa snorkeling tour',
    badge: '🔥 Most Popular',
    badgeColor: 'from-red-500 to-orange-500',
  },
  {
    id: 2,
    title: 'Night Snorkeling Adventure',
    description: 'Experience the magical underwater world after dark. Discover bioluminescent creatures and nocturnal marine life.',
    price: 25,
    priceLabel: '/person',
    duration: '2 hours',
    groupSize: '1-30 people',
    rating: 4.6,
    image: 'https://www.experienceparkhyattmaldives.com/wp-content/uploads/2021/02/Night-Snorkeling.png',
    alt: 'Night snorkeling adventure in Mirissa with bioluminescent marine life',
    badge: '✨ Magical',
    badgeColor: 'from-purple-500 to-indigo-500',
  },
  {
    id: 3,
    title: 'Whale Snorkeling Experience',
    description: 'Exclusive private group experience to snorkel with magnificent whales in the deep blue waters of Mirissa.',
    price: 350,
    priceLabel: '/group',
    duration: '3-4 hours',
    groupSize: 'Up to 4 people',
    rating: 4.7,
    image: 'https://www.shoreexcursionsgroup.com/img/tour/SPMOWHALE-2.jpg',
    alt: 'Whale watching and snorkeling tour in Mirissa Sri Lanka',
    badge: '👑 Premium',
    badgeColor: 'from-yellow-500 to-amber-500',
  },
  {
    id: 4,
    title: 'Deep Sea Fishing Trip',
    description: 'Venture into the deep waters for an exciting fishing adventure. Catch tuna, marlin, and other big game fish.',
    price: 150,
    priceLabel: '/person',
    duration: '3-4 hours',
    groupSize: 'Up to 4 people',
    rating: 4.5,
    image: 'https://walleyex.com/cdn/shop/articles/deep_sea_fishing.png?v=1726544030',
    alt: 'Deep sea fishing tour in Mirissa - big game fishing experience',
    badge: '🎣 Adventure',
    badgeColor: 'from-blue-500 to-cyan-500',
  },
  {
    id: 5,
    title: 'Reef Fishing Tour',
    description: 'Enjoy relaxed fishing at beautiful coral reefs. Perfect for beginners and those who love calm waters.',
    price: 100,
    priceLabel: '/person',
    duration: '2 hours',
    groupSize: 'Up to 4 people',
    rating: 4.4,
    image: 'https://fishingbooker-prod-blog-backup.s3.amazonaws.com/blog/media/2021/03/14143827/Red-Snapper-MB.jpg',
    alt: 'Reef fishing tour in Mirissa coral reefs - beginner friendly fishing',
    badge: '🌊 Relaxing',
    badgeColor: 'from-teal-500 to-emerald-500',
  },
  {
    id: 6,
    title: 'Scuba Diving',
    description: 'Explore the depths of Mirissa with our professional scuba diving experience. Perfect for beginners and certified divers alike.',
    price: 65,
    priceLabel: '/person',
    duration: '2 hours',
    groupSize: '1-30 people',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Scuba diving in Mirissa Sri Lanka - underwater diving experience',
    badge: '⭐ Top Rated',
    badgeColor: 'from-sunset-orange to-orange-500',
  },
]

function ToursSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredCard, setHoveredCard] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { 
        duration: 0.7,
        ease: [0.25, 0.46, 0.45, 0.94]
      },
    },
  }

  const shimmerVariants = {
    initial: { x: '-100%' },
    animate: { 
      x: '100%',
      transition: {
        repeat: Infinity,
        duration: 2,
        ease: 'linear',
        repeatDelay: 3
      }
    }
  }

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-ocean-blue to-ocean-blue-light relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-turquoise/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-40 right-10 w-96 h-96 bg-sunset-orange/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            y: [0, -40, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Floating bubbles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-white/20 rounded-full"
            style={{
              left: `${15 + i * 15}%`,
              bottom: '10%'
            }}
            animate={{
              y: [0, -200, -400],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1, 0.3]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <Waves size={18} className="text-sunset-orange" />
            <span className="text-cream text-sm font-semibold uppercase tracking-wider">Unforgettable Adventures</span>
          </motion.div>
          
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4 text-shadow">
            {t('tours.title')}
          </h2>
          <motion.div 
            className="w-24 h-1.5 bg-gradient-to-r from-sunset-orange via-yellow-400 to-sunset-orange mx-auto mb-4 rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <p className="text-xl text-cream/90 text-shadow max-w-2xl mx-auto">
            {t('tours.subtitle')}
          </p>
        </motion.div>

        {/* Tours Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {tours.map((tour, index) => (
            <motion.div
              key={tour.id}
              variants={cardVariants}
              onHoverStart={() => setHoveredCard(tour.id)}
              onHoverEnd={() => setHoveredCard(null)}
              whileHover={{ 
                y: -12, 
                scale: 1.03,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="relative bg-cream rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group"
              style={{ perspective: '1000px' }}
            >
              {/* Gradient Border Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-sunset-orange/50 via-transparent to-ocean-blue/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm scale-105" />
              
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  src={tour.image}
                  alt={tour.alt || tour.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredCard === tour.id ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-brown/80 via-deep-brown/20 to-transparent" />
                
                {/* Shimmer Effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  variants={shimmerVariants}
                  initial="initial"
                  animate={hoveredCard === tour.id ? "animate" : "initial"}
                />
                
                {/* Badge */}
                <motion.div 
                  className={`absolute top-4 left-4 bg-gradient-to-r ${tour.badgeColor} text-white text-xs font-bold py-1.5 px-3 rounded-full shadow-lg`}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  {tour.badge}
                </motion.div>
                
                {/* Rating Badge */}
                <motion.div 
                  className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-deep-brown font-bold py-1.5 px-3 rounded-full text-sm flex items-center gap-1.5 shadow-lg"
                  whileHover={{ scale: 1.1 }}
                >
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span>{tour.rating}</span>
                </motion.div>
                
                {/* Price Tag - Always visible */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <motion.div 
                    className="bg-white/95 backdrop-blur-sm text-deep-brown px-4 py-2 rounded-xl shadow-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-xs text-deep-brown/60 block">From</span>
                    <span className="text-xl font-black text-sunset-orange">${tour.price}</span>
                    <span className="text-xs text-deep-brown/60">{tour.priceLabel}</span>
                  </motion.div>
                  
                  {/* Quick Book Button - Appears on Hover */}
                  <AnimatePresence>
                    {hoveredCard === tour.id && (
                      <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.8 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Link to="/book">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-sunset-orange text-deep-brown p-3 rounded-full shadow-lg hover:shadow-xl"
                          >
                            <ArrowRight size={20} />
                          </motion.button>
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                {/* Decorative line */}
                <motion.div 
                  className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-sunset-orange/30 to-transparent"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ delay: 0.5 }}
                />
                
                <h3 className="font-heading text-xl font-bold text-deep-brown mb-2 group-hover:text-sunset-orange transition-colors duration-300">
                  {tour.title}
                </h3>
                <p className="text-deep-brown/70 text-sm mb-4 line-clamp-2 leading-relaxed">
                  {tour.description}
                </p>

                {/* Details with icons */}
                <div className="flex items-center gap-4 text-sm text-deep-brown/60 mb-5">
                  <div className="flex items-center gap-1.5 bg-deep-brown/5 px-3 py-1.5 rounded-full">
                    <Clock size={14} className="text-ocean-blue" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-deep-brown/5 px-3 py-1.5 rounded-full">
                    <Users size={14} className="text-turtle-green" />
                    <span>{tour.groupSize}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Link to="/book" className="block">
                  <motion.button
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-deep-brown to-deep-brown/90 text-cream font-bold py-3.5 px-6 rounded-xl text-sm hover:from-deep-brown/90 hover:to-deep-brown transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-lg hover:shadow-xl"
                  >
                    <span>{t('tours.bookNow')}</span>
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>
              </div>
              
              {/* Sparkle effect on hover */}
              <AnimatePresence>
                {hoveredCard === tour.id && (
                  <>
                    <motion.div
                      className="absolute top-1/4 right-1/4"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                    >
                      <Sparkles size={16} className="text-yellow-400" />
                    </motion.div>
                    <motion.div
                      className="absolute bottom-1/3 left-1/4"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <Sparkles size={12} className="text-sunset-orange" />
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Tours Button */}
        <motion.div 
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
        >
          <Link to="/tours">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(255,154,50,0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gradient-to-r from-sunset-orange via-orange-400 to-sunset-orange text-deep-brown font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3"
            >
              <span className="text-lg">Explore All Tours</span>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <ArrowRight size={20} />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>
      </div>

      {/* Wave pattern bottom */}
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

export default ToursSection
