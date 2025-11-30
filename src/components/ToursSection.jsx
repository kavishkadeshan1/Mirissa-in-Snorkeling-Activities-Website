import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Users, Star } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const tours = [
  {
    id: 1,
    title: 'Turtle Snorkeling Tour',
    description: 'Swim alongside majestic sea turtles in their natural habitat. Our most popular tour!',
    price: 45,
    duration: '2-3 hours',
    groupSize: '6-8 people',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1591025207163-942350e47db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Coral Reef Exploration',
    description: 'Discover vibrant coral reefs teeming with colorful tropical fish and marine life.',
    price: 55,
    duration: '3-4 hours',
    groupSize: '4-6 people',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Kids & Family Snorkeling',
    description: 'Safe and fun snorkeling experience designed for families with children of all ages.',
    price: 35,
    duration: '2 hours',
    groupSize: 'Family groups',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Private Snorkeling Charter',
    description: 'Exclusive private boat experience with personalized itinerary and professional guide.',
    price: 150,
    duration: '4-5 hours',
    groupSize: 'Up to 4 people',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Sunrise Snorkeling',
    description: 'Experience the magical underwater world at dawn with calm waters and stunning light.',
    price: 50,
    duration: '2-3 hours',
    groupSize: '4-6 people',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1682687982501-1e58ab814714?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Dolphin & Snorkeling Combo',
    description: 'Watch dolphins in the morning, then enjoy snorkeling at the best spots in Mirissa.',
    price: 75,
    duration: 'Full day',
    groupSize: '8-10 people',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
]

function ToursSection() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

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
            {t('tours.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto mb-4" />
          <p className="text-xl text-cream/90 text-shadow">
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
          {tours.map((tour) => (
            <motion.div
              key={tour.id}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="bg-cream rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-sunset-orange text-deep-brown font-bold py-1 px-3 rounded-full text-sm flex items-center space-x-1">
                  <Star size={14} fill="currentColor" />
                  <span>{tour.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-xl font-bold text-deep-brown mb-2">
                  {tour.title}
                </h3>
                <p className="text-deep-brown/70 text-sm mb-4 line-clamp-2">
                  {tour.description}
                </p>

                {/* Details */}
                <div className="flex items-center space-x-4 text-sm text-deep-brown/60 mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={14} />
                    <span>{tour.groupSize}</span>
                  </div>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-sunset-orange">${tour.price}</span>
                    <span className="text-sm text-deep-brown/60"> / {t('tours.perPerson')}</span>
                  </div>
                  <Link to="/book">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-deep-brown text-cream font-bold py-2 px-5 rounded-full text-sm hover:bg-opacity-90 transition-colors"
                    >
                      {t('tours.bookNow')}
                    </motion.button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Tours Button */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <Link to="/tours">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-sunset-orange text-deep-brown font-bold py-3 px-8 rounded-full shadow-button hover:shadow-lg transition-all"
            >
              View All Tours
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
