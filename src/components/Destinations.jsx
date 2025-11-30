import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'

const destinations = [
  {
    id: 1,
    name: 'Mirissa Beach',
    description: 'The heart of snorkeling in Sri Lanka, home to sea turtles and vibrant coral reefs.',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    distance: 'Starting Point',
  },
  {
    id: 2,
    name: 'Galle Fort',
    description: 'UNESCO World Heritage Site with stunning colonial architecture and ocean views.',
    image: 'https://www.unawatunadive.com/images/attractions/gallery/-525731733_190677409173_1512977690_n.jpg',
    distance: '40 km away',
  },
  {
    id: 3,
    name: 'Unawatuna',
    description: 'Beautiful beach paradise perfect for swimming and relaxation.',
    image: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    distance: '35 km away',
  },
  {
    id: 4,
    name: 'Weligama Bay',
    description: 'Famous for surfing and stilt fishermen, a must-see cultural experience.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    distance: '10 km away',
  },
]

function Destinations() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section 
      ref={ref}
      className="py-20 md:py-32 bg-deep-brown relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23F4E8D5' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-4 text-shadow">
            {t('destinations.title')}
          </h2>
          <div className="w-24 h-1 bg-sunset-orange mx-auto mb-4" />
          <p className="text-xl text-cream/80">
            {t('destinations.subtitle')}
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-brown via-deep-brown/50 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center space-x-1 text-sunset-orange text-sm mb-2">
                    <MapPin size={14} />
                    <span>{destination.distance}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-cream mb-1">
                    {destination.name}
                  </h3>
                  <p className="text-cream/70 text-sm line-clamp-2">
                    {destination.description}
                  </p>
                </div>

                {/* Hover Arrow */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute top-4 right-4 w-10 h-10 bg-sunset-orange rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ArrowRight size={20} className="text-deep-brown" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Destinations
